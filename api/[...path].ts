import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  const token = process.env.TMDB_ACCESS_TOKEN;

  if (!token) {
    return res.status(500).json({ message: "TMDB token is not configured." });
  }

  const path = req.query.path;
  const pathSegments = Array.isArray(path) ? path : path ? [path] : [];

  if (pathSegments[0] !== "tmdb" || pathSegments.length < 2) {
    return res.status(400).json({ message: "TMDB endpoint is missing." });
  }

  const endpoint = pathSegments.slice(1).join("/");

  const query = new URLSearchParams();

  Object.entries(req.query).forEach(([key, value]) => {
    if (key !== "path" && typeof value === "string") {
      query.set(key, value);
    }
  });

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/${endpoint}?${query.toString()}`,
      {
        headers: {
          accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch {
    return res.status(500).json({ message: "Unable to fetch TMDB data." });
  }
}
