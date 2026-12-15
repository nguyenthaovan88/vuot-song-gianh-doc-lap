import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Flag, Lock, Sparkles } from 'lucide-react';
import { TEAM_FLAGS } from '../data/questions';
import type { QuestionItem, Team } from '../types/game';
import {
  ClassShipSvg,
  ColonialPortSvg,
  CompassRoseSvg,
  IndependenceIslandSvg,
  MiniIslandSvg,
  ObjectIcon,
  SeagullsSvg,
  WhaleSvg,
} from './NauticalIcons';

interface SeaMapDesktopProps {
  questions: QuestionItem[];
  solvedIds: number[];
  activeQuestionId: number | null;
  lastScoredTeam: Team | null;
  teams: Team[];
  onSelectQuestion: (id: number) => void;
  onDockVictory: () => void;
}

const SVG_W = 1600;
const SVG_H = 760;

// Waypoint 0 (Bến Thuộc Địa dock) + Stations 1..10 directly on the S-curve + Waypoint 11 (Đảo Độc Lập)
const ROUTE_POINTS_PCT: Array<{ x: number; y: number }> = [
  { x: 9.5, y: 71 }, // 0: Bến Thuộc Địa
  { x: 16.5, y: 54 }, // 1: Cuộn hải đồ cổ
  { x: 22.5, y: 34 }, // 2: Chiến thuyền Tây Ban Nha
  { x: 31.5, y: 20 }, // 3: Mỏ neo phương Tây
  { x: 40.5, y: 36 }, // 4: Sợi xiềng xích
  { x: 48, y: 52 },   // 5: Rương hàng xuất khẩu
  { x: 58, y: 73 },   // 6: Cuốn sách bị khoá
  { x: 67, y: 57 },   // 7: Bó lúa thu thuế
  { x: 73.5, y: 37 }, // 8: Thanh gươm Mác-tan
  { x: 82.5, y: 20 }, // 9: Ngọn đuốc Gia-va
  { x: 86, y: 55 },  // 10: Chiếc la bàn vàng (ngay trước bến Độc Lập)
  { x: 92, y: 27 },  // 11: Đảo Độc Lập
];

function toSvgPt(p: { x: number; y: number }): { x: number; y: number } {
  return { x: (p.x / 100) * SVG_W, y: (p.y / 100) * SVG_H };
}

