
import {  Clapperboard, GitBranchIcon } from "lucide-react";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-8 xl:px-10">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <Clapperboard className="text-primary" size={24} />
              <span className="text-xl font-bold text-white">
                Cine<span className="text-primary">Scope</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-text-secondary">
              Discover movies and TV shows, explore stories,
              and find your next favourite watch.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Explore</h3>

            <div className="flex flex-col items-start gap-3 text-sm text-text-secondary">
              <Link to="/" className="transition hover:text-primary">Home</Link>
              <Link to="/movies" className="transition hover:text-primary">Movies</Link>
              <Link to="/shows" className="transition hover:text-primary">TV Shows</Link>
              <Link to="/genres" className="transition hover:text-primary">Genres</Link>
              <Link to="/watchlist" className="transition hover:text-primary">Watchlist</Link>
            </div>
          </div>

          {/* Project */}
          <div>
            <h3 className="mb-4 font-semibold text-white">Project</h3>

            <a
              href="https://github.com/Amit040503"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-primary"
            >
              <GitBranchIcon size={18} />
              GitHub
            </a>

            <p className="mt-4 text-xs leading-5 text-text-secondary">
              Movie data and images provided by TMDB.
              This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-text-secondary">
          © {new Date().getFullYear()} CineScope. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
