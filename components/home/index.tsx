import MinuteCrypticHeroGame from "@/components/home/MinuteCrypticHeroGame";
import {
  getLatestMinuteCryptic,
  getRecentMinuteCryptics,
} from "@/lib/minute-cryptic-data";
import dayjs from "dayjs";
import Image from "next/image";
import Link from "next/link";

const QUICK_LINKS = [
  {
    title: "Today's clue",
    description: "Solve the latest minute cryptic clue with hints and instant answer check.",
    href: "/minute-cryptic-today",
    cta: "Play minute cryptic today",
  },
  {
    title: "Minute cryptic archive",
    description: "Practice with past daily cryptic clues — free, online, with full explanations.",
    href: "/minute-cryptic",
    cta: "Browse the minute cryptic archive",
  },
  {
    title: "Minute cryptic unlimited",
    description: "Play unlimited cryptic puzzles with no daily cap — solve one after another at your own pace.",
    href: "/minute-cryptic-unlimited",
    cta: "Play minute cryptic unlimited",
  },
  {
    title: "How to solve cryptic clues",
    description: "Learn indicators, fodder, definition, and containers for daily cryptic solving.",
    href: "/how-to-play-minute-cryptic",
    cta: "Read the solving guide",
  },
  {
    title: "Beginner guide",
    description: "Start here if you are new to cryptic clues and want a simple learning path.",
    href: "/cryptic-crossword-for-beginners",
    cta: "Read the beginner guide",
  },
  {
    title: "Clue types",
    description: "Compare anagram, charade, container, and double definition clues in one place.",
    href: "/cryptic-clue-types",
    cta: "Explore clue types",
  },
  {
    title: "FAQ",
    description: "Quick answers about hints, checking, and puzzle rules.",
    href: "/minute-cryptic-faq",
    cta: "View FAQ",
  },
];

const MORE_PUZZLE_HUBS = [
  {
    title: "NYT Daily Hints & Answers",
    description: "Spoiler-free graded hints and full solutions updated every morning.",
    links: [
      { label: "Wordle Answer Today", href: "/wordle-answer-today" },
      { label: "Connections Hints", href: "/connections-hint-today" },
      { label: "Strands Hints", href: "/strands-hint-today" },
      { label: "Spelling Bee Answers", href: "/spelling-bee-answers-today" },
      { label: "Pips Answers", href: "/pips-answers-today" },
      { label: "Letter Boxed Answers", href: "/letter-boxed-answers-today" },
    ],
  },
  {
    title: "LinkedIn Games Answers",
    description: "Daily boards, step-by-step hints, and solved archives.",
    links: [
      { label: "All LinkedIn Answers", href: "/linkedin-games-answers" },
      { label: "Queens Answer", href: "/linkedin-queens-answer" },
      { label: "Zip Answer", href: "/linkedin-zip-answer" },
      { label: "Tango Answer", href: "/linkedin-tango-answer" },
      { label: "Pinpoint Answer", href: "/linkedin-pinpoint-answer" },
      { label: "Crossclimb Answer", href: "/linkedin-crossclimb-answer" },
    ],
  },
  {
    title: "Play Online, Solvers & Guides",
    description: "Free browser games, word lists, anagram tools, and puzzle strategy posts.",
    links: [
      { label: "Wordle Unlimited", href: "/wordle-unlimited" },
      { label: "Play Quordle", href: "/quordle" },
      { label: "Play Connections", href: "/connections-game" },
      { label: "Play Strands", href: "/strands-game" },
      { label: "Wordle Solver", href: "/wordle-solver" },
      { label: "5-Letter Words", href: "/5-letter-words" },
      { label: "Anagram Solver", href: "/anagram-solver" },
      { label: "Puzzle Blog & Guides", href: "/blog" },
    ],
  },
];

