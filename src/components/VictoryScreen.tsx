import { useEffect, useRef } from 'react';
import { BookOpenCheck, Crown, RotateCcw, Trophy } from 'lucide-react';
import { KNOWLEDGE_SUMMARY, TEAM_FLAGS } from '../data/questions';
import type { Team } from '../types/game';
import { ClassShipSvg, IndependenceIslandSvg } from './NauticalIcons';
import { TeamFlagBadge } from './TeamFlagIcons';

interface VictoryScreenProps {
  teams: Team[];
  onPlayAgain: () => void;
}

export function VictoryScreen({ teams, onPlayAgain }: VictoryScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const indexedTeams = teams.map((t, idx) => ({
    ...t,
    flagKey: t.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length],
  }));
  const sortedTeams = [...indexedTeams].sort((a, b) => b.score - a.score);
  const topScore = sortedTeams[0]?.score ?? 0;
  const winners = sortedTeams.filter((t) => t.score === topScore);
  const podiumTeams = sortedTeams.slice(0, 3);
  const restTeams = sortedTeams.slice(3);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['#ffc94a', '#e5484d', '#3fb6b2', '#3ccf7a', '#a855f7', '#fbf1d6'];
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      vx: (Math.random() - 0.5) * 2.2,
      vy: 1.8 + Math.random() * 2.6,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
    }));

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > canvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Re-order podium visually on sm+: [#2 (left), #1 (center tall), #3 (right)]
  const podiumVisualOrder =
    podiumTeams.length === 3
      ? [
          { team: podiumTeams[1], rank: 2, heightClass: 'sm:h-24', bgClass: 'bg-slate-200' },
          { team: podiumTeams[0], rank: 1, heightClass: 'sm:h-32', bgClass: 'bg-[var(--gold)]' },
          { team: podiumTeams[2], rank: 3, heightClass: 'sm:h-20', bgClass: 'bg-amber-300' },
        ]
      : podiumTeams.map((team, idx) => ({
          team,
          rank: idx + 1,
          heightClass: idx === 0 ? 'sm:h-28' : 'sm:h-22',
          bgClass: idx === 0 ? 'bg-[var(--gold)]' : 'bg-slate-200',
        }));

  return (
    <div className="relative min-h-dvh w-full bg-[radial-gradient(ellipse_at_top,var(--sea-shallow)_0%,var(--sea-mid)_40%,var(--sea-deep)_100%)] flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        aria-hidden="true"
      />

      <main className="relative z-10 w-full max-w-5xl bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-[3px] border-[var(--ink)] rounded-3xl shadow-[0_12px_0_#2b1e12,0_24px_48px_rgba(0,0,0,0.45)] p-4 sm:p-6 space-y-4 text-[var(--ink)]">
        {/* Hero Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b-2 border-[var(--parchment-dark)] pb-3">
          <div className="flex items-center gap-3">
            <ClassShipSvg
              className="w-16 h-14 sm:w-20 sm:h-16 animate-ship-bob shrink-0"
              sailColor={winners[0]?.color ?? '#fbf1d6'}
              flagKey={winners[0]?.flagKey}
            />
            <IndependenceIslandSvg className="w-20 h-16 sm:w-24 sm:h-20 shrink-0" />
          </div>

          <div className="text-center sm:text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[var(--success)]/25 border border-[var(--ink)] text-[var(--ink)] text-xs sm:text-sm font-extrabold">
              <Trophy className="w-4 h-4 text-[var(--gold-dark)]" />
              <span>Hoàn thành 10/10 chặng hải trình</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--sea-deep)] mt-1">
              Tàu đã cập bến Đảo Độc Lập!
            </h1>
          </div>
        </div>

        {/* Top-3 Podium */}
        <section aria-label="Bục vinh danh" className="space-y-2.5">
          <div className="text-center text-sm sm:text-base font-extrabold text-[var(--sea-deep)]">
            {winners.length > 1 ? 'Đồng hạng nhất: ' : 'Tổ xuất sắc nhất: '}
            <span className="text-[var(--danger)]">
              {winners.map((w) => w.name.trim() || 'Tổ').join(' & ')}
            </span>{' '}
            ({topScore} điểm)
          </div>

          <div
            className={`grid grid-cols-1 ${
              podiumVisualOrder.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
            } gap-2.5 sm:items-end`}
          >
            {podiumVisualOrder.map(({ team, rank, heightClass, bgClass }) => {
              const isFirst = team.score === topScore && topScore > 0;
              return (
                <div
                  key={team.id}
                  className={`flex flex-col justify-between rounded-2xl border-[2.5px] border-[var(--ink)] p-3 shadow-[0_4px_0_#3b2a1a] ${bgClass} ${heightClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <TeamFlagBadge
                        color={team.color}
                        flag={team.flagKey}
                        className="w-8 h-8 shrink-0"
                      />
                      <span className="font-extrabold text-sm sm:text-base truncate">
                        {team.name.trim() || 'Tổ'}
                      </span>
                    </div>
                    {isFirst ? (
                      <Crown className="w-6 h-6 text-[var(--ink)] fill-white shrink-0" />
                    ) : (
                      <span className="font-display font-extrabold text-sm px-2 py-0.5 rounded-full bg-white/80 border border-[var(--ink)]">
                        #{rank}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-wider opacity-80">
                      Hạng {rank}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-extrabold text-[var(--sea-deep)]">
                      {team.score} điểm
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {restTeams.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {restTeams.map((team, idx) => (
                <div
                  key={team.id}
                  className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/85 border-2 border-[var(--parchment-dark)]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-extrabold text-[var(--sea-deep)]">
                      #{idx + 4}
                    </span>
                    <TeamFlagBadge
                      color={team.color}
                      flag={team.flagKey}
                      className="w-6 h-6 shrink-0"
                    />
                    <span className="font-bold text-sm truncate">
                      {team.name.trim() || 'Tổ'}
                    </span>
                  </div>
                  <span className="font-extrabold text-sm text-[var(--sea-deep)] shrink-0">
                    {team.score} điểm
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Verbatim Knowledge Summary */}
        <section
          aria-labelledby="knowledge-summary-heading"
          className="rounded-2xl bg-white/90 border-[2.5px] border-[var(--ink)] p-3.5 sm:p-4 shadow-inner"
        >
          <h2
            id="knowledge-summary-heading"
            className="flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[var(--danger)] mb-1.5"
          >
            <BookOpenCheck className="w-5 h-5" />
            <span>Chốt chuẩn kiến thức</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg font-extrabold leading-relaxed text-[var(--ink)]">
            {KNOWLEDGE_SUMMARY}
          </p>
        </section>

        {/* Replay CTA */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-2xl bg-[linear-gradient(180deg,#e5484d_0%,#b91c1c_100%)] hover:brightness-110 active:translate-y-0.5 text-[var(--foam)] font-display font-extrabold text-lg border-[3px] border-[var(--ink)] shadow-[0_4px_0_#3b2a1a] transition cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Chơi lại từ đầu</span>
          </button>
        </div>
      </main>
    </div>
  );
}
