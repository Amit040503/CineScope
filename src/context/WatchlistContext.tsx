
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { WatchlistItem } from "../types/movies";
import { getWatchlist, saveWatchlist } from "../utils/watchlist";

interface WatchlistContextType {
  watchlist: WatchlistItem[];
  addToWatchlist: (item: WatchlistItem) => void;
  removeFromWatchlist: (
    id: number,
    mediaType: "movie" | "tv"
  ) => void;
  isInWatchlist: (
    id: number,
    mediaType: "movie" | "tv"
  ) => boolean;
}

const WatchlistContext = createContext<
  WatchlistContextType | undefined
>(undefined);

export function WatchlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);

  useEffect(() => {
    setWatchlist(getWatchlist());
  }, []);

  const addToWatchlist = (item: WatchlistItem) => {
    setWatchlist((current) => {
      const alreadyExists = current.some(
        (saved) =>
          saved.id === item.id &&
          saved.media_type === item.media_type
      );

      if (alreadyExists) return current;

      const updated = [...current, item];
      saveWatchlist(updated);
      return updated;
    });
  };

  const removeFromWatchlist = (
    id: number,
    mediaType: "movie" | "tv"
  ) => {
    setWatchlist((current) => {
      const updated = current.filter(
        (item) =>
          !(item.id === id && item.media_type === mediaType)
      );

      saveWatchlist(updated);
      return updated;
    });
  };

  const isInWatchlist = (
    id: number,
    mediaType: "movie" | "tv"
  ) => {
    return watchlist.some(
      (item) =>
        item.id === id && item.media_type === mediaType
    );
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);

  if (!context) {
    throw new Error(
      "useWatchlist must be used inside WatchlistProvider"
    );
  }

  return context;
}