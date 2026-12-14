package com.example.movieticket;

import com.example.movieticket.repository.MovieRepository;
import com.example.movieticket.repository.MovieShowRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Component
public class DemoCatalogInitializer implements ApplicationRunner {

    private final MovieRepository movieRepository;
    private final MovieShowRepository showRepository;
    private final boolean enabled;

    public DemoCatalogInitializer(
            MovieRepository movieRepository,
            MovieShowRepository showRepository,
            @Value("${app.demo-data.enabled:true}") boolean enabled) {
        this.movieRepository = movieRepository;
        this.showRepository = showRepository;
        this.enabled = enabled;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (!enabled || movieRepository.count() > 0) {
            return;
        }

        List<Movie> movies = new ArrayList<>();
        movies.add(movie("Dune: Part Two", "Sci-Fi / Adventure", 166, "English",
                "Paul Atreides joins Chani and the Fremen while seeking justice for his family.",
                "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
                LocalDate.of(2024, 3, 1)));
        movies.add(movie("Interstellar", "Sci-Fi / Drama", 169, "English",
                "Explorers travel beyond our galaxy in search of a future for humanity.",
                "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
                LocalDate.of(2014, 11, 7)));
        movies.add(movie("The Batman", "Action / Crime", 176, "English",
                "Batman follows a trail of clues through corruption in Gotham City.",
                "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
                LocalDate.of(2022, 3, 4)));
        movies.add(movie("Avatar: The Way of Water", "Fantasy / Adventure", 192, "English",
                "A family fights to protect their home when an old threat returns.",
                "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
                LocalDate.of(2022, 12, 16)));
        movies.add(movie("Inception", "Sci-Fi / Thriller", 148, "English",
                "A specialist in dream technology is offered a chance to start over.",
                "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
                LocalDate.of(2010, 7, 16)));
        movies.add(movie("Joker", "Drama / Thriller", 122, "English",
                "A struggling comedian faces isolation and a series of difficult choices.",
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
                LocalDate.of(2019, 10, 4)));

        List<Movie> savedMovies = movieRepository.saveAll(movies);
        LocalDate tomorrow = LocalDate.now().plusDays(1);
        List<MovieShow> shows = new ArrayList<>();
        for (Movie movie : savedMovies) {
            shows.add(show(movie, tomorrow.atTime(10, 0), 180));
            shows.add(show(movie, tomorrow.atTime(14, 0), 220));
            shows.add(show(movie, tomorrow.atTime(19, 0), 250));
        }
        showRepository.saveAll(shows);
    }

    private Movie movie(
            String title,
            String genre,
            int duration,
            String language,
            String description,
            String imageUrl,
            LocalDate releaseDate) {
        Movie movie = new Movie();
        movie.setTitle(title);
        movie.setGenre(genre);
        movie.setDuration(duration);
        movie.setLanguage(language);
        movie.setDescription(description);
        movie.setImageUrl(imageUrl);
        movie.setReleaseDate(releaseDate);
        return movie;
    }

    private MovieShow show(Movie movie, LocalDateTime showTime, double price) {
        MovieShow show = new MovieShow();
        show.setMovie(movie);
        show.setShowTime(showTime);
        show.setPrice(price);
        show.setTotalSeats(60);
        show.setAvailableSeats(60);
        return show;
    }
}
