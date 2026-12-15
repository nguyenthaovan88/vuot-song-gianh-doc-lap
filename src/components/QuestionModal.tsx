import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  Pause,
  Play,
  RotateCcw,
  Ship,
  Waves,
  X,
  XCircle,
} from 'lucide-react';
import { TEAM_FLAGS } from '../data/questions';
import type { QuestionItem, Team } from '../types/game';
import { sound } from '../utils/sound';
import { ObjectIcon } from './NauticalIcons';
import { TeamFlagBadge } from './TeamFlagIcons';

interface QuestionModalProps {
  question: QuestionItem;
  teams: Team[];
  onClose: () => void;
  onComplete: (questionId: number, awardedTeamId: string | null) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const INITIAL_SECONDS = 15;

export function QuestionModal({
  question,
  teams,
  onClose,
  onComplete,
}: QuestionModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [isShakingModal, setIsShakingModal] = useState(false);
  const [resolvedMode, setResolvedMode] = useState<'none' | 'correct' | 'revealed'>('none');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const awardBoxRef = useRef<HTMLDivElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const isResolved = resolvedMode !== 'none';

  useEffect(() => {
    if (resolvedMode === 'correct') {
      awardBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [resolvedMode]);

  // Mini confetti burst when correct
  useEffect(() => {
    if (!showConfetti) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const colors = ['#ffc94a', '#3ccf7a', '#e5484d', '#3b82f6', '#ffffff'];
    const pieces = Array.from({ length: 48 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 9,
      vy: -4 - Math.random() * 6,
      size: 6 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.life -= 0.022;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
        }
      }
      ctx.globalAlpha = 1;
      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [showConfetti]);

  // Countdown tick effect
  useEffect(() => {
    if (!timerRunning || isResolved) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      sound.playTimeUp();
      return;
    }

    const timerId = window.setTimeout(() => {
      const next = secondsLeft - 1;
      setSecondsLeft(next);
      if (next === 0) {
        setTimerRunning(false);
        sound.playTimeUp();
      } else if (next <= 5) {
        sound.playUrgentTick();
      } else {
        sound.playTick();
      }
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [timerRunning, secondsLeft, isResolved]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isResolved) {
        onClose();
      } else if (
        e.code === 'Space' &&
        !isResolved &&
        !(e.target instanceof HTMLButtonElement)
      ) {
        e.preventDefault();
        setTimerRunning((prev) => {
          if (!prev && secondsLeft === 0) setSecondsLeft(INITIAL_SECONDS);
          return !prev;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isResolved, onClose, secondsLeft]);

  const handleToggleTimer = () => {
    sound.playClick();
    if (!timerRunning && secondsLeft === 0) {
      setSecondsLeft(INITIAL_SECONDS);
    }
    setTimerRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    sound.playClick();
    setTimerRunning(false);
    setSecondsLeft(INITIAL_SECONDS);
  };

  const handleOptionClick = (idx: number) => {
    if (isResolved || wrongIndices.includes(idx)) return;

    if (idx === question.correctIndex) {
      sound.playCorrect();
      setTimerRunning(false);
      setResolvedMode('correct');
      setShowConfetti(true);
      setFeedbackBanner('Chính xác! Hãy chọn tổ trả lời đúng để cộng +1 điểm.');
    } else {
      sound.playWrong();
      setWrongIndices((prev) => [...prev, idx]);
      setIsShakingModal(true);
      setFeedbackBanner(
        'Sóng đánh nhẹ! Chưa chính xác — nhường quyền cho tổ giơ tay nhanh tiếp theo.'
      );
      window.setTimeout(() => setIsShakingModal(false), 240);
    }
  };

  const handleRevealAnswer = () => {
    if (isResolved) return;
    sound.playClick();
    setTimerRunning(false);
    setSelectedTeamId(null);
    setResolvedMode('revealed');
    setFeedbackBanner('Đã mở đáp án chuẩn. Không cộng điểm tổ nào, sẵn sàng tiến tàu.');
  };

  const timerRatio = (secondsLeft / INITIAL_SECONDS) * 100;
  const timerUrgent = secondsLeft <= 5 && secondsLeft > 0;
  const timerZero = secondsLeft === 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/72 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-modal-title"
    >
      {/* Parchment Scroll Container */}
      <div
        className={`relative w-full sm:max-w-5xl max-h-[94dvh] flex flex-col bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-[3px] border-[var(--ink)] rounded-t-3xl sm:rounded-3xl shadow-[0_14px_0_#2b1e12,0_24px_56px_rgba(0,0,0,0.55)] overflow-hidden text-[var(--ink)] ${
          isShakingModal ? 'animate-shake-gentle' : ''
        }`}
      >
        {showConfetti && (
          <canvas
            ref={confettiCanvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full z-30"
            aria-hidden="true"
          />
        )}

        {/* Top Wooden Roller Bar */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[linear-gradient(180deg,#0e476d_0%,var(--sea-deep)_100%)] text-[var(--foam)] border-b-[3px] border-[var(--ink)] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[var(--parchment-light)] border-2 border-[var(--gold)] flex items-center justify-center shrink-0 shadow">
              <ObjectIcon iconKey={question.iconKey} className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm text-[var(--gold)] font-extrabold">
                Trạm {question.id}/10 • {question.objectName}
              </div>
              <h2
                id="question-modal-title"
                className="font-display text-lg sm:text-2xl font-extrabold truncate leading-tight"
              >
                Thử thách hải trình
              </h2>
            </div>
          </div>

          {!isResolved && (
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center shadow-[0_2px_0_#3b2a1a] transition cursor-pointer shrink-0"
              aria-label="Đóng câu hỏi"
              title="Quay lại bản đồ"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3">
          {/* 15s Timer Bar */}
          <div className="rounded-2xl bg-white/80 border-2 border-[var(--parchment-dark)] p-3 sm:p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <Clock
                  className={`w-5 h-5 ${
                    timerZero
                      ? 'text-[var(--danger)]'
                      : timerUrgent
                        ? 'text-amber-600'
                        : 'text-[var(--sea-deep)]'
                  }`}
                />
                <span className="text-sm sm:text-base font-extrabold text-[var(--sea-deep)]">
                  Thời gian suy nghĩ:
                </span>
                <span
                  className={`font-display text-2xl sm:text-3xl font-extrabold tabular-nums leading-none ${
                    timerZero
                      ? 'text-[var(--danger)]'
                      : timerUrgent
                        ? 'text-amber-600'
                        : 'text-[var(--sea-deep)]'
                  }`}
                >
                  {secondsLeft}s
                </span>
                {timerZero && (
                  <span className="text-xs sm:text-sm font-extrabold px-2.5 py-0.5 rounded-full bg-red-100 border border-[var(--danger)] text-[var(--danger)]">
                    Hết giờ!
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleTimer}
                  disabled={isResolved}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 border-[var(--ink)] shadow-[0_2px_0_#3b2a1a] transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    timerRunning
                      ? 'bg-[var(--gold)] text-[var(--ink)]'
                      : 'bg-[var(--sea-deep)] text-[var(--foam)]'
                  }`}
                >
                  {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{timerRunning ? 'Tạm dừng' : 'Bắt đầu'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  disabled={isResolved}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border-2 border-[var(--ink)] text-[var(--ink)] text-xs sm:text-sm font-extrabold shadow-[0_2px_0_#3b2a1a] transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset 15s</span>
                </button>
              </div>
            </div>

            <div className="h-3 w-full rounded-full bg-[#3b2a1a]/15 border border-[#3b2a1a]/30 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  timerZero
                    ? 'bg-[var(--danger)]'
                    : timerUrgent
                      ? 'bg-[var(--gold)]'
                      : 'bg-[var(--success)]'
                }`}
                style={{ width: `${timerRatio}%` }}
              />
            </div>
          </div>

          {/* Question Text (High-contrast large classroom readable) */}
          <div className="rounded-2xl bg-white/95 border-2 border-[var(--ink)] p-4 sm:p-5 shadow-xs">
            <p className="text-[clamp(1.05rem,1.85vw,1.95rem)] font-extrabold leading-snug text-[var(--ink)]">
              {question.question}
            </p>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {question.options.map((opt, idx) => {
              const isWrong = wrongIndices.includes(idx);
              const isCorrectOption = isResolved && idx === question.correctIndex;

              let cardClass =
                'bg-white/95 hover:bg-[#fff6d6] border-[var(--ink)] text-[var(--ink)] shadow-[0_4px_0_#3b2a1a]';
              if (isCorrectOption) {
                cardClass =
                  'bg-[var(--success)] border-[var(--ink)] text-[var(--ink)] shadow-[0_4px_0_#14532d]';
              } else if (isWrong) {
                cardClass =
                  'bg-red-50 border-red-400 text-red-800/75 line-through opacity-75 cursor-not-allowed';
              } else if (isResolved) {
                cardClass = 'bg-white/55 border-stone-400 text-stone-500 cursor-default';
              }

              return (
                <button
                  key={OPTION_LETTERS[idx]}
                  type="button"
                  onClick={() => handleOptionClick(idx)}
                  disabled={isResolved || isWrong}
                  className={`flex items-start gap-3 text-left p-3.5 sm:p-4 rounded-2xl border-[2.5px] transition cursor-pointer active:translate-y-0.5 ${cardClass}`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl font-display font-extrabold text-base sm:text-lg flex items-center justify-center border-2 border-[var(--ink)] shrink-0 ${
                      isCorrectOption
                        ? 'bg-white text-emerald-800'
                        : isWrong
                          ? 'bg-red-200 text-red-900'
                          : 'bg-[var(--sea-deep)] text-[var(--gold)]'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 text-[clamp(0.95rem,1.25vw,1.3rem)] font-bold leading-snug pt-0.5">
                    {opt}
                  </span>
                  {isCorrectOption && (
                    <CheckCircle2 className="w-6 h-6 shrink-0 text-[var(--ink)] mt-0.5" />
                  )}
                  {isWrong && <XCircle className="w-6 h-6 shrink-0 text-[var(--danger)] mt-0.5" />}
                </button>
              );
            })}
          </div>

          {/* Feedback Banner */}
          {feedbackBanner && (
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm sm:text-base font-extrabold border-2 ${
                isResolved
                  ? 'bg-emerald-100 border-emerald-700 text-emerald-950'
                  : 'bg-sky-100 border-[var(--sea-deep)] text-[var(--sea-deep)]'
              }`}
            >
              {!isResolved && <Waves className="w-5 h-5 shrink-0 text-[var(--sea-mid)]" />}
              <span>{feedbackBanner}</span>
            </div>
          )}

          {/* Award Team Box */}
          {resolvedMode === 'correct' && (
            <div
              ref={awardBoxRef}
              className="rounded-2xl bg-[var(--sea-deep)] text-[var(--foam)] p-3.5 sm:p-4 space-y-2.5 border-2 border-[var(--ink)]"
            >
              <div className="text-sm sm:text-base font-extrabold text-[var(--gold)]">
                Chọn tổ trả lời đúng để cộng +1 điểm:
              </div>
              <div className="flex flex-wrap gap-2">
                {teams.map((team, idx) => {
                  const active = selectedTeamId === team.id;
                  const flag = team.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length];
                  return (
                    <button
                      key={team.id}
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setSelectedTeamId(team.id);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm sm:text-base font-extrabold border-2 transition cursor-pointer ${
                        active
                          ? 'bg-[var(--gold)] text-[var(--ink)] border-white scale-[1.03] shadow-md'
                          : 'bg-white/12 hover:bg-white/22 text-white border-white/30'
                      }`}
                    >
                      <TeamFlagBadge color={team.color} flag={flag} className="w-6 h-6 shrink-0" />
                      <span>{team.name.trim() || `Tổ ${idx + 1}`}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedTeamId('__none__');
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-sm sm:text-base font-extrabold border-2 transition cursor-pointer ${
                    selectedTeamId === '__none__'
                      ? 'bg-[var(--parchment-light)] text-[var(--ink)] border-white'
                      : 'bg-white/12 hover:bg-white/22 text-stone-200 border-white/30'
                  }`}
                >
                  Không cộng điểm
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Wooden Roller Footer */}
        <div className="px-4 sm:px-6 py-3 bg-[var(--parchment-dark)]/45 border-t-2 border-[var(--ink)] flex flex-wrap items-center justify-between gap-2 shrink-0">
          {!isResolved ? (
            <>
              <button
                type="button"
                onClick={handleRevealAnswer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 hover:bg-white border-2 border-[var(--ink)] text-xs sm:text-sm font-extrabold text-[var(--ink)] shadow-[0_2px_0_#3b2a1a] transition cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>Hiện đáp án &amp; đi tiếp</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/80 hover:bg-white border-2 border-[var(--ink)] text-xs sm:text-sm font-extrabold text-[var(--ink)] shadow-[0_2px_0_#3b2a1a] transition cursor-pointer"
              >
                Quay lại bản đồ
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={resolvedMode === 'correct' && selectedTeamId === null}
              onClick={() => {
                sound.playShipAdvance();
                const awarded =
                  resolvedMode === 'correct' &&
                  selectedTeamId &&
                  selectedTeamId !== '__none__'
                    ? selectedTeamId
                    : null;
                onComplete(question.id, awarded);
              }}
              className="w-full sm:w-auto ml-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[var(--success)] hover:brightness-105 disabled:bg-stone-300 text-[var(--ink)] font-display font-extrabold text-base sm:text-lg border-2 border-[var(--ink)] shadow-[0_3px_0_#3b2a1a] transition cursor-pointer disabled:cursor-not-allowed"
            >
              <Ship className="w-5 h-5" />
              <span>
                {resolvedMode === 'correct' && selectedTeamId === null
                  ? 'Hãy chọn tổ ở trên để tiến tàu'
                  : 'Xác nhận & Tiến tàu +1 chặng'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
