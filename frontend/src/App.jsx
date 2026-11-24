function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <article className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-zinc-800 p-6 shadow-xl">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-amber-400/15 text-amber-400 px-3 py-1">
            Now Showing
          </span>
          <span className="text-zinc-400">IMAX • 2D</span>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight">
          Dune: Part Two
        </h1>

        <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
          Sci-Fi • 166 Min • FSK 12
        </p>

        <button
          type="button"
          className="mt-6 w-full rounded-xl bg-amber-400 text-zinc-950 font-semibold py-2.5 text-sm hover:bg-amber-300 transition-colors cursor-pointer"
        >
          View Showtimes
        </button>
      </article>
    </div>
  );
}

export default App;