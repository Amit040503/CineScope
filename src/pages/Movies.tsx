
import { useEffect, useState } from "react";

import Container from "../components/common/Container";
import MovieCard from "../components/movie/Moviecard";
import MovieSkeleton from "../components/movie/MovieSkeleton";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../components/ui/pagination";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

import { getDiscoverMovies } from "../services/movieservices";
import type { Movie } from "../types/movies";

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDiscoverMovies(page, sortBy);

        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages, 500));
      } catch (error) {
        console.error("Movies fetch error:", error);
        setError("Unable to load movies. Please try again.");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [page, sortBy, retryCount]);

  const getVisiblePages = () => {
    const pages: (number | "ellipsis")[] = [];

    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push("ellipsis");
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push("ellipsis");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <main className="min-h-screen py-12">
      <Container>
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            Explore Movies
          </h1>

          <p className="mt-2 text-text-secondary">
            Discover popular movies from around the world.
          </p>
        </div>


        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-text-secondary">
            Browse movies
          </p>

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
                  }[sortBy] ?? "Popularity"}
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


        {error ? (
          <div className="py-16 text-center">
            <p className="mb-4 text-red-400">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="rounded-lg bg-primary px-5 py-2 text-black"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 12 }).map((_, index) => (
              <MovieSkeleton key={index} />
            ))}
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-text-secondary">
            No movies found.
          </p>
        )}

        {!loading && !error && totalPages > 1 && (
          <Pagination className="mt-12">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  className={
                    page === totalPages
                      ? "pointer-events-none opacity-40"
                      : "cursor-pointer"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </Container>
    </main>
  );
}
