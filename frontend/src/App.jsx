import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import { movies } from "./data/movies";
import MovieFilters from "./components/movieFilters";

import { useMovieFilters } from "./hooks/useMovieFilters";


function App() {
  const {activeFilter, setActiveFilter, filteredMovies} = useMovieFilters(movies);

  return (
    <div className="min-h-screen bg-zinc-950 text-white ">
      <Header selectedCinema="Vienna" />
      <main className="max-w-6xl mx-auto px-6 ">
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
            return <MovieCard key={singleMovie.id} movie={singleMovie} />;
          })}
        </section>
      </main>
    </div>
  );
}

export default App;
