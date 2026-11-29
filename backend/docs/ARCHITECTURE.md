# Backend Architecture

## Overview

The backend is a FastAPI application organized around feature-based modules.

Each feature generally contains route handlers, Pydantic schemas, and service functions. Shared infrastructure is maintained in `core/` and `dependencies/`.

The Messages implementation intentionally remains in its original `routes/`, `schemas/`, and `services/` packages.

## Project structure

```text
backend/
├── app/
│   ├── core/
│   │   ├── config.py
│   │   ├── security.py
│   │   └── supabase.py
│   ├── dependencies/
│   │   └── auth.py
│   ├── features/
│   │   ├── auth/
│   │   ├── certificates/
│   │   ├── contact/
│   │   ├── journey/
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── skills/
│   │   └── uploads/
│   ├── routes/
│   │   └── messages.py
│   ├── schemas/
│   │   └── messages.py
│   ├── services/
│   │   └── message_service.py
│   └── main.py
├── docs/
├── supabase/
│   └── migrations/
├── requirements.txt
└── README.md
```

Each Python package contains its appropriate `__init__.py` file.

## Feature modules

| Feature | Responsibility |
|---|---|
| `auth/` | Administrator login, refresh, current-user, and logout |
| `projects/` | Portfolio project operations |
| `skills/` | Portfolio skill operations |
| `certificates/` | Certificate operations |
| `journey/` | Journey timeline operations |
| `contact/` | Public contact submissions |
| `messages` | Contact-message administration |
| `profile/` | Administrator profile retrieval and updates |
| `uploads/` | Project, certificate, and avatar image operations |

A typical feature separates responsibilities:

- `routes.py`: HTTP endpoints, request handling, and dependencies.
- `schemas.py`: request validation and response models.
- `service.py`: business operations and Supabase interactions.

## Messages module

Messages retains its existing structure:

- `routes/messages.py`: API endpoints.
- `schemas/messages.py`: request and response schemas.
- `services/message_service.py`: message database operations.

The Messages router is registered directly by `main.py`.

The implementation supports listing, retrieving, updating status, and deleting messages. It is not necessary to move this module as part of ordinary feature development.

## Request flow

Typical request flow:

`HTTP request → main.py router → feature route → authentication dependency (if required) → schema validation → service → Supabase → HTTP response`

Public endpoints do not require administrator authentication. Protected endpoints use shared authentication dependencies.

## Application entry point

`app/main.py` is responsible for:

- Creating the FastAPI application.
- Loading application configuration.
- Configuring CORS.
- Registering feature routers.
- Registering the Messages router.
- Exposing root and health endpoints.

Feature routers use the configured API prefix, normally `/api/v1`.

## Shared infrastructure

### Configuration

`core/config.py` loads environment-backed settings, including:

- Application name and version.
- Environment.
- API prefix.
- CORS origins.
- Supabase URL and keys.

### Authentication dependencies

`dependencies/auth.py` provides shared authentication dependencies:

- `get_current_user`: validates the Supabase access token.
- `get_current_admin`: requires the administrator role.

### Security utilities

`core/security.py` contains shared security-related checks, including administrator-role verification.

### Supabase clients

`core/supabase.py` provides two clients:

- `get_supabase()`: uses the configured public/publishable key.
- `get_admin_supabase()`: uses the server-side service-role key.

The service-role key must never be exposed to frontend code.

The Contact service uses the privileged client for inserting contact submissions. This addresses the Row Level Security restriction encountered when using the public client.

## Supabase database

The application uses the following database tables:

| Table | Purpose |
|---|---|
| `projects` | Portfolio project records |
| `skills` | Portfolio skills |
| `certificates` | Certificate records |
| `journey` | Journey timeline entries |
| `contact_messages` | Visitor contact submissions |
| `profiles` | Administrator profile information |

The Journey migration is stored at:

`supabase/migrations/202611290001_create_journey_table.sql`

It creates the Journey table with UUID identifiers, period, title, description, display ordering, timestamps, RLS, a public-read policy, and an update timestamp trigger.

Other database tables and policies must also be configured in the Supabase project to match the application's queries.

## Supabase Storage

The upload feature uses three buckets:

| Image type | Bucket | Folder |
|---|---|---|
| Project images | `portfolio-projects` | `projects/` |
| Certificate images | `portfolio-certificates` | `certificates/` |
| Administrator avatars | `portfolio-avatars` | `avatars/` |

Uploads and deletions require administrator authorization. The upload service validates file extension, MIME type, binary signature, and size before using Storage.

## Frontend integration

Application flow:

`Next.js frontend → FastAPI backend → Supabase`

The frontend uses the configured API base URL and communicates through HTTP requests.

Public sections currently retrieve Projects, Skills, Certificates, and Journey data from the backend. The Contact form submits to the public Contact endpoint.

The admin interface uses protected endpoints for content management, messages, and profile operations.

Privileged Supabase operations remain server-side.
