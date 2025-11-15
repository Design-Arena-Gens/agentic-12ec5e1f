"use client";

import { useState } from 'react';

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onAsk(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setError(null);
    setLoading(true);
    setAnswer(null);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Fehler bei der Anfrage');
      setAnswer(data.answer);
    } catch (err: any) {
      setError(err.message || 'Unbekannter Fehler');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={onAsk} className="inputRow">
        <input
          type="text"
          placeholder="Stelle eine Frage ?ber den Menschen..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button type="submit" disabled={loading}>{loading ? 'Denke?' : 'Fragen'}</button>
      </form>
      {error && <p style={{ color: '#ff8080', marginTop: 12 }}>{error}</p>}
      {answer && (
        <div style={{ marginTop: 16 }}>
          <div className="answer">{answer}</div>
        </div>
      )}
    </div>
  );
}
