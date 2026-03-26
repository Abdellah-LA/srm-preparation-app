"use client";

import { useMemo, useState } from "react";
import { CHAPTERS } from "@/constants/questions";
import { Sidebar } from "@/components/Sidebar";
import { QuizEngine } from "@/components/QuizEngine";

export default function Home() {
  const [activeChapterId, setActiveChapterId] = useState(CHAPTERS[0].chapterId);

  const chapter = useMemo(
    () => CHAPTERS.find((c) => c.chapterId === activeChapterId) ?? CHAPTERS[0],
    [activeChapterId]
  );

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-4 px-3 pb-10 pt-4 sm:px-4 md:flex-row md:gap-6 md:px-6 md:pt-6">
      <Sidebar
        activeChapterId={activeChapterId}
        onSelectChapter={setActiveChapterId}
      />
      <main className="flex min-h-[60vh] flex-1 flex-col md:min-h-screen">
        <QuizEngine key={chapter.chapterId} chapter={chapter} />
      </main>
    </div>
  );
}
