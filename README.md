# MockMate: Mock Interview Practice App

Pick a job role, answer timed interview questions, and get a score with feedback, model answers and a progress chart.

## Features
- Sign up / log in (passwords hashed, token sessions)
- Premium landing page (hero, how it works, features, about, FAQ) and separate Login and Register pages
- Voice answers (speech to text), difficulty levels, weak topic report with re-practice, and progress stats
- 6 roles (Full Stack, Java, Python, Web, SQL and Databases, HR), 24 questions
- Admin panel: the first account you create becomes admin and can add, edit and delete questions and roles
- 90-second timer per question with progress bar
- Smart scoring: keyword and concept matching, shows covered and missed points
- Model answers, result ring, and score history chart
- Responsive for mobile and desktop, dark mode supported

## Technologies
Node.js, Express, SQLite (better-sqlite3), HTML, CSS, JavaScript

## How to run
1. Install Node.js (LTS) from https://nodejs.org
2. Open a terminal in this folder
3. Run: `npm install`
4. Run: `npm start`
5. Open http://localhost:3000

The database file (`mockmate.db`) is created automatically.

## Project structure
- `server.js`: API and database
- `shared/scoring.js`: question bank and scoring logic
- `public/index.html`: the whole frontend
