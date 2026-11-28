
import type { Movie } from "../types/movies";

export const trendingMovies: Movie[] = [
  {
    id: 1,
    title: "Interstellar",
    poster_path: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "",
    overview: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars.",
    release_date: "2014-11-07",
    vote_average: 8.7,
    genre_ids: [12, 18, 878],
  },
  {
    id: 2,
    title: "Inception",
    poster_path: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop_path: "",
    overview: "A skilled thief enters people's dreams to steal secrets.",
    release_date: "2010-07-16",
    vote_average: 8.4,
    genre_ids: [28, 878, 12],
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster_path: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "",
    overview: "Batman faces a criminal mastermind who plunges Gotham into chaos.",
    release_date: "2008-07-18",
    vote_average: 8.5,
    genre_ids: [28, 80, 18],
  },
  {
    id: 4,
    title: "Dune: Part Two",
    poster_path: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop_path: "",
    overview: "Paul Atreides unites with Chani and the Fremen.",
    release_date: "2024-03-01",
    vote_average: 8.2,
    genre_ids: [878, 12],
  },
  {
    id: 5,
    title: "Oppenheimer",
    poster_path: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    backdrop_path: "",
    overview: "The story of J. Robert Oppenheimer and the development of the atomic bomb.",
    release_date: "2023-07-21",
    vote_average: 8.1,
    genre_ids: [18, 36],
  },
];

export const popularMovies: Movie[] = [
  ...trendingMovies.slice().reverse(),
  ...trendingMovies.slice(0, 2),
];
