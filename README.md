# Alex Portfolio

A personal software developer portfolio built to showcase my background, technical skills, projects, certificates, development journey, and professional interests.

The project includes a public portfolio website and a protected administrative interface for managing portfolio content and visitor messages.

## Project Overview

The public portfolio follows a dark, minimalist, and professional visual direction with blue and purple accents. It is designed to provide a responsive experience across desktop, tablet, and mobile devices.

The application uses Next.js for the frontend, FastAPI for the backend REST API, and Supabase for authentication, database, and file storage.

## Technology Stack

### Frontend
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- React Icons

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

The public homepage presents my developer profile, technical capabilities, selected projects, and professional interests.

**Core sections:**
- Hero — introduction and primary links.
- About — personal background and developer profile.
- Skills — technical skills and technologies.
- Projects — portfolio project showcase.
- Certificates — certifications and achievements.
- Journey — learning and development journey.
- Contact — visitor contact form.

**Additional content sections:**
- Currently Exploring — technologies and topics I am currently exploring.
- Featured Case Study — an in-depth highlight of a selected project.
- GitHub & Collaboration — GitHub profile and collaboration-focused content.
- How I Work — development workflow and working approach.
- Professional Opportunities — professional interests and opportunities.
- What I Do — overview of development services and capabilities.

**Public layout:**
- Responsive navigation and footer.
- Organized single-page homepage.
- Dedicated public section components.
- Consistent styling across the public portfolio.
- Frontend-managed presentation content alongside backend-managed portfolio records.

The Skills, Projects, Certificates, and Journey sections retrieve their content from the backend API.

The Contact form submits visitor information to the backend, where messages are stored in the Supabase database.

Automatic email notifications are not currently implemented.

### Admin Interface

- Administrator login.
- Protected Admin layout.
- Dashboard with portfolio statistics.
- Project management.
- Project image upload and removal.
- Skills management.
- Certificate management.
- Certificate image upload and removal.
- Journey management.
- Visitor Messages management.
- Administrator profile management.
- Profile avatar upload and removal.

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
│   │   │   ├── public/
│   │   │   │   ├── layout/
│   │   │   │   └── sections/
│   │   │   ├── admin/
│   │   │   └── shared/
│   │   ├── features/
│   │   └── lib/
│   ├── docs/
│   ├── public/
│   └── README.md
└── backend/
    ├── app/
    │   ├── core/
    │   ├── dependencies/
    │   └── features/
    ├── docs/
    ├── supabase/
    │   └── migrations/
    └── README.md


## Getting Started

### Prerequisites
- Node.js and npm
- Python 3
- Git
- A Supabase project

### Backend Setup

From the project root:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Configure `backend/.env` using `backend/.env.example`, then start the API:

```bash
uvicorn app.main:app --reload
```

The backend runs at `http://localhost:8000`. Interactive API documentation is available at `http://localhost:8000/docs`.

See [Backend README](backend/README.md) for backend configuration and details.

### Frontend Setup

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

Create `frontend/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

See [Frontend README](frontend/README.md) for frontend setup and details.

## API Overview

The frontend communicates with the backend through the `/api/v1` API.

| Feature | Purpose |
|---|---|
| Projects | Retrieve and manage portfolio projects |
| Skills | Retrieve and manage technical skills |
| Certificates | Retrieve and manage certificates |
| Journey | Retrieve and manage journey entries |
| Contact | Submit and manage visitor messages |
| Profile | Retrieve and update administrator profile |
| Uploads | Manage project, certificate, and avatar images |
| Authentication | Authenticate administrators and protect restricted routes |

Administrative operations require valid authentication and administrator authorization.

## File Storage

Supabase Storage holds portfolio images in these buckets:
- `portfolio-projects`
- `portfolio-certificates`
- `portfolio-avatars`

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

## Environment and Security

- Frontend environment variables belong in `frontend/.env.local`.
- Backend environment variables belong in `backend/.env`.
- Keep `.env` files and credentials out of version control.
- Never expose the Supabase service-role key in frontend code.
- Protected backend operations must enforce administrator authorization.
- The frontend currently stores authentication tokens in browser `sessionStorage`.

## Project Status

| Area | Status |
|---|---|
| Public portfolio and content sections | Implemented |
| Backend-connected public content | Implemented |
| Contact form and message management | Implemented |
| Admin authentication and management interface | Implemented |
| Image uploads for projects, certificates, and avatar | Implemented |
| Production security review | Pending |
| Production deployment | Pending |

## Author

**Alex Gustilo**

Third-Year BSIT Student | Aspiring Software Developer

GitHub: [alexgustilo](https://github.com/alexgustilo)

---

This project is continuously maintained and improved as part of my software development journey.
