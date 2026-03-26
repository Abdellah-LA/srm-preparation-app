import type { QuizQuestion } from "@/constants/questions";

export function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function isAnswerCorrect(
  q: QuizQuestion,
  letter: "A" | "B" | "C"
): boolean {
  if (q.correctAnswer === letter) return true;
  if (q.alsoCorrect === letter) return true;
  return false;
}
