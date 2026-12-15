import type { TeamFlagKey } from '../types/game';

interface FlagEmblemProps {
  flag: TeamFlagKey;
  fill?: string;
}

export function FlagEmblemPath({ flag, fill = '#ffffff' }: FlagEmblemProps) {
  switch (flag) {
    case 'star':
      return (
        <polygon
          points="20,10 22.8,15.8 29.2,16.6 24.5,21 25.7,27.3 20,24.2 14.3,27.3 15.5,21 10.8,16.6 17.2,15.8"
          fill={fill}
        />
      );
    case 'anchor':
      return (
        <g fill="none" stroke={fill} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="20" cy="12" r="2.3" />
          <path d="M20 14.5V27M15 18h10M13 22c0 3.8 3.2 5.8 7 5.8s7-2 7-5.8" />
        </g>
      );
    case 'wave':
      return (
        <g fill="none" stroke={fill} strokeWidth="2.6" strokeLinecap="round">
          <path d="M10 16c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5 0" />
          <path d="M10 23c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5 0" />
        </g>
      );
    case 'sun':
      return (
        <g fill={fill} stroke={fill} strokeWidth="2" strokeLinecap="round">
          <circle cx="20" cy="19" r="4.5" />
          <path d="M20 10v2.5M20 25.5V28M11 19h2.5M26.5 19H29M13.6 12.6l1.8 1.8M24.6 23.6l1.8 1.8M26.4 12.6l-1.8 1.8M15.4 23.6l-1.8 1.8" />
        </g>
      );
    case 'fish':
      return (
        <g fill={fill}>
          <ellipse cx="19" cy="19" rx="7" ry="4.5" />
          <polygon points="25,19 30,14.5 30,23.5" />
          <circle cx="15.5" cy="18" r="1.1" fill="#3b2a1a" />
        </g>
      );
    case 'bird':
      return (
        <path
          d="M11 22c3-5 6.5-5 9-1.5 2.5-3.5 6-3.5 9 1.5-3-1.5-6-1-9 2.5-3-3.5-6-4-9-2.5z"
          fill={fill}
        />
      );
  }
}

export function TeamFlagBadge({
  color,
  flag,
  className = 'w-9 h-9',
}: {
  color: string;
  flag: TeamFlagKey;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      {/* Pole */}
      <path d="M6 6v30" stroke="#3b2a1a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="6" cy="5.5" r="2.5" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="1.8" />
      {/* Pennant */}
      <path
        d="M8 8h26l-4 11 4 11H8z"
        fill={color}
        stroke="#3b2a1a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Highlight stripe */}
      <path d="M10 10.5h20" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <FlagEmblemPath flag={flag} />
    </svg>
  );
}
