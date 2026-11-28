
import { useState } from "react";
import { Link, NavLink } from "react-router";
import Container from "../common/Container";
import Logo from "../common/Logo";
import { Bookmark, Menu, Search, X } from "lucide-react";
import { useWatchlist } from "../../context/WatchlistContext";

export default function Navbar() {
  const [isOpen, setOpen] = useState(false);
  const { watchlist } = useWatchlist();

  const watchlistCount = watchlist.length;

  const closeMenu = () => setOpen(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? "text-primary"
        : "text-text-secondary hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <Link to="/" aria-label="CineScope home">
            <Logo size="lg" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/movies" className={navLinkClass}>
              Movies
            </NavLink>

            <NavLink to="/shows" className={navLinkClass}>
              TV Shows
            </NavLink>

            <NavLink to="/genres" className={navLinkClass}>
              Genres
            </NavLink>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <NavLink
              to="/search"
              aria-label="Search movies"
              className={({ isActive }) =>
                `transition-colors ${
                  isActive ? "text-primary" : "text-text-secondary hover:text-primary"
                }`
              }
            >
              <Search size={20} />
            </NavLink>

            <NavLink
              to="/watchlist"
              aria-label="Watchlist"
              className={({ isActive }) =>
                `relative flex items-center transition-colors ${
                  isActive ? "text-primary" : "text-text-secondary hover:text-primary"
                }`
              }
            >
              <Bookmark size={21} />

              {watchlistCount > 0 && (
                <span className="absolute -right-3 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-black">
                  {watchlistCount}
                </span>
              )}
            </NavLink>

            {/* Mobile Menu Button */}
            <button
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              className="text-white md:hidden"
              onClick={() => setOpen(!isOpen)}
            >
              {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="flex flex-col gap-5 border-t border-border py-5 md:hidden">
            {[
              { to: "/", label: "Home", end: true },
              { to: "/movies", label: "Movies" },
              { to: "/shows", label: "TV Shows" },
              { to: "/genres", label: "Genres" },
              { to: "/search", label: "Search" },
              { to: "/watchlist", label: `My Watchlist (${watchlistCount})` },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-text-secondary hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </Container>
    </header>
  );
}
