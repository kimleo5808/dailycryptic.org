import { BASE_URL } from "@/config/site";
import {
  ES_CLUE_TYPE_LABELS,
  ES_DIFFICULTY_LABELS,
  formatSpanishDate,
  formatSpanishMonth,
  getAllCripticoEs,
  getLatestCripticoEs,
} from "@/lib/criptico-es-data";
import {
  breadcrumbSchema,
  collectionPageSchema,
  itemListSchema,
  JsonLd,
} from "@/lib/jsonld";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const all = await getAllCripticoEs();
  return {
    title: "Archivo de Crípticos — Crípticos Anteriores con Pistas y Respuestas",
    description: `Explora el archivo gratuito con ${all.length} crípticos diarios en español. Juega acertijos de días anteriores con pistas progresivas y explicaciones completas.`,
    keywords: [
      "criptico archivo",
      "cripticos anteriores",
      "criptico de ayer",
      "acertijos cripticos resueltos",
      "mini criptico archivo",
    ],
    alternates: {
      canonical: `${BASE_URL}/es/archivo`,
      languages: {
        es: `${BASE_URL}/es/archivo`,
        en: `${BASE_URL}/minute-cryptic`,
        "x-default": `${BASE_URL}/minute-cryptic`,
      },
    },
  };
}

export default async function SpanishArchivePage() {
  const allPuzzles = await getAllCripticoEs();
  const latest = await getLatestCripticoEs();

  const groupedByMonth = allPuzzles.reduce<Record<string, typeof allPuzzles>>(
    (acc, puzzle) => {
      const month = puzzle.printDate.slice(0, 7);
      if (!acc[month]) acc[month] = [];
      acc[month].push(puzzle);
      return acc;
    },
    {}
  );
  const months = Object.keys(groupedByMonth).sort((a, b) => b.localeCompare(a));

  return (
    <div className="w-full">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <JsonLd
          data={breadcrumbSchema([
            { name: "Críptico del Día", url: `${BASE_URL}/es` },
            { name: "Archivo", url: `${BASE_URL}/es/archivo` },
          ])}
        />
        <JsonLd
          data={collectionPageSchema({
            name: "Archivo de Crípticos en Español",
            description:
              "Colección gratuita de crípticos diarios en español con pistas progresivas y soluciones explicadas.",
            url: `${BASE_URL}/es/archivo`,
          })}
        />
        <JsonLd
          data={itemListSchema(
            allPuzzles.slice(0, 12).map((p) => ({
              name: `Críptico #${p.id}`,
              url: `${BASE_URL}/es/archivo/${p.printDate}`,
              description: p.clue,
            }))
          )}
        />

        <header className="py-4 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            Archivo de Crípticos en Español
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            {allPuzzles.length} acertijos crípticos disponibles gratis para jugar
            online. Elige cualquier fecha y resuélvelo con pistas paso a paso.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link
              href="/es"
              className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Críptico de hoy
            </Link>
            <Link
              href="/es/ilimitado"
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground transition hover:border-primary/50"
            >
              Modo ilimitado
            </Link>
            <Link
              href="/es/como-jugar"
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground transition hover:border-primary/50"
            >
              Cómo jugar
            </Link>
          </div>
        </header>

        <div className="mt-8 space-y-10">
          {months.map((month) => (
            <section key={month}>
              <h2 className="mb-4 font-heading text-xl font-bold text-foreground">
                {formatSpanishMonth(month)}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groupedByMonth[month].map((puzzle) => (
                  <Link
                    key={puzzle.id}
                    href={`/es/archivo/${puzzle.printDate}`}
                    prefetch={false}
                    className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-block rounded-md bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                        Críptico #{puzzle.id}
                      </span>
                      {latest?.id === puzzle.id && (
                        <span className="rounded-md bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white">
                          Hoy
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-sm font-bold text-foreground">
                      {puzzle.clue}
                    </h3>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {formatSpanishDate(puzzle.printDate)} ·{" "}
                      {ES_DIFFICULTY_LABELS[puzzle.difficulty]} ·{" "}
                      {ES_CLUE_TYPE_LABELS[puzzle.clueType] ?? puzzle.clueType}
                    </p>
                    <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                      Resolver críptico
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
