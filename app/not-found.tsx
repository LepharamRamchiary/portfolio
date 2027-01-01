import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

// The NotFound component is a React functional component that renders a 404 error page. It displays a message indicating that the requested page was not found and provides links to navigate back to the home page or explore projects. The component uses Tailwind CSS classes for styling and includes responsive design elements for different screen sizes.
export default function NotFound() {
  return (
    <main
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 px-6 py-20 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,theme(colors.zinc.50)_75%)] dark:bg-[radial-gradient(circle_at_center,transparent_0,theme(colors.zinc.950)_75%)]" />
      </div>

      <div className="w-full max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-blue-500"
          />
          ERROR 404 · PAGE NOT FOUND
        </p>

        <p
          aria-hidden="true"
          className="mt-8 font-mono text-8xl font-bold tracking-tighter text-zinc-200 sm:text-9xl dark:text-zinc-800"
        >
          404
        </p>

        <h1
          id="not-found-title"
          className="-mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          Looks like you took a wrong turn.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          The page you’re looking for may have moved, been removed, or never
          existed. Let’s get you back on track.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white dark:focus-visible:ring-offset-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-950"
          >
            Explore projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
