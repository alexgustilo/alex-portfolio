# Alex Portfolio

A personal full-stack developer portfolio built to showcase my background, technical skills, projects, certificates, and development journey.

The project includes a public portfolio website and a protected administrative interface for managing portfolio content and visitor messages.

## Project Overview

The portfolio follows a clean, minimalist, and professional visual direction with purple and blue accents. It is designed to be responsive across desktop, tablet, and mobile devices.

The application uses Next.js for the frontend, FastAPI for the backend REST API, and Supabase for authentication, database, and file storage.

## Technology Stack

### Frontend

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic

### Database and Services

- Supabase PostgreSQL
- Supabase Authentication
- Supabase Storage

### Deployment

- Fly.io (planned)

## Main Features

### Public Portfolio

- Hero section
- About section
- Technical skills
- Projects showcase
- Certificates
- Development journey
- Contact form
- Responsive navigation and footer

The Skills, Projects, Certificates, and Journey sections retrieve their content from the backend API.

The Contact form submits visitor information to the backend, where messages are stored in the Supabase database.

Automatic email notifications are not currently implemented.

### Admin Interface

- Administrator login
- Protected Admin layout
- Dashboard with portfolio statistics
- Project management
- Project image upload and removal
- Skills management
- Certificate management
- Certificate image upload and removal
- Journey management
- Visitor Messages management
- Administrator profile management
- Profile avatar upload and removal

The Messages interface supports filtering messages, viewing message details, updating message status, and deleting messages.

The Reply by Email action opens the user's default email application. It does not automatically send an email.

## Project Structure

```text
alex-portfolio/
├── README.md
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (public)/
│   │   │   └── admin/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
│   ├── docs/
│   ├── public/
│   └── README.md
└── backend/
    ├── app/
    │   ├── core/
    │   ├── features/
    │   ├── routes/
    │   ├── schemas/
    │   └── services/
    ├── docs/
    ├── supabase/
    │   └── migrations/
    └── README.md
```

The frontend separates public and protected Admin routes. The Dashboard uses a feature-based structure.

The backend organizes most application features into feature modules. The existing Messages implementation remains in its established routes, schemas, and services locations.

## Getting Started

### Prerequisites

- Node.js compatible with the installed Next.js version
- npm
- Python 3
- Git
- Supabase project

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd alex-portfolio
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
```

Configure the backend environment variables using `backend/.env.example` as a reference.

Make sure the Supabase project and required database tables, migrations, and Storage buckets are configured.

Start the API:

```bash
uvicorn app.main:app --reload
```

The local API is available at:

`http://localhost:8000`

API documentation:

`http://localhost:8000/docs`

See the [Backend README](backend/README.md) for complete setup instructions.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

See the [Frontend README](frontend/README.md) for additional details.

## API Integration

The frontend communicates with the backend through REST endpoints.

| Feature | Public API | Admin API |
|---|---|---|
| Projects | List and detail | Create, update, delete |
| Skills | List and detail | Create, update, delete |
| Certificates | List and detail | Create, update, delete |
| Journey | List and detail | Create, update, delete |
| Contact | Submit message | Manage submitted messages |
| Profile | — | View and update profile |
| Uploads | — | Upload and remove images |

Admin endpoints require authentication and administrator authorization.

The backend is responsible for validating access tokens and enforcing permissions. Frontend route protection is not a replacement for backend security.

## File Storage

Supabase Storage is used for uploaded portfolio images.

Current buckets:

- `portfolio-projects`
- `portfolio-certificates`
- `portfolio-avatars`

The backend validates uploaded image files and performs Storage operations.

## Documentation

### Frontend

- [Frontend README](frontend/README.md)
- [Architecture](frontend/docs/ARCHITECTURE.md)
- [Components](frontend/docs/COMPONENTS.md)
- [Admin Guide](frontend/docs/ADMIN.md)
- [Styling Guide](frontend/docs/STYLING.md)
- [Development Guide](frontend/docs/DEVELOPMENT.md)

### Backend

- [Backend README](backend/README.md)
- [Architecture](backend/docs/ARCHITECTURE.md)
- [API Documentation](backend/docs/API.md)
- [Development Guide](backend/docs/DEVELOPMENT.md)
- [Security Documentation](backend/docs/SECURITY.md)

## Environment Variables and Security

Environment variables are configured separately:

- Frontend: `frontend/.env.local`
- Backend: `backend/.env`

Use the respective `.env.example` files as references.

Important security considerations:

- Never commit actual credentials, passwords, or secret keys.
- Never expose the Supabase service-role key in frontend code.
- Keep backend authorization checks enabled for protected operations.
- Review authentication and session handling before production deployment.

The current frontend stores authentication tokens in browser `sessionStorage`. A more secure server-managed session architecture may be considered as a future improvement.

## Development Status

| Area | Status |
|---|---|
| Frontend project setup | Implemented |
| Public portfolio structure | Implemented |
| Public Skills API integration | Implemented |
| Public Projects API integration | Implemented |
| Public Certificates API integration | Implemented |
| Public Journey API integration | Implemented |
| Contact form backend integration | Implemented |
| Admin login and protected layout | Implemented |
| Dashboard statistics | Implemented |
| Project management and image uploads | Implemented |
| Skills management | Implemented |
| Certificate management and image uploads | Implemented |
| Journey management | Implemented |
| Messages management | Implemented |
| Profile management and avatar uploads | Implemented |
| Backend feature organization | In progress |
| Public design enhancement | Planned |
| Animation and interaction improvements | Planned |
| Production security review | Pending |
| Production deployment | Pending |

## Author

**Alex Gustilo**

BSIT Student | Aspiring Full-Stack Developer

GitHub: [alexgustilo](https://github.com/alexgustilo)

---

This project is continuously being improved as part of my full-stack development learning journey.
