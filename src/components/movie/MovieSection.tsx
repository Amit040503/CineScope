
import { Link } from "react-router";
import { Loader2 } from "lucide-react";
import type { MovieSectionProps } from "../../types/movies";
import Moviecard from "./Moviecard";

export default function MovieSection({
  title,
  movies,
  onLoadMore,
  hasMore,
  loadingMore,
  viewAllLink,
}: MovieSectionProps) {
  return (
    <section className="py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          {title}
        </h2>

        <Link
          to={viewAllLink}
          className="text-sm font-medium text-primary transition hover:text-white"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {movies.map((movie) => (
          <Moviecard key={movie.id} movie={movie} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={onLoadMore}
            disabled={loadingMore}
            className="flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-white transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingMore ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Loading...
              </>
            ) : (
              "Load More"
            )}
          </button>
        </div>
      )}
    </section>
  );
}
