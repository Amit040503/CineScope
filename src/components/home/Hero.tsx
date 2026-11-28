
import { Link } from "react-router";
import Container from "../common/Container";

export default function Hero() {
  return (
    <section className="relative flex min-h-[520px] items-center overflow-hidden bg-background">
      <div className="absolute inset-0">
        <img
          src="https://image.tmdb.org/t/p/original/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg"
          alt="Movie background"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-2xl py-20">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Your Movie Universe
          </p>

          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            Discover.
            <br />
            Explore.
            <br />
            <span className="text-primary">Experience.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-text-secondary md:text-lg">
            Explore trending movies, discover hidden gems, and find your next
            favourite movie or TV show with CineScope.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/movies"
              className="rounded-lg bg-primary px-7 py-3 font-semibold text-black transition hover:bg-primary/80"
            >
              Explore Movies
            </Link>

           
          </div>
        </div>
      </Container>
    </section>
  );
}
