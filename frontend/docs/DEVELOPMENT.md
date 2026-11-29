# Frontend Development Guide

## Requirements

- Node.js compatible with the installed Next.js version.
- npm.
- FastAPI backend for API-connected features.
- Configured Supabase project for backend data and authentication.

## Install and run

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

Run the backend separately from the `backend/` directory. The default local backend URL is `http://localhost:8000`.

## Environment

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

This variable configures the shared frontend API client.

Never put service-role keys, backend secrets, or private credentials in a `NEXT_PUBLIC_` variable.

## Available scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

| Script | Purpose |
|---|---|
| `dev` | Start the development server |
| `lint` | Run ESLint |
| `build` | Create a production build |
| `start` | Serve a production build |

Run lint/build during planned verification, such as after completing a feature group or before a release. For small iterative changes, first test the affected page and relevant user flow.

## API integration

- `src/lib/api.ts` is the shared HTTP request helper.
- `src/lib/auth.ts` provides administrator authentication helpers.
- Protected Admin API requests attach the access token from browser session storage.
- FormData requests must allow the browser to set the multipart Content-Type boundary.
- Never manually set a JSON Content-Type header for a FormData upload.

### Public API integrations

| Feature | Method and endpoint |
|---|---|
| Skills | `GET /skills/` |
| Projects | `GET /projects/` |
| Certificates | `GET /certificates/` |
| Journey | `GET /journey/` |
| Contact | `POST /contact/` |

### Admin API integrations

Admin features use protected FastAPI endpoints for:

- Authentication and current-user lookup.
- Dashboard data.
- Project CRUD.
- Skills CRUD.
- Certificate CRUD.
- Journey CRUD.
- Message listing, status updates, and deletion.
- Profile updates.
- Project, certificate, and avatar uploads/deletions.

## Current frontend architecture

The public homepage is organized under:

```text
src/app/(public)/
src/components/public/layout/
src/components/public/sections/
```

Protected Admin routes are organized under:

```text
src/app/admin/(protected)/
```

The Dashboard is the first feature organized under:

```text
src/features/dashboard/
├── components/
├── services/
└── types/
```

Other Admin pages currently remain in their route-level implementations.

## Suggested workflow

1. Inspect the existing page and related components before changing them.
2. Identify the backend endpoint and schema before changing API integration.
3. Preserve existing layout and behavior unless a change is requested.
4. Keep changes focused on the requested feature.
5. Test the affected page and relevant user flow.
6. Review `git diff` and `git status`.
7. Run lint/build at a suitable verification milestone.
8. Stage only the intended files when preparing a commit.

## Git hygiene

- Keep commits focused and descriptive.
- Do not commit `.env.local`, dependency folders, or generated build output.
- Review staged changes before every commit.
- Do not use destructive Git commands on pending work without reviewing their impact.
- Avoid staging unrelated application changes when updating documentation.
