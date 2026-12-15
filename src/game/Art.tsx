import type { TeamFlagKey } from '../types/game';
import { FlagEmblemPath } from '../components/TeamFlagIcons';

const INK = '#2a1d10';

// Thuyền buồm của cả lớp, buồm đổi màu theo tổ vừa ghi điểm
export function ShipArt({
  sail = '#fbf1d6',
  flag,
  size = 150,
}: {
  sail?: string;
  flag?: TeamFlagKey;
  size?: number;
}) {
  const plain = sail === '#fbf1d6';
  return (
    <svg viewBox="0 0 160 150" width={size} height={size * 0.94} aria-hidden="true" style={{ overflow: 'visible' }}>
      <ellipse cx="82" cy="128" rx="62" ry="10" fill="#021a2c" opacity="0.45" />
      {/* cột buồm */}
      <path d="M80 14v96" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M118 44v58" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* cờ đuôi nheo */}
      <path className="pennant" d="M82 14l30 7-30 7z" fill="#e5484d" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* buồm chính */}
      <path d="M83 24c30 6 40 30 32 66H83z" fill={sail} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M86 30c22 6 29 24 24 54" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
      {/* buồm trước */}
      <path d="M76 30c-24 6-32 26-27 58h27z" fill="#f6e7c1" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      {/* buồm sau */}
      <path d="M120 48c14 4 19 18 15 42h-15z" fill="#f6e7c1" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <g transform="translate(78 37) scale(1.15)">
        {flag ? (
          <FlagEmblemPath flag={flag} fill={plain ? '#e5484d' : '#ffffff'} />
        ) : (
          <polygon points="20,10 22.8,15.8 29.2,16.6 24.5,21 25.7,27.3 20,24.2 14.3,27.3 15.5,21 10.8,16.6 17.2,15.8" fill="#e5484d" />
        )}
      </g>
      {/* thân tàu */}
      <path d="M18 92h128c-4 10-12 22-26 28H40c-12-5-18-14-22-28z" fill="#9a5528" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M22 92h122l-3 8H25z" fill="#c7793d" />
      <path d="M28 104h108" stroke="#ffc94a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="52" cy="112" r="3.2" fill="#fbf1d6" stroke={INK} strokeWidth="1.5" />
      <circle cx="80" cy="112" r="3.2" fill="#fbf1d6" stroke={INK} strokeWidth="1.5" />
      <circle cx="108" cy="112" r="3.2" fill="#fbf1d6" stroke={INK} strokeWidth="1.5" />
      <path d="M146 92l10-8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {/* bọt sóng ở mũi */}
      <path d="M16 122c10-6 20 4 30-2s20 4 30-1 22 4 32-1 18 3 28-2" fill="none" stroke="#e8fbff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Crown({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 40" width={size} height={size * 0.83} aria-hidden="true">
      <path d="M5 33l-2-22 11 9 10-16 10 16 11-9-2 22z" fill="#ffc94a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M6 33h36" stroke={INK} strokeWidth="3" />
      <circle cx="24" cy="22" r="3.5" fill="#e5484d" stroke={INK} strokeWidth="2" />
    </svg>
  );
}
