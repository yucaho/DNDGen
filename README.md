# D&D Character Generator

A portfolio-ready full-stack D&D character management app with clean onboarding, local-first setup, and email/password authentication as the primary login flow.

## Project Description
D&D Character Generator is a full-stack web application that allows users to register, log in, and manage character records. This version is intentionally structured for recruiter and collaborator readability, with separate backend/frontend apps, environment templates, and clear run instructions.

## Features
- Email/password registration and login
- JWT access token + refresh token authentication
- Character create/list/detail/delete endpoints
- Protected character API routes
- React pages for onboarding and character browsing
- Optional Google SSO environment placeholders (non-blocking, in progress)

## Tech Stack
- Frontend: React, React Router, Axios
- Backend: Node.js, Express, Mongoose, bcryptjs, jsonwebtoken, cors, dotenv, node-cron
- Database: MongoDB

## Screenshots
_Add screenshots here after running the app locally._

## Folder Structure
```text
.
├── backend
│   ├── .env.example
│   ├── package.json
│   └── src
└── frontend
    ├── .env.example
    ├── package.json
    ├── public
    └── src
```

## Prerequisites
- Node.js 18+
- npm 9+
- MongoDB Community Server

## Backend Setup
```powershell
git clone https://github.com/YOUR_USERNAME/dnd-character-generator.git
cd dnd-character-generator
cd backend
npm install
copy .env.example .env
npm start
```

## Frontend Setup
Open a second PowerShell window:

```powershell
cd C:\path\to\dnd-character-generator\frontend
npm install
copy .env.example .env
npm start
```

## Environment Variables
### `backend/.env`
Use `backend/.env.example` as a template:
- `PORT`
- `MONGODB_URI`
- `JWT_SECRET`
- `SESSION_SECRET`
- `GOOGLE_CLIENT_ID` (optional)
- `GOOGLE_CLIENT_SECRET` (optional)
- `GOOGLE_CALLBACK_URL` (optional)

### `frontend/.env`
Use `frontend/.env.example` as a template:
- `REACT_APP_API_URL`
- `REACT_APP_GOOGLE_CLIENT_ID` (optional)

## Run MongoDB Locally
- Install MongoDB Community Server.
- Start MongoDB service before running the backend.
- Default local URI used here: `mongodb://localhost:27017/dnd-character-generator`

## How to Register and Log In
1. Start backend and frontend.
2. Open frontend app in browser.
3. Go to Register and create an account with email/password.
4. Use Login page to sign in with the same credentials.

## How to Test Character Generation/Management
1. Log in.
2. Call `POST /api/character` with `name`, `race`, and `characterClass`.
3. Open Character List page to view saved entries.
4. Open Character Detail page and test deletion.

## Known Limitations
- Character creation UI form is minimal (API-first testing).
- Password reset is a placeholder only.
- Google SSO is intentionally left optional and in progress.

## Future Improvements
- Add a polished character creation form in UI
- Add edit/update character functionality
- Add robust validation and improved UI/UX messaging
- Add integration tests for auth and character APIs

## Suggested GitHub Topics
`react` `nodejs` `express` `mongodb` `mongoose` `jwt-authentication` `full-stack` `dnd` `portfolio-project`

## Author
**Juan L. Torres-Fernandez**  
LJ Tech Solutions

## GitHub Push Commands
```powershell
cd C:\Users\YOUR_USERNAME\dnd-character-generator
git init
git add .
git commit -m "Initial portfolio-ready DnD Character Generator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dnd-character-generator.git
git push -u origin main
```
