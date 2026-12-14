import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import movies from "../data/movies";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === Number(id));

  const [selectedShow, setSelectedShow] = useState(null);
  const [tickets, setTickets] = useState(1);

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

  function confirmBooking() {
    if (!selectedShow) {
      alert("Please select a show time.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      navigate("/login");
      return;
    }

    const booking = {
      id: Date.now(),
      movieTitle: movie.title,
      moviePoster: movie.poster,
      showTime: selectedShow.time,
      tickets,
      total,
      date: new Date().toLocaleDateString(),
      email: user.email,
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify([...existingBookings, booking])
    );

    navigate("/my-bookings");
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
              <div className="show-grid">
                {movie.shows.map((show) => (
                  <button
                    key={show.id}
                    className={`show-option ${
                      selectedShow?.id === show.id ? "selected" : ""
                    }`}
                    onClick={() => setSelectedShow(show)}
                  >
                    <strong>{show.time}</strong>
                    <span>₹{show.price} / ticket</span>
                  </button>
                ))}
              </div>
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
                  onClick={() => setTickets(Math.min(10, tickets + 1))}
                  disabled={tickets === 10}
                >
                  +
                </button>
              </div>
              <p className="muted-text">You can book up to 10 tickets.</p>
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
              <strong>{selectedShow?.time || "Not selected"}</strong>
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

            <button
              className="primary-btn full-width"
              onClick={confirmBooking}
              disabled={!selectedShow}
            >
              Confirm Booking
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