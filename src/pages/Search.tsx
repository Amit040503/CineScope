import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import Container from "../components/common/Container";
import MovieCard from "../components/movie/Moviecard";
import { searchMovies } from "../services/movieservices";
import type { Movie } from "../types/movies";

export default function Search() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searchedTerm, setSearchedTerm] = useState("");

    const handleSearch = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedQuery = query.trim();

        if (!trimmedQuery) {
            setMovies([]);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const results = await searchMovies(trimmedQuery);
            setMovies(results);
            setSearchedTerm(trimmedQuery);
        } catch {
            setError("Unable to search movies. Please try again.");
            setMovies([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen py-12">
            <Container>
                <h1 className="mb-2 text-3xl font-bold text-white">
                    Search Movies
                </h1>

                <p className="mb-8 text-text-secondary">
                    Find your next favourite movie.
                </p>

                <form
                    onSubmit={handleSearch}
                    className="mb-10 flex gap-3"
                >
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-surface px-4">
                        <SearchIcon size={20} className="text-text-secondary" />

                        <input
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search movies..."
                            className="w-full bg-transparent py-4 text-white outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !query.trim()}
                        className="rounded-xl bg-primary px-6 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Searching..." : "Search"}
                    </button>
                </form>

                {error && (
                    <p className="mb-6 text-red-400">{error}</p>
                )}

                {loading ? (
                    <p className="text-text-secondary">Loading results...</p>
                ) : movies.length > 0 ? (
                    <>
                        <p className="mb-6 text-text-secondary">
                            Search results for "{searchedTerm}"
                        </p>

                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {movies.map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </div>
                    </>
                ) : (
                    <p className="text-text-secondary">
                        {searchedTerm
                            ? "No movies found. Try another title."
                            : "Enter a movie title to get started."}
                    </p>
                )}
            </Container>
        </main>
    );
}