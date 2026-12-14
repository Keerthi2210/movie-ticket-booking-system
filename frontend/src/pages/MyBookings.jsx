import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { getApiError } from "../services/api";
import { getCurrentUser } from "../services/authService";
import { getUserBookings } from "../services/bookingService";

function MyBookings() {
  const user = getCurrentUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(Boolean(user?.id));
  const [error, setError] = useState(
    user?.id ? "" : "Please sign in again to view your bookings."
  );

  useEffect(() => {
    let active = true;
    if (!user?.id) {
      return () => {
        active = false;
      };
    }

    getUserBookings(user.id)
      .then((data) => {
        if (active) setBookings(data);
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user?.id]);

  return (
    <>
      <Navbar />

      <main className="page-container">
        <p className="eyebrow">YOUR MOVIE HISTORY</p>
        <h1>My Bookings</h1>
        <p className="page-subtitle">
          All your confirmed movie bookings in one place.
        </p>

        {loading ? (
          <p>Loading your bookings...</p>
        ) : error ? (
          <p className="form-error" role="alert">{error}</p>
        ) : bookings.length === 0 ? (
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
                {booking.movieShow?.movie?.imageUrl && (
                  <img
                    src={booking.movieShow.movie.imageUrl}
                    alt={booking.movieShow.movie.title}
                  />
                )}

                <div className="booking-card-info">
                  <h3>{booking.movieShow?.movie?.title || "Movie"}</h3>
                  <p>
                    Show:{" "}
                    {new Date(booking.movieShow?.showTime).toLocaleString([], {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                  <p>Booking date: {new Date(booking.bookingDate).toLocaleString()}</p>
                  <p>Tickets: {booking.numberOfTickets}</p>
                </div>

                <div className="booking-card-price">
                  <span className="booking-status">{booking.bookingStatus}</span>
                  <strong>₹{booking.totalAmount}</strong>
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