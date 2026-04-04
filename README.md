# EMC4U Website Rebuild Challenge

Fullstack rebuild for a technical B2B engineering consultancy website.

## Stack

- Frontend: Next.js (App Router) + Tailwind CSS
- Backend: Node.js + Express.js
- Database: Supabase (PostgreSQL)

## Folder Structure

- `frontend/`: Next.js website pages and reusable UI components
- `backend/`: Express API for articles, publications, and leads
- `database/`: SQL schema and seed scripts for Supabase

## Implemented Requirements

- Homepage with hero, services, process, credibility, resources preview, final CTA
- Pages: `/expertise`, `/software`, `/about`, `/resources`, `/resources/[slug]`, `/contact`
- Backend endpoints:
  - `GET /api/articles`
  - `GET /api/articles/:slug`
  - `GET /api/publications`
  - `POST /api/leads`
- Supabase tables:
  - `articles`
  - `publications`
  - `leads`
- Resources filtering UI: All / Articles / Publications
- Reusable components: Navbar, Footer, Section, Cards-style blocks, Contact form

## 1) Supabase Setup (Step by Step)

1. Create a Supabase project.
2. Open SQL Editor in Supabase.
3. Run `database/schema.sql`.
4. Run `database/seed.sql`.
5. Open Project Settings -> API.
6. Copy:
   - Project URL
   - `service_role` key

## 2) Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=4000
FRONTEND_URL=http://localhost:3000
FRONTEND_URLS=http://localhost:3000,http://localhost:3001
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
```

Install and run:

```bash
npm install
npm run dev
```

Health check:

```bash
curl -s http://localhost:4000/api/health
```

Expected when configured:

```json
{"ok":true,"supabaseConfigured":true,"missingEnvKeys":[]}
```

## 3) Frontend Setup

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open:

- `http://localhost:3000`

## 4) Build Checks

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

Backend syntax:

```bash
cd backend
node --check src/server.js
node --check src/routes/articles.js
node --check src/routes/publications.js
node --check src/routes/leads.js
```

## Notes

- Backend uses server-side Supabase access with service role key.
- Backend and frontend run in strict data mode (no fallback sample data).
- Lead submission requires backend Supabase env configuration.
