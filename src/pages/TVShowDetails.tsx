
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Bookmark } from "lucide-react";

import Container from "../components/common/Container";
import { getTVShowDetails } from "../services/movieservices";
import { getBackdropUrl, getPosterUrl } from "../utils/image";
import { useWatchlist } from "../context/WatchlistContext";

import type { TVShowDetails as TVShowDetailsType } from "../types/movies";

export default function TVShowDetails() {
  const { id } = useParams();

  const [show, setShow] = useState<TVShowDetailsType | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  } = useWatchlist();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);

        if (!id) {
          throw new Error("TV show ID is missing");
        }

        const data = await getTVShowDetails(Number(id));
        setShow(data);
      } catch (error) {
        console.error("TV show details error:", error);
        setShow(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <Container>
        <p className="py-20 text-center text-text-secondary">
          Loading TV show details...
        </p>
      </Container>
    );
  }

  if (!show) {
    return (
      <Container>
        <p className="py-20 text-center text-red-400">
          TV show not found.
        </p>
      </Container>
    );
  }

  const isSaved = isInWatchlist(show.id, "tv");

  const handleWatchlist = () => {
    if (isSaved) {
      removeFromWatchlist(show.id, "tv");
    } else {
      addToWatchlist({
        ...show,
        media_type: "tv",
      });
    }
  };

  return (
    <main>
      <div
        className="relative min-h-[500px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${getBackdropUrl(show.backdrop_path)})`,
        }}
      >
        <div className="absolute inset-0 bg-black/80" />

        <Container className="relative z-10 flex flex-col gap-8 py-16 md:flex-row">
          <img
            src={getPosterUrl(show.poster_path)}
            alt={show.name}
            className="w-64 rounded-xl shadow-2xl"
          />

          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold text-white">
              {show.name}
            </h1>

            {show.tagline && (
              <p className="mt-3 italic text-primary">
                {show.tagline}
              </p>
            )}

            <p className="mt-3 text-text-secondary">
              First aired: {show.first_air_date || "N/A"}
            </p>

            <p className="mt-5 leading-8 text-text-secondary">
              {show.overview || "No overview available."}
            </p>

            <p className="mt-5 text-primary">
              Rating: {show.vote_average.toFixed(1)} / 10
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {show.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-border px-4 py-2 text-sm text-white"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-2 text-text-secondary">
              <p>Seasons: {show.number_of_seasons}</p>
              <p>Episodes: {show.number_of_episodes}</p>
              <p>Language: {show.original_language.toUpperCase()}</p>
              <p>Status: {show.status}</p>
              <p>
                Episode runtime:{" "}
                {show.episode_run_time?.length
                  ? `${show.episode_run_time[0]} minutes`
                  : "N/A"}
              </p>
            </div>

            {/* Watchlist Button */}
            <button
              onClick={handleWatchlist}
              className={`mt-8 flex items-center gap-2 rounded-lg border px-5 py-3 font-medium transition-colors ${
                isSaved
                  ? "border-red-500 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                  : "border-primary bg-primary text-black hover:bg-primary/80"
              }`}
            >
              <Bookmark
                size={18}
                fill={isSaved ? "currentColor" : "none"}
              />

              {isSaved
                ? "Remove from Watchlist"
                : "Add to Watchlist"}
            </button>
          </div>
        </Container>
      </div>
    </main>
  );
}
