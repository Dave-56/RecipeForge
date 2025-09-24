**What You Have**
- Backend: Express + Drizzle ORM (Postgres via `postgres` driver), Google OAuth, OpenAI-backed AI routes.
- Client: React + Vite + Tailwind, `wouter` router, React Query, Zustand store.
- Shared: Drizzle schema + Zod types used by both server and client.

**Deploy Plan**
- **Git**:
  - `git init && git add . && git commit -m "initial import"`
  - `git branch -M main && git remote add origin <your_repo_url> && git push -u origin main`
- **Supabase (Postgres)**:
  - Create project; copy the Postgres connection string.
  - Set `DATABASE_URL` with SSL enforced (add `?sslmode=require` if missing).
  - Run migrations: `npm run db:push` (Drizzle will create `users`, `notes`, `study_sessions`, `sessions`).
- **Render (Web Service from repo)**:
  - Build command: `npm run build`
  - Start command: `npm start`
  - Env vars:
    - `NODE_ENV=production`
    - `PORT` (Render sets this automatically; app already reads `process.env.PORT`)
    - `DATABASE_URL` (Supabase)
    - `OPENAI_API_KEY`
    - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
    - `SESSION_SECRET` (strong random string)
    - Optional: `AUTH_BYPASS=false`, `VITE_AUTH_BYPASS=false`
    - Optional: `BASE_URL` (or rely on `RENDER_EXTERNAL_URL`)
- **Google OAuth**:
  - Authorized origin: `https://<your-render-url>`
  - Redirect URI: `https://<your-render-url>/api/auth/google/callback`

**Code Tweaks Recommended (pre-deploy)**
- **Database SSL**: update `server/db.ts` to pass SSL for Supabase:
  - `postgres(connectionString, { prepare: false, ssl: 'require' })`
- **Session store (production)**: switch `express-session` to Postgres-backed store using `connect-pg-simple` and the existing `sessions` table. This avoids memory-store in prod.
- **OAuth redirect base URL**:
  - Replace `REPLIT_DOMAINS` usage with `process.env.RENDER_EXTERNAL_URL || process.env.BASE_URL || 'http://localhost:5000'` so Google callback works on Render and locally.
- **OpenAI model**:
  - Confirm the model string you want to use is valid for your account; update `server/llmService.ts` accordingly.

If you’d like, I can:
- Patch the SSL, session store, and redirect URL logic.
- Add a `.env.example` with all required variables.
- Initialize Git and push (with your remote).
- Prepare a short “Deploy to Render” checklist in the repo.

