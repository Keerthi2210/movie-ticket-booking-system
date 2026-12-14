
package com.example.movieticket.controller;

import com.example.movieticket.Booking;
import com.example.movieticket.service.BookingService;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    public Booking bookTickets(@RequestParam Long userId,
                               @RequestParam Long showId,
                               @RequestParam Integer tickets) {

        return bookingService.bookTickets(userId, showId, tickets);
    }

    @GetMapping
    public List<Booking> getBookings(@RequestParam Long userId) {
        return bookingService.getBookingsByUser(userId);
    }
}
