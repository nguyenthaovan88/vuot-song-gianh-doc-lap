import { Check, Flag, Lock } from 'lucide-react';
import type { QuestionItem } from '../types/game';
import {
  ClassShipSvg,
  ColonialPortSvg,
  IndependenceIslandSvg,
  ObjectIcon,
} from './NauticalIcons';

interface SeaMapMobileProps {
  questions: QuestionItem[];
  solvedIds: number[];
  activeQuestionId: number | null;
  onSelectQuestion: (id: number) => void;
  onDockVictory: () => void;
}

export function SeaMapMobile({
  questions,
  solvedIds,
  activeQuestionId,
  onSelectQuestion,
  onDockVictory,
}: SeaMapMobileProps) {
  const solvedCount = solvedIds.length;
  const allSolved = solvedCount === questions.length;
  const progressPercent = (solvedCount / questions.length) * 100;

  return (
    <div className="md:hidden flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-[radial-gradient(ellipse_at_top,var(--sea-mid)_0%,var(--sea-deep)_85%)]">
      {/* Compact Sea Voyage Progress Card */}
      <section
        aria-label="Hải trình con tàu"
        className="rounded-2xl bg-[linear-gradient(180deg,var(--sea-mid)_0%,var(--sea-deep)_100%)] border-[2.5px] border-[var(--parchment-dark)] p-3 shadow-lg"
      >
        <div className="flex items-center justify-between text-xs font-extrabold text-[var(--parchment)] mb-2">
          <span>Bến Thuộc Địa</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--gold)] text-[var(--ink)] border border-[var(--ink)]">
            Chặng {solvedCount}/{questions.length}
          </span>
          <span>Đảo Độc Lập</span>
        </div>

        <div className="relative h-14 flex items-center">
          <ColonialPortSvg className="w-11 h-10 shrink-0 z-10" />
          <div className="relative flex-1 mx-2 h-3 rounded-full bg-[#062236] border-2 border-[var(--ink)] overflow-visible">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--gold)] to-[var(--success)] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-500 z-20"
              style={{ left: `${Math.max(8, Math.min(92, progressPercent))}%` }}
            >
              <ClassShipSvg className="w-12 h-11 animate-ship-bob drop-shadow" />
            </div>
          </div>
          <IndependenceIslandSvg className="w-13 h-11 shrink-0 z-10" />
        </div>

        {allSolved && (
          <button
            type="button"
            onClick={onDockVictory}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[linear-gradient(180deg,var(--gold)_0%,var(--gold-dark)_100%)] text-[var(--ink)] font-extrabold text-sm shadow-[0_3px_0_#3b2a1a] border-2 border-[var(--ink)] cursor-pointer"
          >
            <Flag className="w-4 h-4" />
            <span>Xác nhận tàu cập bến Đảo Độc Lập</span>
          </button>
        )}
      </section>

      {/* 2-Column Object Grid */}
      <section aria-label="Danh sách 10 trạm vật thể" className="grid grid-cols-2 gap-2.5 pb-2">
        {questions.map((q) => {
          const isSolved = solvedIds.includes(q.id);
          const isActive = activeQuestionId === q.id;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(q.id)}
              disabled={isSolved}
              className={`relative flex flex-col items-center justify-between text-center rounded-2xl p-3 min-h-[116px] border-[2.5px] transition cursor-pointer ${
                isActive
                  ? 'bg-[var(--parchment-light)] border-[var(--gold)] ring-2 ring-[var(--gold)]'
                  : isSolved
                    ? 'bg-[linear-gradient(180deg,#fff9e6_0%,#fde69a_100%)] border-[var(--gold)] text-[var(--ink)] cursor-default'
                    : 'bg-[linear-gradient(180deg,#d8e6ef_0%,#b5cad8_100%)] border-[var(--ink)] text-[var(--ink)] active:scale-[0.98] shadow-[0_4px_0_#062236]'
              }`}
            >
              <span
                className={`absolute top-2 left-2 w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center border-2 border-[var(--ink)] ${
                  isSolved || isActive
                    ? 'bg-[var(--gold)] text-[var(--ink)]'
                    : 'bg-[var(--sea-deep)] text-[var(--foam)]'
                }`}
              >
                {q.id}
              </span>

              {isSolved ? (
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[var(--success)] border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              ) : (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--sea-deep)] border border-[var(--ink)] text-[var(--foam)] flex items-center justify-center">
                  <Lock className="w-3 h-3" />
                </span>
              )}

              <ObjectIcon iconKey={q.iconKey} className="w-12 h-12 mt-2" />

              <div className="mt-1.5 w-full">
                <div className="px-2 py-0.5 rounded-xl bg-[var(--parchment-light)] border border-[var(--ink)] text-xs font-extrabold leading-tight">
                  {q.objectName}
                </div>
                <div className="text-[11px] font-bold mt-1 text-[var(--sea-deep)]">
                  {isSolved ? 'Đã hoàn thành' : 'Chạm để mở'}
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
