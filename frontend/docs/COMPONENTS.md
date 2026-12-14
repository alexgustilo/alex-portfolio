# Component Guide

This document describes the main frontend component areas and their responsibilities.

## Public layout

Located in `src/components/public/layout/`:

- `navbar.tsx`: public portfolio navigation and responsive menu.
- `footer.tsx`: portfolio footer.

## Public sections

Located in `src/components/public/sections/`:

- `hero.tsx`: introduction and primary landing section.
- `about.tsx`: personal and developer introduction.
- `skills.tsx`: skills retrieved from the backend.
- `projects.tsx`: project records retrieved from the backend.
- `certificates.tsx`: certificate records retrieved from the backend.
- `journey.tsx`: journey timeline retrieved from the backend.
- `contact.tsx`: contact form connected to the backend.
- `currently-exploring.tsx`: highlights technologies and topics currently being explored.
- `featured-case-study.tsx`: presents an in-depth overview of a selected project.
- `github-collaboration.tsx`: showcases GitHub activity and collaboration interests.
- `how-i-work.tsx`: explains the development workflow and working approach.
- `professional-opportunities.tsx`: communicates professional interests and opportunities.
- `what-i-do.tsx`: summarizes development services and capabilities.

Skills, Projects, Certificates, and Journey use public API endpoints. Contact submits data to the public Contact API.

Hero, About, and the six additional editorial sections are frontend-managed presentation content. They complement the API-managed portfolio records without replacing the existing backend integrations.

## Admin layout

Located in `src/components/admin/layout/`:

- `admin-sidebar.tsx`: Admin navigation.
- `admin-header.tsx`: administrator header and profile presentation.

The shared Admin layout is used by protected management routes.

## Dashboard feature

Dashboard-specific components are located in `src/features/dashboard/components/`.

The feature includes:

- Dashboard heading and administrator greeting.
- Reusable statistic cards.
- Dashboard overview and getting-started presentation.

Dashboard API handling and types are separated into:

- `src/features/dashboard/services/`
- `src/features/dashboard/types/`

The Dashboard route composes these feature components.

## Admin pages

Admin route-level implementations currently include:

| Page | Responsibility |
|---|---|
| Projects | Project CRUD and project image management |
| Skills | Skill CRUD |
| Certificates | Certificate CRUD and certificate image management |
| Journey | Journey entry CRUD |
| Messages | Visitor message filtering, status updates, and deletion |
| Profile | Administrator profile and avatar management |

These pages communicate with the FastAPI backend through the shared API helper.

## Shared components

Located in `src/components/shared/`.

Shared components should contain UI or behavior that is useful across multiple unrelated features.

## API and authentication libraries

Located in `src/lib/`:

- `api.ts`: shared API requests, token attachment, JSON and FormData handling, and error handling.
- `auth.ts`: login, refresh, current-user, and logout helpers.

## Guidelines

- Keep components focused on one responsibility.
- Keep feature-specific code together when a feature has enough complexity to justify its own directory.
- Keep globally shared components under `src/components/`.
- Keep shared API and authentication infrastructure in `src/lib/`.
- Use TypeScript for component props and API response shapes.
- Preserve existing API behavior and responsive layouts when refactoring.
- Avoid introducing dependencies for small presentation changes.
- Update this guide when the component structure materially changes.
