
const genreMap: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  14: "Fantasy",
  27: "Horror",
  10749: "Romance",
  878: "Sci-Fi",
  53: "Thriller",
  10751: "Family",
  36: "History",
  9648: "Mystery",
  10752: "War",
  37: "Western",
};

export const getGenreNames = (genreIds?: number[]) => {
  return (genreIds ?? [])
    .map((id) => genreMap[id])
    .filter(Boolean);
};
