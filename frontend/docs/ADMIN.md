# Admin Interface

The Admin interface provides protected pages for managing portfolio content, visitor messages, and administrator profile information.

## Routes

| Route | Functionality |
|---|---|
| `/admin/login` | Administrator login |
| `/admin/dashboard` | Portfolio statistics and administrator overview |
| `/admin/projects` | Project CRUD and image management |
| `/admin/skills` | Skills CRUD |
| `/admin/certificates` | Certificate CRUD and image management |
| `/admin/journey` | Journey entry CRUD |
| `/admin/messages` | Visitor message management |
| `/admin/profile` | Administrator profile and avatar management |

The protected route group is `(protected)`. Its name does not appear in the URL.

## Login and session flow

1. The administrator submits an email and password on `/admin/login`.
2. `loginAdmin` in `src/lib/auth.ts` sends the credentials to `POST /api/v1/auth/login`.
3. The backend authenticates through Supabase Auth and checks the trusted `app_metadata.role`.
4. The frontend stores the returned access and refresh tokens in `sessionStorage`.
5. The protected layout requests `GET /api/v1/auth/me` using the access token.
6. The frontend checks the returned administrator role before displaying protected pages.
7. Missing or rejected sessions are cleared and redirected to `/admin/login`.

The frontend includes authentication helpers for login, refresh, current-user lookup, and logout. The current protected layout does not automatically refresh every expired access token.

## Dashboard data

The Dashboard retrieves information from these endpoints:

| Dashboard value | API request |
|---|---|
| Total Projects | `GET /projects/` |
| Certificates | `GET /certificates/` |
| Technical Skills | `GET /skills/` |
| New Messages | `GET /messages/?status=unread` |
| Administrator profile | `GET /profile/me` |

The Dashboard derives its statistics from the returned records. Requests are handled independently so one failed request does not necessarily prevent the other values from loading.

## Project management

The Projects page supports:

- Listing projects.
- Creating projects.
- Editing project information.
- Deleting projects.
- Managing title, description, technology tags, featured status, links, image URL, and display order.
- Uploading and removing project images.

Project image upload flow:

1. The browser sends the selected file as `multipart/form-data` to `POST /api/v1/uploads/projects`.
2. The backend validates the file.
3. The backend stores the image in the `portfolio-projects` bucket.
4. The backend returns an image URL and Storage path.
5. The project record stores the returned image URL.
6. The frontend can request deletion of an old image through the upload deletion endpoint.

## Skills management

The Skills page supports creating, listing, updating, and deleting skills.

Skill records include:

- Name.
- Category.
- Proficiency.
- Optional icon.
- Display order.

The public Skills section retrieves the published records from `GET /skills/`.

## Certificate management

The Certificates page supports:

- Listing certificates.
- Creating and editing certificate information.
- Deleting certificate records.
- Uploading and removing certificate images.
- Managing title, issuer, issue date, credential URL, description, and display order.

Certificate images use the `portfolio-certificates` Storage bucket.

## Journey management

The Journey page manages the portfolio's timeline entries.

Journey records contain:

- Period.
- Title.
- Description.
- Display order.

The public Journey section retrieves entries through `GET /journey/`. Admin operations use the protected Journey API.

## Messages management

The Messages page provides an administrator interface for visitor contact submissions.

Supported operations:

- List messages.
- Filter by status: unread, read, replied, or archived.
- Open a message to view its details.
- Update message status.
- Delete a message.
- Open a reply draft through the visitor's email address.

The page uses these endpoints:

| Operation | API request |
|---|---|
| List messages | `GET /messages/` |
| Filter messages | `GET /messages/?status=unread` |
| View one message | `GET /messages/{message_id}` |
| Update status | `PATCH /messages/{message_id}` |
| Delete message | `DELETE /messages/{message_id}` |

The Reply by Email action opens the user's default email application using a `mailto:` link. It does not send an email automatically.

## Profile management

The Profile page supports administrator profile information and avatar management.

The profile API provides:

- `GET /profile/me`
- `PATCH /profile/me`

Avatar files use the `portfolio-avatars` Storage bucket and the backend avatar upload/delete endpoints.

## Authorization and security boundaries

- The frontend protected layout improves navigation and user experience.
- FastAPI validates access tokens and enforces administrator authorization.
- The backend checks the trusted `app_metadata.role == "admin"` value.
- Frontend route restrictions are not a replacement for backend authorization.
- Never expose the Supabase service-role key in frontend code.
- Tokens currently live in `sessionStorage`, which is accessible to JavaScript running on the page.

Consider a server-managed HttpOnly cookie architecture as a future production-hardening improvement.

## Verification notes

The application has been developed and manually exercised in the development environment. Individual operations should be re-tested against the target Supabase project before release.

This documentation does not claim that a complete automated frontend integration test suite exists.
