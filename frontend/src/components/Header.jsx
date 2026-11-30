
function Header({ selectedCinema = 'Vienna' }) {
  return (
    <header className="bg-zinc-950 text-white border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-white">Cinema Platform</a>

        <nav className="flex gap-6 text-sm">
          <a href="#now-showing" className="text-zinc-300 hover:text-white">Now Showing</a>
          <a href="#coming-soon" className="text-zinc-300 hover:text-white">Coming Soon</a>
          <a href="#cinemas" className="text-zink-300 hover:text-white">Cinemas</a>
        </nav>

        <div className="bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-lg text-sm">
          📍 {selectedCinema}
        </div>
      </div>
    </header>
  );
}

export default Header;


/*
Deine Aufgabe: Style den Header selbst mit Tailwind
Orientiere dich an diesen 4 Zielen (wie bei einer modernen Kino-Seite wie HOYTS):
Äußeres <header>: Dunkler Hintergrund (z. B. bg-zinc-950), weiße Schrift (text-white) und eine dezente Trennlinie unten (border-b border-zinc-800).
Inneres <div> (Container): Maximale Breite begrenzen (max-w-6xl), zentrieren (mx-auto), Innenabstand links/rechts und oben/unten (px-6 py-4) und die drei Elemente sauber nebeneinander ausrichten (flex items-center justify-between).
Logo (<a>) & Navigation (<nav>): Logo fett und in einer Akzentfarbe (z. B. text-xl font-bold text-amber-400); die Nav-Links nebeneinander mit Abstand (flex gap-6 text-sm text-zinc-300) und Hover-Effekt (hover:text-white).
Kino-Anzeige (📍 {selectedCinema}): Wie ein kleiner dunkler Button/Pill mit Rahmen (bg-zinc-900 border border-zinc-700 px-3 py-1.5 rounded-lg text-sm).
Binde Header anschließend in frontend/src/App.jsx ganz oben ein (über deiner Movie-Card).
*/