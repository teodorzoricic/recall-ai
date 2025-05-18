"use client";

import { useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState("");

  async function summarizeNotes() {
    if (!notes.trim()) return;

    await fetch("http://127.0.0.1:8000/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    });
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">RecallAI</h1>
      <p className="mt-1">AI-powered study notes summarizer</p>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Paste lecture notes here..."
        className="mt-6 w-full h-64 border p-4"
      />

      <button
        onClick={summarizeNotes}
        className="mt-4 px-5 py-3 bg-black text-white"
      >
        Generate Summary
      </button>
    </div>
  );
}
