import { memo } from 'react';
import { useStageBox } from './Stage';

const INK = '#2a1d10';

function Palm({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0c2-18 6-36 2-54" fill="none" stroke="#7a4a22" strokeWidth="7" strokeLinecap="round" />
      <path d="M0 0c2-18 6-36 2-54" fill="none" stroke={INK} strokeWidth="2" strokeOpacity="0.4" strokeDasharray="4 6" />
      <g className="palm-sway" style={{ transformOrigin: '2px -54px' }}>
        <path d="M2-54c-14-10-30-8-40 4 14-4 26-2 40-4z" fill="#2f9e55" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2-54c14-12 30-10 40 2-14-4-26-1-40-2z" fill="#3cb763" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2-54c-6-16-20-22-34-18 12 2 22 8 34 18z" fill="#3cb763" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2-54c8-16 22-20 34-14-12 1-22 6-34 14z" fill="#2f9e55" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="-2" cy="-52" r="4" fill="#8b5a2b" stroke={INK} strokeWidth="1.5" />
        <circle cx="6" cy="-51" r="4" fill="#8b5a2b" stroke={INK} strokeWidth="1.5" />
      </g>
    </g>
  );
}

function Cloud({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g className="cloud-drift" style={{ animationDelay: `${delay}s` }}>
      <ellipse cx={x + 30} cy={y + 120} rx={120 * s} ry={26 * s} fill="#021626" opacity="0.13" />
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity="0.9">
        <path d="M0 40c-2-18 16-30 32-22 6-20 38-26 50-6 14-12 40-4 40 16 16 0 24 18 10 26H8C-4 54-6 46 0 40z" fill="#ffffff" />
        <path d="M8 54h124c-8 6-20 6-28 6H22C14 60 10 58 8 54z" fill="#cfe8f5" />
      </g>
    </g>
  );
}

// Cảnh phụ chỉ hiện trên màn rộng hơn 16:9 (hai bên bản đồ)
function WideExtras() {
  return (
    <g>
      <ellipse cx="1860" cy="560" rx="200" ry="120" fill="url(#sc-shoal)" />
      <g transform="translate(1860 560)">
        <path d="M-110 20c14-36 60-54 110-52s90 20 104 52c-34 18-180 18-214 0z" fill="url(#sc-sand)" stroke={INK} strokeWidth="4" />
        <path d="M-70 8c18-22 46-30 72-28s48 12 58 28c-40 8-92 8-130 0z" fill="url(#sc-grass)" stroke={INK} strokeWidth="3" />
      </g>
      <Palm x={1830} y={570} s={0.9} />
      <Palm x={1900} y={575} s={0.7} flip />
      <g transform="translate(1780 820)">
        <path d="M-40 10c4-22 20-34 40-34s34 12 40 34c-24 8-56 8-80 0z" fill="url(#sc-stone)" stroke={INK} strokeWidth="3" />
      </g>
      <g transform="translate(-180 330)">
        <path d="M-50 12c6-26 26-40 50-40s42 14 50 40c-30 10-70 10-100 0z" fill="url(#sc-stone)" stroke={INK} strokeWidth="3.5" />
        <path d="M-80 26q20-10 40 0t40 0 40 0 40 0" fill="none" stroke="#e8fbff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      </g>
      <g transform="translate(-260 140) rotate(-8)">
        <path d="M-50 10c10-24 40-34 70-30l40 2c0 18-10 34-30 40-30 8-60 4-80-12z" fill="#5b3a1e" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M0-10l-6-60" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M-4-66c22 4 34 18 30 36l-26-4z" fill="#e9dcc0" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <Cloud x={-420} y={40} s={0.8} delay={-8} />
      <Cloud x={1720} y={120} s={0.75} delay={-20} />
    </g>
  );
}

