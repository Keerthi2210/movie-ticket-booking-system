import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function MyBookings() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const allBookings = JSON.parse(
    localStorage.getItem("bookings") || "[]"
  );

  const bookings = allBookings.filter(
    (booking) => booking.email === user?.email
  );

  return (
    <>
      <Navbar />

      <main className="page-container">
        <p className="eyebrow">YOUR MOVIE HISTORY</p>
        <h1>My Bookings</h1>
        <p className="page-subtitle">
          All your confirmed movie bookings in one place.
        </p>

        {bookings.length === 0 ? (
          <div className="empty-bookings">
            <div className="empty-icon">🎬</div>
            <h2>No bookings yet</h2>
            <p>Your booked movies will appear here.</p>
            <Link to="/home" className="primary-btn">
              Explore Movies
            </Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <article className="booking-card" key={booking.id}>
                <img src={booking.moviePoster} alt={booking.movieTitle} />

                <div className="booking-card-info">
                  <h3>{booking.movieTitle}</h3>
                  <p>Show: {booking.showTime}</p>
                  <p>Booking date: {booking.date}</p>
                  <p>Tickets: {booking.tickets}</p>
                </div>

                <div className="booking-card-price">
                  <span className="booking-status">Confirmed</span>
                  <strong>₹{booking.total}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default MyBookings;