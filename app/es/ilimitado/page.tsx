import UnlimitedGame from "@/components/minute-cryptic-unlimited/UnlimitedGame";
import { BASE_URL } from "@/config/site";
import { getAllCripticoEsForUnlimited } from "@/lib/criptico-es-data";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "¿El modo Críptico Ilimitado es gratis?",
    answer:
      "Sí, es 100% gratuito y sin registro. Puedes resolver un acertijo tras otro sin ningún límite diario.",
  },
  {
    question: "¿Puedo elegir crípticos fáciles para empezar?",
    answer:
      "Sí. Justo encima de la pista tienes filtros de dificultad (Todas, Fácil, Medio y Difícil) para practicar a tu ritmo.",
  },
  {
    question: "¿Se guarda mi racha en el navegador?",
    answer:
      "Sí. Tus crípticos resueltos, racha actual y mejor racha se guardan automáticamente en tu dispositivo y puedes reiniciarlos cuando quieras.",
  },
];

export const metadata: Metadata = {
  title: "Críptico Ilimitado — Juega Acertijos Crípticos Infinitos Gratis",
  description:
    "Juega al críptico ilimitado gratis en español. Resuelve acertijos crípticos infinitos con pistas progresivas, filtro por dificultad y seguimiento de racha.",
  keywords: [
    "criptico ilimitado",
    "criptico infinito",
    "criptico juego infinito",
    "cripticos para resolver",
    "criptico facil",
    "jugar criptico online gratis",
  ],
  alternates: {
    canonical: `${BASE_URL}/es/ilimitado`,
    languages: {
      es: `${BASE_URL}/es/ilimitado`,
      en: `${BASE_URL}/minute-cryptic-unlimited`,
      "x-default": `${BASE_URL}/minute-cryptic-unlimited`,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${BASE_URL}/es/ilimitado`,
    title: "Críptico Ilimitado — Acertijos Crípticos Infinitos en Español",
    description:
      "Resuelve tantos acertijos crípticos en español como quieras, sin límite diario y con 4 pistas progresivas.",
    images: [{ url: `${BASE_URL}/og.png`, alt: "Críptico Ilimitado" }],
  },
};

export default async function SpanishUnlimitedPage() {
  const puzzles = await getAllCripticoEsForUnlimited();

  return (
    <div className="w-full">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Críptico del Día", url: `${BASE_URL}/es` },
          { name: "Críptico Ilimitado", url: `${BASE_URL}/es/ilimitado` },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      <section className="w-full bg-[#b8d8fa] pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="mx-auto flex w-full max-w-5xl flex-col px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-3xl font-bold text-slate-900 sm:text-5xl">
              Críptico Ilimitado
            </h1>
            <p className="mt-2.5 text-base text-slate-700 sm:text-lg">
              Resuelve todos los acertijos crípticos en español que quieras, sin
              esperar al día siguiente.
            </p>
          </div>

          <div className="mt-6">
            <UnlimitedGame puzzles={puzzles} locale="es" />
          </div>
        </div>
      </section>

      <section className="w-full py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Entrena tu mente con crípticos infinitos
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            El modo diario te ofrece un reto puntual cada mañana, mientras que{" "}
            <strong>Críptico Ilimitado</strong> te permite practicar en racha con
            todo nuestro catálogo publicado en español ({puzzles.length} acertijos
            activos y creciendo cada día). El juego prioriza automáticamente los
            acertijos que aún no has resuelto.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/es"
              className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/40"
            >
              <h3 className="font-heading text-base font-bold text-foreground">
                Volver al Críptico del Día
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Resuelve el acertijo oficial publicado hoy en español.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Ir al críptico de hoy <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <Link
              href="/es/como-jugar"
              className="rounded-xl border border-border bg-card p-5 transition hover:border-primary/40"
            >
              <h3 className="font-heading text-base font-bold text-foreground">
                Guía de indicadores y trucos
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Aprende a reconocer anagramas, palabras ocultas, inversiones y
                dobles definiciones.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                Cómo jugar críptico <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          <h2 className="mt-10 font-heading text-2xl font-bold text-foreground">
            Preguntas frecuentes
          </h2>
          <div className="mt-4 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="rounded-xl border border-border bg-card p-4"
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
    </div>
  );
}
