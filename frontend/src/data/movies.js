const movies = [
  {
    id: 1,
    title: "Dune: Part Two",
    genre: "Sci-Fi / Adventure",
    language: "English",
    duration: "2h 46m",
    rating: "8.5",
    releaseDate: "2024",
    description:
      "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
    poster:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600",
    banner:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600",
    shows: [
      { id: 1, time: "10:00 AM", price: 180 },
      { id: 2, time: "1:30 PM", price: 220 },
      { id: 3, time: "6:00 PM", price: 250 },
      { id: 4, time: "9:30 PM", price: 200 },
    ],
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi / Drama",
    language: "English",
    duration: "2h 49m",
    rating: "8.7",
    releaseDate: "2014",
    description:
      "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
    poster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600",
    banner:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1600",
    shows: [
      { id: 1, time: "11:00 AM", price: 180 },
      { id: 2, time: "2:00 PM", price: 220 },
      { id: 3, time: "7:00 PM", price: 250 },
    ],
  },
  {
    id: 3,
    title: "The Batman",
    genre: "Action / Crime",
    language: "English",
    duration: "2h 56m",
    rating: "7.8",
    releaseDate: "2022",
    description:
      "Batman investigates corruption in Gotham City while pursuing a mysterious criminal known as the Riddler.",
    poster:
      "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600",
    banner:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    shows: [
      { id: 1, time: "10:30 AM", price: 160 },
      { id: 2, time: "3:00 PM", price: 200 },
      { id: 3, time: "8:30 PM", price: 230 },
    ],
  },
  {
    id: 4,
    title: "Avatar: The Way of Water",
    genre: "Fantasy / Adventure",
    language: "English",
    duration: "3h 12m",
    rating: "7.6",
    releaseDate: "2022",
    description:
      "Jake Sully and Neytiri fight to protect their family when an old threat returns to Pandora.",
    poster:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
    banner:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600",
    shows: [
      { id: 1, time: "9:00 AM", price: 180 },
      { id: 2, time: "1:00 PM", price: 220 },
      { id: 3, time: "6:30 PM", price: 250 },
    ],
  },
  {
    id: 5,
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    language: "English",
    duration: "2h 28m",
    rating: "8.8",
    releaseDate: "2010",
    description:
      "A skilled thief who steals secrets through dream-sharing technology is offered a chance to have his past erased.",
    poster:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600",
    banner:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    shows: [
      { id: 1, time: "10:00 AM", price: 150 },
      { id: 2, time: "4:00 PM", price: 200 },
      { id: 3, time: "9:00 PM", price: 220 },
    ],
  },
  {
    id: 6,
    title: "Joker",
    genre: "Drama / Thriller",
    language: "English",
    duration: "2h 02m",
    rating: "8.1",
    releaseDate: "2019",
    description:
      "A struggling comedian faces rejection and isolation in Gotham City, setting him on a dark path.",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    banner:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1600",
    shows: [
      { id: 1, time: "11:30 AM", price: 160 },
      { id: 2, time: "5:00 PM", price: 200 },
      { id: 3, time: "9:30 PM", price: 220 },
    ],
  },
];

export default movies;