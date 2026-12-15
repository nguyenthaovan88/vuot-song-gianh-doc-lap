import { useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { KNOWLEDGE_SUMMARY, TEAM_FLAGS } from '../data/questions';
import type { Team } from '../types/game';
import { TeamFlagBadge } from './TeamFlagIcons';
import { Stage } from '../game/Stage';
import { SeaScene } from '../game/SeaScene';
import { Crown, ShipArt } from '../game/Art';
import { reducedMotion } from '../game/layout';

interface VictoryScreenProps {
  teams: Team[];
  onPlayAgain: () => void;
}

const PODIUM_ORDER = [1, 0, 2];
const PODIUM_H = [210, 160, 120];

export function VictoryScreen({ teams, onPlayAgain }: VictoryScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const indexedTeams = teams.map((t, idx) => ({
    ...t,
    name: t.name.trim() || `Tổ ${idx + 1}`,
    flagKey: t.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length],
  }));
  const sortedTeams = [...indexedTeams].sort((a, b) => b.score - a.score);
  const topScore = sortedTeams[0]?.score ?? 0;
  const winners = sortedTeams.filter((t) => t.score === topScore);
  const podiumTeams = sortedTeams.slice(0, 3);
  const restTeams = sortedTeams.slice(3);
  const rankOf = (score: number) => sortedTeams.findIndex((t) => t.score === score) + 1;

  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.width = 1600;
    canvas.height = 900;
    const colors = ['#ffc94a', '#3ccf7a', '#e5484d', '#3b82f6', '#ffffff', '#a855f7'];
    const pieces = Array.from({ length: 140 }, () => ({
      x: Math.random() * 1600,
      y: -Math.random() * 900,
      vx: (Math.random() - 0.5) * 2,
      vy: 2 + Math.random() * 3,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      s: 8 + Math.random() * 8,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      ctx.clearRect(0, 0, 1600, 900);
      const fading = now - t0 > 7000;
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        if (p.y > 920 && !fading) p.y = -20;
        if (p.y < 920) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <Stage>
      <SeaScene />
      <div className="victory-shade" />
      <div className="victory-rays" aria-hidden="true" />

      <div className="victory-head">
        <div className="victory-ship">
          <ShipArt size={150} sail={winners[0]?.color} flag={winners[0]?.flagKey} />
        </div>
        <h1 className="logo victory-logo">Cập bến Đảo Độc Lập!</h1>
        <p className="victory-winners">
          {topScore > 0 ? (
            <>
              Vô địch: <b>{winners.map((w) => w.name).join(', ')}</b> với {topScore} điểm
            </>
          ) : (
            'Cả lớp đã cùng nhau hoàn thành hải trình!'
          )}
        </p>
      </div>

      <div className="podium">
        {PODIUM_ORDER.filter((i) => podiumTeams[i]).map((i) => {
          const t = podiumTeams[i];
          const rank = rankOf(t.score);
          return (
            <div key={t.id} className={`podium-col rank-${Math.min(rank, 3)}`} style={{ ['--team' as string]: t.color }}>
              {rank === 1 && t.score > 0 && (
                <span className="podium-crown">
                  <Crown size={56} />
                </span>
              )}
              <TeamFlagBadge color={t.color} flag={t.flagKey} className="podium-flag" />
              <div className="podium-name">{t.name}</div>
              <div className="podium-block" style={{ height: PODIUM_H[i] }}>
                <span className="podium-rank">{rank}</span>
                <span className="podium-score">{t.score} điểm</span>
              </div>
            </div>
          );
        })}
      </div>

      {restTeams.length > 0 && (
        <div className="victory-rest">
          {restTeams.map((t) => (
            <span key={t.id} className="rest-chip">
              <b>#{rankOf(t.score)}</b>
              <TeamFlagBadge color={t.color} flag={t.flagKey} className="rest-flag" />
              {t.name} · {t.score} điểm
            </span>
          ))}
        </div>
      )}

      <div className="parchment-card victory-summary">
        <h2>Kho báu tri thức</h2>
        <p>{KNOWLEDGE_SUMMARY}</p>
      </div>

      <button type="button" className="game-btn red big victory-again" onClick={onPlayAgain}>
        <RotateCcw />
        <span>Chơi ván mới</span>
      </button>

      <canvas ref={canvasRef} className="victory-confetti" aria-hidden="true" />
    </Stage>
  );
}
