# Backend API Reference

Base URL during local development:

`http://localhost:8000`

All application endpoints use the `/api/v1` prefix unless noted.

Interactive API documentation:

- Swagger UI: `/docs`
- ReDoc: `/redoc`

## Access levels

| Access | Requirement |
|---|---|
| Public | No Bearer token required |
| Authenticated | Valid Supabase access token |
| Admin | Valid token and `app_metadata.role == "admin"` |

Backend authorization is required for protected operations. Frontend route restrictions are not a replacement for backend authorization.

## Root and health

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | API information |
| GET | `/health` | Public | Health response |

## Authentication — `/api/v1/auth`

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/login` | Public | Administrator login |
| POST | `/refresh` | Public | Refresh the session |
| GET | `/me` | Authenticated | Get current authenticated user |
| POST | `/logout` | Authenticated | Sign out current session |

Login example:

```json
{
  "email": "admin@example.com",
  "password": "your-password"
}
```

Refresh example:

```json
{
  "refresh_token": "supabase-refresh-token"
}
```

The login service checks the trusted Supabase `app_metadata.role` before returning the administrator session.

Protected requests use:

`Authorization: Bearer <access_token>`

## Projects — `/api/v1/projects`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List projects |
| GET | `/{project_id}` | Public | Get one project |
| POST | `/` | Admin | Create project |
| PATCH | `/{project_id}` | Admin | Update project |
| DELETE | `/{project_id}` | Admin | Delete project |

Example create body:

```json
{
  "title": "Portfolio API Test Project",
  "description": "A sample project description.",
  "image_url": null,
  "live_url": null,
  "github_url": null,
  "technologies": ["Next.js", "FastAPI", "Supabase"],
  "featured": false,
  "display_order": 0
}
```

Projects are ordered using `display_order`.

## Skills — `/api/v1/skills`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List skills |
| GET | `/{skill_id}` | Public | Get one skill |
| POST | `/` | Admin | Create skill |
| PATCH | `/{skill_id}` | Admin | Update skill |
| DELETE | `/{skill_id}` | Admin | Delete skill |

Example create body:

```json
{
  "name": "Python",
  "category": "Backend Development",
  "proficiency": 75,
  "icon": null,
  "display_order": 0
}
```

`proficiency` is from 0 to 100. Skills are ordered using `display_order`.

## Certificates — `/api/v1/certificates`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List certificates |
| GET | `/{certificate_id}` | Public | Get one certificate |
| POST | `/` | Admin | Create certificate |
| PATCH | `/{certificate_id}` | Admin | Update certificate |
| DELETE | `/{certificate_id}` | Admin | Delete certificate |

Example create body:

```json
{
  "title": "Python Bootcamp",
  "issuer": "Example Organization",
  "issue_date": "2026-01-01",
  "credential_url": null,
  "image_url": null,
  "description": "Certificate description.",
  "display_order": 0
}
```

`issue_date` is optional and uses the ISO date format `YYYY-MM-DD`.

## Journey — `/api/v1/journey`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | List journey entries |
| GET | `/{journey_id}` | Public | Get one journey entry |
| POST | `/` | Admin | Create journey entry |
| PATCH | `/{journey_id}` | Admin | Update journey entry |
| DELETE | `/{journey_id}` | Admin | Delete journey entry |

Example create body:

```json
{
  "period": "2026",
  "title": "Third Year — BSIT",
  "description": "Continuing my development as an IT student.",
  "display_order": 0
}
```

Journey fields:

| Field | Description |
|---|---|
| `id` | UUID record identifier |
| `period` | Timeline period |
| `title` | Journey entry title |
| `description` | Entry description |
| `display_order` | Display ordering |
| `created_at` | Creation timestamp |
| `updated_at` | Last update timestamp |

The database migration is located at:

`backend/supabase/migrations/202611290001_create_journey_table.sql`

The migration creates the `journey` table, enables RLS, and adds a public-read policy.

## Contact — `/api/v1/contact`

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/` | Public | Submit a contact message |

