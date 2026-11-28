
import { Link } from "react-router";
import { Film, Home } from "lucide-react";
import Container from "../components/common/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center py-16">
      <Container className="text-center">

        <div className="mb-6 flex justify-center">
          <Film size={56} className="text-primary" />
        </div>

        <h1 className="text-8xl font-bold tracking-tight text-primary">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-semibold text-white">
          Scene Not Found
        </h2>

        <p className="mx-auto mt-3 max-w-md text-text-secondary">
          Looks like this scene is missing from our collection.
          Let's get you back to discovering movies.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-black transition hover:bg-primary/80"
        >
          <Home size={18} />
          Back to Home
        </Link>

      </Container>
    </main>
  );
}
