// Direct Google OAuth 2.0 implementation - from firebase_barebones_javascript integration
import { OAuth2Client } from 'google-auth-library';
import type { Express } from 'express';
import session from 'express-session';
import connectPg from 'connect-pg-simple';
import { storage } from './storage';

if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn("Google OAuth credentials not found. Authentication will not work.");
}

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/auth/google/callback'
);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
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
  await storage.upsertUser({
    id: userData.id,
    email: userData.email,
    firstName: userData.given_name,
    lastName: userData.family_name,
    profileImageUrl: userData.picture,
  });
}

export function setupGoogleAuth(app: Express) {
  app.use(getSession());

  // Generate Google OAuth URL
  app.get('/api/auth/google', (req, res) => {
    const scopes = [
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/userinfo.profile'
    ];

    const url = googleClient.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent'
    });

    res.redirect(url);
  });

  // Handle Google OAuth callback
  app.get('/api/auth/google/callback', async (req, res) => {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ error: 'Authorization code not provided' });
    }

    try {
      const { tokens } = await googleClient.getToken(code as string);
      googleClient.setCredentials(tokens);

      // Get user info from Google
      const userInfoResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokens.access_token}`
      );
      
      if (!userInfoResponse.ok) {
        throw new Error('Failed to fetch user info from Google');
      }

      const userData: GoogleUserData = await userInfoResponse.json();
      
      // Store user in database
      await upsertUserFromGoogle(userData);

      // Store user info in session
      (req.session as any).user = {
        id: userData.id,
        email: userData.email,
        firstName: userData.given_name,
        lastName: userData.family_name,
        profileImageUrl: userData.picture,
      };

      res.redirect('/');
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
  if ((req.session as any).user) {
    return next();
  }
  return res.status(401).json({ message: 'Not authenticated' });
}