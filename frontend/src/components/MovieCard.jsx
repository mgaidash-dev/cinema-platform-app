function MovieCard({ movie,  onSelectShowtime}) {
  return (
    <article className="group flex flex-col justify-between rounded-md bg-zink-900 border border-zink-800 p-3"> 
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
        <span className="rounded-md bg-amber-400/15 text-amber-400 border border-amber-400/30 px-2.5 py-0.5">{movie.rating}</span>
        <span>
            {movie.format}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-bold text-white cursor-pointer group-hover:text-amber-400/80 transition-colors">{movie.title}</h3>

      <p className="mt-1.5 text-sm text-zinc-400">
        {movie.genre} • {movie.duration} Min
      </p>

      <div className="mt-6 pt-4 border-t border-zinc-800/80">
        {movie.showtimes.length > 0 ? (
          <div>
            <span className="block text-xs font-medium uppercase tracking-wider text-zinc-500 mb-2.5">
              Heute im Kino
            </span>
            <div className="flex flex-wrap gap-2">
              {movie.showtimes.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => onSelectShowtime(movie, time)}
                  className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-amber-300 active:scale-95 cursor-pointer"
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-300">
              Coming Soon
            </span>
            <span className="text-xs text-zinc-500">Demnächst verfügbar</span>
          </div>
        )}
      </div>
    </article>
  );
}

export default MovieCard;