import { Link } from "react-router-dom";

function MovieCard({ movie, favorites, toggleFavorite }) {
  const isFavorite = favorites.some(
    (fav) => fav.imdbID === movie.imdbID
  );

  return (
    <div className="card">
      <img src={movie.Poster} alt={movie.Title} />

      <h3>{movie.Title}</h3>

      <p>📅 {movie.Year}</p>

      <button onClick={() => toggleFavorite(movie)}>
        {isFavorite ? "💔 Remove" : "❤️ Favorite"}
      </button>

      <Link to={`/movie/${movie.imdbID}`}>
        Details
      </Link>
    </div>
  );
}

export default MovieCard;