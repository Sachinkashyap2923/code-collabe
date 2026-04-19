# CodeCollab

India's student project collaboration platform — connecting college students with the right teammates for hackathons, final-year projects, and side projects based on skills.

## Features

- Smart skill-based team matching
- Post and discover student projects
- Real-time messaging between collaborators
- User profiles with ratings and portfolio showcase
- Protected routes with authentication

## Tech Stack

- React 18 + Vite
- React Router v6
- Bootstrap 5
- Axios
- React Icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Shared/reusable components
├── context/          # React context (AuthContext)
├── data/             # Mock data
├── pages/            # Route-level page components
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Dashboard.jsx
│   ├── Projects.jsx
│   ├── ProjectDetails.jsx
│   ├── CreateProject.jsx
│   ├── Messages.jsx
│   └── Profile.jsx
├── styles/           # Global CSS
└── main.jsx          # App entry point
```

## Routes

| Path | Access | Description |
|------|--------|-------------|
| `/` | Public | Landing page |
| `/login` | Public | Login |
| `/signup` | Public | Sign up |
| `/dashboard` | Protected | User dashboard |
| `/projects` | Protected | Browse projects |
| `/project/:id` | Protected | Project details |
| `/create-project` | Protected | Create a new project |
| `/messages` | Protected | Messaging |
| `/profile` | Protected | User profile |
