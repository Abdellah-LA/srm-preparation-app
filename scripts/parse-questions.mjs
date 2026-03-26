import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const raw = fs.readFileSync(path.join(root, "_extracted_text.txt"), "utf8");

/** Map document chapter order to app chapter id + display name (doc skips ch.4; two "CHAPITRE 7" blocks) */
const CHAPTER_MAP = [
  { docOrder: 1, id: "ch1", name: "Cadre institutionnel, juridique et missions" },
  { docOrder: 2, id: "ch2", name: "Transformation digitale, architecture et génie logiciel" },
  { docOrder: 3, id: "ch3", name: "Cybersécurité, réseaux et infrastructures critiques (IoT)" },
  { docOrder: 5, id: "ch4", name: "Réseaux et protocoles de communication" },
  { docOrder: 6, id: "ch5", name: "Bases de données et data management (Big Data)" },
  {
    docOrder: 7,
    id: "ch6",
    name: "Raisonnement logique et aptitude numérique (Partie 1)",
    sevenIndex: 0,
  },
  {
    docOrder: 7,
    id: "ch7",
    name: "Tests psychotechniques et logique (Partie 2)",
    sevenIndex: 1,
  },
];

function splitChapters(text) {
  const parts = text.split(/(?=CHAPITRE\s+\d+\s*:)/gi).filter((p) => p.trim());
  const out = [];
  for (const p of parts) {
    /** Title and first question are often on the same line in the export (no newline). */
    const m = p.match(/^CHAPITRE\s+(\d+)\s*:\s*(.+?)(?=\d+\.\s)/is);
    if (!m) continue;
    const num = parseInt(m[1], 10);
    const title = m[2].trim();
    const body = p.slice(m[0].length);
    out.push({ num, title, body });
  }
  return out;
}

function findNextQuestionIndex(body, from, expectedNum) {
  let pos = from;
  while (pos < body.length) {
    const m = body.slice(pos).match(/^(\d+)\.\s/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n === expectedNum) {
        const tail = body.slice(pos, pos + 800);
        if (/A\)\s/.test(tail)) return pos;
      }
    }
    pos++;
  }
  return body.length;
}

function extractQuestionsFromBody(body) {
  const clean = (x) =>
    x
      .replace(/\s+/g, " ")
      .replace(/\s+([.,;:!?])/g, "$1")
      .trim();

  const out = [];
  let i = 0;
  while (i < body.length) {
    const m = body.slice(i).match(/^(\d+)\.\s*/);
    if (!m) {
      i++;
      continue;
    }
    const qn = parseInt(m[1], 10);
    i += m[0].length;
    const aPos = body.indexOf("A)", i);
    if (aPos === -1) break;
    const questionText = body.slice(i, aPos).trim();
    i = aPos;
    const bPos = body.indexOf("B)", i + 2);
    const cPos = body.indexOf("C)", i + 2);
    const rPos = body.indexOf("Réponse", i);
    if (bPos === -1 || cPos === -1 || rPos === -1 || cPos >= rPos) {
      i++;
      continue;
    }
    const optA = body.slice(i + 2, bPos).trim();
    const optB = body.slice(bPos + 2, cPos).trim();
    const optC = body.slice(cPos + 2, rPos).trim();
    i = rPos;
    let respM = body
      .slice(i)
      .match(/^Réponse\s*:\s*([ABC])(?:\s*&\s*[ABC])?(?:\s*)Explication\s*:\s*/i);
    if (!respM) {
      respM = body.slice(i).match(/^Réponse\s*:\s*([ABC])Explication\s*:\s*/i);
    }
    if (!respM) {
      i++;
      continue;
    }
    const correct = respM[1];
    const rawLine = body.slice(rPos, rPos + 120);
    const dualBC = /Réponse\s*:\s*B\s*&\s*C/i.test(rawLine);
    i += respM[0].length;
    const explEnd = findNextQuestionIndex(body, i, qn + 1);
    const explanation = body.slice(i, explEnd).trim();
    i = explEnd;

    if (!questionText || !explanation) continue;

    out.push({
      questionText: clean(questionText),
      options: [clean(optA), clean(optB), clean(optC)],
      correctAnswer: correct,
      ...(dualBC ? { alsoCorrect: "C" } : {}),
      explanation: clean(explanation),
    });
  }
  return out;
}

const docChapters = splitChapters(raw);

/** Build ordered list: ch1,2,3, ch5, ch6, ch7a, ch7b */
const ordered = [];
for (const meta of CHAPTER_MAP) {
  let found;
  if (meta.sevenIndex !== undefined) {
    const sevens = docChapters.filter((c) => c.num === 7);
    if (sevens.length < 2) throw new Error("Expected 2 CHAPITRE 7 blocks");
    found = sevens[meta.sevenIndex];
  } else {
    found = docChapters.find((c) => c.num === meta.docOrder);
  }
  if (!found) throw new Error(`Missing CHAPITRE ${meta.docOrder}`);
  ordered.push({ ...meta, ...found });
}

const allQuestions = [];
let globalId = 1;

for (const ch of ordered) {
  const parsed = extractQuestionsFromBody(ch.body);
  const questions = [];
  for (const pq of parsed) {
    const id = `q-${globalId++}`;
    questions.push({
      id,
      chapterName: ch.name,
      ...pq,
    });
  }
  allQuestions.push({
    chapterId: ch.id,
    chapterName: ch.name,
    questions,
  });
}

const ts = `/* eslint-disable max-len */
/**
 * Auto-generated from Word source (data_questions.md). 7 chapters, static data.
 */
export type QuizQuestion = {
  id: string;
  chapterName: string;
  questionText: string;
  options: [string, string, string];
  correctAnswer: "A" | "B" | "C";
  /** Rare: source marks two letters (e.g. B & C) */
  alsoCorrect?: "A" | "B" | "C";
  explanation: string;
};

export type Chapter = {
  chapterId: string;
  chapterName: string;
  questions: QuizQuestion[];
};

export const CHAPTERS: Chapter[] = ${JSON.stringify(allQuestions, null, 2)};

export const ALL_CHAPTER_METAS = CHAPTERS.map((c) => ({
  id: c.chapterId,
  name: c.chapterName,
  questionCount: c.questions.length,
}));
`;

const outPath = path.join(root, "src", "constants", "questions.ts");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, ts, "utf8");

console.log(
  "Wrote",
  outPath,
  "chapters:",
  allQuestions.map((c) => `${c.chapterId}(${c.questions.length})`).join(", ")
);
