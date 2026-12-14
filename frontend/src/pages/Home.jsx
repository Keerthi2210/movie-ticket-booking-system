import { useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

function Home() {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) =>
    `${movie.title} ${movie.genre}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">NOW SHOWING</span>
            <h1>Stories that deserve the big screen.</h1>
            <p>
              Find your next favourite movie. Choose your show. Book your
              seats.
            </p>
            <a href="#movies" className="primary-btn hero-btn">
              Explore Movies
            </a>
          </div>
        </section>

        <section className="movies-section" id="movies">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR NEXT WATCH</p>
              <h2>Explore Movies</h2>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search movies or genres..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {filteredMovies.length > 0 ? (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <p className="empty-message">
              No movies found. Try another search.
            </p>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 CineBook. Your movie experience starts here.</p>
      </footer>
    </>
  );
}


export default Home;