# Frontend Architecture

## Overview

The frontend uses Next.js App Router, TypeScript, React, and Tailwind CSS.

The application is divided into the public portfolio, protected Admin pages, shared components, and reusable libraries.

## Application structure

| Directory | Responsibility |
|---|---|
| `src/app` | Routes, layouts, and global styles |
| `src/app/(public)` | Public portfolio route group |
| `src/app/admin` | Admin login and protected management routes |
| `src/components/public/layout` | Public navigation and footer |
| `src/components/public/sections` | Public portfolio sections |
| `src/components/admin/layout` | Admin header and sidebar |
| `src/components/shared` | Shared reusable components |
| `src/features` | Feature-based components, services, and types |
| `src/lib/api.ts` | Shared FastAPI HTTP client |
| `src/lib/auth.ts` | Authentication helpers |
| `src/lib/data.ts` | Frontend-managed presentation data |
| `src/hooks` | Shared React hooks |
| `src/types` | Shared TypeScript types |

## Routes

### Public

- `/`: public one-page portfolio.

The public route is organized under `src/app/(public)/`. The route group does not change the URL.

### Admin

- `/admin/login`
- `/admin/dashboard`
- `/admin/projects`
- `/admin/skills`
- `/admin/certificates`
- `/admin/journey`
- `/admin/messages`
- `/admin/profile`

Protected Admin pages are organized under `src/app/admin/(protected)/`.

## Feature-based Dashboard structure

The Dashboard is organized under:

```text
src/features/dashboard/
├── components/
├── services/
└── types/
```

Responsibilities:

- `components/`: Dashboard presentation and reusable UI.
- `services/`: Dashboard API requests and data preparation.
- `types/`: Dashboard TypeScript interfaces.
- `app/admin/(protected)/dashboard/page.tsx`: page-level composition and state.

Other Admin pages currently remain in their route-level implementations.

## Data flow

### Public content

The public API-managed sections use this flow:

```text
Next.js public section
        |
        v
Frontend API helper
        |
        v
FastAPI public endpoint
        |
        v
Supabase database
```

Current public API integrations:

| Section | Endpoint |
|---|---|
| Skills | `GET /skills/` |
| Projects | `GET /projects/` |
| Certificates | `GET /certificates/` |
| Journey | `GET /journey/` |
| Contact | `POST /contact/` |

Hero and About presentation content remains frontend-managed.

### Admin content

The Admin data flow is:

```text
Admin page
    |
    v
src/lib/api.ts
    |
    v
FastAPI protected endpoint
    |
    v
Supabase
```

Protected requests include the access token in the Bearer Authorization header. FastAPI validates the token and checks administrator permissions.

### Image uploads

```text
Admin form
    |
    v
multipart/form-data request
    |
    v
FastAPI upload route
    |
    v
Supabase Storage
```

Storage buckets:

- `portfolio-projects`
- `portfolio-certificates`
- `portfolio-avatars`

The backend validates images and performs privileged Storage operations.

## Contact and Messages flow

The public Contact form submits visitor details to `POST /contact/`.

The backend stores submissions in the `contact_messages` table. The Admin Messages page retrieves and manages those submissions through the protected Messages API.

The current contact workflow stores messages but does not implement automatic email notifications. Reply by Email opens an email draft in the visitor's email address.

## Session handling

`src/lib/api.ts` manages session tokens and attaches the access token to protected API requests.

`src/lib/auth.ts` provides login, refresh, current-user, and logout helpers.

The protected Admin layout performs a client-side session and role check. Backend authorization remains the actual security boundary.

## Configuration

The frontend reads:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

The API helper uses the local backend URL as a fallback when the environment variable is absent.

Never put Supabase service-role credentials or private backend secrets in frontend environment variables.
