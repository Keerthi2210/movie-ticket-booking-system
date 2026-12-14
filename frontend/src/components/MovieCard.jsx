import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.id}`} className="poster-link">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-poster"
          />
        ) : (
          <span className="movie-poster-placeholder">Poster unavailable</span>
        )}

        {movie.rating && <span className="rating">★ {movie.rating}</span>}
      </Link>

      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p>{movie.genre}</p>
        <div className="movie-card-bottom">
          <span>{movie.duration}</span>
          <Link to={`/movie/${movie.id}`} className="text-link">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;