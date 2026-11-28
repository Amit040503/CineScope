
import { Link } from "react-router";
import { Star } from "lucide-react";

import type { TVShow } from "../../types/movies";
import { getPosterUrl } from "../../utils/image";

interface TVShowCardProps {
  show: TVShow;
}

export default function TVShowCard({ show }: TVShowCardProps) {
  const year = show.first_air_date
    ? show.first_air_date.slice(0, 4)
    : "N/A";

  return (
    <Link
      to={`/tv/${show.id}`}
      className="group block overflow-hidden rounded-xl"
    >
      <div className="aspect-[2/3] overflow-hidden rounded-xl bg-surface-secondary">
        <img
          src={getPosterUrl(show.poster_path)}
          alt={show.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="pt-3">
        <h3 className="truncate font-semibold text-white group-hover:text-primary">
          {show.name}
        </h3>

        <div className="mt-2 flex items-center justify-between text-sm text-text-secondary">
          <span>{year}</span>

          <span className="flex items-center gap-1 text-primary">
            <Star size={14} fill="currentColor" />
            {show.vote_average.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
