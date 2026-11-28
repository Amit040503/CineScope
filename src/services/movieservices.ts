import { type  TVShowApiResponse, type GenreApiResponse, type MovieApiResponse, type TVShowDetails, type MovieDetails } from "../types/movies"
import api from "./api"

export const getTrendingMovies = async () => {
    const response = await api.get<MovieApiResponse>(
        "/trending/movie/week"
    );

    return response.data.results;
};

export const getPopularMovies = async () => {
    const response = await api.get<MovieApiResponse>(
        "/movie/popular"
    );

    return response.data.results;
};

export const getTopRatedMovies = async () => {
    const response = await api.get<MovieApiResponse>(
        "/movie/top_rated"
    );

    return response.data.results;
}

export const getMovieDetails = async (movieId: number) => {
    const response = await api.get<MovieDetails>(`/movie/${movieId}`);

    return response.data;
};

export const searchMovies = async (query: string) => {
    const response = await api.get<MovieApiResponse>("/search/movie", {
        params: {
            query,
            page: 1,
            include_adult: false,
        },
    });
    return response.data.results;
};

export const getMoviesGenres = async () => {
    const response = await api.get<GenreApiResponse>(
        "/genre/movie/list"
    );

    return response.data.genres;

};

export const getMoviesByGenre = async (
    genreId: number,
    page: number = 1,
    sortBy: string = "popularity.desc"
) => {
    const response = await api.get<MovieApiResponse>(
        "/discover/movie",
        {
            params: {
                with_genres: genreId,
                sort_by: sortBy,
                page,
                "vote_count.gte": sortBy === "vote_average.desc" ? 100 : 0,
            },
        }
    );

    return response.data;
};

export const getDiscoverMovies = async (
    page:number =1,
    sortBy:string = "popularity.desc"

) =>{
    const response = await  api.get<MovieApiResponse>("/discover/movie",
        {
            params:{
                sort_by:sortBy,
                page,
                include_adult:false,
                "vote_count.gte": sortBy === "vote_average.desc" ? 100 : 0,
            },

        }
    );
    return response.data;
};


export const getDiscoverTVShows = async(
    page:number =1,
    sortBy:string = "popularity.desc",
) => {
    const response = await api.get<TVShowApiResponse>("/discover/tv",{
        params:{
            sort_by:sortBy,
            page,
        },
    });
    return response.data
}

export const getTVShowDetails = async (showId: number) => {
  const response = await api.get<TVShowDetails>(`/tv/${showId}`);
  return response.data;
};


export const getTrendingMoviesPaginated = async (page: number = 1) => {
  const response = await api.get<MovieApiResponse>("/trending/movie/week", {
    params: { page },
  });
  return response.data;
};

export const getPopularMoviesPaginated = async (page: number = 1) => {
  const response = await api.get<MovieApiResponse>("/movie/popular", {
    params: { page },
  });
  return response.data;
};

export const getTopRatedMoviesPaginated = async (page: number = 1) => {
  const response = await api.get<MovieApiResponse>("/movie/top_rated", {
    params: { page },
  });
  return response.data;
};
