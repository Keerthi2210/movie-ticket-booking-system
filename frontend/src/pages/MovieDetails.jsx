import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getApiError } from "../services/api";
import { getMovieById } from "../services/movieService";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loadedId, setLoadedId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMovieById(id)
      .then((data) => {
        if (active) {
          setMovie(data);
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError));
      })
      .finally(() => {
        if (active) setLoadedId(id);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loadedId !== id) {
    return <><Navbar /><div className="page-container"><p>Loading movie...</p></div></>;
  }

  if (error) {
    return <><Navbar /><div className="page-container"><p className="form-error" role="alert">{error}</p></div></>;
  }

  if (!movie) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <h2>Movie not found.</h2>
          <Link to="/home" className="text-link">
            Back to movies
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="details-page">
        <div
          className="details-banner"
          style={movie.banner ? { backgroundImage: `url(${movie.banner})` } : undefined}
        >
          <div className="details-banner-overlay" />
        </div>

        <div className="details-content">
          {movie.poster ? (
            <img src={movie.poster} alt={movie.title} className="details-poster" />
          ) : (
            <div className="details-poster details-poster-placeholder">Poster unavailable</div>
          )}

          <div className="details-info">
            <p className="eyebrow">MOVIE DETAILS</p>
            <h1>{movie.title}</h1>

            <div className="details-meta">
              {movie.rating && <span>★ {movie.rating}</span>}
              <span>{movie.genre}</span>
              <span>{movie.duration}</span>
              <span>{movie.language}</span>
            </div>

            <p className="details-description">{movie.description}</p>

            <Link to={`/booking/${movie.id}`} className="primary-btn">
              Book Tickets
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}

export default MovieDetails;