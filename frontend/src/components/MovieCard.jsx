function MovieCard({ movie }) {
  return (
    <article>
      <div>
        <span>{movie.rating}</span>
        <span>{movie.format}</span>
      </div>

      <h3>{movie.title}</h3>

      <p>
        {movie.genre} • {movie.duration} Min
      </p>

      <div>
        {movie.showtimes.length > 0 ? (
          movie.showtimes.map((time) => (
            <button key={time} type="button">
              {time}
            </button>
          ))
        ) : (
          <span>Coming Soon</span>
        )}
      </div>
    </article>
  );
}

export default MovieCard;