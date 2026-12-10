import MinuteCrypticHeroGame from "@/components/home/MinuteCrypticHeroGame";
import { BASE_URL } from "@/config/site";
import { Locale, LOCALES } from "@/i18n/routing";
import {
  getLatestMinuteCryptic,
  getRecentMinuteCryptics,
} from "@/lib/minute-cryptic-data";
import {
  getClueTypeTopic,
  getDifficultyTopic,
} from "@/lib/minute-cryptic-topics";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { constructMetadata } from "@/lib/metadata";
import dayjs from "dayjs";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Params = Promise<{ locale: string }>;

type ClueTypeGuide = {
  label: string;
  noSpoilerPattern: string;
  commonMiss: string;
  practiceFocus: string;
};

const TODAY_FAQ_ITEMS = [
  {
    question: "Where can I find minute cryptic answer today?",
    answer:
      "The minute cryptic answer today is revealed after you solve the clue or use the Check button. You can also use progressive hints to work toward the answer step by step. Once solved, the full explanation appears in the Clue Breakdown section below.",
  },
  {
    question: "What does today's difficulty label actually mean?",
    answer:
      "It is a pacing label based on clue construction profile, not a promise of universal solve time. Use it as guidance, not as a strict benchmark.",
  },
  {
    question: "Should I reveal all hints when I am stuck?",
    answer:
      "Usually no. Reveal one level, retry, and only continue if parse is still blocked. This keeps challenge intact while still giving targeted support.",
  },
  {
    question: "What should I do after solving today's clue?",
    answer:
      "Practice two archive entries of mixed type and compare your parse quality. Short post-solve repetition is the fastest path to reliable daily cryptic improvement.",
  },
];

function getClueTypeGuide(clueType: string): ClueTypeGuide {
  const normalized = clueType.trim().toLowerCase();

  if (normalized.includes("anagram")) {
    return {
      label: "Anagram",
      noSpoilerPattern:
        "Look for an indicator word that signals movement, disorder, or rearrangement, then test whether the fodder letters can be rebuilt into a valid answer that matches the definition.",
      commonMiss:
        "Many solvers pick a plausible word from the letter pool but skip definition validation, which creates near-miss answers that look right but fail clue fairness.",
      practiceFocus:
        "Practice exact letter accounting: every letter in the candidate answer must come from the stated fodder, no extras and no missing characters.",
    };
  }

  if (normalized.includes("container")) {
    return {
      label: "Container",
      noSpoilerPattern:
        "Find outer and inner parts first, then apply insertion order exactly as the clue signals; position usually matters more than first impressions.",
      commonMiss:
        "A frequent mistake is placing the right pieces in the wrong order, producing a word that almost fits but breaks the stated containment logic.",
      practiceFocus:
        "Read containment indicators literally and rebuild the full string step by step before checking meaning.",
    };
  }

  if (normalized.includes("charade")) {
    return {
      label: "Charade",
      noSpoilerPattern:
        "Split the clue into short chunks and map each chunk to an abbreviation, synonym, or letter segment, then concatenate in order.",
      commonMiss:
        "Solvers often find one strong segment and guess the rest, which leads to answers that pass surface sense but fail parse completeness.",
      practiceFocus:
        "Write part-by-part assembly notes; charades reward disciplined segmentation and final full-string verification.",
    };
  }

  if (normalized.includes("double")) {
    return {
      label: "Double Definition",
      noSpoilerPattern:
        "Treat the clue as two definitions pointing to one answer, and require both senses to be fair and independently defensible.",
      commonMiss:
        "Most misses happen when one definition is accepted quickly while the second is forced after the fact.",
      practiceFocus:
        "Pause until you can restate both meanings cleanly; if one side remains vague, keep searching.",
    };
  }

  return {
    label: clueType || "Cryptic",
    noSpoilerPattern:
      "Identify the likely definition boundary first, then parse the remaining text as explicit wordplay instructions.",
    commonMiss:
      "The most common error is committing to a guessed answer before proving both definition and mechanism.",
    practiceFocus:
      "Run a two-check protocol: semantic fit plus mechanical fit, then submit.",
  };
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;
  const puzzle = await getLatestMinuteCryptic();
  const dateStr = puzzle
    ? dayjs(puzzle.printDate).format("MMMM D, YYYY")
    : "Today";

  return constructMetadata({
    page: "MinuteCrypticToday",
    title: `Minute Cryptic Today — Answer, Hints & Daily Cryptic Clue for ${dateStr}`,
    description:
      "Find the minute cryptic answer today with progressive hints and an instant answer check. Solve the daily cryptic clue for free — no account needed.",
    keywords: [
      "minute cryptic today",
      "minute cryptic answer today",
      "minute cryptic answer",
      "minute cryptic today answer",
      "today's minute cryptic answer",
      "daily cryptic",
      "daily cryptic today",
      "daily cryptic clue",
      "cryptic clue hints",
      "dailycryptic",
    ],
    locale: locale as Locale,
    path: `/minute-cryptic-today`,
    canonicalUrl: `/minute-cryptic-today`,
  });
}

