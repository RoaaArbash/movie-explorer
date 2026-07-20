import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  async function loadMovies(search = "Batman") {
    setLoading(true);

    const data = await searchMovies(search);

    setMovies(data);

    setLoading(false);
  }

  useEffect(() => {
    loadMovies();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function toggleFavorite(movie) {
    const exists = favorites.find(
      (fav) => fav.imdbID === movie.imdbID
    );

    if (exists) {
      setFavorites(
        favorites.filter(
          (fav) => fav.imdbID !== movie.imdbID
        )
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  return (
    <div className="home">
      <SearchBar onSearch={loadMovies} />

      {loading ? (
       <h2 className="loading">Loading...</h2>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;