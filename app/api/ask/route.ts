import { NextRequest } from 'next/server';
import { answerQuestion } from '@/lib/retriever';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const question = String(body?.question || '').slice(0, 2000);
    if (!question.trim()) {
      return new Response(JSON.stringify({ error: 'Frage fehlt' }), { status: 400 });
    }
    const { answer } = answerQuestion(question);
    return new Response(JSON.stringify({ answer }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message || 'Serverfehler' }), { status: 500 });
  }
}
