# RecallAI

Paste study notes, get back a summary, key points, and a few quiz questions. FastAPI backend calls Groq's `llama-3.1-8b-instant`; Next.js frontend gives you a textarea and a results panel.

![FastAPI](https://img.shields.io/badge/API-FastAPI-009688)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-000000)
![Groq](https://img.shields.io/badge/LLM-Groq%20Llama%203.1-orange)

## Stack

- Backend: FastAPI + Groq (via the OpenAI-compatible endpoint)
- Frontend: Next.js (app router) + Tailwind

## Layout

```text
recall-ai/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    └── app/             # Next.js app router
```

## API

| Method | Endpoint | Body | Returns |
| --- | --- | --- | --- |
| `POST` | `/summarize` | `{ "notes": "..." }` | `{ "response": "..." }` |

The model is asked to produce a short summary, key points, and three quiz questions in one shot.

## Run locally

Backend:

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # paste your Groq key
uvicorn main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend at `http://127.0.0.1:8000`, frontend at `http://localhost:3000`.

## Environment

`backend/.env` (gitignored):

```bash
GROQ_API_KEY=your_groq_key_here
```

Free Groq key: https://console.groq.com.
