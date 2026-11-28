
import Container from "../components/common/Container";
import MovieCard from "../components/movie/Moviecard";
import TVShowCard from "../components/tv/TVShowCard";
import { useWatchlist } from "../context/WatchlistContext";

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  return (
    <main className="py-12">
      <Container>
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-white">
            My Watchlist
          </h1>

          <p className="mt-2 text-text-secondary">
            Your saved movies and TV shows.
          </p>
        </div>

        {watchlist.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold text-white">
              Your watchlist is empty
            </h2>

            <p className="mt-2 text-text-secondary">
              Start adding movies and TV shows you want to watch.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {watchlist.map((item) => (
              <div key={`${item.media_type}-${item.id}`}>
                {item.media_type === "movie" ? (
                  <MovieCard movie={item} />
                ) : (
                  <TVShowCard show={item} />
                )}

                <button
                  onClick={() =>
                    removeFromWatchlist(item.id, item.media_type)
                  }
                  className="mt-3 w-full rounded-lg border border-red-500/40 px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500 hover:text-white"
                >
                  Remove from Watchlist
                </button>
              </div>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}
