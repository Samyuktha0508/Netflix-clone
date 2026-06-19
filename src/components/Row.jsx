import React, { useEffect, useState } from "react";
import { fetchMovies } from "../api";

function Row({ title, searchTerm, onSelect }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies(searchTerm).then(setMovies);
  }, [searchTerm]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          movie.Poster !== "N/A" && (
            <img
              key={movie.imdbID}
              src={movie.Poster}
              alt={movie.Title}
              onClick={() => onSelect(movie.imdbID)}
            />
          )
        ))}
      </div>
    </div>
  );
}

export default Row;