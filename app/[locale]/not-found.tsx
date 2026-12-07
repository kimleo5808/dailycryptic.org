import Link from "next/link";

const QUICK_LINKS = [
  { label: "Today's Minute Cryptic", href: "/minute-cryptic-today" },
  { label: "Wordle Answer Today", href: "/wordle-answer-today" },
  { label: "Connections Hints", href: "/connections-hint-today" },
  { label: "Strands Hints", href: "/strands-hint-today" },
  { label: "LinkedIn Games Answers", href: "/linkedin-games-answers" },
  { label: "Puzzle Blog & Guides", href: "/blog" },
];

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <span className="inline-flex rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        404 · Clue not found
      </span>
      <h1 className="mt-5 font-heading text-4xl font-bold text-foreground sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        The puzzle date or guide you requested does not exist or has moved. Jump
        back to today&apos;s active puzzles below.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          Back to Home
        </Link>
        <Link
          href="/minute-cryptic"
          className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
        >
          Browse Archive
        </Link>
      </div>

      <div className="mt-12 w-full rounded-2xl border border-border bg-card p-6 text-left">
        <h2 className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Popular daily hubs
        </h2>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-lg border border-border/70 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-primary">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
