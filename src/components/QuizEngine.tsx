"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Chapter } from "@/constants/questions";
import { QuizCard } from "./QuizCard";
import { isAnswerCorrect, shuffleIndices } from "@/lib/quiz-utils";

type Phase = "quiz" | "summary";

type Props = {
  chapter: Chapter;
};

export function QuizEngine({ chapter }: Props) {
  const { questions, chapterId } = chapter;
  const n = questions.length;

  const [order, setOrder] = useState<number[]>(() =>
    Array.from({ length: n }, (_, i) => i)
  );
  const [cursor, setCursor] = useState(0);
  const [phase, setPhase] = useState<Phase>("quiz");
  const [selected, setSelected] = useState<"A" | "B" | "C" | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    setOrder(Array.from({ length: n }, (_, i) => i));
    setCursor(0);
    setPhase("quiz");
    setSelected(null);
    setAnswered(false);
    setCorrectCount(0);
  }, [chapterId, n]);

  const currentIdx = order[cursor] ?? 0;
  const currentQuestion = questions[currentIdx];

  const shuffle = useCallback(() => {
    setOrder(shuffleIndices(n));
    setCursor(0);
    setSelected(null);
    setAnswered(false);
    setPhase("quiz");
    setCorrectCount(0);
  }, [n]);

  const handleSelect = useCallback(
    (letter: "A" | "B" | "C") => {
      if (!currentQuestion || answered) return;
      setSelected(letter);
      setAnswered(true);
      if (isAnswerCorrect(currentQuestion, letter)) {
        setCorrectCount((c) => c + 1);
      }
    },
    [answered, currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (cursor >= n - 1) {
      setPhase("summary");
      return;
    }
    setCursor((c) => c + 1);
    setSelected(null);
    setAnswered(false);
  }, [cursor, n]);

  const isCorrect =
    selected && currentQuestion
      ? isAnswerCorrect(currentQuestion, selected)
      : null;

  const summaryPercent = n > 0 ? Math.round((correctCount / n) * 100) : 0;

  const restart = useCallback(() => {
    setOrder(Array.from({ length: n }, (_, i) => i));
    setCursor(0);
    setPhase("quiz");
    setSelected(null);
    setAnswered(false);
    setCorrectCount(0);
  }, [n]);

  if (!currentQuestion && phase === "quiz") {
    return (
      <p className="text-center text-slate-400">Aucune question dans ce chapitre.</p>
    );
  }

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-wider text-slate-400">
          {chapter.chapterName}
        </p>
        <button
          type="button"
          onClick={shuffle}
          className="rounded-lg border border-white/20 bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-srm-cyan transition hover:bg-white/10"
        >
          Mélanger l’ordre
        </button>
      </div>

      <AnimatePresence mode="wait">
        {phase === "quiz" && currentQuestion ? (
          <motion.div
            key={`${chapterId}-${order.join(",")}-${cursor}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <QuizCard
              question={currentQuestion}
              questionIndex={cursor}
              total={n}
              answered={answered}
              selected={selected}
              onSelect={handleSelect}
              onNext={handleNext}
              isCorrect={isCorrect}
            />
          </motion.div>
        ) : (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Bilan du chapitre
            </h2>
            <p className="mt-2 text-slate-300">{chapter.chapterName}</p>
            <div className="mt-6 flex flex-col items-center gap-2">
              <p className="text-5xl font-black tabular-nums text-srm-cyan sm:text-6xl">
                {correctCount}{" "}
                <span className="text-2xl font-semibold text-slate-400">
                  / {n}
                </span>
              </p>
              <p className="text-lg text-slate-200">{summaryPercent}% de bonnes réponses</p>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={restart}
                className="rounded-xl border border-srm-cyan/40 bg-srm-cyan/10 px-5 py-2.5 text-sm font-semibold text-srm-cyan transition hover:bg-srm-cyan/20"
              >
                Recommencer ce chapitre
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
