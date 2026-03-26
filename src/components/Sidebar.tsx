"use client";

import { ALL_CHAPTER_METAS } from "@/constants/questions";

type Props = {
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
};

export function Sidebar({ activeChapterId, onSelectChapter }: Props) {
  return (
    <aside className="glass-panel flex w-full flex-col gap-1 p-3 md:sticky md:top-4 md:max-h-[calc(100vh-2rem)] md:w-72 md:shrink-0 md:overflow-y-auto">
      <div className="mb-2 border-b border-white/10 pb-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-srm-cyan/90">
          Navigation
        </p>
        <h1 className="mt-1 text-lg font-bold leading-tight text-white">
          Révision SRM
        </h1>
        <p className="mt-1 text-xs text-slate-300/90">
          7 chapitres — Casablanca-Settat 2026
        </p>
      </div>
      <nav
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-col md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
        aria-label="Chapitres"
      >
        {ALL_CHAPTER_METAS.map((ch, i) => {
          const active = ch.id === activeChapterId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(ch.id)}
              className={`flex min-w-[200px] shrink-0 flex-col rounded-xl px-3 py-2.5 text-left transition md:min-w-0 ${
                active
                  ? "border border-srm-cyan/50 bg-srm-cyan/15 text-white shadow-[0_0_20px_rgba(0,242,255,0.12)]"
                  : "border border-transparent bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]"
              }`}
            >
              <span className="text-[11px] font-medium text-srm-cyan/80">
                Chapitre {i + 1}
              </span>
              <span className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug">
                {ch.name}
              </span>
              <span className="mt-1 text-[11px] text-slate-400">
                {ch.questionCount} questions
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
