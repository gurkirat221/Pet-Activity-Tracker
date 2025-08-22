Pet Activity Tracker

This project is a Full Stack mini-app built with React (Vite) on the frontend and Node.js + Express on the backend. All data is stored in memory (arrays/objects) as required, with no database.

🚀 Run Steps

Start backend server

cd server
npm install
npm start
# runs on http://localhost:4000


Start frontend client

cd client
npm install
npm run dev
# open http://localhost:5173

✨ Features

Log pet activities (walk, meal, medication) with validation.

Today’s summary (walk time, meals, meds) with animated progress ring.

AI chatbot with simple contextual memory.

Reminder banner if no walk logged by 18:00 local time.

Mobile-first, clean responsive UI with pet-friendly colors.

⚖️ Trade-offs

Data resets on server restart since no database is used.

AI chatbot is rule-based (lightweight, avoids external APIs).

Polling is used to refresh summary every few seconds (simple, but not the most efficient).