// Catmull-Rom spline converted to smooth cubic Bezier SVG path
function buildSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return '';
  const pts = points.map(toSvgPt);
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function SeaMapDesktop({
  questions,
  solvedIds,
  activeQuestionId,
  lastScoredTeam,
  teams,
  onSelectQuestion,
  onDockVictory,
}: SeaMapDesktopProps) {
  const solvedCount = solvedIds.length;
  const allSolved = solvedCount === questions.length;

  const fullPathD = useMemo(() => buildSmoothPath(ROUTE_POINTS_PCT), []);
  const routePathRef = useRef<SVGPathElement | null>(null);
  const [totalLength, setTotalLength] = useState(0);
  const [waypointLengths, setWaypointLengths] = useState<number[]>([]);
  const [shipPose, setShipPose] = useState<{
    xPct: number;
    yPct: number;
    angle: number;
    currentLen: number;
  }>({
    xPct: ROUTE_POINTS_PCT[0].x,
    yPct: ROUTE_POINTS_PCT[0].y,
    angle: 0,
    currentLen: 0,
  });
  const currentLenRef = useRef(0);

  // Measure exact arc-length of each station along the SVG Bezier path
  useEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl) return;
    const total = pathEl.getTotalLength();
    setTotalLength(total);

    const samples = 280;
    const sampledPts = Array.from({ length: samples + 1 }, (_, i) => {
      const len = (i / samples) * total;
      const pt = pathEl.getPointAtLength(len);
      return { len, x: pt.x, y: pt.y };
    });

    const lengths = ROUTE_POINTS_PCT.map((wp) => {
      const target = toSvgPt(wp);
      let bestLen = 0;
      let bestDist = Infinity;
      for (const s of sampledPts) {
        const dx = s.x - target.x;
        const dy = s.y - target.y;
        const dist = dx * dx + dy * dy;
        if (dist < bestDist) {
          bestDist = dist;
          bestLen = s.len;
        }
      }
      return bestLen;
    });
    setWaypointLengths(lengths);
  }, [fullPathD]);

  // Animate ship along the curved path when solvedCount changes
  useEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl || waypointLengths.length === 0) return;

    const targetIdx = Math.min(solvedCount, ROUTE_POINTS_PCT.length - 1);
    const targetLen = waypointLengths[targetIdx] ?? 0;
    const startLen = currentLenRef.current;

    if (Math.abs(targetLen - startLen) < 1) {
      const pt = pathEl.getPointAtLength(targetLen);
      currentLenRef.current = targetLen;
      setShipPose({
        xPct: (pt.x / SVG_W) * 100,
        yPct: (pt.y / SVG_H) * 100,
        angle: 0,
        currentLen: targetLen,
      });
      return;
    }

    const duration = 1350;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = easeInOutCubic(t);
      const len = startLen + (targetLen - startLen) * eased;
      currentLenRef.current = len;

      const pt = pathEl.getPointAtLength(len);
      const ahead = pathEl.getPointAtLength(Math.min(totalLength, len + 12));
      const rawDeg = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
      const clampedAngle = t < 1 ? Math.max(-18, Math.min(18, rawDeg * 0.45)) : 0;

      setShipPose({
        xPct: (pt.x / SVG_W) * 100,
        yPct: (pt.y / SVG_H) * 100,
        angle: clampedAngle,
        currentLen: len,
      });

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [solvedCount, waypointLengths, totalLength]);

  const lastTeamIndex = lastScoredTeam
    ? teams.findIndex((t) => t.id === lastScoredTeam.id)
    : -1;
  const shipSailColor = lastScoredTeam ? lastScoredTeam.color : '#fbf1d6';
  const shipFlagKey = lastScoredTeam
    ? lastScoredTeam.flag ?? TEAM_FLAGS[Math.max(0, lastTeamIndex) % TEAM_FLAGS.length]
    : undefined;

  const progressDashOffset =
    totalLength > 0 ? Math.max(0, totalLength - shipPose.currentLen) : totalLength;

  return (
    <div className="hidden md:flex flex-1 min-h-0 w-full px-3 lg:px-4 py-2 items-center justify-center">
      {/* Vintage Parchment Map Outer Border */}
      <div className="relative w-full h-full max-w-[1860px] rounded-3xl p-1.5 bg-[linear-gradient(135deg,var(--parchment)_0%,var(--parchment-dark)_100%)] border-[3px] border-[var(--ink)] shadow-2xl">
        {/* Inner Ocean Map Canvas */}
        <div className="relative w-full h-full rounded-[20px] overflow-hidden border-[3px] border-[var(--ink)] bg-[radial-gradient(ellipse_at_50%_45%,var(--sea-mid)_0%,var(--sea-deep)_78%,#072840_100%)] select-none">
          {/* Decorative Ambient Clouds (subtle, transform/opacity only) */}
          <div
            className="animate-cloud-drift pointer-events-none absolute top-[7%] left-[22%] w-40 h-14 rounded-full bg-white blur-2xl opacity-15"
            aria-hidden="true"
          />
          <div
            className="animate-cloud-drift pointer-events-none absolute top-[62%] left-[44%] w-52 h-16 rounded-full bg-[#e8fbff] blur-2xl opacity-10"
            style={{ animationDelay: '-7s' }}
            aria-hidden="true"
          />

          {/* Main Chart SVG Layer (Grid, Decorative Sea Elements & S-Curve Route) */}
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="shallowGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3fb6b2" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#3fb6b2" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Shallow turquoise glow around start port, destination island, and islets */}
            <ellipse cx="130" cy="590" rx="220" ry="130" fill="url(#shallowGlow)" />
            <ellipse cx="1465" cy="215" rx="240" ry="155" fill="url(#shallowGlow)" />
            <ellipse cx="360" cy="610" rx="140" ry="70" fill="url(#shallowGlow)" />
            <ellipse cx="1050" cy="145" rx="150" ry="75" fill="url(#shallowGlow)" />

            {/* Subtle lat/lon chart lines */}
            <g stroke="#f3e2b8" strokeOpacity="0.1" strokeWidth="1.5">
              {[152, 304, 456, 608].map((y) => (
                <line key={`h-${y}`} x1="0" y1={y} x2={SVG_W} y2={y} />
              ))}
              {[266, 533, 800, 1066, 1333].map((x) => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={SVG_H} />
              ))}
            </g>

            {/* Subtle hand-drawn wave crests & whirlpool */}
            <g
              className="animate-wave-drift"
              stroke="#e8fbff"
              strokeOpacity="0.18"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <path d="M240 490 q24 -12 48 0 t48 0" />
              <path d="M680 185 q24 -12 48 0 t48 0" />
              <path d="M890 365 q24 -12 48 0 t48 0" />
              <path d="M1230 620 q24 -12 48 0 t48 0" />
              {/* Whirlpool swirl */}
              <path d="M1135 585 c24 -12 42 4 30 22 c-10 15 -34 10 -32 -6 c2 -11 16 -12 18 -3" strokeOpacity="0.2" />
            </g>

            {/* S-Curve Route Shadow Underlay */}
            <path
              d={fullPathD}
              fill="none"
              stroke="#041929"
              strokeOpacity="0.5"
              strokeWidth="12"
              strokeLinecap="round"
            />

            {/* Uncompleted Dashed Cream Route */}
            <path
              ref={routePathRef}
              d={fullPathD}
              fill="none"
              stroke="#fbf1d6"
              strokeOpacity="0.72"
              strokeWidth="6.5"
              strokeDasharray="16 14"
              strokeLinecap="round"
            />

            {/* Completed Solid Gold Route */}
            {totalLength > 0 && (
              <path
                d={fullPathD}
                fill="none"
                stroke="#ffc94a"
                strokeWidth="7.5"
                strokeLinecap="round"
                strokeDasharray={totalLength}
                strokeDashoffset={progressDashOffset}
              />
            )}
          </svg>

          {/* Low-opacity decorative map props (fill empty spaces cleanly) */}
          <div className="pointer-events-none absolute top-[5%] left-[3%] opacity-25">
            <CompassRoseSvg className="w-24 h-24 lg:w-32 lg:h-32" />
          </div>
          <div className="pointer-events-none absolute bottom-[6%] left-[24%] opacity-75">
            <MiniIslandSvg className="w-24 h-16 lg:w-28 lg:h-18" />
          </div>
          <div className="pointer-events-none absolute top-[8%] left-[59%] opacity-70">
            <MiniIslandSvg className="w-20 h-14 lg:w-24 lg:h-16" />
          </div>
          <div className="pointer-events-none absolute top-[20%] left-[56%] opacity-55 animate-float-gentle">
            <WhaleSvg className="w-20 h-14 lg:w-24 lg:h-16" />
          </div>
          <div className="pointer-events-none absolute top-[9%] right-[17%] opacity-60">
            <SeagullsSvg className="w-18 h-10 lg:w-24 lg:h-12" />
          </div>

          {/* Bến Thuộc Địa (Start Fortress) */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
            style={{ left: '7.5%', top: '76%' }}
          >
            <ColonialPortSvg className="w-20 h-18 lg:w-28 lg:h-24 drop-shadow-xl" />
            <span className="-mt-1 px-3 py-0.5 rounded-full bg-[var(--parchment)] border-2 border-[var(--ink)] text-[var(--ink)] text-xs lg:text-sm font-extrabold whitespace-nowrap shadow-md">
              Bến Thuộc Địa
            </span>
          </div>

          {/* Đảo Độc Lập (Large Visual Destination) */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none z-10"
            style={{ left: '92.5%', top: '26%' }}
          >
            <div className={allSolved ? 'animate-float-gentle' : ''}>
              <IndependenceIslandSvg className="w-24 h-20 lg:w-34 lg:h-28 drop-shadow-2xl" />
            </div>
            <span className="-mt-1 px-3.5 py-0.5 rounded-full bg-[linear-gradient(180deg,var(--gold)_0%,var(--gold-dark)_100%)] border-2 border-[var(--ink)] text-[var(--ink)] text-xs lg:text-base font-extrabold whitespace-nowrap shadow-lg">
              Đảo Độc Lập
            </span>
          </div>

          {/* 10 Merged Station Medallions Positioned Directly ON the S-Curve */}
          {questions.map((q, index) => {
            const pt = ROUTE_POINTS_PCT[index + 1];
            const isSolved = solvedIds.includes(q.id);
            const isActive = activeQuestionId === q.id;

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectQuestion(q.id)}
                disabled={isSolved}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--gold)] rounded-full transition-transform duration-200 ${
                  isActive
                    ? 'z-30 scale-115'
                    : isSolved
                      ? 'z-15 cursor-default'
                      : 'z-20 hover:scale-110 active:scale-95 cursor-pointer'
                }`}
                aria-label={`Chặng ${q.id}: ${q.objectName}${isSolved ? ' (Đã qua)' : ''}`}
              >
                {/* Expanding wave ripple on active station */}
                {isActive && (
                  <span
                    className="animate-ripple-ring absolute top-0 w-[clamp(62px,5.2vw,96px)] h-[clamp(62px,5.2vw,96px)] rounded-full border-4 border-[var(--gold)] pointer-events-none"
                    aria-hidden="true"
                  />
                )}

                {/* Circular Medallion */}
                <div
                  className={`relative w-[clamp(60px,5vw,92px)] h-[clamp(60px,5vw,92px)] rounded-full border-[3px] flex items-center justify-center shadow-[0_6px_0_rgba(11,58,91,0.55)] transition ${
                    isActive
                      ? 'bg-[var(--parchment-light)] border-[var(--gold)]'
                      : isSolved
                        ? 'bg-[linear-gradient(180deg,#fff9e6_0%,#fde69a_100%)] border-[var(--gold)]'
                        : 'bg-[linear-gradient(180deg,#d8e6ef_0%,#9eb8ca_100%)] border-[var(--ink)] group-hover:bg-[var(--parchment-light)]'
                  }`}
                >
                  <div className={isSolved || isActive ? '' : 'opacity-80 group-hover:opacity-100 transition-opacity'}>
                    <ObjectIcon
                      iconKey={q.iconKey}
                      className="w-[clamp(36px,3vw,56px)] h-[clamp(36px,3vw,56px)]"
                    />
                  </div>

                  {/* Stage Number Badge */}
                  <span
                    className={`absolute -top-1.5 -left-1.5 w-6 h-6 lg:w-7 lg:h-7 rounded-full text-xs lg:text-sm font-extrabold flex items-center justify-center border-2 border-[var(--ink)] shadow ${
                      isSolved || isActive
                        ? 'bg-[var(--gold)] text-[var(--ink)]'
                        : 'bg-[var(--sea-deep)] text-[var(--foam)]'
                    }`}
                  >
                    {q.id}
                  </span>

                  {/* Status Corner Badge: Checkmark when solved, Lock when not yet reached */}
                  {isSolved ? (
                    <span className="absolute -bottom-1 -right-1 w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[var(--success)] border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center shadow">
                      <Check className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[3]" />
                    </span>
                  ) : (
                    !isActive && (
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-[var(--sea-deep)] border-2 border-[var(--ink)] text-[var(--foam)] flex items-center justify-center shadow">
                        <Lock className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                      </span>
                    )
                  )}
                </div>

                {/* Single-line Parchment Ribbon directly below medallion */}
                <span
                  className={`mt-1 px-2.5 py-0.5 rounded-full border-2 border-[var(--ink)] text-[clamp(0.68rem,0.9vw,0.95rem)] font-extrabold whitespace-nowrap shadow-[0_2px_0_#3b2a1a] leading-tight ${
                    isActive
                      ? 'bg-[var(--gold)] text-[var(--ink)]'
                      : isSolved
                        ? 'bg-[var(--parchment-light)] text-[var(--ink)]'
                        : 'bg-[var(--parchment)] text-[var(--ink)] group-hover:bg-[var(--parchment-light)]'
                  }`}
                >
                  {q.objectName}
                </span>
              </button>
            );
          })}

          {/* Animated Class Ship gliding along the S-curve */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none"
            style={{
              left: `${shipPose.xPct}%`,
              top: `${shipPose.yPct}%`,
              transform: `translate(-50%, -62%) rotate(${shipPose.angle}deg)`,
            }}
          >
            <div className="flex flex-col items-center">
              <ClassShipSvg
                className="w-18 h-16 lg:w-24 lg:h-20 animate-ship-bob drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
                sailColor={shipSailColor}
                flagKey={shipFlagKey}
              />
              <span className="-mt-1.5 px-2.5 py-0.5 rounded-full bg-[var(--danger)] border-2 border-[var(--ink)] text-[var(--foam)] text-[11px] lg:text-xs font-extrabold shadow whitespace-nowrap">
                {lastScoredTeam
                  ? `Tàu lớp • ${lastScoredTeam.name}`
                  : `Tàu lớp (${solvedCount}/10)`}
              </span>
            </div>
          </div>

          {/* Docking Victory CTA when all 10 stages completed */}
          {allSolved && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 pl-4 pr-2 py-1.5 rounded-2xl bg-[var(--parchment-light)] border-[3px] border-[var(--ink)] text-[var(--ink)] text-sm lg:text-base font-extrabold shadow-2xl">
              <Sparkles className="w-5 h-5 text-[var(--gold-dark)] shrink-0" />
              <span className="whitespace-nowrap">Đã vượt qua 10/10 chặng!</span>
              <button
                type="button"
                onClick={onDockVictory}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[linear-gradient(180deg,var(--gold)_0%,var(--gold-dark)_100%)] hover:brightness-110 text-[var(--ink)] font-extrabold text-sm lg:text-base border-2 border-[var(--ink)] shadow-[0_3px_0_#3b2a1a] whitespace-nowrap cursor-pointer"
              >
                <Flag className="w-4 h-4" />
                <span>Xác nhận tàu cập bến Đảo Độc Lập</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
