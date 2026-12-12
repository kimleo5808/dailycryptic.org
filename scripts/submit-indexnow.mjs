#!/usr/bin/env node
/**
 * Submit core daily-updated URLs and latest puzzle pages to IndexNow
 * (Bing, Yandex, Seznam, Naver, etc.) after production deploys.
 */
import fs from "node:fs";
import path from "node:path";

const HOST = "dailycryptic.org";
const BASE_URL = `https://${HOST}`;
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "8f4b2c9e7a1d4f60b3e5c8a2d9f17e43";
const KEY_LOCATION = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

function readLatestDates(relPath, limit = 3) {
  try {
    const full = path.join(process.cwd(), relPath);
    const raw = JSON.parse(fs.readFileSync(full, "utf8"));
    const items = Array.isArray(raw) ? raw : raw.puzzles || [];
    const today = new Date().toISOString().slice(0, 10);
    return items
      .map((item) => item.printDate || item.date)
      .filter((d) => typeof d === "string" && d <= today)
      .sort()
      .reverse()
      .slice(0, limit);
  } catch {
    return [];
  }
}

const corePaths = [
  "/",
  "/minute-cryptic",
  "/minute-cryptic-today",
  "/minute-cryptic-unlimited",
  "/daily-cryptic",
  "/cryptic-crossword-solver",
  "/es",
  "/es/ilimitado",
  "/es/archivo",
  "/es/como-jugar",
  "/wordle-answer-today",
  "/connections-hint-today",
  "/strands-hint-today",
  "/spelling-bee-answers-today",
  "/pips-answers-today",
  "/letter-boxed-answers-today",
  "/linkedin-games-answers",
  "/linkedin-queens-answer",
  "/linkedin-zip-answer",
  "/linkedin-tango-answer",
  "/linkedin-pinpoint-answer",
  "/linkedin-crossclimb-answer",
];

const latestCrypticEn = readLatestDates("data/minute-cryptic/puzzles.json", 3).map(
  (d) => `/minute-cryptic/${d}`
);
const latestCrypticEs = readLatestDates("data/criptico-es/puzzles.json", 3).map(
  (d) => `/es/archivo/${d}`
);

const urlList = Array.from(
  new Set([...corePaths, ...latestCrypticEn, ...latestCrypticEs])
).map((p) => (p === "/" ? `${BASE_URL}/` : `${BASE_URL}${p}`));

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

async function main() {
  if (process.argv.includes("--dry-run")) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(
    `[IndexNow] Submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}${
      text ? ` (${text.slice(0, 200)})` : ""
    }`
  );

  if (!res.ok && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("[IndexNow] Failed:", err);
  process.exitCode = 1;
});
