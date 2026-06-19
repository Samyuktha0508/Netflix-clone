import React, { useState } from "react";
import Row from "../components/Row";
import Navbar from "../components/Navbar";
import MovieModal from "../components/MovieModal";

function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [search, setSearch] = useState("avengers");

  return (
    <div className="app">
      <Navbar onSearch={setSearch} />

      <Row title="Results" searchTerm={search} onSelect={setSelectedMovie} />
      <Row title="Action" searchTerm="action" onSelect={setSelectedMovie} />
      <Row title="Comedy" searchTerm="comedy" onSelect={setSelectedMovie} />

      <MovieModal movieId={selectedMovie} onClose={() => setSelectedMovie(null)} />
    </div>
  );
}

export default Home;