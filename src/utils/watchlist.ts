
import type { Movie, WatchlistItem } from "../types/movies";

const STORAGE_KEY = "cinescope-watchlist";

export const getWatchlist = (): WatchlistItem[] => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) return [];

  let items: (Movie | WatchlistItem)[];

  try {
    items = JSON.parse(stored);
  } catch {
    return [];
  }

  if (!Array.isArray(items)) return [];

  // Preserve movies saved by the older version.
  return items.map((item) => ({
    ...item,
    media_type: "media_type" in item ? item.media_type : "movie",
  })) as WatchlistItem[];
};

export const saveWatchlist = (items: WatchlistItem[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};

export const addToWatchlist = (item: WatchlistItem) => {
  const watchlist = getWatchlist();

  const alreadyExists = watchlist.some(
    (saved) =>
      saved.id === item.id &&
      saved.media_type === item.media_type
  );

  if (alreadyExists) return watchlist;

  const updated = [...watchlist, item];
  saveWatchlist(updated);

  return updated;
};

export const removeFromWatchlist = (
  id: number,
  mediaType: "movie" | "tv"
) => {
  const updated = getWatchlist().filter(
    (item) =>
      !(item.id === id && item.media_type === mediaType)
  );

  saveWatchlist(updated);
  return updated;
};
