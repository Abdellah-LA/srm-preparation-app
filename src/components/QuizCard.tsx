"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { QuizQuestion } from "@/constants/questions";

const LABELS = ["A", "B", "C"] as const;

type Props = {
  question: QuizQuestion;
  questionIndex: number;
  total: number;
  answered: boolean;
  selected: "A" | "B" | "C" | null;
  onSelect: (letter: "A" | "B" | "C") => void;
  onNext: () => void;
  isCorrect: boolean | null;
};

export function QuizCard({
  question,
  questionIndex,
  total,
  answered,
  selected,
  onSelect,
  onNext,
  isCorrect,
}: Props) {
  const progress = total > 0 ? ((questionIndex + 1) / total) * 100 : 0;

  return (
    <div className="glass-panel flex flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-srm-cyan">
          Question {questionIndex + 1} sur {total}
        </p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 sm:max-w-xs">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-srm-cyan to-teal-400"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <p className="text-base leading-relaxed text-white sm:text-lg">
        {question.questionText}
      </p>

      <ul className="flex flex-col gap-2">
        {question.options.map((opt, idx) => {
          const letter = LABELS[idx];
          let ring = "border-white/15 bg-white/[0.05] hover:bg-white/[0.1]";
          if (answered && selected === letter) {
            ring = isCorrect
              ? "border-emerald-400/80 bg-emerald-500/20"
              : "border-rose-400/80 bg-rose-500/20";
          } else if (answered) {
            const isThisCorrect =
              letter === question.correctAnswer ||
              letter === question.alsoCorrect;
            if (isThisCorrect) {
              ring = "border-emerald-400/80 bg-emerald-500/15";
            }
          }

          return (
            <li key={letter}>
              <button
                type="button"
                disabled={answered}
                onClick={() => onSelect(letter)}
                className={`flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left text-sm transition disabled:cursor-default sm:text-base ${ring}`}
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-srm-cyan">
                  {letter}
                </span>
                <span className="leading-snug text-slate-100">{opt}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <AnimatePresence initial={false}>
        {answered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-1 rounded-xl border border-srm-cyan/25 bg-srm-cyan/[0.06] px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-srm-cyan">
                Explication
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {question.explanation}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        {answered && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onNext}
            className="rounded-xl bg-gradient-to-r from-srm-cyan/90 to-teal-400/90 px-5 py-2.5 text-sm font-semibold text-srm-deep shadow-lg shadow-srm-cyan/20 transition hover:brightness-110 active:scale-[0.98]"
          >
            Question suivante
          </motion.button>
        )}
      </div>
    </div>
  );
}
