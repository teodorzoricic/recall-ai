"use client";

import { useState } from "react";

export default function Home() {

  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  async function summarizeNotes() {

    if (!notes.trim()) return;

    setLoading(true);

    try {

      const res = await fetch(
        "http://127.0.0.1:8000/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            notes: notes,
          }),
        }
      );

      const data = await res.json();

      setResult(data);

    } catch (error) {

      console.log(error);

    }

    setLoading(false);
  }

  return (

    <div className="min-h-screen bg-zinc-950 text-white">

      {/* HEADER */}

      <div className="border-b border-zinc-800 p-6">

        <h1 className="text-4xl font-bold">
          RecallAI
        </h1>

        <p className="text-zinc-400 mt-2">
          AI-powered study notes summarizer
        </p>

      </div>

      {/* MAIN */}

      <div className="max-w-5xl mx-auto p-6">

        {/* INPUT */}

        <div className="border border-zinc-800 rounded-xl p-5 bg-zinc-900">

          <h2 className="text-2xl font-semibold mb-4">
            Paste Your Notes
          </h2>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste lecture notes, study material, or text here..."
            className="w-full h-64 bg-zinc-950 border border-zinc-700 rounded-lg p-4 outline-none"
          />

          <button
            onClick={summarizeNotes}
            className="mt-4 px-5 py-3 bg-white text-black rounded-lg font-medium hover:opacity-80"
          >
            {loading ? "Generating..." : "Generate Summary"}
          </button>

        </div>

       {/* RESULTS */}

{result && (

  <div className="mt-8 border border-zinc-800 rounded-xl p-5 bg-zinc-900">

    <h2 className="text-2xl font-semibold mb-4">
      AI Response
    </h2>

    <div className="whitespace-pre-line text-zinc-300">
      {result.response}
    </div>

  </div>
)}
      </div>

    </div>
  );
}