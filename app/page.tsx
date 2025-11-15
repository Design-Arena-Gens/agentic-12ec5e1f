import Chat from '@/components/Chat';

export default function Page() {
  return (
    <div className="container">
      <div className="card">
        <div className="badge">Menschen-Agent</div>
        <h1 className="title">Frage den Agenten ?ber den Menschen</h1>
        <p className="subtitle">Stelle beliebige Fragen zu Biologie, Psychologie, Verhalten, Kultur, Geschichte, Gesundheit und mehr.</p>
        <Chat />
        <hr />
        <div className="footer">Antworten werden aus einer kuratierten Wissensbasis zusammengetragen. Kein externer KI-Dienst notwendig.</div>
      </div>
    </div>
  );
}
