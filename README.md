# RecallAI

Web app that takes a chunk of study notes and returns a short summary, key points, and a few quiz questions. FastAPI backend calls Groq's `llama-3.1-8b-instant`; Next.js frontend gives you a textarea and a results panel.

## Stack

- Backend: FastAPI + Groq (via the OpenAI-compatible endpoint)
- Frontend: Next.js (app router) + Tailwind

## Run locally

Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend runs at `http://127.0.0.1:8000`, frontend at `http://localhost:3000`.
