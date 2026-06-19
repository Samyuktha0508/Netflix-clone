import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../api";

function MovieModal({ movieId, onClose }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (movieId) {
      fetchMovieDetails(movieId).then(setMovie);
    }
  }, [movieId]);

  if (!movie) return null;

  return (
    <div className="modal">
      <div className="modal__content">
        <h1>{movie.Title}</h1>
        <p>{movie.Plot}</p>
        <p>⭐ {movie.imdbRating}</p>

        <a
          href={`https://www.youtube.com/results?search_query=${movie.Title}+trailer`}
          target="_blank"
        >
          ▶ Watch Trailer
        </a>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default MovieModal;