// Nền biển vẽ một lần: biển, bãi cạn, đất liền có pháo đài, Đảo Độc Lập, xác tàu, cá voi, mây
export const SeaScene = memo(function SeaScene() {
  const { sw, sh } = useStageBox();
  const ox = (sw - 1600) / 2;
  const oy = (sh - 900) / 2;
  const full = { x: -ox, y: -oy, width: sw, height: sh };
  return (
    <svg viewBox={`${-ox} ${-oy} ${sw} ${sh}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="sc-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1384a8" />
          <stop offset="0.45" stopColor="#0c5f8a" />
          <stop offset="1" stopColor="#063457" />
        </linearGradient>
        <radialGradient id="sc-shoal">
          <stop offset="0" stopColor="#7ef0dc" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#35c2bd" stopOpacity="0.55" />
          <stop offset="1" stopColor="#1a9db0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sc-deep">
          <stop offset="0" stopColor="#031d33" stopOpacity="0.55" />
          <stop offset="1" stopColor="#031d33" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sc-sun">
          <stop offset="0" stopColor="#fff6c8" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffd86b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffc94a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sc-vign" cx="0.5" cy="0.5" r="0.72">
          <stop offset="0.62" stopColor="#020f1c" stopOpacity="0" />
          <stop offset="1" stopColor="#020f1c" stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id="sc-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe6ae" />
          <stop offset="1" stopColor="#ddb46a" />
        </linearGradient>
        <linearGradient id="sc-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6fd27a" />
          <stop offset="1" stopColor="#2c8a4c" />
        </linearGradient>
        <linearGradient id="sc-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4fb866" />
          <stop offset="1" stopColor="#1f6e3d" />
        </linearGradient>
        <linearGradient id="sc-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9aa3ab" />
          <stop offset="1" stopColor="#5d6670" />
        </linearGradient>
        <pattern id="sc-ripples" width="200" height="130" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#c8f6ff" strokeLinecap="round" strokeWidth="3">
            <path d="M20 30q14-10 28 0t28 0" strokeOpacity="0.2" />
            <path d="M120 95q12-8 24 0t24 0" strokeOpacity="0.14" />
            <path d="M150 20q8-6 16 0" strokeOpacity="0.12" />
            <path d="M60 110q8-6 16 0" strokeOpacity="0.1" />
          </g>
        </pattern>
      </defs>

      <rect {...full} fill="url(#sc-sea)" />
      <ellipse cx="800" cy="520" rx="520" ry="300" fill="url(#sc-deep)" />

      {/* lớp gợn sóng trôi chậm */}
      <g className="sea-drift">
        <rect x={-ox - 220} y={-oy - 140} width={sw + 440} height={sh + 280} fill="url(#sc-ripples)" />
      </g>

      {/* vệt sáng dưới nước */}
      <g className="caustics" fill="#a6f4ff">
        <ellipse cx="520" cy="330" rx="160" ry="40" opacity="0.06" />
        <ellipse cx="980" cy="540" rx="200" ry="46" opacity="0.05" />
        <ellipse cx="700" cy="740" rx="180" ry="38" opacity="0.05" />
      </g>

      {/* bãi cạn quanh đất liền và đảo */}
      <ellipse cx="110" cy="720" rx="330" ry="250" fill="url(#sc-shoal)" />
      <ellipse cx="1370" cy="240" rx="380" ry="250" fill="url(#sc-shoal)" />
      <ellipse cx="80" cy="460" rx="120" ry="80" fill="url(#sc-shoal)" />
      <ellipse cx="1440" cy="690" rx="190" ry="110" fill="url(#sc-shoal)" opacity="0.7" />

      {/* la bàn mờ góc trái */}
      <g transform="translate(92 196)" opacity="0.32" stroke="#e8fbff" fill="none" strokeWidth="2.5">
        <circle r="62" />
        <circle r="48" strokeDasharray="4 6" />
        <path d="M0-74L10 0 0 74-10 0z" fill="#e8fbff" fillOpacity="0.5" />
        <path d="M-74 0L0-10 74 0 0 10z" fill="#e8fbff" fillOpacity="0.25" />
        <text y="-80" textAnchor="middle" fill="#e8fbff" stroke="none" fontSize="22" fontWeight="800">B</text>
      </g>

      {/* ĐẢO NHỎ có ngọn hải đăng bên trái */}
      <g transform="translate(78 462)">
        <path d="M-70 18c10-26 40-36 70-34s56 14 66 34c-20 14-112 14-136 0z" fill="url(#sc-sand)" stroke={INK} strokeWidth="4" />
        <path d="M-48 6c14-16 34-20 52-18s34 10 40 18c-28 6-68 6-92 0z" fill="url(#sc-stone)" stroke={INK} strokeWidth="3" />
        <path d="M-10 4l4-62h12l4 62z" fill="#fbf1d6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M-8-14h16M-7-34h14" stroke="#e5484d" strokeWidth="7" />
        <rect x="-11" y="-74" width="22" height="16" rx="3" fill="#ffc94a" stroke={INK} strokeWidth="3" />
        <path d="M-13-74l13-12 13 12z" fill="#e5484d" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path className="beam" d="M0-66L-150-96v60z" fill="#fff3b0" opacity="0.18" />
      </g>

      {/* ĐẤT LIỀN + BẾN THUỘC ĐỊA */}
      <g>
        <path d="M-1200 520H0c70-10 140 6 182 52 34 38 40 96 22 150-14 44-12 96-4 178H-1200z" fill="url(#sc-sand)" stroke={INK} strokeWidth="5" />
        <path d="M-1200 545H0c56-6 112 10 146 46 26 30 30 76 16 118-10 34-10 80-4 191H-1200z" fill="url(#sc-grass)" stroke={INK} strokeWidth="4" />
        {oy > 0 && (
          <g>
            <path d={`M-1200 898H200V${900 + oy}H-1200z`} fill="#ddb46a" />
            <path d={`M200 898V${900 + oy}`} stroke={INK} strokeWidth="5" />
            <path d={`M-1200 898H158V${900 + oy}H-1200z`} fill="#2c8a4c" />
            <path d={`M158 898V${900 + oy}`} stroke={INK} strokeWidth="4" />
          </g>
        )}
        <path d="M20 760c20-30 60-40 90-30" fill="none" stroke="#1f6e3d" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
        {/* cầu tàu */}
        <g>
          <path d="M150 652h70" stroke="#6b3e1c" strokeWidth="18" strokeLinecap="round" />
          <path d="M150 652h70" stroke="#a06a3b" strokeWidth="12" strokeLinecap="round" strokeDasharray="10 4" />
          <path d="M168 660v22M200 660v22" stroke="#5a3418" strokeWidth="6" strokeLinecap="round" />
        </g>
        {/* pháo đài */}
        <g transform="translate(78 600)">
          <path d="M-62 30v-58h124v58z" fill="url(#sc-stone)" stroke={INK} strokeWidth="4" />
          <path d="M-62-28v-10h14v8h14v-8h14v8h14v-8h14v8h14v-8h14v8h14v-8h14v10" fill="#7f8992" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="-82" y="-62" width="34" height="92" fill="#86909a" stroke={INK} strokeWidth="4" />
          <rect x="48" y="-62" width="34" height="92" fill="#86909a" stroke={INK} strokeWidth="4" />
          <path d="M-88-62l23-26 23 26zM42-62l23-26 23 26z" fill="#7a2e2e" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M-14 30v-30c0-9 6-14 14-14s14 5 14 14v30z" fill="#3b2a1a" stroke={INK} strokeWidth="3" />
          <rect x="-72" y="-38" width="12" height="16" rx="2" fill="#2a1d10" />
          <rect x="58" y="-38" width="12" height="16" rx="2" fill="#2a1d10" />
          <path d="M65-88v-34" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <path className="flag-wave" d="M67-122h30l-6 9 6 9H67z" fill="#4a4f57" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M-40-4l-14 6" stroke="#2a1d10" strokeWidth="6" strokeLinecap="round" />
        </g>
        <Palm x={40} y={720} s={0.95} />
        <Palm x={130} y={758} s={0.8} flip />
      </g>

      {/* ĐẢO ĐỘC LẬP */}
      <g>
        <g transform="translate(1440 150)">
          <circle r="230" fill="url(#sc-sun)" />
          <g className="sun-rays" fill="#fff1a8" opacity="0.22">
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M-14-110L0-300 14-110z" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </g>
        <path d="M1140 290c10-70 90-130 200-146 110-16 210 6 250 60v170c-40 40-130 60-230 56-120-4-210-40-220-140z" fill="url(#sc-sand)" stroke={INK} strokeWidth="5" />
        <path d="M1200 280c6-50 70-96 150-110 86-14 170 6 230 44v140c-50 30-120 40-200 36-100-6-170-40-180-110z" fill="url(#sc-grass)" stroke={INK} strokeWidth="4" />
        {/* đồi núi */}
        <path d="M1250 270c30-70 70-110 110-110s70 40 96 100z" fill="url(#sc-hill)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M1380 262c30-80 70-130 112-130s76 50 100 128z" fill="url(#sc-hill)" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M1470 160c10-14 20-22 30-22s20 8 28 22c-10 6-20 4-28-2-10 6-20 6-30 2z" fill="#f4fbff" stroke={INK} strokeWidth="2.5" />
        {/* nhà sàn */}
        <g transform="translate(1300 300)">
          <path d="M-28 0v-26h56V0" fill="#c98a4b" stroke={INK} strokeWidth="3" />
          <path d="M-38-24L0-52l38 28z" fill="#b5462e" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <path d="M-22 0v14M22 0v14M0 0v14" stroke={INK} strokeWidth="4" />
          <rect x="-8" y="-20" width="16" height="20" fill="#3b2a1a" />
        </g>
        {/* cột cờ độc lập */}
        <g transform="translate(1440 250)">
          <path d="M0 0v-150" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <circle cy="-154" r="7" fill="#ffc94a" stroke={INK} strokeWidth="3" />
          <g className="flag-wave" style={{ transformOrigin: '0 -146px' }}>
            <path d="M3-146h86l-10 26 10 26H3z" fill="#e5484d" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <polygon points="40,-134 44.5,-124.5 55,-123.2 47.4,-116 49.3,-105.6 40,-110.6 30.7,-105.6 32.6,-116 25,-123.2 35.5,-124.5" fill="#ffc94a" stroke={INK} strokeWidth="2" />
          </g>
          <path d="M-26 0h52l-8-14h-36z" fill="#9aa3ab" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <Palm x={1190} y={300} s={1.05} />
        <Palm x={1560} y={330} s={1} flip />
        <Palm x={1520} y={360} s={0.8} />
        {/* bến cập */}
        <path d="M1120 262h70" stroke="#6b3e1c" strokeWidth="18" strokeLinecap="round" />
        <path d="M1120 262h70" stroke="#a06a3b" strokeWidth="12" strokeLinecap="round" strokeDasharray="10 4" />
      </g>

      {/* GÓC PHẢI DƯỚI: cá voi, xoáy nước, xác tàu, xúc tu */}
      <g className="whale-bob">
        <g transform="translate(1310 520)">
          <path d="M-70 10c0-34 40-50 80-44 34 4 54 22 60 40 10-8 22-18 34-16-6 12-10 22-6 34-14-2-24-6-30-14-14 22-52 30-88 26-34-4-50-12-50-26z" fill="#2f6f9e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M-62 18c20 12 70 14 104 0" fill="none" stroke="#bfe3f5" strokeWidth="5" strokeLinecap="round" />
          <circle cx="-38" cy="-2" r="4.5" fill={INK} />
          <g className="spout">
            <path d="M-20-36c-4-16-16-22-26-20M-20-36c2-18 14-24 24-22M-20-36v-26" fill="none" stroke="#e8fbff" strokeWidth="5" strokeLinecap="round" />
          </g>
          <path d="M-90 30q20-10 40 0t40 0 40 0 40 0" fill="none" stroke="#e8fbff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        </g>
      </g>
      <g transform="translate(1250 712)">
        <g className="whirl">
          <path d="M0 0c22-14 50 0 46 22-4 26-42 34-58 12-14-20 6-46 32-40" fill="none" stroke="#c8f6ff" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <path d="M0 0c-36 24-90 0-84-36 6-40 66-54 98-20" fill="none" stroke="#c8f6ff" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
        </g>
      </g>
      <g transform="translate(1450 690)">
        <path d="M-80 20c10-30 40-46 80-48l60-4c0 24-14 50-40 58-40 12-80 8-100-6z" fill="#5b3a1e" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M-60 6l90-6M-50 20l90-4" stroke="#3b2a1a" strokeWidth="3" />
        <path d="M-10-20l-30-70" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M-36-80c20 0 34 10 36 26l-22 8z" fill="#e9dcc0" stroke={INK} strokeWidth="3" strokeLinejoin="round" opacity="0.9" />
        <path d="M-100 34q20-10 40 0t40 0 40 0 40 0 40 0" fill="none" stroke="#e8fbff" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
      </g>
      <g className="tentacle" style={{ transformOrigin: '1555px 640px' }}>
        <path d="M1540 650c-6-30 4-60 30-70 22-8 34 10 22 22-10 10-24 0-16-8" fill="none" stroke="#7a3d8f" strokeWidth="16" strokeLinecap="round" />
        <path d="M1540 650c-6-30 4-60 30-70 22-8 34 10 22 22" fill="none" stroke="#c48ad6" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 12" />
      </g>

      {/* thùng gỗ trôi */}
      <g className="float-a">
        <g transform="translate(1000 720)">
          <ellipse cx="0" cy="14" rx="26" ry="6" fill="#021a2c" opacity="0.35" />
          <rect x="-18" y="-16" width="36" height="30" rx="8" fill="#a8672f" stroke={INK} strokeWidth="3" />
          <path d="M-18-6h36M-18 6h36" stroke="#5a3418" strokeWidth="3" />
        </g>
      </g>
      <g className="float-b">
        <g transform="translate(990 330) rotate(-12)">
          <rect x="-34" y="-8" width="68" height="16" rx="5" fill="#a8672f" stroke={INK} strokeWidth="3" />
        </g>
      </g>

      <Cloud x={460} y={-6} s={0.9} />
      <Cloud x={1000} y={70} s={0.7} delay={-14} />
      <Cloud x={120} y={300} s={0.6} delay={-26} />

      {ox > 0 && <WideExtras />}

      <rect {...full} fill="url(#sc-vign)" />
    </svg>
  );
});
