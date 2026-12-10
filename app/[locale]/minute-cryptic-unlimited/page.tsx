import UnlimitedGame from "@/components/minute-cryptic-unlimited/UnlimitedGame";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import { getAllPuzzlesForUnlimited } from "@/lib/minute-cryptic-data";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  BookOpen,
  Infinity,
  Library,
  Lightbulb,
  RefreshCw,
  Shuffle,
  Zap,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

const UNLIMITED_FAQ_ITEMS = [
  {
    question: "Is minute cryptic unlimited really free?",
    answer:
      "Yes. Unlimited mode is completely free to play with no paywalls, no sign-ups, and no cap on how many clues you can solve in one sitting.",
  },
  {
    question: "How is unlimited mode different from the daily puzzle?",
    answer:
      "The daily puzzle gives you one new clue each morning. Unlimited mode removes that wait so you can play through the entire published library back to back using the same progressive hint system.",
  },
  {
    question: "Does it track my streak and progress?",
    answer:
      "Yes. Your total solves, current streak, and best streak are stored locally in your browser, and you can reset them whenever you want a fresh run.",
  },
  {
    question: "Will I keep seeing the same clues?",
    answer:
      "No. The picker always serves unsolved puzzles first and only cycles back through older clues once you have finished the full library.",
  },
];

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  return constructMetadata({
    page: "MinuteCrypticUnlimited",
    title:
      "Minute Cryptic Unlimited — Free Unlimited Cryptic Puzzles Online",
    description:
      "Play minute cryptic unlimited for free. Solve unlimited cryptic clues online with progressive hints, full explanations, and progress tracking. No daily limit — practice as many minute cryptic puzzles as you want.",
    keywords: [
      "minute cryptic unlimited",
      "unlimited minute cryptic",
      "minute cryptic unlimited free",
      "minute cryptic unlimited online",
      "minute cryptic crossword unlimited",
      "past minute cryptics unlimited",
      "one minute cryptic unlimited",
      "cryptic minute unlimited",
      "minutecryptic unlimited",
      "minute cryptic puzzles",
      "free cryptic clues online",
    ],
    locale: locale as Locale,
    path: "/minute-cryptic-unlimited",
    esAlternatePath: "/es/ilimitado",
  });
}

