import MinuteCrypticHeroGame from "@/components/home/MinuteCrypticHeroGame";
import { BASE_URL } from "@/config/site";
import {
  ES_CLUE_TYPE_LABELS,
  ES_DIFFICULTY_LABELS,
  formatSpanishDate,
  getAllCripticoEs,
  getCripticoEsByDate,
  getRelatedCripticoEs,
} from "@/lib/criptico-es-data";
import { breadcrumbSchema, JsonLd } from "@/lib/jsonld";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = Promise<{ date: string }>;

function shiftDate(dateStr: string, deltaDays: number): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return d.toISOString().split("T")[0];
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { date } = await params;
  const puzzle = await getCripticoEsByDate(date);

  if (!puzzle) {
    return {
      title: "Críptico no encontrado",
      robots: { index: false, follow: false },
    };
  }

  const formatted = formatSpanishDate(date);
  return {
    title: `Críptico del ${formatted} (#${puzzle.id}) — Pistas y Solución`,
    description: `Resuelve el críptico #${puzzle.id} del ${formatted} en español: "${puzzle.clue}". Incluye 4 pistas progresivas y explicación completa.`,
    alternates: {
      canonical: `${BASE_URL}/es/archivo/${date}`,
    },
  };
}

export default async function SpanishDatePuzzlePage({
  params,
}: {
  params: Params;
}) {
  const { date } = await params;
  const puzzle = await getCripticoEsByDate(date);

  if (!puzzle) {
    notFound();
  }

  const prevDate = shiftDate(date, -1);
  const nextDate = shiftDate(date, 1);
  const [prevPuzzle, nextPuzzle, related] = await Promise.all([
    getCripticoEsByDate(prevDate),
    getCripticoEsByDate(nextDate),
    getRelatedCripticoEs(puzzle, 6),
  ]);

  const formattedDate = formatSpanishDate(date, true);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Críptico del Día", url: `${BASE_URL}/es` },
          { name: "Archivo", url: `${BASE_URL}/es/archivo` },
          {
            name: `Críptico #${puzzle.id}`,
            url: `${BASE_URL}/es/archivo/${date}`,
          },
        ])}
      />

      <div className="mb-4 flex items-center justify-between text-sm">
        {prevPuzzle ? (
          <Link
            href={`/es/archivo/${prevDate}`}
            prefetch={false}
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" /> Anterior
          </Link>
        ) : (
          <span />
        )}
        <Link
          href="/es/archivo"
          className="text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          Volver al archivo
        </Link>
        {nextPuzzle ? (
          <Link
            href={`/es/archivo/${nextDate}`}
            prefetch={false}
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            Siguiente <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </div>

      <header className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          Críptico #{puzzle.id} · {ES_DIFFICULTY_LABELS[puzzle.difficulty]} ·{" "}
          {ES_CLUE_TYPE_LABELS[puzzle.clueType] ?? puzzle.clueType}
        </p>
        <h1 className="mt-1 font-heading text-2xl font-bold text-foreground sm:text-4xl">
          Críptico del {formatSpanishDate(date)}
        </h1>
      </header>

      <div className="mx-auto max-w-4xl">
        <MinuteCrypticHeroGame
          clue={puzzle.clue}
          answer={puzzle.answer}
          dateLabel={formattedDate}
          printDate={puzzle.printDate}
          hints={puzzle.hintLevels}
          locale="es"
        />
      </div>

      <section className="mx-auto mt-8 max-w-3xl">
        <details className="rounded-xl border border-border bg-card p-5">
          <summary className="cursor-pointer list-none font-heading text-base font-bold text-foreground">
            Ver respuesta y explicación paso a paso (sin spoiler hasta abrir)
          </summary>
          <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">Respuesta:</span>{" "}
              <span className="font-mono text-base font-bold tracking-widest text-primary">
                {puzzle.answer}
              </span>
            </p>
            <p className="leading-relaxed">{puzzle.explanation}</p>
          </div>
        </details>
      </section>

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="font-heading text-xl font-bold text-foreground">
            Más crípticos para practicar
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/es/archivo/${item.printDate}`}
                prefetch={false}
                className="rounded-xl border border-border bg-card p-4 transition hover:border-primary/40 hover:bg-primary/5"
              >
                <p className="text-xs font-semibold text-primary">
                  Críptico #{item.id} · {formatSpanishDate(item.printDate)}
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm font-medium text-foreground">
                  {item.clue}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {ES_DIFFICULTY_LABELS[item.difficulty]} ·{" "}
                  {ES_CLUE_TYPE_LABELS[item.clueType] ?? item.clueType}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const puzzles = await getAllCripticoEs();
  return puzzles.map((p) => ({ date: p.printDate }));
}
