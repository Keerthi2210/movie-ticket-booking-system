import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getApiError } from "../services/api";
import { getCurrentUser } from "../services/authService";
import { createBooking } from "../services/bookingService";
import { getMovieById } from "../services/movieService";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [selectedShow, setSelectedShow] = useState(null);
  const [tickets, setTickets] = useState(1);
  const [loadedId, setLoadedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMovieById(id)
      .then((data) => {
        if (active) {
          setMovie(data);
          setSelectedShow(null);
          setTickets(1);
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
    return <><Navbar /><main className="page-container"><p>Loading showtimes...</p></main></>;
  }

  if (error && !movie) {
    return <><Navbar /><main className="page-container"><p className="form-error" role="alert">{error}</p></main></>;
  }

  if (!movie) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <h2>Movie not found.</h2>
          <Link to="/home">Back to movies</Link>
        </div>
      </>
    );
  }

  const total = selectedShow ? selectedShow.price * tickets : 0;
  const maxTickets = selectedShow
    ? Math.min(10, selectedShow.availableSeats ?? 0)
    : 10;

  async function confirmBooking() {
    if (!selectedShow) {
      setError("Please select a show time.");
      return;
    }

    const user = getCurrentUser();
    if (!user?.id) {
      navigate("/login");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await createBooking(user.id, selectedShow.id, tickets);
      navigate("/my-bookings");
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="page-container booking-page">
        <p className="eyebrow">COMPLETE YOUR BOOKING</p>
        <h1>Book your tickets</h1>
        <p className="page-subtitle">
          Select a show time and the number of tickets.
        </p>

        <div className="booking-layout">
          <section className="booking-main">
            <div className="booking-movie">
              <img src={movie.poster} alt={movie.title} />
              <div>
                <h2>{movie.title}</h2>
                <p>{movie.genre}</p>
                <p>{movie.duration} · {movie.language}</p>
              </div>
            </div>

            <div className="booking-section">
              <h3>Select show time</h3>
              {movie.shows.length ? <div className="show-grid">
                {movie.shows.map((show) => (
                  <button
                    key={show.id}
                    disabled={!show.availableSeats}
                    className={`show-option ${
                      selectedShow?.id === show.id ? "selected" : ""
                    }`}
                    onClick={() => {
                      setSelectedShow(show);
                      setTickets(1);
                      setError("");
                    }}
                  >
                    <strong>
                      {new Date(show.time).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </strong>
                    <span>₹{show.price} / ticket</span>
                    <span>{show.availableSeats > 0 ? `${show.availableSeats} seats left` : "Sold out"}</span>
                  </button>
                ))}
              </div> : <p>No showtimes are available for this movie.</p>}
            </div>

            <div className="booking-section">
              <h3>Number of tickets</h3>
              <div className="ticket-counter">
                <button
                  onClick={() => setTickets(Math.max(1, tickets - 1))}
                  disabled={tickets === 1}
                >
                  −
                </button>
                <strong>{tickets}</strong>
                <button
                onClick={() =>
                  setTickets(Math.min(maxTickets, tickets + 1))
                }
                disabled={tickets === maxTickets || !selectedShow}
                >
                  +
                </button>
              </div>
              <p className="muted-text">Up to {maxTickets} tickets can be booked for this show.</p>
            </div>
          </section>

          <aside className="booking-summary">
            <h3>Booking Summary</h3>
            <div className="summary-row">
              <span>Movie</span>
              <strong>{movie.title}</strong>
            </div>
            <div className="summary-row">
              <span>Show time</span>
              <strong>
                {selectedShow
                  ? new Date(selectedShow.time).toLocaleString([], {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })
                  : "Not selected"}
              </strong>
            </div>
            <div className="summary-row">
              <span>Tickets</span>
              <strong>{tickets}</strong>
            </div>
            <div className="summary-row">
              <span>Price per ticket</span>
              <strong>
                {selectedShow ? `₹${selectedShow.price}` : "—"}
              </strong>
            </div>
            <div className="summary-total">
              <span>Total amount</span>
              <strong>₹{total}</strong>
            </div>

            {error && <p className="form-error" role="alert">{error}</p>}
            <button
              className="primary-btn full-width"
              onClick={confirmBooking}
              disabled={!selectedShow || submitting || tickets > (selectedShow?.availableSeats ?? 0)}
            >
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
            <p className="muted-text">
              Demo booking only. Online payment is not included.
            </p>
          </aside>
        </div>
      </main>
    </>
  );
}

export default Booking;