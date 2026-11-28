import { useEffect, useState } from 'react'
import type { Movie, MovieGenre } from '../types/movies'
import { getMoviesByGenre, getMoviesGenres } from '../services/movieservices';
import Container from '../components/common/Container';
import Moviecard from '../components/movie/Moviecard';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../components/ui/pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import MovieSkeleton from '../components/movie/MovieSkeleton';

export default function Genres() {
  const [genres, setGenres] = useState<MovieGenre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [page, setPage] = useState(1);
  const [totalpages, setTotalpages] = useState(1);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await getMoviesGenres();
        setGenres(data);

      } catch {
        setError("Unable to load genres. Please refresh the page.");
      }
    };
    fetchGenres();
  }, []);


  useEffect(() => {
    if (selectedGenre === null) {
      setMovies([]);
      setPage(1);
      setTotalpages(1);
      return;
    }

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMoviesByGenre(
          selectedGenre,
          page,
          sortBy
        );

        setMovies(data.results);
        setTotalpages(Math.min(data.total_pages, 500));
      } catch (error) {
        console.error("Failed to fetch movies:", error);
        setError("Unable to load movies. Please try again.");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [selectedGenre, page, sortBy, retryCount]);

  const getVisiblePages = () => {
    const pages: (number | "ellipsis")[] = [];

    const start = Math.max(1, page - 2);
    const end = Math.min(totalpages, page + 2);

    if (start > 1) {
      pages.push(1);

      if (start > 2) {
        pages.push("ellipsis");
      }
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalpages) {
      if (end < totalpages - 1) {
        pages.push("ellipsis");
      }

      pages.push(totalpages);
    }

    return pages;
  };

  return (
    <main className="min-h-screen py-12">
      <Container>
        <div className="mb-10">
          <h1 className="mb-2 text-3xl font-bold text-white">
            Explore Movies
          </h1>

          <p className="text-text-secondary">
            Discover movies based on your favourite categories.
          </p>
        </div>

        {/* Genre selection */}
        <div className="mb-10 flex flex-wrap gap-3">
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => {
                setSelectedGenre(
                  selectedGenre === genre.id ? null : genre.id
                );
                setPage(1);
              }}
              className={`rounded-full border px-5 py-2 transition ${selectedGenre === genre.id
                ? "border-primary bg-primary text-black"
                : "border-border bg-surface text-white hover:border-primary"
                }`}
            >
              {genre.name}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="my-8 text-center">
            <p className="mb-4 text-red-400">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded-md bg-primary px-5 py-2 font-medium text-black hover:opacity-90"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Selected genre content */}
        {selectedGenre === null ? (
          <p className="text-text-secondary">
            Select a genre to explore movies.
          </p>
        ) : (
          <>
            {/* Heading and sorting */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">
                {genres.find(
                  (genre) => genre.id === selectedGenre
                )?.name} Movies
              </h2>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  Sort by
                </span>

                <Select
                  value={sortBy}
                  onValueChange={(value) => {
                    if (!value) return;
                    setSortBy(value);
                    setPage(1);
                  }}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue>
                      {{
                        "popularity.desc": "Popularity",
                        "vote_average.desc": "Highest Rated",
                        "primary_release_date.desc": "Newest First",
                        "revenue.desc": "Highest Revenue",
                      }[sortBy]}
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="popularity.desc">
                      Popularity
                    </SelectItem>
                    <SelectItem value="vote_average.desc">
                      Highest Rated
                    </SelectItem>
                    <SelectItem value="primary_release_date.desc">
                      Newest First
                    </SelectItem>
                    <SelectItem value="revenue.desc">
                      Highest Revenue
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Movie grid */}
            {loading ? (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {Array.from({ length: 10 }).map((_, index) => (
                  <MovieSkeleton key={index} />
                ))}
              </div>
            ) : movies.length > 0 ? (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {movies.map((movie) => (
                  <Moviecard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <p className="text-text-secondary">
                No movies found for this genre.
              </p>
            )}

            {/* Pagination */}
            {!loading && totalpages > 1 && (
              <Pagination className="mt-12">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      onClick={() =>
                        setPage((p) => Math.max(1, p - 1))
                      }
                      className={
                        page === 1
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>

                  {getVisiblePages().map((item, index) => (
                    <PaginationItem key={`${item}-${index}`}>
                      {item === "ellipsis" ? (
                        <PaginationEllipsis />
                      ) : (
                        <PaginationLink
                          isActive={page === item}
                          onClick={() => setPage(item)}
                          className="cursor-pointer"
                        >
                          {item}
                        </PaginationLink>
                      )}
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <PaginationNext
                      onClick={() =>
                        setPage((p) =>
                          Math.min(totalpages, p + 1)
                        )
                      }
                      className={
                        page === totalpages
                          ? "pointer-events-none opacity-40"
                          : "cursor-pointer"
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </>
        )}
      </Container>
    </main>
  );

}
