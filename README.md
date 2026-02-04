# Auth Dashboard - MERN Stack

A full-stack authentication and task management dashboard built using the MERN stack.

---

## 🚀 Features

- User Signup & Login
- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Create, Read, Update, Delete Tasks
- Token-based Authorization
- Auto Redirect on Unauthorized Access
- Clean Modern UI

---

## 🛠 Tech Stack

### Frontend
- React
- React Router
- Fetch API
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

---

## 📂 Project Structure

backend/
├── models/
├── routes/
├── middleware/
├── server.js

frontend/
├── src/
├── api/
├── components/
├── pages/
├── utils/
├── App.jsx

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

git clone <your-repository-link>
cd auth-dashboard

---

### 2️⃣ Backend Setup

cd backend
npm install
npm run dev

Create a `.env` file inside backend folder:

MONGO_URL=your_mongodb_connection_string  
JWT_SECRET=your_secret_key  
PORT=5000

---

### 3️⃣ Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on: http://localhost:5173  
Backend runs on: http://localhost:5000


---

## 🔐 Environment Variables

| Variable    | Description                          |
|------------|--------------------------------------|
| MONGO_URL  | MongoDB connection string            |
| JWT_SECRET | Secret key used to sign JWT tokens   |
| PORT       | Backend server port (default 5000)   |


---

## 🌐 API Endpoints

### Auth Routes

POST /api/v1/auth/signup  
POST /api/v1/auth/login  
GET  /api/v1/auth/me  

### Task Routes (Protected)

GET    /api/v1/tasks  
POST   /api/v1/tasks  
PUT    /api/v1/tasks/:id  
DELETE /api/v1/tasks/:id  


---

## 🎯 Future Improvements

- Task editing UI improvements
- Better state management
- Role-based authentication
- Deployment (Render + Vercel)
- Dark mode support


---

## 👨‍💻 Author

Greesh Sutar  
Full Stack Developer
