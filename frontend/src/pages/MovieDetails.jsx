import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import movies from "../data/movies";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((item) => item.id === Number(id));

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
          style={{ backgroundImage: `url(${movie.banner})` }}
        >
          <div className="details-banner-overlay" />
        </div>

        <div className="details-content">
          <img src={movie.poster} alt={movie.title} className="details-poster" />

          <div className="details-info">
            <p className="eyebrow">MOVIE DETAILS</p>
            <h1>{movie.title}</h1>

            <div className="details-meta">
              <span>★ {movie.rating}</span>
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