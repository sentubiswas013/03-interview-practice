# 03-interview-practice

### What’s included in the ZIP

```
ai-quiz-app/
 ├── frontend/
 │   ├── App.jsx
 │   └── Quiz.jsx
 └── backend/
     ├── server.js
     └── .env.example
```

### How to run the project

#### 1️⃣ Backend (AI + OpenAI)

```bash
cd backend
npm init -y
npm install express cors openai dotenv
cp .env.example .env
# add your OpenAI API key in .env
node server.js
```

#### 2️⃣ Frontend (React)

```bash
cd frontend
npm create vite@latest .
npm install
npm run dev
```

Open browser → `http://localhost:5173`



