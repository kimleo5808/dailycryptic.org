"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <span className="inline-flex rounded-full border border-destructive/30 bg-destructive/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-destructive">
        Something went wrong
      </span>
      <h1 className="mt-5 font-heading text-3xl font-bold text-foreground sm:text-4xl">
        Unable to load this puzzle page
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        An unexpected error occurred while rendering this page. Try reloading,
        or head back to the homepage.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
