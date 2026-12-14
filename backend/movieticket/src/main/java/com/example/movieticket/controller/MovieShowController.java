
package com.example.movieticket.controller;

import com.example.movieticket.MovieShow;
import com.example.movieticket.repository.MovieShowRepository;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(origins = "*")
public class MovieShowController {

    private final MovieShowRepository showRepository;

    public MovieShowController(MovieShowRepository showRepository) {
        this.showRepository = showRepository;
    }

    @GetMapping
    public List<MovieShow> getAllShows() {
        return showRepository.findAll();
    }
}