Example body:

```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "subject": "Project inquiry",
  "message": "Hello, I would like to discuss a project."
}
```

Validation limits:

- Name: 1–100 characters.
- Email: valid email address.
- Subject: optional, maximum 200 characters.
- Message: 1–10000 characters.

The endpoint stores submissions in `contact_messages`. The service uses the server-side privileged Supabase client for the insert operation.

A successful submission means the message was accepted and stored. It does not mean an email notification was sent. SMTP or an email notification service is not implemented.

## Messages — `/api/v1/messages`

All Messages endpoints require Admin access.

| Method | Path | Description |
|---|---|---|
| GET | `/` | List messages |
| GET | `/{message_id}` | Get one message |
| PATCH | `/{message_id}` | Update message status |
| DELETE | `/{message_id}` | Delete message |

Optional list filter:

`?status=unread`

Supported statuses:

- `unread`
- `read`
- `replied`
- `archived`

Example update body:

```json
{
  "status": "read"
}
```

The Messages implementation is organized under:

- `app/features/messages/routes.py`
- `app/features/messages/schemas.py`
- `app/features/messages/service.py`

The frontend email-reply action opens the visitor's email address in the user's default email application. It does not automatically send an email.

## Profile — `/api/v1/profile`

Both endpoints require Admin access.

| Method | Path | Description |
|---|---|---|
| GET | `/me` | Get or create current administrator profile |
| PATCH | `/me` | Update administrator profile |

Example update body:

```json
{
  "full_name": "Alex Gustilo",
  "avatar_url": null
}
```

Only supplied fields are updated.

## Uploads — `/api/v1/uploads`

All upload and delete operations require Admin access.

### Upload endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/projects` | Upload project image |
| POST | `/certificates` | Upload certificate image |
| POST | `/avatars` | Upload administrator avatar |

Uploads use `multipart/form-data` with a file field named `file`.

### Delete endpoints

| Method | Path | Description |
|---|---|---|
| DELETE | `/{file_path:path}` | Delete a project image; path must begin with `projects/` |
| DELETE | `/certificates/{file_path:path}` | Delete a certificate image |
| DELETE | `/avatars/{file_path:path}` | Delete an avatar image |

Example paths:

```text
DELETE /api/v1/uploads/projects/example.webp
DELETE /api/v1/uploads/certificates/certificates/example.png
DELETE /api/v1/uploads/avatars/avatars/example.jpg
```

The certificate and avatar deletion paths include their designated folder prefix. Check the actual stored Storage path when constructing delete requests.

### Image validation

The upload service applies these controls:

- JPG/JPEG, PNG, and WebP extensions are accepted.
- Declared MIME type is checked against the extension.
- Actual image binary signatures are checked.
- Maximum file size is 5 MiB.
- Empty or invalid image files are rejected.
- UUID filenames are generated instead of trusting uploaded filenames.

### Supabase Storage buckets

| Image type | Bucket | Folder |
|---|---|---|
| Project | `portfolio-projects` | `projects/` |
| Certificate | `portfolio-certificates` | `certificates/` |
| Avatar | `portfolio-avatars` | `avatars/` |

Successful uploads return an image URL and Storage path. Public bucket access may be required to display images without authentication. Upload and delete operations remain protected by backend authorization.

## Common response codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Successful deletion |
| 400 | Invalid request or Storage path |
| 401 | Missing or invalid authentication |
| 403 | Admin role required |
| 404 | Resource not found |
| 413 | File exceeds size limit |
| 415 | Unsupported or invalid image |
| 422 | Request validation error |
| 502 | Supabase Storage operation failed |
| 503 | Required privileged Supabase key unavailable |

Exact error responses may depend on FastAPI validation and Supabase responses. Consult the live OpenAPI documentation for the current schemas.