export default async function HomeComponent() {
  const latestPuzzle = await getLatestMinuteCryptic();
  const recentClues = await getRecentMinuteCryptics(7);

  if (!latestPuzzle) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          Minute Cryptic Today
        </h1>
        <p className="mt-4 text-muted-foreground">
          Today&apos;s clue is not available yet. Please check back soon.
        </p>
      </div>
    );
  }

  const dateLabel = dayjs(latestPuzzle.printDate).format("dddd, MMMM D, YYYY");

  return (
    <div className="w-full">
      <section className="w-full bg-[#b8d8fa] py-6 sm:py-8 lg:min-h-[calc(100svh-64px)] lg:py-4">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-bold text-slate-900 sm:text-5xl">
              Minute Cryptic Today
            </h1>
            <p className="mt-3 text-base text-slate-700 sm:text-lg sm:whitespace-nowrap">
              One minute cryptic a day — your daily cryptic crossword, with optional hints.
            </p>
          </div>

          <div className="mt-4 flex-1">
          <MinuteCrypticHeroGame
            clue={latestPuzzle.clue}
            answer={latestPuzzle.answer}
            dateLabel={dateLabel}
            printDate={latestPuzzle.printDate}
            hints={latestPuzzle.hintLevels}
          />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto grid w-full max-w-5xl gap-4 px-4 md:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <h2 className="font-heading text-lg font-bold text-foreground">
                {link.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                {link.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-primary">
                {link.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                More daily puzzle hints, games &amp; tools
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Jump straight to today&apos;s NYT and LinkedIn answer hubs, playable word games, or strategy articles.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Read all blog guides →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {MORE_PUZZLE_HUBS.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <h3 className="font-heading text-base font-bold text-foreground">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        prefetch={false}
                        className="inline-flex items-center gap-1 font-medium text-primary transition hover:underline"
                      >
                        {item.label}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              Learn cryptic clue structure before you grind more puzzles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Daily play builds habit, but clear pattern recognition builds
              speed. If you are still learning how definition, wordplay, and
              clue type fit together, start with the beginner guide and clue
              type library before moving into larger archive sessions.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <Link
                href="/cryptic-crossword-for-beginners"
                className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
              >
                <h3 className="text-sm font-bold text-foreground">
                  Cryptic crossword for beginners
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Learn the basic solving workflow and the best clue types to
                  start with.
                </p>
              </Link>
              <Link
                href="/cryptic-clue-types"
                className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
              >
                <h3 className="text-sm font-bold text-foreground">
                  Cryptic clue types
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Compare anagram, charade, container, and double definition
                  clues.
                </p>
              </Link>
              <Link
                href="/minute-cryptic/easy"
                className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
              >
                <h3 className="text-sm font-bold text-foreground">
                  Easy cryptic clues
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Use beginner-friendly practice sets once the solving method is
                  clear.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-card p-5">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Last 7 minute cryptics from our daily cryptic archive
            </h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {recentClues.map((puzzle) => (
                <div
                  key={puzzle.id}
                  className="rounded-lg border border-border/80 bg-background px-3 py-2"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {dayjs(puzzle.printDate).format("MMM D, YYYY")}
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    #{puzzle.id} - {puzzle.clueType}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <Image
            src="/daily-cryptic-hero.webp"
            alt="A cryptic crossword clue card on a desk with scattered letter tiles and a lightbulb, illustrating the daily cryptic solving experience"
            width={1680}
            height={720}
            className="w-full rounded-2xl"
            priority={false}
          />
        </div>
      </section>

      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            How a Daily Cryptic Clue Works
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A minute cryptic gives you a single cryptic crossword clue to crack
            in one short sitting. Every daily cryptic splits cleanly into two
            halves that point to the same answer: a straight{" "}
            <strong>definition</strong> (almost always at the start or end) and
            a <strong>wordplay</strong> instruction that builds the exact
            letters. The number in parentheses tells you the answer length.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Read today&apos;s daily cryptic above once for its surface sentence,
            then forget the story and look for the split. If you get stuck,
            open one progressive hint at a time rather than jumping straight to
            the reveal.
          </p>

          <h2 className="mt-10 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Four Classic Clue Types With Worked Examples
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Most puzzles in our daily cryptic library rely on a small core of
            mechanisms. Seeing real clues pulled apart is the quickest way to
            spot them on your own:
          </p>

          <div className="mt-5 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-semibold">Clue Type</th>
                  <th className="px-4 py-3 font-semibold">Example Clue</th>
                  <th className="px-4 py-3 font-semibold">How It Parses</th>
                  <th className="px-4 py-3 font-semibold">Answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-muted-foreground">
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Anagram
                  </td>
                  <td className="px-4 py-3">
                    Players from carthorse running loose (9)
                  </td>
                  <td className="px-4 py-3">
                    Definition: <em>Players</em>. &ldquo;Running loose&rdquo;
                    anagrams <strong>CARTHORSE</strong>.
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-primary">
                    ORCHESTRA
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Container
                  </td>
                  <td className="px-4 py-3">
                    Swift learner held by feet (5)
                  </td>
                  <td className="px-4 py-3">
                    Definition: <em>Swift</em>. <strong>L</strong> (learner)
                    inside <strong>FEET</strong> → F-L-EET.
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-primary">
                    FLEET
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Charade
                  </td>
                  <td className="px-4 py-3">
                    Freight vehicle leaves in order (5)
                  </td>
                  <td className="px-4 py-3">
                    Definition: <em>Freight</em>. <strong>CAR</strong> (vehicle)
                    + <strong>GO</strong> (leaves) joined in reading order.
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-primary">
                    CARGO
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Double Definition
                  </td>
                  <td className="px-4 py-3">Brand new herb (4)</td>
                  <td className="px-4 py-3">
                    Two straight meanings side by side: <em>brand new</em>{" "}
                    (mint condition) and <em>herb</em>.
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-primary">
                    MINT
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-10 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Common Indicator Words to Watch For
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Indicators are the verbs and adjectives that tell you what to do
            with the neighbouring letters. Keep these common signals handy when
            tackling a daily cryptic:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-heading text-sm font-bold text-foreground">
                Anagram signals
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                broken, tangled, wild, running loose, drunk, mixed, reformed,
                out of order
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-heading text-sm font-bold text-foreground">
                Container signals
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                holding, swallowing, inside, around, gripping, wearing,
                capturing
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-heading text-sm font-bold text-foreground">
                Hidden-word signals
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                some of, part of, buried in, concealed by, seen within, held by
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-heading text-sm font-bold text-foreground">
                Reversal &amp; deletion signals
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                back, returned, reflected, retreating (reversal); headless,
                short, losing, stripped (deletion)
              </p>
            </div>
          </div>

          <h2 className="mt-10 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Three-Step Solving Routine
          </h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">
                1. Test both ends for the definition.
              </strong>{" "}
              In almost every cryptic clue, the definition sits at the
              very beginning or the very end — never buried in the middle.
            </li>
            <li>
              <strong className="text-foreground">
                2. Count the fodder letters.
              </strong>{" "}
              If an indicator hints at an anagram or hidden word, check whether
              the adjacent letters match the enumeration before guessing.
            </li>
            <li>
              <strong className="text-foreground">
                3. Prove both halves before submitting.
              </strong>{" "}
              A fair clue never leaves spare letters behind. If your guess fits
              the meaning but not the wordplay, try another angle or open one
              hint.
            </li>
          </ol>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Ready to keep going after today&apos;s solve? Jump into{" "}
            <Link
              href="/minute-cryptic-today"
              className="font-semibold text-primary hover:text-primary/80"
            >
              Minute Cryptic Today
            </Link>{" "}
            for the full breakdown, browse past dates in the{" "}
            <Link
              href="/minute-cryptic"
              className="font-semibold text-primary hover:text-primary/80"
            >
              Minute Cryptic Archive
            </Link>
            , or practice non-stop in{" "}
            <Link
              href="/minute-cryptic-unlimited"
              className="font-semibold text-primary hover:text-primary/80"
            >
              Minute Cryptic Unlimited
            </Link>
            . Beginners can also review our{" "}
            <Link
              href="/how-to-play-minute-cryptic"
              className="font-semibold text-primary hover:text-primary/80"
            >
              solving guide
            </Link>{" "}
            and{" "}
            <Link
              href="/cryptic-indicators"
              className="font-semibold text-primary hover:text-primary/80"
            >
              indicator list
            </Link>
            .
          </p>

          <h2 className="mt-12 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Frequently Asked Questions About Minute Cryptic
          </h2>
          <div className="mt-6 space-y-3">
            <details className="rounded-xl border border-border bg-card p-4 transition open:bg-primary/5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                Is minute cryptic free to play here?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Yes. Today&apos;s daily cryptic, the full archive, and unlimited
                practice mode are all free with no sign-up or paywall.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-4 transition open:bg-primary/5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                How do the progressive hints work?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Every puzzle has four hint levels, moving from broad direction
                (where the definition sits) to mechanism, structure, and a
                starting-letter nudge. You reveal one level at a time.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-4 transition open:bg-primary/5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                What does &ldquo;par&rdquo; mean on the puzzle board?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Par tracks how many hint steps you have used out of the
                available levels — solving at step 1 means you cracked the clue
                unaided.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-4 transition open:bg-primary/5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                Where can I play past daily cryptic clues?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Open the{" "}
                <Link
                  href="/minute-cryptic"
                  className="font-semibold text-primary hover:text-primary/80"
                >
                  minute cryptic archive
                </Link>{" "}
                to browse past dates by month, difficulty, or clue type, or use{" "}
                <Link
                  href="/minute-cryptic-unlimited"
                  className="font-semibold text-primary hover:text-primary/80"
                >
                  unlimited mode
                </Link>{" "}
                for random back-to-back puzzles.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-4 transition open:bg-primary/5">
              <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                How often are new clues published?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                One fresh original daily cryptic clue goes live every morning,
                complete with progressive hints and a written breakdown of both
                definition and wordplay.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
