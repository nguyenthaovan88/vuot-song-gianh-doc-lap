export const W = 1600;
export const H = 900;

export type Pt = { x: number; y: number };

export const START: Pt = { x: 205, y: 640 };
export const DOCK: Pt = { x: 1125, y: 248 };

// 3 hàng chữ S: 1–3 (dưới, trái → phải), 4–7 (giữa, phải → trái), 8–10 (trên, trái → phải)
export const STATIONS: Pt[] = [
  { x: 370, y: 630 },
  { x: 595, y: 640 },
  { x: 820, y: 630 },
  { x: 1060, y: 410 },
  { x: 830, y: 400 },
  { x: 600, y: 410 },
  { x: 370, y: 400 },
  { x: 400, y: 172 },
  { x: 635, y: 164 },
  { x: 870, y: 172 },
];

const TURN_RIGHT: Pt[] = [
  { x: 1020, y: 636 },
  { x: 1172, y: 596 },
  { x: 1198, y: 476 },
];
const TURN_LEFT: Pt[] = [
  { x: 225, y: 388 },
  { x: 168, y: 288 },
  { x: 240, y: 186 },
];

export const ROUTE: Pt[] = [
  START,
  ...STATIONS.slice(0, 3),
  ...TURN_RIGHT,
  ...STATIONS.slice(3, 7),
  ...TURN_LEFT,
  ...STATIONS.slice(7),
  DOCK,
];

// Các điểm dừng của tàu: bến xuất phát, 10 trạm, bến Độc Lập
export const STOPS: Pt[] = [START, ...STATIONS, DOCK];

export function smoothPath(points: Pt[]): string {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export const ROUTE_D = smoothPath(ROUTE);

// Độ dài trên đường cong tại từng điểm dừng, tìm tuần tự để không nhảy nhầm sang hàng khác
export function stopLengths(path: SVGPathElement): number[] {
  const total = path.getTotalLength();
  const n = 1200;
  const out: number[] = [];
  let from = 0;
  for (const s of STOPS) {
    let best = from;
    let bestD = Infinity;
    for (let i = from; i <= n; i++) {
      const p = path.getPointAtLength((i / n) * total);
      const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = i;
      }
      if (bestD < 4 && d > 400) break;
    }
    out.push((best / n) * total);
    from = best;
  }
  return out;
}

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
