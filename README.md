
# Candidate Shortlisting System

An AI-powered Candidate Profile Shortlisting System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js) with OpenRouter AI integration for intelligent candidate evaluation and skill matching.

---

## 🚀 Features

- Add Candidate Profiles
- View All Candidates
- Skill Matching System
- AI-Based Candidate Shortlisting
- OpenRouter AI API Integration
- MongoDB Atlas Database
- REST API Architecture
- MERN Stack Full Project
- Responsive Frontend UI
- Backend API Testing with Postman

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- OpenRouter AI API

### Tools & Deployment
- Git & GitHub
- Postman
- MongoDB Atlas
- Render

---

## 📂 Project Structure

```bash
candidate-shortlisting-system
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── utils
│   ├── .env
│   └── server.js
│
└── frontend
    ├── public
    ├── src
    │   ├── components
    │   ├── services
    │   └── App.js
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/RiteshBhaskar/Candidate-shortlisting-system.git
```

---

### 2️⃣ Move Into Project Folder

```bash
cd Candidate-shortlisting-system
```

---

## 🔧 Backend Setup

### Move to Backend Folder

```bash
cd backend
```

### Install Dependencies

```bash
npm install
```

### Create `.env` File

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

### Run Backend Server

```bash
npm run dev
```

Backend will run on:

```txt
http://localhost:5001
```

---

## 💻 Frontend Setup

### Move to Frontend Folder

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Start React App

```bash
npm start
```

Frontend will run on:

```txt
http://localhost:3000
```

---

## 🔗 API Endpoints

### Candidate APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/candidates` | Add candidate |
| GET | `/api/candidates` | Get all candidates |

---

### Match API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/match` | Match candidate skills |

---

### AI API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/shortlist` | AI candidate shortlisting |

---

## 🤖 OpenRouter AI Integration

This project uses OpenRouter AI API for intelligent candidate evaluation and recommendation.

### Generate API Key

Visit:

https://openrouter.ai/

Generate your API key and add it in:

```env
OPENROUTER_API_KEY=your_api_key
```

---

## 🗄️ MongoDB Atlas Setup

1. Create MongoDB Atlas account
2. Create cluster
3. Add database user
4. Whitelist IP address
5. Copy connection string
6. Add to `.env`

---

## 📸 Screenshots

- Candidate Form
- Candidate List
- Skill Matching
- AI Recommendation Panel

---

## 🧪 API Testing

Postman was used for:
- CRUD API testing
- AI API testing
- Match API testing

---

## 🌐 Deployment

### Backend Deployment
- Render

### Database
- MongoDB Atlas

### Source Control
- GitHub

---

## 📚 Learning Outcomes

- MERN Stack Development
- REST API Development
- MongoDB Integration
- AI API Integration
- Deployment on Render
- GitHub Version Control

---

## 👨‍💻 Author

### Ritesh Bhaskar

GitHub:
https://github.com/RiteshBhaskar

---

## 📄 License

This project is created for educational and academic purposes.
