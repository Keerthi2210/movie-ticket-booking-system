import api from "./api";

function formatDuration(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return "Duration unavailable";
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return hours ? `${hours}h ${remainder}m` : `${remainder}m`;
}

export async function getMovies() {
  const [moviesResponse, showsResponse] = await Promise.all([
    api.get("/movies"),
    api.get("/shows"),
  ]);
  const shows = showsResponse.data;

  return moviesResponse.data.map((movie) => ({
    ...movie,
    poster: movie.imageUrl || null,
    banner: movie.imageUrl || null,
    rating: movie.rating || null,
    duration: formatDuration(movie.duration),
    releaseDate: movie.releaseDate || "",
    shows: shows
      .filter((show) => show.movie?.id === movie.id)
      .sort((left, right) => left.showTime.localeCompare(right.showTime))
      .map((show) => ({
        ...show,
        time: show.showTime,
      })),
  }));
}

export async function getMovieById(id) {
  const movies = await getMovies();
  return movies.find((movie) => movie.id === Number(id)) || null;
}