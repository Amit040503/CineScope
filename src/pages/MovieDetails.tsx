
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Bookmark } from "lucide-react";

import { getMovieDetails } from "../services/movieservices";
import Container from "../components/common/Container";
import { getBackdropUrl, getPosterUrl } from "../utils/image";
import { useWatchlist } from "../context/WatchlistContext";

import type { MovieDetails } from "../types/movies";

export default function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] = useState<MovieDetails | null>(null);
    const [loading, setLoading] = useState(true);

    // Shared Watchlist Context
    const {
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
    } = useWatchlist();

    // Fetch movie details
    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);

                if (!id) {
                    throw new Error("Movie ID is missing");
                }

                const data = await getMovieDetails(Number(id));
                setMovie(data);

            } catch (error) {
                console.error("Movie details error:", error);
                setMovie(null);

            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    // Loading state
    if (loading) {
        return (
            <Container>
                <p className="py-20 text-center text-text-secondary">
                    Loading movie details...
                </p>
            </Container>
        );
    }

    // Error state
    if (!movie) {
        return (
            <Container>
                <p className="py-20 text-center text-red-400">
                    Movie not found.
                </p>
            </Container>
        );
    }

   // Check whether movie is saved
const isSaved = isInWatchlist(movie.id, "movie");

// Toggle Watchlist
const handleWatchlist = () => {
    if (isSaved) {
        removeFromWatchlist(movie.id, "movie");
    } else {
        addToWatchlist({
            ...movie,
            media_type: "movie",
        });
    }
};

    return (
        <main>
            <div
                className="relative min-h-[500px] bg-cover bg-center"
                style={{
                    backgroundImage: `url(${getBackdropUrl(movie.backdrop_path)})`,
                }}
            >
                <div className="absolute inset-0 bg-black/80" />

                <Container className="relative z-10 flex flex-col gap-8 py-16 md:flex-row">

                    {/* Movie Poster */}
                    <img
                        src={getPosterUrl(movie.poster_path)}
                        alt={movie.title}
                        className="w-64 rounded-xl shadow-2xl"
                    />

                    {/* Movie Information */}
                    <div className="max-w-2xl">

                        <h1 className="text-4xl font-bold text-white">
                            {movie.title}
                        </h1>

                        <p className="mt-3 text-text-secondary">
                            {movie.release_date}
                        </p>

                        <p className="mt-5 text-lg leading-8 text-text-secondary">
                            {movie.overview}
                        </p>

                        <p className="mt-5 text-primary">
                            Rating: {movie.vote_average?.toFixed(1)} / 10
                        </p>

                        {/* Genres */}
                        <div className="mt-5 flex flex-wrap gap-2">
                            {movie.genres.map((genre) => (
                                <span
                                    key={genre.id}
                                    className="rounded-full border border-border px-4 py-2 text-sm text-white"
                                >
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        {/* Watchlist Button */}

                        <button
                            onClick={handleWatchlist}
                            className={`mt-8 flex items-center gap-2 rounded-lg border px-5 py-3 font-medium transition-colors ${isSaved
                                    ? "border-red-500 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                                    : "border-primary bg-primary text-black hover:bg-primary/80"
                                }`}
                        >
                            <Bookmark
                                size={18}
                                fill={isSaved ? "currentColor" : "none"}
                            />

                            {isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
                        </button>


                    </div>
                </Container>
            </div>
        </main>
    );
}
