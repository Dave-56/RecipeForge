// Direct Google OAuth 2.0 implementation - from firebase_barebones_javascript integration
import { OAuth2Client } from 'google-auth-library';
import type { Express } from 'express';
import session from 'express-session';
import { storage } from './storage';
import crypto from 'crypto';
import type { User } from '@shared/schema';

// Check for development auth bypass
const isDevBypass = process.env.NODE_ENV === 'development' && process.env.AUTH_BYPASS === 'true';

if (isDevBypass) {
  console.warn("🔓 AUTH BYPASS ACTIVE - Development mode only! Authentication is disabled.");
} else if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn("Google OAuth credentials not found. Authentication will not work.");
}

// Mock user for development bypass
const mockUser: User = {
  id: 'dev-user-123',
  email: 'test@example.com',
  firstName: 'Test',
  lastName: 'User',
  profileImageUrl: 'https://ui-avatars.com/api/?name=Test+User&background=0ea5e9&color=fff',
  createdAt: new Date(),
  updatedAt: new Date(),
};

// Get the current domain for redirect URI
const getCurrentDomain = () => {
  if (process.env.REPLIT_DOMAINS) {
    return `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`;
  }
  return 'http://localhost:5000';
};

const getRedirectUri = () => {
  return `${getCurrentDomain()}/api/auth/google/callback`;
};

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  getRedirectUri()
);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const sessionSecret = process.env.SESSION_SECRET || 'dev-secret-change-in-production';
  
  // Enforce SESSION_SECRET in production
  if (process.env.NODE_ENV === 'production' && 
      (!process.env.SESSION_SECRET || sessionSecret === 'dev-secret-change-in-production')) {
    throw new Error('SESSION_SECRET must be set in production');
  }
  
  return session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: sessionTtl,
    },
  });
}

interface GoogleUserData {
  id: string;
  email: string;
  name: string;
  picture: string;
  given_name: string;
  family_name: string;
}

async function upsertUserFromGoogle(userData: GoogleUserData) {
  return await storage.upsertUser({
    email: userData.email,
    firstName: userData.given_name,
    lastName: userData.family_name,
    profileImageUrl: userData.picture,
  });
}

export function setupGoogleAuth(app: Express) {
  app.set('trust proxy', 1);
  app.use(getSession());

  // Development auth bypass routes
  if (isDevBypass) {
    // Bypass routes - always return mock user and redirect appropriately
    app.get('/api/auth/google', (req, res) => {
      res.redirect('/');
    });

    app.get('/api/auth/google/callback', (req, res) => {
      res.redirect('/');
    });

    app.get('/api/auth/logout', (req, res) => {
      res.redirect('/');
    });

    app.get('/api/auth/user', (req, res) => {
      res.json(mockUser);
    });

    return; // Skip real OAuth setup
  }

  // Real Google OAuth implementation (only when not bypassing)
  
  // Generate Google OAuth URL
  app.get('/api/auth/google', (req, res) => {
    const scopes = [
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/userinfo.profile'
    ];

    // Generate state for CSRF protection
    const state = crypto.randomBytes(32).toString('hex');
    (req.session as any).oauthState = state;

    const url = googleClient.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent',
      state: state,
      redirect_uri: getRedirectUri()
    });

    res.redirect(url);
  });

  // Handle Google OAuth callback
  app.get('/api/auth/google/callback', async (req, res) => {
    const { code, state } = req.query;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code not provided' });
    }

    // Verify state parameter for CSRF protection
    const sessionState = (req.session as any).oauthState;
    if (!state || state !== sessionState) {
      return res.status(400).json({ error: 'Invalid state parameter' });
    }

    // Clear the state from session
    delete (req.session as any).oauthState;

    try {
      const { tokens } = await googleClient.getToken({
        code: code as string,
        redirect_uri: getRedirectUri()
      });

      // Verify the ID token
      if (!tokens.id_token) {
        throw new Error('No ID token received');
      }

      const ticket = await googleClient.verifyIdToken({
        idToken: tokens.id_token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload) {
        throw new Error('Invalid ID token payload');
      }

      // Check if email is verified
      if (!payload.email_verified) {
        throw new Error('Email not verified by Google');
      }

      const userData: GoogleUserData = {
        id: payload.sub,
        email: payload.email!,
        name: payload.name!,
        picture: payload.picture!,
        given_name: payload.given_name!,
        family_name: payload.family_name!,
      };
      
      // Store user in database and get the database user
      const user = await upsertUserFromGoogle(userData);

      // Regenerate session to prevent fixation attacks
      req.session.regenerate((err) => {
        if (err) {
          console.error('Session regeneration error:', err);
          return res.status(500).json({ error: 'Authentication failed' });
        }

        // Store database user info in new session
        (req.session as any).user = {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.profileImageUrl,
        };

        res.redirect('/');
      });
    } catch (error) {
      console.error('Google OAuth error:', error);
      res.status(500).json({ error: 'Authentication failed' });
    }
  });

  // Logout route
  app.get('/api/auth/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destruction error:', err);
      }
      res.redirect('/');
    });
  });

  // Get current user
  app.get('/api/auth/user', async (req, res) => {
    const sessionUser = (req.session as any).user;
    
    if (!sessionUser) {
      return res.status(401).json({ message: 'Not authenticated' });
    }

    try {
      const user = await storage.getUser(sessionUser.id);
      if (!user) {
        return res.status(401).json({ message: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      console.error('Error fetching user:', error);
      res.status(500).json({ message: 'Failed to fetch user' });
    }
  });
}

// Middleware to check if user is authenticated
export function isAuthenticated(req: any, res: any, next: any) {
  // In development bypass mode, always allow access
  if (isDevBypass) {
    return next();
  }

  // Normal authentication check
  if ((req.session as any).user) {
    return next();
  }
  return res.status(401).json({ message: 'Not authenticated' });
}