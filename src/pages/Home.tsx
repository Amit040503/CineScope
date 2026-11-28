
import { useEffect, useState } from "react";

import Hero from "../components/home/Hero";
import Container from "../components/common/Container";
import MovieSection from "../components/movie/MovieSection";
import MovieSkeleton from "../components/movie/MovieSkeleton";

import {
  getTrendingMoviesPaginated,
  getPopularMoviesPaginated,
  getTopRatedMoviesPaginated,
} from "../services/movieservices";

import type { Movie } from "../types/movies";

function Home() {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [popularMovies, setPopularMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);

  const [trendingPage, setTrendingPage] = useState(1);
  const [popularPage, setPopularPage] = useState(1);
  const [topRatedPage, setTopRatedPage] = useState(1);

  const [trendingHasMore, setTrendingHasMore] = useState(true);
  const [popularHasMore, setPopularHasMore] = useState(true);
  const [topRatedHasMore, setTopRatedHasMore] = useState(true);

  const [loading, setLoading] = useState(true);
  const [trendingLoading, setTrendingLoading] = useState(false);
  const [popularLoading, setPopularLoading] = useState(false);
  const [topRatedLoading, setTopRatedLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);

        const [trending, popular, topRated] = await Promise.all([
          getTrendingMoviesPaginated(1),
          getPopularMoviesPaginated(1),
          getTopRatedMoviesPaginated(1),
        ]);

        if (!isMounted) return;

        setTrendingMovies(trending.results);
        setPopularMovies(popular.results);
        setTopRatedMovies(topRated.results);

        setTrendingPage(1);
        setPopularPage(1);
        setTopRatedPage(1);

        setTrendingHasMore(trending.page < trending.total_pages);
        setPopularHasMore(popular.page < popular.total_pages);
        setTopRatedHasMore(topRated.page < topRated.total_pages);
      } catch (err) {
        if (!isMounted) return;

        console.error("Movie fetching error:", err);
        setError("Unable to load movies. Please try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchMovies();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const loadTrendingMore = async () => {
    if (trendingLoading || !trendingHasMore) return;

    try {
      setTrendingLoading(true);
      const nextPage = trendingPage + 1;
      const response = await getTrendingMoviesPaginated(nextPage);

      setTrendingMovies((prev) => [...prev, ...response.results]);
      setTrendingPage(nextPage);
      setTrendingHasMore(response.page < response.total_pages);
    } catch (err) {
      console.error("Trending movies error:", err);
    } finally {
      setTrendingLoading(false);
    }
  };

  const loadPopularMore = async () => {
    if (popularLoading || !popularHasMore) return;

    try {
      setPopularLoading(true);
      const nextPage = popularPage + 1;
      const response = await getPopularMoviesPaginated(nextPage);

      setPopularMovies((prev) => [...prev, ...response.results]);
      setPopularPage(nextPage);
      setPopularHasMore(response.page < response.total_pages);
    } catch (err) {
      console.error("Popular movies error:", err);
    } finally {
      setPopularLoading(false);
    }
  };

  const loadTopRatedMore = async () => {
    if (topRatedLoading || !topRatedHasMore) return;

    try {
      setTopRatedLoading(true);
      const nextPage = topRatedPage + 1;
      const response = await getTopRatedMoviesPaginated(nextPage);

      setTopRatedMovies((prev) => [...prev, ...response.results]);
      setTopRatedPage(nextPage);
      setTopRatedHasMore(response.page < response.total_pages);
    } catch (err) {
      console.error("Top rated movies error:", err);
    } finally {
      setTopRatedLoading(false);
    }
  };

  return (
    <main>
      <Hero />

      <Container className="space-y-8 py-10">
        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">
            <p className="text-red-400">{error}</p>

            <button
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-4 rounded-lg bg-primary px-5 py-2 font-semibold text-black"
            >
              Try Again
            </button>
          </div>
        )}

        {loading ? (
          <div className="space-y-12">
            {[1, 2, 3].map((section) => (
              <section key={section}>
                <div className="mb-6 h-7 w-48 animate-pulse rounded bg-surface" />

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <MovieSkeleton key={index} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : !error ? (
          <>
            <MovieSection
              title="Trending This Week"
              movies={trendingMovies}
              onLoadMore={loadTrendingMore}
              hasMore={trendingHasMore}
              loadingMore={trendingLoading}
              viewAllLink="/movies"
            />

            <MovieSection
              title="Popular Movies"
              movies={popularMovies}
              onLoadMore={loadPopularMore}
              hasMore={popularHasMore}
              loadingMore={popularLoading}
              viewAllLink="/movies"
            />

            <MovieSection
              title="Top Rated Movies"
              movies={topRatedMovies}
              onLoadMore={loadTopRatedMore}
              hasMore={topRatedHasMore}
              loadingMore={topRatedLoading}
              viewAllLink="/movies"
            />
          </>
        ) : null}
      </Container>
    </main>
  );
}

export default Home;
