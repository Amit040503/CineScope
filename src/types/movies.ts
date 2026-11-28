export interface Movie{
    id:number;
    title:string;
    poster_path:string | null;
    backdrop_path:string | null;
    overview:string;
    release_date:string;
    vote_average:number;
    genre_ids:number[];
}

export interface MovieApiResponse{
    page:number;
    results:Movie[];
    total_pages:number;
}
export interface MovieSectionProps{
    title:string;
    movies:Movie[];
}

export interface MovieGenre{
    id:number,
    name:string,
}

export interface MovieDetails extends Movie{
    genres:MovieGenre[];
    runtime:number | null;
    tagline:string;
    status:string;
    budget:number;
    revenue:number;
    homepage:string;
    imdb_id: string | null;
};


export interface MovieGenre{
    id:number,
    name:string,
}

export interface GenreApiResponse{
    genres:MovieGenre[];
}

export interface TVShow{
    id:number,
    name:string,
    poster_path:string | null,
    backdrop_path:string | null,
    overview:string,
    first_air_date:string,
    vote_average:number,

};

export interface TVShowApiResponse{
    page:number,
    results:TVShow[],
    total_pages:number,
    total_results:number,
}


export interface MovieSectionProps {
  title: string;
  movies: Movie[];
  onLoadMore: () => void;
  hasMore: boolean;
  loadingMore: boolean;
  viewAllLink: string;
}

export interface TVShowDetails extends TVShow {
  genres: MovieGenre[];
  episode_run_time?: number[];
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  tagline: string;
  original_language: string;
  homepage: string;
};
export type WatchlistItem =
  | (Movie & { media_type: "movie" })
  | (TVShow & { media_type: "tv" });