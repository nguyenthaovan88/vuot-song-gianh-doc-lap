import { useEffect, useRef, useState } from 'react';
import { Check, Eye, Pause, Play, RotateCcw, Ship, X } from 'lucide-react';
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


  const ring = 2 * Math.PI * 44;

  return (
    <div className="overlay qm-backdrop" role="dialog" aria-modal="true" aria-labelledby="question-modal-title">
      <div className={`qm-panel ${isShakingModal ? 'shake' : ''}`}>
        <span className="qm-rod top" aria-hidden="true" />
        <span className="qm-rod bottom" aria-hidden="true" />
        {showConfetti && <canvas ref={confettiCanvasRef} className="qm-confetti" aria-hidden="true" />}

        <header className="qm-head">
          <div className="qm-medal">
            <ObjectIcon iconKey={question.iconKey} className="qm-medal-icon" />
          </div>
          <div className="qm-title">
            <div className="qm-kicker">Trạm {question.id}/10 · Thử thách hải trình</div>
            <h2 id="question-modal-title">{question.objectName}</h2>
          </div>

          <div className={`qm-timer ${timerZero ? 'zero' : timerUrgent ? 'urgent' : ''} ${timerRunning ? 'running' : ''}`}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" className="qm-timer-track" />
              <circle
                cx="50"
                cy="50"
                r="44"
                className="qm-timer-fill"
                strokeDasharray={ring}
                strokeDashoffset={ring * (1 - timerRatio / 100)}
              />
            </svg>
            <span className="qm-timer-num">{timerZero ? 'Hết' : secondsLeft}</span>
          </div>
          <div className="qm-timer-btns">
            <button type="button" onClick={handleToggleTimer} disabled={isResolved} className={`game-btn small ${timerRunning ? 'gold' : 'navy'}`}>
              {timerRunning ? <Pause /> : <Play />}
              <span>{timerRunning ? 'Tạm dừng' : 'Bắt đầu 15s'}</span>
            </button>
            <button type="button" onClick={handleResetTimer} disabled={isResolved} className="game-btn small ghost">
              <RotateCcw />
              <span>Đặt lại</span>
            </button>
          </div>

          {!isResolved && (
            <button type="button" onClick={onClose} className="brass-btn qm-close" aria-label="Đóng câu hỏi" title="Quay lại bản đồ">
              <X />
            </button>
          )}
        </header>

        <div className="qm-body">
          <p className="qm-question">{question.question}</p>

          <div className="qm-options">
            {question.options.map((opt, idx) => {
              const isWrong = wrongIndices.includes(idx);
              const isCorrectOption = isResolved && idx === question.correctIndex;
              const state = isCorrectOption ? 'correct' : isWrong ? 'wrong' : isResolved ? 'dim' : '';
              return (
                <button
                  key={OPTION_LETTERS[idx]}
                  type="button"
                  onClick={() => handleOptionClick(idx)}
                  disabled={isResolved || isWrong}
                  className={`qm-option ${state}`}
                >
                  <span className="qm-letter">{isCorrectOption ? <Check /> : isWrong ? <X /> : OPTION_LETTERS[idx]}</span>
                  <span className="qm-option-text">{opt}</span>
                </button>
              );
            })}
          </div>

          {feedbackBanner && resolvedMode !== 'correct' && (
            <div className={`qm-feedback ${isResolved ? 'ok' : 'warn'}`} key={feedbackBanner + wrongIndices.length}>
              {feedbackBanner}
            </div>
          )}

          {resolvedMode === 'correct' && (
            <div ref={awardBoxRef} className="qm-award">
              <div className="qm-award-label">Tổ nào trả lời đúng? Chọn để cộng +1 điểm</div>
              <div className="qm-award-teams">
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
                      className={`qm-team ${active ? 'active' : ''}`}
                      style={{ ['--team' as string]: team.color }}
                    >
                      <TeamFlagBadge color={team.color} flag={flag} className="qm-team-flag" />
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
                  className={`qm-team none ${selectedTeamId === '__none__' ? 'active' : ''}`}
                >
                  Không cộng điểm
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="qm-foot">
          {!isResolved ? (
            <>
              <button type="button" onClick={handleRevealAnswer} className="game-btn ghost">
                <Eye />
                <span>Hiện đáp án &amp; đi tiếp</span>
              </button>
              <button type="button" onClick={onClose} className="game-btn ghost">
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
                  resolvedMode === 'correct' && selectedTeamId && selectedTeamId !== '__none__'
                    ? selectedTeamId
                    : null;
                onComplete(question.id, awarded);
              }}
              className="game-btn green big qm-go"
            >
              <Ship />
              <span>
                {resolvedMode === 'correct' && selectedTeamId === null
                  ? 'Chọn tổ ở trên để tiến tàu'
                  : 'Xác nhận & tiến tàu +1 chặng'}
              </span>
            </button>
          )}
        </footer>

        {resolvedMode === 'correct' && <div className="qm-stamp" aria-hidden="true">Chính xác!</div>}
        {isShakingModal && <div className="qm-splash" aria-hidden="true" />}
      </div>
    </div>
  );
}
