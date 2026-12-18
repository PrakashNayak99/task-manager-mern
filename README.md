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
