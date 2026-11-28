
import type { Movie } from "../types/movies";
import type { TVShow } from "../types/movies";

export const adaptTVShowToMovie = (show: TVShow): Movie => {
  return {
    id: show.id,
    title: show.name,
    poster_path: show.poster_path,
    backdrop_path: show.backdrop_path,
    overview: show.overview,
    release_date: show.first_air_date,
    vote_average: show.vote_average,
    genre_ids: [],
  };
};