export default async function MinuteCrypticUnlimitedPage() {
  const puzzles = await getAllPuzzlesForUnlimited();

  return (
    <div className="w-full">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Minute Cryptic Unlimited",
            url: `${BASE_URL}/minute-cryptic-unlimited`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(UNLIMITED_FAQ_ITEMS)} />

      {/* Hero game section */}
      <section className="w-full bg-[#b8d8fa] pt-10 pb-6 sm:pt-12 sm:pb-8 lg:min-h-[calc(100svh-64px)] lg:pt-16 lg:pb-4">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold text-slate-900 sm:text-5xl">
              Minute Cryptic Unlimited
            </h1>
            <p className="mt-3 text-base text-slate-700 sm:text-lg">
              Solve as many cryptic clues as you want — no daily wait, four
              progressive hints, and instant explanations.
            </p>
          </div>

          <div className="mt-4 flex-1">
            <UnlimitedGame puzzles={puzzles} />
          </div>
        </div>
      </section>

      {/* Section 1: What Is — white bg */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            What Is Minute Cryptic Unlimited?
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Minute cryptic unlimited opens the full published library of
            one-clue cryptic puzzles so you can solve back to back without
            waiting for tomorrow&apos;s release. It keeps the exact format of
            the daily puzzle — one clue, a letter grid, four progressive hints,
            and a full parse after every solve — while removing the one-a-day
            limit.
          </p>

          <h3 className="mt-8 font-heading text-xl font-semibold text-foreground">
            No Daily Limit, Full Published Library
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Once you finish a clue, tap <strong>Next Puzzle</strong> and a fresh
            unsolved entry loads straight away. The pool spans {puzzles.length}{" "}
            published clues across easy, medium, and hard difficulty — mixing
            anagrams, charades, containers, reversals, hidden words, and double
            definitions so you cannot rely on a single habit.
          </p>
        </div>
      </section>

      {/* Section 2: How It Works — grey bg, 3-col cards */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            How Unlimited Mode Works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <Shuffle className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Solve and Move On
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Each round picks a random unsolved clue from the library. Type
                your guess, press <strong>Check</strong>, and hit{" "}
                <strong>Next Puzzle</strong> (or press Enter) to keep your
                session flowing.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <Lightbulb className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Progressive Hints on Demand
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Four staged hints let you nudge yourself forward without
                spoiling the answer: first the definition, then the wordplay
                device, then structure, and finally a letter clue.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <BookOpen className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                Learn From Every Breakdown
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Whether you crack the clue or click <strong>Reveal</strong>, you
                immediately see how the definition and wordplay fit together —
                turning each puzzle into quick pattern training.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Play — white bg, 2-col */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Why Solvers Use Minute Cryptic Unlimited
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Build Pattern Recognition Faster
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                One puzzle a day builds a habit, but seeing five or ten clues
                back to back makes recurring indicator words click much faster.
                Because clues arrive in random order, you have to spot whether
                each one is an anagram, container, charade, or double definition
                cold — just like in a real newspaper grid.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Quick Warm-Up Before Full Crosswords
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Many regular solvers run three or four clues in unlimited mode
                as a warm-up before tackling a full cryptic crossword. Beginners
                use it the same way: solve a handful of clues, read the parse
                after each one, and watch your streak climb across sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: vs Daily — grey bg, comparison cards */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Minute Cryptic Unlimited vs Daily Mode
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-muted-foreground">
            Both modes share the same clue standards, hint levels, and full
            explanations. Use the daily puzzle as your morning anchor and
            unlimited mode whenever you want extra reps.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-primary/30 bg-card p-6">
              <div className="flex items-center gap-3">
                <Infinity className="h-7 w-7 text-primary" />
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Unlimited Mode
                </h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  Solve as many puzzles as you want per session
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  Random unsolved clues from the published library
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  Tracks total solves, current streak, and best streak
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-primary">✓</span>
                  Free in your browser with no account required
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <Zap className="h-7 w-7 text-muted-foreground" />
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Daily Mode
                </h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1">✓</span>
                  One fresh clue published every day
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">✓</span>
                  Same daily puzzle for every solver to compare
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">✓</span>
                  Same 4-level progressive hint flow
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">✓</span>
                  Archived permanently by date for later review
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Tips — white bg, 4-col cards with concrete mini-examples */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Quick Cheat Sheet for the Four Core Clue Types
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Spot the mechanism first and most clues fall apart cleanly. Here is
            what each family looks like in practice:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Anagrams
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Watch for shuffle signals like &ldquo;broken&rdquo;,
                &ldquo;wild&rdquo;, or &ldquo;mixed&rdquo;, then verify the
                fodder matches the letter count exactly (e.g.{" "}
                <em>CARTHORSE</em> → <strong>ORCHESTRA</strong>).
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Charades
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Break the wordplay into short building blocks and join them in
                reading order — such as <strong>CAR</strong> +{" "}
                <strong>GO</strong> → <strong>CARGO</strong>.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Containers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Signals like &ldquo;holding&rdquo;, &ldquo;inside&rdquo;, or
                &ldquo;swallowing&rdquo; tuck one piece inside another (e.g.{" "}
                <strong>L</strong> inside <strong>FEET</strong> →{" "}
                <strong>FLEET</strong>).
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-heading text-base font-semibold text-foreground">
                Double Definitions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Short clues with no indicator word often hide two straight
                meanings side by side — like <em>&ldquo;Brand new herb (4)&rdquo;</em>{" "}
                → <strong>MINT</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Progress — grey bg */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Streaks, Local Progress &amp; Replay
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Your solve count, active streak, and all-time best streak are saved
            directly in your browser — no login required. Solving without
            clicking <strong>Reveal</strong> extends your streak; clicking
            <strong> Reset</strong> clears your solved history whenever you want
            to replay the library from scratch and test how much faster your
            parsing has become.
          </p>
        </div>
      </section>

      {/* Section 7: FAQ — white bg */}
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Minute Cryptic Unlimited FAQ
          </h2>
          <div className="mt-6 space-y-3">
            {UNLIMITED_FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="rounded-lg border border-border/80 bg-background p-3"
              >
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                  {item.question}
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: CTA — blue bg */}
      <section className="bg-[#b8d8fa] py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready for Your Next Clue?
          </h2>
          <p className="mt-4 text-slate-700">
            Jump back to the board above, test your parse before opening a hint,
            and see how long you can keep your winning streak alive.
          </p>
          <a
            href="#top"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowUp className="h-4 w-4" />
            Play Minute Cryptic Unlimited
          </a>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link
              href="/minute-cryptic-today"
              className="inline-flex items-center gap-1 font-medium text-slate-800 underline underline-offset-2 hover:text-slate-900"
            >
              Daily minute cryptic
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/minute-cryptic"
              className="inline-flex items-center gap-1 font-medium text-slate-800 underline underline-offset-2 hover:text-slate-900"
            >
              Minute cryptic archive
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/how-to-play-minute-cryptic"
              className="inline-flex items-center gap-1 font-medium text-slate-800 underline underline-offset-2 hover:text-slate-900"
            >
              How to solve cryptic clues
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
