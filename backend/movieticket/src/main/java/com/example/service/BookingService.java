
package com.example.movieticket.service;

import com.example.movieticket.Booking;
import com.example.movieticket.MovieShow;
import com.example.movieticket.repository.BookingRepository;
import com.example.movieticket.repository.MovieShowRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final MovieShowRepository showRepository;

    public BookingService(
            BookingRepository bookingRepository,
            MovieShowRepository showRepository) {

        this.bookingRepository = bookingRepository;
        this.showRepository = showRepository;
    }

    @Transactional
    public Booking bookTickets(Long userId, Long showId, Integer tickets) {

        // Check ticket quantity
        if (tickets == null || tickets <= 0) {
            throw new RuntimeException("Enter a valid number of tickets");
        }

        // Find the selected show
        MovieShow show = showRepository.findById(showId)
                .orElseThrow(() ->
                        new RuntimeException("Show not found"));

        // Check available seats
        if (show.getAvailableSeats() < tickets) {
            throw new RuntimeException("Not enough seats available");
        }

        // Calculate total amount
        double total = show.getPrice() * tickets;

        // Reduce available seats
        show.setAvailableSeats(show.getAvailableSeats() - tickets);

        showRepository.save(show);

        // Create booking
        Booking booking = new Booking();

        booking.setUserId(userId);
        booking.setMovieShow(show);
        booking.setNumberOfTickets(tickets);
        booking.setTotalAmount(total);
        booking.setBookingStatus("CONFIRMED");
        booking.setBookingDate(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    public java.util.List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }
}
