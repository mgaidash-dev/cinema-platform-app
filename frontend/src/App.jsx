import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white ">
       <Header selectedCinema="Vienna" />
       <main className="max-w-6xl mx-auto px-6 "></main> 
    </div>
  );
}

export default App;