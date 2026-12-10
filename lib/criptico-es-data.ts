import { readFileSync } from "fs";
import { join } from "path";
import type {
  MinuteCrypticDataFile,
  MinuteCrypticDifficulty,
  MinuteCrypticPuzzle,
} from "@/types/minute-cryptic";
import { cache } from "react";

function fromBase64(encoded: string): string {
  return Buffer.from(encoded, "base64").toString("utf8");
}

function decodePuzzle(puzzle: MinuteCrypticPuzzle): MinuteCrypticPuzzle {
  return {
    ...puzzle,
    answer: fromBase64(puzzle.answer),
    explanation: fromBase64(puzzle.explanation),
    hintLevels: puzzle.hintLevels.map(fromBase64) as [
      string,
      string,
      string,
      string,
    ],
  };
}

function sortAscByDate(a: MinuteCrypticPuzzle, b: MinuteCrypticPuzzle) {
  const dateA = a.publishDate ?? a.printDate;
  const dateB = b.publishDate ?? b.printDate;
  return dateA.localeCompare(dateB);
}

/* Lazy-load to avoid fs.readFileSync at module import time on Cloudflare Workers */
let _allDesc: MinuteCrypticPuzzle[] | null = null;
let _publicSource: MinuteCrypticPuzzle[] | null = null;

function init() {
  if (_allDesc) return;
  const rawData = JSON.parse(
    readFileSync(
      join(process.cwd(), "data", "criptico-es", "puzzles.json"),
      "utf8"
    )
  ) as MinuteCrypticDataFile;

  const decoded = rawData.puzzles.map(decodePuzzle).sort(sortAscByDate);
  const today = new Date().toISOString().split("T")[0];

  const published = decoded.filter((p) => {
    if (p.status === "draft") return false;
    return (p.publishDate ?? p.printDate) <= today;
  });

  _publicSource = published.length > 0 ? published : decoded;
  _allDesc = [..._publicSource].reverse();
}

function getAllDesc(): MinuteCrypticPuzzle[] {
  init();
  return _allDesc!;
}

function getPublicSource(): MinuteCrypticPuzzle[] {
  init();
  return _publicSource!;
}

export const ES_CLUE_TYPE_LABELS: Record<string, string> = {
  anagram: "Anagrama",
  "hidden-word": "Palabra oculta",
  "double-definition": "Doble definición",
  reversal: "Inversión",
  charade: "Acróstico",
  container: "Contenedor",
  homophone: "Homófono",
  deletion: "Supresión",
};

export const ES_DIFFICULTY_LABELS: Record<MinuteCrypticDifficulty, string> = {
  easy: "Fácil",
  medium: "Medio",
  hard: "Difícil",
};

const ES_MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

const ES_WEEKDAYS = [
  "domingo",
  "lunes",
  "martes",
  "miércoles",
  "jueves",
  "viernes",
  "sábado",
];

export function formatSpanishDate(dateStr: string, withWeekday = false): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return dateStr;
  const day = d.getUTCDate();
  const month = ES_MONTHS[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  if (!withWeekday) return `${day} de ${month} de ${year}`;
  const weekday = ES_WEEKDAYS[d.getUTCDay()];
  const capWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  return `${capWeekday}, ${day} de ${month} de ${year}`;
}

export function formatSpanishMonth(ym: string): string {
  const [y, m] = ym.split("-");
  const idx = Number.parseInt(m, 10) - 1;
  const name = ES_MONTHS[idx] ?? m;
  return `${name.charAt(0).toUpperCase() + name.slice(1)} ${y}`;
}

export const getCripticoEsByDate = cache(
  async (date: string): Promise<MinuteCrypticPuzzle | undefined> =>
    getPublicSource().find((p) => p.printDate === date)
);

export const getLatestCripticoEs = cache(
  async (): Promise<MinuteCrypticPuzzle | undefined> => {
    const src = getPublicSource();
    if (src.length === 0) return undefined;
    const today = new Date().toISOString().split("T")[0];
    for (let i = src.length - 1; i >= 0; i -= 1) {
      if ((src[i].publishDate ?? src[i].printDate) <= today) return src[i];
    }
    return src[src.length - 1];
  }
);

export const getRecentCripticoEs = cache(
  async (count: number = 7): Promise<MinuteCrypticPuzzle[]> =>
    getAllDesc().slice(0, count)
);

export const getAllCripticoEs = cache(
  async (): Promise<MinuteCrypticPuzzle[]> => getAllDesc()
);

export const getCripticoEsCount = cache(
  async (): Promise<number> => getAllDesc().length
);

export const getRelatedCripticoEs = cache(
  async (
    current: MinuteCrypticPuzzle,
    count: number = 6
  ): Promise<MinuteCrypticPuzzle[]> => {
    const all = getAllDesc();
    const sameType = all.filter(
      (p) => p.printDate !== current.printDate && p.clueType === current.clueType
    );
    const others = all.filter(
      (p) => p.printDate !== current.printDate && p.clueType !== current.clueType
    );
    return [...sameType, ...others].slice(0, count);
  }
);

export type UnlimitedPuzzleEs = Pick<
  MinuteCrypticPuzzle,
  "id" | "clue" | "answer" | "hintLevels" | "clueType" | "difficulty" | "explanation"
>;

export const getAllCripticoEsForUnlimited = cache(
  async (): Promise<UnlimitedPuzzleEs[]> =>
    getAllDesc().map((p) => ({
      id: p.id,
      clue: p.clue,
      answer: p.answer,
      hintLevels: p.hintLevels,
      clueType: p.clueType,
      difficulty: p.difficulty,
      explanation: p.explanation,
    }))
);
