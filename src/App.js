import React, { useState } from "react";
import "./App.css";
const MovieSearch = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState(null);
  const API_KEY = "4dd35be3";
  const searchMovies = async () => {
    if (!query) return;
    setError(null);
    setSelectedMovie(null);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );
      const data = await res.json();
      if (data.Response === "False") {
        setError(data.Error);
        setMovies([]);
      } else {
        setMovies(data.Search);
      }
    } catch (err) {
      setError("Failed to fetch movies.");
    }
  };
  const fetchMovieDetails = async (id) => {
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
      );
      const data = await res.json();
      setSelectedMovie(data);
    } catch (err) {
      setError("Failed to load movie details.");
    }
  };
  return (
    <div className="app-container">
      <h1>🎬 Movie Search App</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter movie name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchMovies}>Search</button>
      </div>
      {error && <p className="error">{error}</p>}
      {!selectedMovie && movies.length > 0 && (
        <div className="movie-list">
          {movies.map((movie) => (
            <div
              key={movie.imdbID}
              onClick={() => fetchMovieDetails(movie.imdbID)}
              className="movie-card"
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/150"
                }
                alt={movie.Title}
              />
              <h3>{movie.Title}</h3>
              <p>({movie.Year})</p>
            </div>
          ))}
        </div>
      )}
      {selectedMovie && (
        <div className="movie-details">
          <button onClick={() => setSelectedMovie(null)}>🔙 Back</button>
          <h2>{selectedMovie.Title}</h2>
          <img
            src={
              selectedMovie.Poster !== "N/A"
                ? selectedMovie.Poster
                : "https://via.placeholder.com/200"
            }
            alt={selectedMovie.Title}
          />
          <p>
            <b>Year:</b> {selectedMovie.Year}
          </p>
          <p>
            <b>Genre:</b> {selectedMovie.Genre}
          </p>
          <p>
            <b>Actors:</b> {selectedMovie.Actors}
          </p>
          <p>
            <b>Plot:</b> {selectedMovie.Plot}
          </p>
          <p>
            <b>IMDB Rating:</b> {selectedMovie.imdbRating}
          </p>
        </div>
      )}
    </div>
  );
};
export default MovieSearch;

