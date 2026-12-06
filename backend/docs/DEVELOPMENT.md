# Backend Development Guide

## Requirements

- Python 3
- pip
- Git
- A Supabase project
- Supabase Auth configuration
- Required PostgreSQL tables and policies
- Required Storage buckets

Node.js is not required to run the backend independently.

## Backend setup

From the repository root:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

If the virtual environment already exists, activate it instead of creating another one.

## Environment configuration

Create `backend/.env`:

```env
APP_NAME="Alex Portfolio API"
APP_VERSION=1.0.0
ENVIRONMENT=development
API_PREFIX=/api/v1
CORS_ORIGINS=http://localhost:3000

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_public_key
SUPABASE_SERVICE_ROLE_KEY=your_server_secret_key
```

Use the actual values from your Supabase project.

The Supabase URL and public key are required by the application settings. The service-role key is required for privileged database and Storage operations.

Never commit `.env` or expose its secret values.

## Dependencies

Install dependencies declared in `requirements.txt`.

The backend uses FastAPI, Pydantic, and the Supabase Python client. `python-multipart` is required for multipart image uploads.

When adding a dependency, update `requirements.txt`. Avoid installing packages individually without recording the dependency.

## Run the backend

From `backend/`, with the virtual environment activated:

```bash
uvicorn app.main:app --reload
```

Local development address:

`http://localhost:8000`

Available endpoints:

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- Health: http://localhost:8000/health

## Backend organization

Feature-specific code belongs in `app/features/`.

Each feature should separate:

- `routes.py`: HTTP routes and request handling.
- `schemas.py`: Pydantic request and response models.
- `service.py`: business logic and data operations.

Shared code belongs in:

- `app/core/`: configuration, Supabase clients, and security utilities.
- `app/dependencies/`: reusable FastAPI dependencies.

Messages is organized under:

- `app/features/messages/routes.py`
- `app/features/messages/schemas.py`
- `app/features/messages/service.py`

Follow this feature structure when maintaining or extending Messages functionality.

Register new feature routers in `app/main.py` under the configured API prefix.

## Supabase prerequisites

The application expects these tables:

- `projects`
- `skills`
- `certificates`
- `journey`
- `contact_messages`
- `profiles`

The database schema and RLS policies must match the application services.

### Journey migration

The Journey migration is:

`supabase/migrations/202611290001_create_journey_table.sql`

It creates the `public.journey` table with:

- UUID primary key.
- `period`, `title`, and `description`.
- `display_order`.
- `created_at` and `updated_at`.
- Row Level Security.
- Public SELECT policy for anonymous and authenticated users.
- Updated timestamp trigger.

Apply the migration to the intended Supabase project before using the Journey endpoints.

### Storage buckets

Create and configure:

| Bucket | Purpose |
|---|---|
| `portfolio-projects` | Project images |
| `portfolio-certificates` | Certificate images |
| `portfolio-avatars` | Administrator avatars |

The upload service generates UUID filenames in the corresponding `projects/`, `certificates/`, and `avatars/` folders.

Configure public-read access if images need to be displayed without authentication. Upload and delete operations remain protected by backend administrator authorization.

## Frontend integration

Run the frontend separately.

Frontend environment:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

The backend CORS configuration must allow the frontend origin. The default development origin is `http://localhost:3000`.

Current public integrations include:

- Projects
- Skills
- Certificates
- Journey
- Contact form submission

Admin integrations include content management, Messages, and Profile.

## Verification workflow

Use focused checks while developing.

### 1. Python compilation

From `backend/`:

```bash
python -m compileall -q app
```

### 2. Application import

```bash
python -c "from app.main import app; print('FastAPI import successful')"
```

### 3. API route registration

```bash
python -c "from app.main import app; print('\n'.join(sorted(app.openapi()['paths'].keys())))"
```

### 4. Runtime health check

Start the backend:

```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

In another terminal:

```bash
curl -i http://127.0.0.1:8000/health
```

### 5. Integration checks

When Supabase credentials and test data are available, verify:

- Public project, skill, certificate, and Journey reads.
- Administrator login and current-user retrieval.
- Administrator CRUD operations.
- Contact submission and database insertion.
- Administrator profile retrieval and updates.
- Message listing, status updates, and deletion.
- Project, certificate, and avatar uploads and deletions.

Use test records and test images. Avoid modifying production data during development checks.

There is no complete automated backend test suite documented in the current project.

## Development practices

- Preserve existing API paths, methods, schemas, and response contracts unless a change is intentional.
- Keep route handlers focused on HTTP concerns.
- Keep feature operations inside their services.
- Reuse authentication dependencies.
- Protect privileged operations with administrator authorization.
- Keep credentials and tokens out of source code and logs.
- Avoid unnecessary changes to unrelated features.
- Update the relevant documentation when implementation details change.
