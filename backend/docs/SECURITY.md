# Backend Security Notes

This document describes the security controls implemented or expected by the current backend. It does not certify that the deployed Supabase project or production environment has been audited.

## Authentication

- Supabase Auth handles administrator sign-in and token refresh.
- Protected routes validate access tokens through Supabase Auth.
- `get_current_user` provides the authenticated user.
- `get_current_admin` additionally requires `app_metadata.role == "admin"`.
- The administrator role is read from server-controlled Supabase `app_metadata`, not user-editable profile fields.

Protected frontend requests must include a valid Bearer access token.

## Authorization

Administrator authorization is enforced by backend dependencies, not only by frontend navigation or layout restrictions.

Administrator-protected operations include:

- Project creation, updates, and deletion.
- Skill creation, updates, and deletion.
- Certificate creation, updates, and deletion.
- Journey creation, updates, and deletion.
- Message management.
- Administrator profile operations.
- Project image uploads and deletion.
- Certificate image uploads and deletion.
- Administrator avatar uploads and deletion.

Public read endpoints and public contact submissions have different access requirements. See `API.md` for endpoint-level access information.

Frontend protected routes are a user-interface safeguard and must never replace backend authorization.

## Secret management

Backend environment variables include:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

The service-role key grants privileged Supabase access and must remain server-side.

Security practices:

- Keep `.env` out of Git.
- Never put the service-role key in `NEXT_PUBLIC_` variables.
- Never expose credentials in browser code, logs, screenshots, or documentation examples.
- Do not commit access tokens, refresh tokens, or passwords.
- Rotate credentials if they are exposed.
- Use separate development and production credentials.

Privileged operations require `SUPABASE_SERVICE_ROLE_KEY`. Missing configuration results in an unavailable-service response from the privileged client.

## Supabase clients and database access

The backend uses separate Supabase clients:

- The regular client uses the configured public/publishable key.
- The privileged client uses the service-role key for server-side operations.

The Contact service uses the privileged client to insert visitor submissions into `contact_messages`. This is a server-side operation and must not expose the privileged key to the browser.

Configure Supabase Row Level Security policies appropriate to each table and operation.

Verify that public client access cannot modify administrator-managed records or expose private information. The use of a privileged backend client does not remove the need to protect API routes with authorization.

## CORS

`CORS_ORIGINS` defines the allowed frontend origins.

Set it to the actual origins required by each environment. Avoid broad wildcard origins when credentials are enabled.

## Image upload controls

Project, certificate, and avatar uploads use shared validation controls.

The upload routes:

- Require administrator authorization.
- Accept JPG/JPEG, PNG, and WebP extensions.
- Check the declared MIME type against the extension.
- Check the binary signature of uploaded content.
- Reject empty files.
- Limit uploads to 5 MiB.
- Generate UUID filenames rather than trusting user-supplied filenames.
- Close uploaded files after processing.

### Storage separation

| Image type | Bucket | Folder |
|---|---|---|
| Project | `portfolio-projects` | `projects/` |
| Certificate | `portfolio-certificates` | `certificates/` |
| Administrator avatar | `portfolio-avatars` | `avatars/` |

Upload services use the privileged Supabase client.

### Deletion restrictions

Deletion routes require administrator authorization and restrict paths to the designated Storage folder.

- Project images: `projects/`
- Certificate images: `certificates/`
- Avatar images: `avatars/`

These restrictions prevent the corresponding endpoints from accepting arbitrary paths outside their intended folders.

### Public image access

The upload service returns public image URLs.

If a bucket allows public reads, anyone with the URL may be able to view its images. Do not upload private or sensitive images to publicly accessible buckets.

Public image visibility does not make upload or deletion operations public. Those operations remain protected by backend administrator authorization.

## Contact and message data

Contact submissions are accepted through the public Contact endpoint and stored in `contact_messages`.

The Contact service uses the server-side privileged Supabase client for insertion.

Message-management endpoints require administrator authorization.

Protect visitor messages through appropriate database policies and backend access controls. Avoid exposing message contents through public endpoints or logging them unnecessarily.

The application currently stores contact submissions but does not implement SMTP or automatic email notifications.

The frontend's email-reply action opens the visitor's email address in the user's default email application. It does not automatically send the message.

## Journey data

Journey entries are publicly readable through the Journey API.

The Journey migration enables Row Level Security and adds a public-read policy for anonymous and authenticated users.

Journey create, update, and delete operations must remain protected by backend administrator authorization.

Review database policies before changing public or privileged access.

## Frontend session limitation

The current frontend stores access and refresh tokens in `sessionStorage`.

Because `sessionStorage` is accessible to JavaScript running on the page, tokens may be exposed if malicious JavaScript executes in the application.

This is less protective than an HttpOnly cookie-based session design.

Consider migrating to server-managed cookies with appropriate `HttpOnly`, `Secure`, and `SameSite` settings before production. Such a migration requires coordinated frontend and backend changes.

## Operational safeguards

- Use HTTPS in production.
- Apply least-privilege access to Supabase resources.
- Verify Row Level Security policies.
- Avoid returning internal exception details to public clients.
- Do not expose private profile or visitor-message data through public endpoints.
- Protect and back up contact-message data.
- Monitor failed authentication and privileged operations.
- Rotate exposed credentials promptly.
- Keep development and production credentials separate.
- Review Storage bucket visibility and access policies.

These recommendations describe current implementation characteristics and operational safeguards. They do not confirm that every production configuration has been tested.
