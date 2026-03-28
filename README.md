# 🎓 FinEdu AI – Student Life Planner

> **AI-powered Study + Finance + Goal planner for Indian college students**
> Stack: React · Node.js · Express · MongoDB · Claude AI (Anthropic)

---

## 🚀 Setup in 5 Minutes

### Prerequisites
| Tool | Version |
|------|---------|
| Node.js | v18 + |
| MongoDB | Local OR [Atlas Free Tier](https://www.mongodb.com/atlas) |
| Anthropic API Key | [console.anthropic.com](https://console.anthropic.com) |

---

### 1 — Backend

```bash
cd backend
npm install
cp .env.example .env          # then edit .env with your keys
npm run dev                   # → http://localhost:5000
```

**Edit `.env`:**
```
ANTHROPIC_API_KEY=sk-ant-...your-key...
MONGO_URI=mongodb://localhost:27017/finedu
JWT_SECRET=any_long_random_string
```

---

### 2 — Frontend

```bash
cd frontend
npm install
npm start                     # → http://localhost:3000
```

The React app proxies `/api/*` requests to `localhost:5000` automatically (set in `package.json`).

---

## 📁 Project Structure

```
finedu-project/
│
├── frontend/                       ← React app
│   ├── public/index.html
│   └── src/
│       ├── App.jsx                 ← Root component, page routing
│       ├── index.js
│       ├── index.css               ← All global styles (CSS variables)
│       ├── components/
│       │   ├── Sidebar.jsx         ← Left navigation
│       │   └── UI.jsx              ← Badge, ProgressBar, Spinner, Typing
│       ├── pages/
│       │   ├── Dashboard.jsx       ← Stats, quick actions, goal progress
│       │   ├── StudyPlanner.jsx    ← AI study timetable generator
│       │   ├── FinancePlanner.jsx  ← Budget & savings planner
│       │   ├── GoalPlanner.jsx     ← Goal roadmap generator
│       │   └── AIChat.jsx          ← Hinglish/English AI chatbot
│       └── utils/
│           ├── api.js              ← Axios calls to backend
│           └── mockData.js         ← Demo data (used when backend offline)
│
├── backend/                        ← Node.js / Express API
│   ├── server.js                   ← Express entry point
│   ├── .env.example
│   ├── package.json
│   ├── services/
│   │   └── aiService.js            ← All Claude AI prompt logic
│   ├── models/
│   │   └── index.js                ← Mongoose: User, Plan, Chat
│   └── routes/
│       ├── study.js                ← POST /api/study/generate
│       ├── finance.js              ← POST /api/finance/generate
│       ├── goal.js                 ← POST /api/goal/generate
│       ├── chat.js                 ← POST /api/chat/message
│       └── user.js                 ← POST /api/user/register|login
│
└── README.md
```

---

## 🔌 API Reference

### Study Plan
```
POST /api/study/generate
{
  "subjects":    ["DBMS", "OS"],
  "examDate":    "2024-12-20",
  "hoursPerDay": 6
}
```

### Finance Plan
```
POST /api/finance/generate
{
  "income":     3000,
  "expenses":   { "food": 900, "transport": 300 },
  "savingGoal": 10000
}
```

### Goal Roadmap
```
POST /api/goal/generate
{
  "goalName":     "Buy Laptop",
  "targetAmount": 50000,
  "months":       6,
  "income":       3000
}
```

### AI Chat
```
POST /api/chat/message
{
  "messages": [
    { "role": "user", "content": "5 din mein syllabus kaise cover karu?" }
  ]
}
```

---

## 🤖 AI Architecture

All AI calls go through `backend/services/aiService.js` using **Claude claude-opus-4-5**.

| Feature | Prompt Strategy | Output Format |
|---------|----------------|---------------|
| Study Plan | Academic coach + JSON schema | Day-wise timetable |
| Finance Plan | Financial advisor + Indian context | Budget breakdown |
| Goal Plan | Goal coach + milestone structure | Month-by-month roadmap |
| Chat | Hinglish-aware assistant + user context | Conversational reply |

---

## 🎥 Demo Script (3 minutes)

| Time | Action |
|------|--------|
| 0:00 | Open Dashboard → show stats & hero |
| 0:30 | Study Planner → add DBMS + OS → set exam date → Generate |
| 1:00 | Show AI timetable, day tabs, tips |
| 1:30 | Money Planner → ₹3000 income → Generate |
| 2:00 | Show budget breakdown + savings target |
| 2:20 | Goal Planner → "Laptop ₹50,000 in 6 months" → Generate |
| 2:40 | AI Chat → "5 din mein syllabus kaise cover karu?" |
| 3:00 | Wrap up with impact stats |

---

## 📊 Impact

| Metric | Before | After |
|--------|--------|-------|
| Study plan creation | 60 min manual | 2 min AI |
| Financial advisor cost | ₹25,000/year | ₹0 |
| Goal clarity | 0% structured | Full roadmap |
| AI response time | — | < 3 seconds |

---

*Built with ❤️ for Indian Students 🇮🇳*
