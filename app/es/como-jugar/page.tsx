import { BASE_URL } from "@/config/site";
import { breadcrumbSchema, faqPageSchema, JsonLd } from "@/lib/jsonld";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

const CLUE_TYPES = [
  {
    name: "1. Anagrama",
    indicators: "mezclado, revuelto, roto, alterado, agitado, desordenado, confuso",
    example: "Cereal mezclado en un grito (5) → TRIGO",
    explanation:
      "«Cereal» es la definición. «Mezclado» te pide reordenar todas las letras de GRITO para obtener TRIGO.",
  },
  {
    name: "2. Palabra oculta",
    indicators: "oculto en, escondido en, dentro de, entre, contiene, asoma en",
    example: "Ferrocarril que cruza entre nubes (4) → TREN",
    explanation:
      "«Ferrocarril» es la definición. La solución aparece escondida de forma continua en «en[TRE N]ubes».",
  },
  {
    name: "3. Doble definición",
    indicators: "Sin indicador especial — dos definiciones distintas unidas",
    example: "Asiento del parque o entidad financiera (5) → BANCO",
    explanation:
      "No hay juego de letras: simplemente buscas una sola palabra que cumpla ambos significados.",
  },
  {
    name: "4. Inversión",
    indicators: "al revés, da la vuelta, retrocede, al girar, al voltear, en sentido inverso",
    example: "Cariño profundo cuando Roma da la vuelta (4) → AMOR",
    explanation:
      "«Cariño profundo» define la respuesta. Al leer ROMA de derecha a izquierda aparece AMOR.",
  },
  {
    name: "5. Acróstico (iniciales)",
    indicators: "iniciales, principios, primeras letras, cabezas",
    example:
      "Compañero fiel en iniciales: algunas mañanas inspiran grandes obras (5) → AMIGO",
    explanation:
      "«Compañero fiel» es la definición. Tomando la primera letra de cada palabra final sale A-M-I-G-O.",
  },
];

const FAQ_ITEMS = [
  {
    question: "¿Qué significa el número entre paréntesis al final de la pista?",
    answer:
      "Indica el número exacto de letras de la respuesta. Por ejemplo, (5) significa que la solución tiene 5 letras.",
  },
  {
    question: "¿Dónde suele estar la definición en un críptico?",
    answer:
      "Casi siempre al principio o al final de la frase, nunca escondida en el medio.",
  },
  {
    question: "¿Cuál es la mejor forma de practicar si soy principiante?",
    answer:
      "Abre Críptico Ilimitado, selecciona el filtro «Fácil» y resuelve 5 pistas usando una sola pista progresiva cuando te trabes.",
  },
];

export const metadata: Metadata = {
  title: "Cómo Jugar Críptico — Reglas, Tipos de Pistas e Indicadores",
  description:
    "Aprende cómo resolver un críptico en español paso a paso: definición, indicadores, anagramas, palabras ocultas, inversiones y dobles definiciones con ejemplos.",
  keywords: [
    "como jugar criptico",
    "como resolver un criptico",
    "pistas cripticas",
    "indicadores cripticos",
    "acertijos cripticos reglas",
  ],
  alternates: {
    canonical: `${BASE_URL}/es/como-jugar`,
    languages: {
      es: `${BASE_URL}/es/como-jugar`,
      en: `${BASE_URL}/how-to-play-minute-cryptic`,
      "x-default": `${BASE_URL}/how-to-play-minute-cryptic`,
    },
  },
};

export default function SpanishHowToPlayPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Críptico del Día", url: `${BASE_URL}/es` },
          { name: "Cómo jugar", url: `${BASE_URL}/es/como-jugar` },
        ])}
      />
      <JsonLd data={faqPageSchema(FAQ_ITEMS)} />

      <header className="text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-primary">
          Guía en español
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
          Cómo jugar y resolver un Críptico
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Todo acertijo críptico parece una frase normal, pero en realidad es un
          mini rompecabezas dividido en dos partes que apuntan a la misma
          palabra.
        </p>
      </header>

      <section className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-heading text-xl font-bold text-foreground">
          La regla de oro: 2 mitades, 1 respuesta
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Cada pista críptica contiene dos formas independientes de llegar a la
          solución:
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">1. La definición:</strong> un
            sinónimo directo de la respuesta, ubicado al inicio o al final de la
            frase.
          </li>
          <li>
            <strong className="text-foreground">2. El juego de palabras:</strong>{" "}
            una instrucción (señalada por un indicador) que construye la misma
            palabra con las letras de la pista.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Los 5 tipos de pistas crípticas más frecuentes
        </h2>
        <div className="mt-5 space-y-4">
          {CLUE_TYPES.map((type) => (
            <article
              key={type.name}
              className="rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-heading text-lg font-bold text-foreground">
                {type.name}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground">
                <strong className="text-foreground">Indicadores típicos:</strong>{" "}
                {type.indicators}
              </p>
              <p className="mt-3 rounded-lg bg-muted/60 px-3.5 py-2.5 text-sm font-semibold text-foreground">
                {type.example}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {type.explanation}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
        <h2 className="font-heading text-xl font-bold text-foreground">
          ¿Listo para probar tu primer críptico?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Empieza con el acertijo de hoy o entrena sin límite en modo fácil.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/es"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Jugar Críptico del Día <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/es/ilimitado"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40"
          >
            Practicar en Ilimitado
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-2xl font-bold text-foreground">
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
      </section>
    </div>
  );
}
