# Hemang Patti Portfolio

Production-oriented portfolio rebuilt from the supplied HTML, retaining its dark charcoal / amber / teal identity while adding structured data, project modals, search/filtering, analytics-lab previews, command palette, responsive navigation, accessible interactions, contact API, SQLite persistence, admin authentication and optional email notifications.

## Run locally
1. Copy `.env.example` to `.env` and replace the admin credentials and session secret.
2. Install Node.js 20+.
3. Run `npm install`.
4. Run `npm start`.
5. Open `http://localhost:3000`.

## Environment variables
`PORT`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `DATABASE_PATH`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `NOTIFICATION_EMAIL`.

## Database
SQLite is created automatically at `data/messages.db` by default. Table: `messages(id, name, email, subject, message, createdAt, status)`.

## Admin
Open `/admin`. Credentials come from environment variables. The current implementation uses a short-lived in-memory bearer session map; for multi-instance production deployment, replace this with a durable session/auth provider.

## Resume
The portfolio points to `/resume/Hemang_Patti_ATS_Resume.pdf`. The supplied resume itself was not included in the uploaded files for this build, so place the future ATS-optimized PDF at `public/resume/Hemang_Patti_ATS_Resume.pdf`.

## Project links
Edit `public/portfolioData.js`. Empty `github`, `live`, `documentation` and `image` values automatically hide those links.

## Deployment
This project includes a Render Blueprint in `render.yaml`. Create a new Render Blueprint from the GitHub repository, then enter values for `ADMIN_USERNAME` and `ADMIN_PASSWORD`; Render generates the session secret and provisions persistent storage for SQLite automatically. The configured `starter` plan is required for the persistent disk that keeps contact messages across deploys. Add a custom domain and update the canonical URL in `public/index.html` after deployment.

## Remaining information needed
- ATS-optimized resume PDF
- Verified GitHub URL (if desired)
- Verified project GitHub/live/demo/documentation URLs
- Certification verification URLs, if desired
- Exact experience dates
- Production database provider and auth/session provider for multi-instance deployment
- SMTP provider details for email notifications
