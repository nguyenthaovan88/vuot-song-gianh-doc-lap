import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { QuestionItem, Team } from '../types/game';
import { ObjectIcon } from '../components/NauticalIcons';
import { ShipArt } from './Art';
import { DOCK, ROUTE_D, START, STATIONS, STOPS, easeInOut, reducedMotion, stopLengths } from './layout';

interface Props {
  questions: QuestionItem[];
  solvedIds: number[];
  activeQuestionId: number | null;
  lastScoredTeam: Team | null;
  onSelectQuestion: (id: number) => void;
  onDockVictory: () => void;
}

const PARK_GAP = 74;

export function MapBoard({
  questions,
  solvedIds,
  activeQuestionId,
  lastScoredTeam,
  onSelectQuestion,
  onDockVictory,
}: Props) {
  const pathRef = useRef<SVGPathElement>(null);
  const goldRef = useRef<SVGPathElement>(null);
  const goldCoreRef = useRef<SVGPathElement>(null);
  const wakeRef = useRef<SVGPathElement>(null);
  const shipRef = useRef<HTMLDivElement>(null);
  const curLen = useRef<number | null>(null);
  const flip = useRef(1);
  const dockCb = useRef(onDockVictory);
  dockCb.current = onDockVictory;
  const [lens, setLens] = useState<number[] | null>(null);
  const [docking, setDocking] = useState(false);
  const [moving, setMoving] = useState(false);

  const solvedCount = solvedIds.length;
  const allSolved = solvedCount >= questions.length;

  useLayoutEffect(() => {
    if (pathRef.current) setLens(stopLengths(pathRef.current));
  }, []);

  const place = useCallback((len: number) => {
    const path = pathRef.current;
    const ship = shipRef.current;
    if (!path || !ship) return;
    const total = path.getTotalLength();
    const p = path.getPointAtLength(len);
    const a = path.getPointAtLength(Math.max(0, len - 4));
    const b = path.getPointAtLength(Math.min(total, len + 4));
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const mag = Math.hypot(dx, dy) || 1;
    if (Math.abs(dx) / mag > 0.35) flip.current = dx < 0 ? -1 : 1;
    const raw = (Math.atan2(flip.current === 1 ? dy : -dy, flip.current === 1 ? dx : -dx) * 180) / Math.PI;
    const ang = Math.max(-24, Math.min(24, raw));
    ship.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${ang}deg) scaleX(${flip.current})`;
    goldRef.current?.setAttribute('stroke-dasharray', `${len} 99999`);
    goldCoreRef.current?.setAttribute('stroke-dasharray', `${len} 99999`);
    const wake = Math.min(150, len);
    wakeRef.current?.setAttribute('stroke-dasharray', `${wake} 99999`);
    wakeRef.current?.setAttribute('stroke-dashoffset', `${-(len - wake)}`);
  }, []);

  const parkLen = useCallback(
    (k: number) => {
      if (!lens) return 0;
      if (k <= 0 || k >= STOPS.length - 1) return lens[Math.max(0, Math.min(k, STOPS.length - 1))];
      return Math.max(lens[k - 1], lens[k] - PARK_GAP);
    },
    [lens]
  );

  useEffect(() => {
    if (!lens) return;
    const target = docking ? lens[STOPS.length - 1] : parkLen(solvedCount);
    const from = curLen.current ?? target;
    if (curLen.current === null || reducedMotion() || Math.abs(target - from) < 1) {
      curLen.current = target;
      place(target);
      if (docking) {
        const t = window.setTimeout(() => dockCb.current(), reducedMotion() ? 200 : 600);
        return () => window.clearTimeout(t);
      }
      return;
    }
    const dur = Math.min(3200, Math.max(900, Math.abs(target - from) * 3));
    let raf = 0;
    const t0 = performance.now();
    setMoving(true);
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const len = from + (target - from) * easeInOut(t);
      curLen.current = len;
      place(len);
      if (t < 1) raf = requestAnimationFrame(step);
      else {
        setMoving(false);
        if (docking) window.setTimeout(() => dockCb.current(), 500);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [lens, solvedCount, docking, parkLen, place]);

  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 1600 900" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <filter id="mb-glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        {/* luồng nước sâu làm đường hải trình */}
        <path d={ROUTE_D} fill="none" stroke="#04263f" strokeOpacity="0.35" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
        <path d={ROUTE_D} fill="none" stroke="#e8fbff" strokeOpacity="0.16" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
        <path
          ref={pathRef}
          d={ROUTE_D}
          fill="none"
          stroke="#fbf1d6"
          strokeOpacity="0.85"
          strokeWidth="7"
          strokeDasharray="2 22"
          strokeLinecap="round"
        />
        <path ref={goldRef} d={ROUTE_D} fill="none" stroke="#ffc94a" strokeOpacity="0.55" strokeWidth="22" strokeLinecap="round" strokeDasharray="0 99999" filter="url(#mb-glow)" />
        <path
          d={ROUTE_D}
          fill="none"
          stroke="#ffd860"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="0 99999"
          ref={goldCoreRef}
        />
        <path
          ref={wakeRef}
          d={ROUTE_D}
          fill="none"
          stroke="#ffffff"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="0 99999"
          style={{ opacity: moving ? 0.55 : 0, transition: 'opacity 0.4s' }}
        />
      </svg>

      <div className="place-plaque" style={{ left: 14, top: 708 }}>
        Bến Thuộc Địa
      </div>
      <div className="place-plaque gold" style={{ left: DOCK.x + 115, top: 108 }}>
        Đảo Độc Lập
      </div>

      {questions.map((q, i) => {
        const pos = STATIONS[i];
        const solved = solvedIds.includes(q.id);
        const active = activeQuestionId === q.id;
        const state = solved ? 'solved' : active ? 'active' : 'open';
        return (
          <button
            key={q.id}
            type="button"
            className={`station ${state}`}
            style={{ left: pos.x, top: pos.y, animationDelay: `${(i % 4) * -0.7}s` }}
            disabled={solved || docking}
            onClick={() => onSelectQuestion(q.id)}
            aria-label={`Trạm ${i + 1}: ${q.objectName}${solved ? ' (đã qua)' : ''}`}
          >
            <span className="station-ripple" />
            <span className="station-medal">
              <ObjectIcon iconKey={q.iconKey} className="station-icon" />
            </span>
            <span className="station-num">{i + 1}</span>
            {solved && (
              <span className="station-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
            <span className="station-label">{q.objectName}</span>
          </button>
        );
      })}

      <div ref={shipRef} className="ship-anchor" style={{ transform: `translate(${START.x}px, ${START.y}px)` }}>
        <div className={`ship-body ${moving ? 'sailing' : ''}`}>
          <ShipArt sail={lastScoredTeam?.color ?? '#fbf1d6'} flag={lastScoredTeam?.flag} size={108} />
        </div>
      </div>

      {allSolved && !docking && (
        <button type="button" className="dock-cta" onClick={() => setDocking(true)}>
          <span className="dock-cta-sub">Đã vượt qua 10 chặng!</span>
          Cập bến Đảo Độc Lập
        </button>
      )}
    </div>
  );
}
