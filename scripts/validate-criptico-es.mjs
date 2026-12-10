import fs from "fs";

const FILE_PATH = "data/criptico-es/puzzles.json";
const TODAY = new Date().toISOString().split("T")[0];

function fromBase64(str) {
  return Buffer.from(str, "base64").toString("utf8");
}

/**
 * Normalize Spanish text for cryptic puzzle validation:
 * - Uppercase
 * - Strip acute/diaeresis accents (ÁÉÍÓÚÜ -> AEIOUU) while preserving Ñ
 * - Keep only A-Z and Ñ
 */
export function normalizeSpanish(value) {
  return String(value)
    .toUpperCase()
    .replace(/[ÁÀÄÂ]/g, "A")
    .replace(/[ÉÈËÊ]/g, "E")
    .replace(/[ÍÌÏÎ]/g, "I")
    .replace(/[ÓÒÖÔ]/g, "O")
    .replace(/[ÚÙÜÛ]/g, "U")
    .replace(/[^A-ZÑ]/g, "");
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const VALID_STATUS = new Set(["published", "scheduled", "draft"]);
const VALID_TYPES = new Set([
  "anagram",
  "hidden-word",
  "double-definition",
  "reversal",
  "charade",
]);
const VALID_DIFFICULTY = new Set(["easy", "medium", "hard"]);

function isValidDateString(value) {
  if (!DATE_RE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(value);
}

function parseEnumLength(clue) {
  const m = String(clue).match(/\((\d+)\)\s*$/);
  return m ? Number.parseInt(m[1], 10) : null;
}

function clueWords(clue) {
  return String(clue)
    .replace(/\(\d+\)\s*$/, "")
    .split(/\s+/)
    .filter(Boolean);
}

function sortedLetters(value) {
  return [...normalizeSpanish(value)].sort().join("");
}

function hasAnagramFodder(clue, answer) {
  const targetNorm = normalizeSpanish(answer);
  const targetSorted = sortedLetters(answer);
  const words = clueWords(clue);
  for (let i = 0; i < words.length; i += 1) {
    let acc = "";
    for (let j = i; j < words.length; j += 1) {
      acc += normalizeSpanish(words[j]);
      if (acc.length === targetNorm.length) {
        if (sortedLetters(acc) === targetSorted && acc !== targetNorm) {
          return true;
        }
      }
      if (acc.length > targetNorm.length) break;
    }
  }
  return false;
}

function hasHiddenWord(clue, answer) {
  const target = normalizeSpanish(answer);
  const words = clueWords(clue).map(normalizeSpanish).filter(Boolean);
  const joined = words.join("");
  if (!joined.includes(target)) return false;
  // Ensure the answer is not just a standalone word in the clue
  if (words.includes(target)) return false;
  return true;
}

function hasReversalFodder(clue, answer) {
  const reversed = [...normalizeSpanish(answer)].reverse().join("");
  const words = clueWords(clue).map(normalizeSpanish).filter(Boolean);
  return words.some((w) => w === reversed) || words.join("").includes(reversed);
}

function hasAcrosticInitials(clue, answer) {
  const target = normalizeSpanish(answer);
  const initials = clueWords(clue)
    .map((w) => normalizeSpanish(w)[0] || "")
    .join("");
  return initials.includes(target);
}

const errors = [];
const warnings = [];

let raw;
try {
  raw = fs.readFileSync(FILE_PATH, "utf8");
} catch (err) {
  console.error(`[validate-criptico-es] Cannot read ${FILE_PATH}`);
  console.error(err);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`[validate-criptico-es] Invalid JSON in ${FILE_PATH}`);
  console.error(err);
  process.exit(1);
}

const puzzlesRaw = Array.isArray(data?.puzzles) ? data.puzzles : [];
if (puzzlesRaw.length === 0) {
  errors.push("`puzzles` must be a non-empty array.");
}

const puzzles = puzzlesRaw.map((p) => ({
  ...p,
  answer: typeof p.answer === "string" ? fromBase64(p.answer) : p.answer,
  explanation:
    typeof p.explanation === "string" ? fromBase64(p.explanation) : p.explanation,
  hintLevels: Array.isArray(p.hintLevels)
    ? p.hintLevels.map((h) => (typeof h === "string" ? fromBase64(h) : h))
    : p.hintLevels,
}));

const seenIds = new Set();
const seenDates = new Set();
const seenAnswers = new Map();

for (let i = 0; i < puzzles.length; i += 1) {
  const p = puzzles[i];
  const label = `puzzles[${i}] (#${p.id})`;

  if (!Number.isInteger(p.id) || p.id <= 0) {
    errors.push(`${label}.id must be a positive integer.`);
  } else if (seenIds.has(p.id)) {
    errors.push(`${label}.id is duplicated: ${p.id}`);
  } else {
    seenIds.add(p.id);
  }

  if (!isValidDateString(p.printDate)) {
    errors.push(`${label}.printDate invalid: ${p.printDate}`);
  } else if (seenDates.has(p.printDate)) {
    errors.push(`${label}.printDate duplicated: ${p.printDate}`);
  } else {
    seenDates.add(p.printDate);
  }

  if (p.status !== undefined && !VALID_STATUS.has(p.status)) {
    errors.push(`${label}.status invalid: ${p.status}`);
  }

  if (typeof p.clue !== "string" || p.clue.trim().length === 0) {
    errors.push(`${label}.clue must be non-empty.`);
  }

  if (typeof p.answer !== "string" || p.answer.trim().length === 0) {
    errors.push(`${label}.answer must be non-empty.`);
  } else {
    const key = normalizeSpanish(p.answer);
    if (seenAnswers.has(key)) {
      errors.push(
        `${label}.answer duplicated with puzzles[${seenAnswers.get(key)}]: ${p.answer}`
      );
    } else {
      seenAnswers.set(key, i);
    }
  }

  if (!VALID_TYPES.has(p.clueType)) {
    errors.push(`${label}.clueType invalid: ${p.clueType}`);
  }

  if (!VALID_DIFFICULTY.has(p.difficulty)) {
    errors.push(`${label}.difficulty invalid: ${p.difficulty}`);
  }

  if (!Array.isArray(p.hintLevels) || p.hintLevels.length !== 4) {
    errors.push(`${label}.hintLevels must have 4 items.`);
  } else if (p.hintLevels.some((x) => typeof x !== "string" || x.trim() === "")) {
    errors.push(`${label}.hintLevels contains empty item.`);
  }

  if (typeof p.explanation !== "string" || p.explanation.trim().length === 0) {
    errors.push(`${label}.explanation must be non-empty.`);
  }

  const enumLen = parseEnumLength(p.clue);
  const ansNorm = normalizeSpanish(p.answer);
  if (!enumLen) {
    errors.push(`${label} missing (N) enumeration at end of clue.`);
  } else if (ansNorm.length !== enumLen) {
    errors.push(`${label} enumeration mismatch: clue(${enumLen}) vs answer "${p.answer}"(${ansNorm.length}).`);
  }

  if (p.clueType === "anagram" && !hasAnagramFodder(p.clue, p.answer)) {
    errors.push(`${label} anagram: no contiguous clue words rearrange to "${p.answer}".`);
  }

  // Never leak the answer verbatim as a standalone word inside the clue
  if (clueWords(p.clue).map(normalizeSpanish).includes(ansNorm)) {
    errors.push(`${label} leaks answer "${p.answer}" verbatim inside the clue.`);
  }

  if (p.clueType === "hidden-word" && !hasHiddenWord(p.clue, p.answer)) {
    errors.push(`${label} hidden-word: "${p.answer}" not hidden across clue words.`);
  }

  if (p.clueType === "reversal" && !hasReversalFodder(p.clue, p.answer)) {
    errors.push(`${label} reversal: reversed "${p.answer}" not found in clue.`);
  }

  if (p.clueType === "charade" && /iniciales|principios|cabezas/i.test(p.clue)) {
    if (!hasAcrosticInitials(p.clue, p.answer)) {
      errors.push(`${label} acrostic: initials do not spell "${p.answer}".`);
    }
  }

  if (Array.isArray(p.hintLevels)) {
    const m = String(p.hintLevels[3] ?? "").match(/Empieza por ['"]?([A-ZÑa-zñ])/);
    if (m && normalizeSpanish(m[1]) !== ansNorm[0]) {
      errors.push(`${label} hintLevels[3] says "${m[1]}" but answer starts with "${ansNorm[0]}".`);
    }
  }

  if (p.status === "published" && p.printDate > TODAY) {
    warnings.push(`${label} marked published but printDate is in future: ${p.printDate}`);
  }
}

if (errors.length > 0) {
  console.error(`[validate-criptico-es] FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}

console.log(`[validate-criptico-es] PASS (${puzzles.length} Spanish puzzles checked).`);
if (warnings.length > 0) {
  console.log(`[validate-criptico-es] warnings (${warnings.length}):`);
  for (const w of warnings) console.log(`- ${w}`);
}
