import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import { movies } from "./data/movies";
import MovieFilters from "./components/movieFilters";

import { useMovieFilters } from "./hooks/useMovieFilters";
import { useBookingSelection } from "./hooks/useBookingSelection";


function App() {
  const { activeFilter, setActiveFilter, filteredMovies } = useMovieFilters(movies);
  const { selectedShowtime, selectShowtime, clearShowtime } = useBookingSelection();

  return (
    <div className="min-h-screen bg-zinc-950 text-white ">
      <Header selectedCinema="Vienna" />
      <main className="max-w-6xl mx-auto px-6 ">
        {selectedShowtime && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-zinc-900 border border-amber-400/40 px-5 py-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Ausgewählte Vorstellung
              </span>
              <p className="mt-1 text-base font-semibold text-white">
                {selectedShowtime.movie.title} — {selectedShowtime.time} Uhr (
                {selectedShowtime.movie.format})
              </p>
            </div>

            <button
              type="button"
              onClick={clearShowtime}
              className="rounded-lg bg-zinc-800 px-3.5 py-1.5 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
            >
              Auswahl löschen
            </button>
          </div>
        )}
        <div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight mt-3">
              {activeFilter === "now-showing" && "Now Showing"}
              {activeFilter === "coming-soon" && "Coming Soon"}
              {activeFilter === "all" && "Alle Filme"}
            </h1>
            <p className="mt-2 text-zinc-400">
              {filteredMovies.length} Filme gefunden – wähle einen Film und
              deine gewünschte Vorstellungszeit
            </p>
          </div>
          <MovieFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            totalCount={movies.length}
          />
        </div>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMovies.map((singleMovie) => {
            return (
              <MovieCard
                key={singleMovie.id}
                movie={singleMovie}
                onSelectShowtime={selectShowtime}
              />
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default App;
