# Feedback Survey System

A full-stack **Feedback Survey System** built using **React (Vite)** for the frontend and **Node.js + Express + MongoDB** for the backend.
This application allows users to submit feedback and stores it securely in a MongoDB database.

---

## 🚀 Features

* User-friendly feedback submission form
* RESTful API for feedback management
* MongoDB database integration
* Clean project structure (MVC pattern in backend)
* Frontend built with Vite for fast development
* Axios used for API communication
* Environment variable support using dotenv

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* JavaScript
* Axios
* HTML & CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* dotenv
* CORS

---

## 📁 Project Structure

```
feedback-survey-system/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── feedbackController.js
│   ├── models/
│   │   └── Feedback.js
│   ├── routes/
│   │   └── feedbackRoutes.js
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/feedback-survey-system.git
cd feedback-survey-system
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

#### Create `.env` file in `backend/`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/feedbackDB
```

#### Start Backend Server

```bash
npm start
```

Server will run on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint        | Description      |
| ------ | --------------- | ---------------- |
| POST   | `/api/feedback` | Submit feedback  |
| GET    | `/api/feedback` | Get all feedback |

---

## 🧠 How It Works

1. User submits feedback from the React frontend
2. Axios sends data to Express backend
3. Backend validates and saves data in MongoDB
4. Response is sent back to frontend

---

## 📌 Future Enhancements

* Authentication (Admin login)
* Feedback analytics dashboard
* Edit/Delete feedback
* Form validation & error handling
* Deployment (Vercel + Render)

---

## 👨‍💻 Author

**Durgarao Boni**
Full-Stack Developer (MERN)

---

## 📜 License

This project is licensed under the **MIT License**.
