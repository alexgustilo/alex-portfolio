# Alex Portfolio — Frontend

The Next.js application for Alex Gustilo's personal software developer portfolio. It contains the public portfolio website and the administrator interface.

## Technology

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | React framework and routing |
| React 19 | UI |
| TypeScript | Application types |
| Tailwind CSS 4 | Styling |
| Lucide React | Interface icons |
| React Icons | Technology brand icons |
| ESLint 9 | Linting |
| FastAPI | Backend REST API |

The frontend communicates with FastAPI. It does not connect directly to Supabase.

## Current functionality

### Public portfolio

- Single-page portfolio homepage with Hero, About, Skills, Projects, Certificates, Journey, Contact, Currently Exploring, Featured Case Study, GitHub & Collaboration, How I Work, Professional Opportunities, and What I Do sections.
- Responsive navigation and footer.
- Dark public portfolio theme with blue and purple accents, scoped to the public website.
- Additional frontend-managed content sections highlight current learning interests, a featured project case study, GitHub collaboration, development workflow, professional opportunities, and development services.
- Existing visual direction and page structure are retained while the additional content is integrated.
- Public route is organized under `src/app/(public)/`; the URL remains `/`.
- Public section components are located in `src/components/public/sections/`.
- Skills, Projects, Certificates, and Journey load their content from the FastAPI public API.
- Contact form submits visitor information to the FastAPI contact endpoint.
- Hero, About, and the additional editorial content sections remain managed by the frontend.

### Admin

- `/admin/login`: administrator login through the FastAPI authentication endpoint.
- `/admin/dashboard`: overview of projects, certificates, skills, unread messages, and administrator profile information.
- `/admin/projects`: project management and project-image upload/removal.
- `/admin/skills`: skills management.
- `/admin/certificates`: certificate management and certificate-image upload/removal.
- `/admin/journey`: journey entry management.
- `/admin/messages`: visitor message management, including status updates and deletion.
- `/admin/profile`: administrator profile information and avatar management.
- Shared Admin sidebar and header.
- Protected layout checks the current session and administrator role through the backend authentication API.

The Messages page uses the existing Messages API. Its Reply by Email action opens the visitor's email address in the user's default email application; it does not automatically send an email.

## Repository structure

```text
frontend/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   └── admin/
│   │       ├── login/
│   │       └── (protected)/
│   │           ├── dashboard/
│   │           ├── projects/
│   │           ├── skills/
│   │           ├── certificates/
│   │           ├── journey/
│   │           ├── messages/
│   │           └── profile/
│   ├── features/
│   │   └── dashboard/
│   ├── components/
│   │   ├── public/
│   │   ├── admin/
│   │   └── shared/
│   └── lib/
│       ├── api.ts
│       └── auth.ts
├── docs/
├── package.json
└── README.md
```

The Dashboard is organized using feature-based architecture. Other Admin pages currently remain in their App Router locations.

## Requirements

- Node.js compatible with the installed Next.js version.
- npm.
- FastAPI backend.
- Configured Supabase project for backend data, authentication, and Storage.

## Setup

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

The API client uses this value and falls back to the local backend URL if it is absent.

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Available scripts:

```bash
npm run dev
npm run lint
npm run build
npm run start
```

Run lint/build at suitable verification milestones, such as after a group of related changes or before deployment.

## Authentication and API notes

- `src/lib/api.ts` centralizes HTTP requests, JSON/FormData handling, Bearer token attachment, and API errors.
- `src/lib/auth.ts` handles administrator login, refresh, current-user lookup, and logout.
- Access and refresh tokens are stored in browser `sessionStorage`.
- The current session implementation is client-side and is not an HttpOnly-cookie authentication design.
- Backend endpoints must enforce authorization independently. Frontend route guards are not a security boundary.
- Never place Supabase service-role credentials or private backend secrets in frontend environment variables.

## Public API integration

| Public section | Backend endpoint |
|---|---|
| Skills | `GET /api/v1/skills/` |
| Projects | `GET /api/v1/projects/` |
| Certificates | `GET /api/v1/certificates/` |
| Journey | `GET /api/v1/journey/` |
| Contact | `POST /api/v1/contact/` |

The public content sections display loading/error/empty handling according to their implementation. The backend remains the source of truth for the API-managed records.

## Documentation

- [Admin interface](docs/ADMIN.md)
- [Architecture and data flow](docs/ARCHITECTURE.md)
- [Components](docs/COMPONENTS.md)
- [Development workflow](docs/DEVELOPMENT.md)
- [Styling](docs/STYLING.md)

## Implementation status

| Area | Current status |
|---|---|
| Public homepage and layout | Implemented |
| Public Skills integration | Connected to backend |
| Public Projects integration | Connected to backend |
| Public Certificates integration | Connected to backend |
| Public Journey integration | Connected to backend |
| Contact form submission | Connected to backend |
| Admin login | Connected to API |
| Protected Admin layout | Client-side session and role check |
| Dashboard API statistics | Implemented |
| Project CRUD and image upload | Implemented |
| Skills CRUD | Implemented |
| Certificates CRUD and image upload | Implemented |
| Journey management | Implemented |
| Messages management | Implemented |
| Profile information update | Implemented |
| Profile avatar upload/removal | Implemented |
| Production deployment | Not verified |

Contact submissions are stored in the backend database. An email notification service is not currently implemented.

## Deployment

Fly.io is the planned deployment platform, not a verified deployment in this snapshot.

For deployment, configure the production `NEXT_PUBLIC_API_URL` to the deployed backend URL and configure backend CORS to allow the deployed frontend origin.
