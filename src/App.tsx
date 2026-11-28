import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Watchlist from "./pages/Watchlist";
import Search from "./pages/Search";
import Genres from "./pages/Genres";
import { WatchlistProvider } from "./context/WatchlistContext";
import NotFound from "./pages/NotFound";
import TvShows from "./pages/TvShows";
import Movies from "./pages/Movies";
import TVShowDetails from "./pages/TVShowDetails";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/common/ScrollToTop";

export function App() {
  return (
    <WatchlistProvider>
      <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/search" element={<Search />} />
        <Route path="/genres" element={<Genres />} />
        <Route path="/shows" element={<TvShows />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv/:id" element={<TVShowDetails />} />


        <Route path="*" element={<NotFound />} />





      </Routes>
      <Footer/>
    </BrowserRouter>
    </WatchlistProvider>
    
  );
}
