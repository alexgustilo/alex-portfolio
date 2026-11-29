# Alex Portfolio — Backend

FastAPI REST API for the Alex Portfolio application. It handles administrator authentication, portfolio content, contact submissions, message management, profile data, and image storage.

## Technology

| Technology | Purpose |
|---|---|
| Python | Backend language |
| FastAPI | REST API |
| Uvicorn | ASGI development server |
| Pydantic / Pydantic Settings | Validation and configuration |
| Supabase Auth | Administrator authentication |
| Supabase PostgreSQL | Application database |
| Supabase Storage | Portfolio image storage |
| python-multipart | Multipart file upload parsing |

See `requirements.txt` for the dependency list.

## Features

### Public API

- Read projects, skills, certificates, and journey entries.
- Submit contact messages.
- Root API information and health check.

### Administrator API

- Login, refresh, current-user lookup, and logout.
- Project CRUD.
- Skill CRUD.
- Certificate CRUD.
- Journey CRUD.
- View, update status, and delete contact messages.
- Retrieve and update administrator profile.
- Upload and delete project images.
- Upload and delete certificate images.
- Upload and delete administrator avatar images.

Contact submissions are stored in the `contact_messages` table. Email notifications and automatic email sending are not implemented.

### Journey

Journey records are stored in the Supabase `journey` table. The feature supports public listing and detail retrieval, plus administrator create, update, and delete operations.

Migration:

`supabase/migrations/202611290001_create_journey_table.sql`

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
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DEVELOPMENT.md
│   └── SECURITY.md
├── supabase/
│   └── migrations/
├── requirements.txt
└── README.md
```

Feature modules generally contain `routes.py`, `schemas.py`, and `service.py`. Messages intentionally retains its existing organization under `routes/`, `schemas/`, and `services/`.

## Requirements

- Python 3
- pip
- A Supabase project
- Supabase Auth configuration
- Required PostgreSQL tables and policies
- Required Supabase Storage buckets

## Local setup

From the repository root:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create `backend/.env`:

```env
APP_NAME="Alex Portfolio API"
APP_VERSION=1.0.0
ENVIRONMENT=development
API_PREFIX=/api/v1
CORS_ORIGINS=http://localhost:3000

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_public_key
SUPABASE_SERVICE_ROLE_KEY=your_server_secret_key
```

`SUPABASE_URL` and `SUPABASE_ANON_KEY` are required by the settings model. `SUPABASE_SERVICE_ROLE_KEY` is required for privileged database and Storage operations.

Never expose the service-role key in frontend code or commit real credentials.

Start the backend:

```bash
uvicorn app.main:app --reload
```

Local endpoints:

- API root: http://localhost:8000/
- Health: http://localhost:8000/health
- Swagger: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Documentation

- [API Reference](docs/API.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Security Notes](docs/SECURITY.md)

## Implementation and verification status

| Area | Status | Notes |
|---|---|---|
| FastAPI application | Implemented | Routers registered in `main.py` |
| Supabase clients | Implemented | Public and privileged clients |
| Administrator authentication | Implemented | Supabase Auth and admin-role checks |
| Projects API | Implemented | Public reads and admin CRUD |
| Skills API | Implemented | Public reads and admin CRUD |
| Certificates API | Implemented | Public reads and admin CRUD |
| Journey API | Implemented | Public reads and admin CRUD |
| Contact API | Implemented | Public submissions stored in database |
| Messages API | Implemented | Admin message management |
| Profile API | Implemented | Admin profile retrieval and updates |
| Image uploads | Implemented | Projects, certificates, and avatars |
| Email notifications | Not implemented | Contact messages are stored only |
| Automated backend test suite | Not verified | No complete automated suite documented |
| Production deployment | Not verified | Deployment readiness still requires review |

Python compilation, application import, and API route registration were checked during development. These checks do not replace complete integration, security, and production testing.
