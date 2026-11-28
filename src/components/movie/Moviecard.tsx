
import { Star } from "lucide-react";
import type { Movie } from "../../types/movies";
import { getPosterUrl } from "../../utils/image";
import { getGenreNames } from "../../utils/genres";
import { Link } from "react-router";

interface MovieCardProps {
  movie: Movie;
}

export default function Moviecard({ movie }: MovieCardProps) {
  const genres = getGenreNames(movie.genre_ids);

  return (
    <Link to={`/movie/${movie.id}`}>
      <article className="group min-w-0">
        <div className="relative overflow-hidden rounded-xl bg-surface">

          <img
            src={getPosterUrl(movie.poster_path)}
            alt={movie.title}
            loading="lazy"
            className="aspect-2/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Rating */}
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-sm text-white">
            <Star size={13} className="fill-primary text-primary" />
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>

          {/* Glass Information Panel */}
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <div className="rounded-xl border border-white/20 bg-black/55 p-3 shadow-lg backdrop-blur-md">

              {/* Genres */}
              <div className="mb-2 flex flex-wrap gap-1.5">
                {genres.slice(0, 2).map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-medium text-white"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <p className="line-clamp-3 text-xs leading-relaxed text-white/85">
                {movie.overview || "No overview available."}
              </p>

            </div>
          </div>
        </div>

        {/* Movie Information */}
        <div className="mt-3">
          <h3 className="truncate font-semibold text-white transition group-hover:text-primary">
            {movie.title}
          </h3>

          <p className="mt-1 text-sm text-text-secondary">
            {movie.release_date?.slice(0, 4) || "Release date unavailable"}
          </p>
        </div>
      </article>
    </Link>
  );
}
