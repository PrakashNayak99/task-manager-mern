# MERN Task Manager

## Tech Stack
- Frontend: React (Vite), Axios
- Backend: Node.js, Express.js
- Database: MongoDB Atlas

## Local Setup

### Backend
```bash
cd backend
npm install


PORT=5000
MONGO_URI=your_mongodb_atlas_uri

cd frontend
npm install


VITE_API_URL=http://localhost:5000/api


API Endpoints
GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

## CodeZero AI Review & Planned Fixes (OpenRouter Free)

## Screenshots

## CodeZero AI Review & Planned Fixes (OpenRouter Free)

## Screenshots

## CodeZero AI Review & Planned Fixes (OpenRouter Free)
- Phase 1 (Backend): ValidationError -> 400, title minlength: 1, updateTask allow-list, :id validation, GET /api/tasks/:id, and JSON 404 handler.
- Phase 2 (Frontend): Env-based API_BASE_URL, AbortController + 10s timeout, status-based error display in App.jsx, and rollback on failed optimistic delete.
- Status: Reviewed and planned in CodeZero; left unapplied on main.

## Screenshots
- Screenshots/ui.png - Task Manager UI
- Screenshots/filter.png - Create / filter flow
- Screenshots/codezero-review.png - CodeZero review / plan output