export default async function MinuteCrypticTodayPage({
  params,
}: {
  params: Params;
}) {
  await params;
  const puzzle = await getLatestMinuteCryptic();
  const recentPuzzles = await getRecentMinuteCryptics(7);

  if (!puzzle) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold">No Clue Available</h1>
        <p className="mt-4 text-muted-foreground">
          Today&apos;s minute cryptic clue has not been published yet.
        </p>
      </div>
    );
  }

  const dateLabel = dayjs(puzzle.printDate).format("dddd, MMMM D, YYYY");
  const clueTypeGuide = getClueTypeGuide(puzzle.clueType);
  const clueTypeTopic = getClueTypeTopic(puzzle.clueType);
  const difficultyTopic = getDifficultyTopic(puzzle.difficulty);
  const answerLength = puzzle.answer.replace(/[^A-Za-z]/g, "").length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: BASE_URL },
          {
            name: "Minute Cryptic Today",
            url: `${BASE_URL}/minute-cryptic-today`,
          },
        ])}
      />
      <JsonLd data={faqPageSchema(TODAY_FAQ_ITEMS)} />

      <header className="mb-8 text-center">
        <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Minute Cryptic Today — Answer &amp; Hints
        </h1>
        <p className="mt-2 text-muted-foreground">
          Need the minute cryptic answer today? Solve the clue below using
          progressive hints, then check your answer instantly. The full
          explanation is available after your attempt.
        </p>
      </header>

      <div className="mx-auto max-w-4xl">
        <MinuteCrypticHeroGame
          clue={puzzle.clue}
          answer={puzzle.answer}
          dateLabel={dateLabel}
          printDate={puzzle.printDate}
          hints={puzzle.hintLevels}
        />
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Today&apos;s Minute Cryptic Answer &amp; Explanation
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Type: {puzzle.clueType} | Difficulty: {puzzle.difficulty}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {puzzle.explanation}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Recent clues
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {recentPuzzles
            .filter((p) => p.printDate !== puzzle.printDate)
            .slice(0, 6)
            .map((p) => (
              <Link
                key={p.id}
                href={`/minute-cryptic/${p.printDate}`}
                className="group rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {dayjs(p.printDate).format("MMM D, YYYY")}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  #{p.id} | {p.clueType}
                </p>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">
                  {p.clue}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Open clue
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          Learn the pattern behind today&apos;s clue
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Today&apos;s puzzle is tagged as {puzzle.clueType} and {puzzle.difficulty}.
          If you want to improve faster, study the clue family and then run a
          few clues at the same difficulty so the pattern repeats while the
          mechanism is still fresh.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Link
            href={clueTypeTopic.href}
            className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
          >
            <h3 className="text-sm font-bold text-foreground">
              {clueTypeTopic.label}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {clueTypeTopic.description}
            </p>
          </Link>
          <Link
            href={difficultyTopic.href}
            className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
          >
            <h3 className="text-sm font-bold text-foreground">
              {difficultyTopic.label}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {difficultyTopic.description}
            </p>
          </Link>
          <Link
            href="/cryptic-crossword-for-beginners"
            className="rounded-xl border border-border bg-background p-4 transition hover:border-primary/40 hover:bg-primary/5"
          >
            <h3 className="text-sm font-bold text-foreground">
              Cryptic crossword for beginners
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Review the full start-here route if you still want a simpler solving framework.
            </p>
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          How to Solve Today&apos;s Minute Cryptic ({dateLabel})
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Before revealing the minute cryptic answer today, work through the{" "}
          {answerLength}-letter clue in order: spot the definition at either
          end, read the remaining words as a literal instruction, and check that
          every letter is accounted for.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-background p-4">
            <h3 className="font-heading text-base font-bold text-foreground">
              Today&apos;s Pattern: {clueTypeGuide.label}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {clueTypeGuide.noSpoilerPattern}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-4">
            <h3 className="font-heading text-base font-bold text-foreground">
              Watch Out For
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {clueTypeGuide.commonMiss}
            </p>
          </div>
        </div>

        <h3 className="mt-8 font-heading text-lg font-semibold text-foreground">
          How the Four Progressive Hints Help
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-background">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-border bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Hint Level</th>
                <th className="px-4 py-2.5 font-semibold">What It Shows</th>
                <th className="px-4 py-2.5 font-semibold">When to Open It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">Hint 1</td>
                <td className="px-4 py-2.5">Where the definition sits</td>
                <td className="px-4 py-2.5">When the surface sentence hides the split</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">Hint 2</td>
                <td className="px-4 py-2.5">Which wordplay device is active</td>
                <td className="px-4 py-2.5">When the indicator word isn&apos;t obvious</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">Hint 3</td>
                <td className="px-4 py-2.5">How the fodder maps to {answerLength} letters</td>
                <td className="px-4 py-2.5">When you have an idea but can&apos;t prove it</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-foreground">Hint 4</td>
                <td className="px-4 py-2.5">Starting letter and final nudge</td>
                <td className="px-4 py-2.5">One last push before checking the answer</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          Every daily cryptic clue follows the same rule of fair play: the
          definition and the wordplay must independently produce the same{" "}
          {answerLength}-letter word with zero spare letters. If your first
          guess fits the meaning but leaves part of the clue unexplained, hold
          off and test another split before clicking Check.
        </p>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Finished today&apos;s puzzle? Keep momentum going with past daily
          cryptic clues in the{" "}
          <Link
            href="/minute-cryptic"
            className="font-semibold text-primary hover:text-primary/80"
          >
            archive
          </Link>
          , practice back-to-back in{" "}
          <Link
            href="/minute-cryptic-unlimited"
            className="font-semibold text-primary hover:text-primary/80"
          >
            unlimited mode
          </Link>
          , or review our{" "}
          <Link
            href="/how-to-play-minute-cryptic"
            className="font-semibold text-primary hover:text-primary/80"
          >
            solving guide
          </Link>{" "}
          and{" "}
          <Link
            href="/minute-cryptic-faq"
            className="font-semibold text-primary hover:text-primary/80"
          >
            FAQ
          </Link>
          .
        </p>

        <h3 className="mt-8 font-heading text-xl font-semibold text-foreground">
          FAQ for Minute Cryptic Today
        </h3>
        <div className="mt-4 space-y-3">
          {TODAY_FAQ_ITEMS.map((item) => (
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
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}
