import MinuteCrypticHeroGame from "@/components/home/MinuteCrypticHeroGame";
import { BASE_URL } from "@/config/site";
import {
  ES_CLUE_TYPE_LABELS,
  ES_DIFFICULTY_LABELS,
  formatSpanishDate,
  getCripticoEsCount,
  getLatestCripticoEs,
  getRecentCripticoEs,
} from "@/lib/criptico-es-data";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "¿Qué es el Críptico del Día?",
    answer:
      "Es un acertijo diario de una sola pista en español, inspirado en los crucigramas crípticos clásicos. Cada pista combina una definición directa y un juego de palabras (anagrama, palabra oculta, doble definición, inversión o acróstico) que llevan a la misma respuesta.",
  },
  {
    question: "¿Cómo funcionan las pistas sin revelar la respuesta?",
    answer:
      "Cada críptico incluye 4 niveles de pistas progresivas. Puedes abrir una pista a la vez para identificar la definición, el tipo de mecanismo o el material de letras antes de ver la letra inicial.",
  },
  {
    question: "¿Puedo jugar crípticos infinitos o de días anteriores?",
    answer:
      "Sí. En la sección Críptico Ilimitado puedes resolver acertijos sin límite diario y filtrar por dificultad, y en el Archivo encuentras todos los crípticos pasados ordenados por fecha.",
  },
  {
    question: "¿Los acentos afectan la respuesta?",
    answer:
      "No. El tablero ignora tildes (Á, É, Í, Ó, Ú equivalen a A, E, I, O, U) y sí incluye la letra Ñ en el teclado para que jugar en español sea natural.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const latest = await getLatestCripticoEs();
  const dateText = latest ? formatSpanishDate(latest.printDate) : "Hoy";

  return {
    title: `Críptico del Día (${dateText}) — Juego Diario en Español`,
    description:
      "Juega gratis al críptico del día en español. Resuelve el acertijo diario con 4 pistas progresivas, explicación completa, archivo anterior y modo críptico ilimitado.",
    keywords: [
      "criptico del dia",
      "críptico del día",
      "criptico juego",
      "criptico diario",
      "criptico de hoy",
      "criptico jugar",
      "criptico online",
      "acertijos cripticos",
      "juego criptico en español",
    ],
    alternates: {
      canonical: `${BASE_URL}/es`,
      languages: {
        es: `${BASE_URL}/es`,
        en: `${BASE_URL}`,
        "x-default": `${BASE_URL}`,
      },
    },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${BASE_URL}/es`,
      title: `Críptico del Día (${dateText}) — Juego Diario en Español`,
      description:
        "Resuelve el críptico de hoy en español gratis: pistas progresivas, verificación al instante y explicación paso a paso.",
      images: [{ url: `${BASE_URL}/og.png`, alt: "Críptico del Día en Español" }],
    },
  };
}

export default async function SpanishHomePage() {
  const latest = await getLatestCripticoEs();
  const recent = await getRecentCripticoEs(7);
  const totalCount = await getCripticoEsCount();

  if (!latest) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          Críptico del Día
        </h1>
        <p className="mt-4 text-muted-foreground">
          El críptico de hoy todavía no está disponible. Vuelve pronto.
        </p>
      </div>
    );
  }

  const dateLabel = formatSpanishDate(latest.printDate, true);

  return (
    <div className="w-full">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Críptico del Día", url: `${BASE_URL}/es` },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      {/* Hero game section */}
      <section className="w-full bg-[#b8d8fa] py-6 sm:py-8 lg:min-h-[calc(100svh-64px)] lg:py-5">
        <div className="mx-auto flex h-full w-full max-w-5xl flex-col px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-5xl">
              Críptico del Día
            </h1>
            <p className="mt-2.5 text-base text-slate-700 sm:text-lg">
              Un acertijo críptico nuevo cada día en español — gratis, con pistas
              progresivas y sin registro.
            </p>
          </div>

          <div className="mt-4 flex-1">
            <MinuteCrypticHeroGame
              clue={latest.clue}
              answer={latest.answer}
              dateLabel={dateLabel}
              printDate={latest.printDate}
              hints={latest.hintLevels}
              locale="es"
            />
          </div>
        </div>
      </section>

      {/* Spoiler-safe explanation for today */}
      <section className="w-full py-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <details className="rounded-xl border border-border bg-card p-5">
            <summary className="cursor-pointer list-none font-heading text-base font-bold text-foreground">
              Ver solución y explicación del críptico de hoy ({formatSpanishDate(latest.printDate)})
            </summary>
            <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
              <p>
                <span className="font-semibold text-foreground">Respuesta:</span>{" "}
                <span className="font-mono font-bold tracking-widest text-primary">
                  {latest.answer}
                </span>
              </p>
              <p>
                <span className="font-semibold text-foreground">Tipo:</span>{" "}
                {ES_CLUE_TYPE_LABELS[latest.clueType] ?? latest.clueType} ·{" "}
                <span className="font-semibold text-foreground">Dificultad:</span>{" "}
                {ES_DIFFICULTY_LABELS[latest.difficulty]}
              </p>
              <p className="leading-relaxed">{latest.explanation}</p>
            </div>
          </details>
        </div>
      </section>

      {/* Quick links */}
      <section className="w-full pb-12">
        <div className="mx-auto grid w-full max-w-5xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <Link
            href="/es/ilimitado"
            className="rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <h2 className="font-heading text-lg font-bold text-foreground">
              Críptico Ilimitado
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Practica todos los crípticos que quieras sin esperar a mañana.
              Filtra por fácil, medio o difícil.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Jugar modo infinito <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/es/archivo"
            className="rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <h2 className="font-heading text-lg font-bold text-foreground">
              Archivo ({totalCount} crípticos)
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Repasa crípticos de días anteriores ordenados por fecha, todos con
              sus 4 pistas y explicación.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Explorar archivo <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            href="/es/como-jugar"
            className="rounded-xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <h2 className="font-heading text-lg font-bold text-foreground">
              Cómo jugar críptico
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Aprende a detectar la definición, los indicadores y los 5 trucos
              más comunes en español.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Leer guía rápida <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Recent Spanish puzzles */}
      <section className="w-full pb-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Últimos crípticos publicados
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                ¿Te perdiste algún día? Abre cualquiera de los acertijos recientes.
              </p>
            </div>
            <Link
              href="/es/archivo"
              className="text-sm font-semibold text-primary hover:underline"
            >
              Ver todos →
            </Link>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recent
              .filter((p) => p.printDate !== latest.printDate)
              .slice(0, 6)
              .map((puzzle) => (
                <Link
                  key={puzzle.id}
                  href={`/es/archivo/${puzzle.printDate}`}
                  prefetch={false}
                  className="group rounded-xl border border-border bg-card p-4 transition hover:border-primary/40 hover:bg-primary/5"
                >
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-semibold text-primary">
                      #{puzzle.id}
                    </span>
                    <span>{formatSpanishDate(puzzle.printDate)}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm font-semibold text-foreground">
                    {puzzle.clue}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {ES_DIFFICULTY_LABELS[puzzle.difficulty]} ·{" "}
                    {ES_CLUE_TYPE_LABELS[puzzle.clueType] ?? puzzle.clueType}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Concise, genuinely useful guide & FAQ */}
      <section className="w-full border-t border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
            Cómo resolver el Críptico del Día en 3 pasos
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                Paso 1
              </p>
              <h3 className="mt-1 font-heading text-base font-bold text-foreground">
                Separa la definición
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Casi siempre está al principio o al final de la pista. El número
                entre paréntesis indica cuántas letras tiene la respuesta.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                Paso 2
              </p>
              <h3 className="mt-1 font-heading text-base font-bold text-foreground">
                Detecta el indicador
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Palabras como «revuelto» (anagrama), «oculto en» (palabra
                escondida), «al revés» (inversión) o «iniciales» te dicen qué
                operación aplicar.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                Paso 3
              </p>
              <h3 className="mt-1 font-heading text-base font-bold text-foreground">
                Confirma ambos lados
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                La solución correcta cumple las dos mitades: coincide con la
                definición y sale exactamente de las letras del juego de palabras.
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-border bg-card p-5">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Ejemplo resuelto en 10 segundos
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Pista:{" "}
              <strong className="text-foreground">
                «Cereal mezclado en un grito (5)»
              </strong>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              «Cereal» es la definición. «Mezclado» señala un anagrama sobre las 5
              letras de <strong>GRITO</strong>. Al reordenarlas aparece{" "}
              <strong className="text-primary">TRIGO</strong>, que encaja con la
              definición y con las 5 letras exactas.
            </p>
          </div>

          <h2 className="mt-12 font-heading text-2xl font-bold text-foreground">
            Preguntas frecuentes
          </h2>
          <div className="mt-5 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="rounded-xl border border-border bg-card p-4"
              >
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                  {item.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
