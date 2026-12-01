import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import { movies } from "./data/movies";

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white ">
       <Header selectedCinema="Vienna" />
       <main className="max-w-6xl mx-auto px-6 ">
          <h1 className="text-2xl font-bold tracking-tight mt-3">Now Showing</h1>
          <p className="mt-2 text-zinc-400">
            Wähle einen Film und deine gewünschte Vorstellungszeit.
          </p>
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((singleMovie)=>{ 
              return <MovieCard key={singleMovie.id} movie={singleMovie}/>
          })}
        </section> 
       </main> 
    </div>
  );
}

export default App;