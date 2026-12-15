import type { ObjectIconKey, TeamFlagKey } from '../types/game';
import { FlagEmblemPath } from './TeamFlagIcons';

interface IconProps {
  className?: string;
}

export function ObjectIcon({
  iconKey,
  className = 'w-10 h-10',
}: {
  iconKey: ObjectIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'scroll':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="13" y="13" width="38" height="38" rx="4" fill="#f3e2b8" stroke="#3b2a1a" strokeWidth="3" />
          <rect x="16" y="16" width="32" height="6" rx="2" fill="#fbf1d6" />
          <path d="M9 14c0-3 3-5 6-5h35c3 0 5 2 5 5v4c0 3-2 5-5 5H13" fill="#d9a962" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M9 46c0-3 3-5 6-5h35c3 0 5 2 5 5v4c0 3-2 5-5 5H15c-3 0-6-2-6-5z" fill="#d9a962" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M21 31c6-4 11 4 17-1" fill="none" stroke="#e5484d" strokeWidth="3" strokeDasharray="3.5 3" strokeLinecap="round" />
          <path d="M39 32l5 5m0-5l-5 5" stroke="#e5484d" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'galleon':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M9 41h46l-7 12H16z" fill="#8b4d24" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M13 45h38" stroke="#ffc94a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M31 11v30" stroke="#3b2a1a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M33 13c11 2 16 11 14 23H33z" fill="#fbf1d6" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M29 17c-9 2-13 10-11 19h11z" fill="#e6cfa3" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M37 21l6 6m0-6l-6 6" stroke="#e5484d" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M7 55c7-3 12 3 19 0s12 3 19 0 9 2 12 0" fill="none" stroke="#3fb6b2" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'anchor':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="14" r="5.5" fill="#94a3b8" stroke="#3b2a1a" strokeWidth="3" />
          <path d="M32 20v31M21 26h22" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M32 20v31M21 26h22" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 38c0 10 8 15 18 15s18-5 18-15" fill="none" stroke="#3b2a1a" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M14 38c0 10 8 15 18 15s18-5 18-15" fill="none" stroke="#64748b" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="10,41 15,31 20,39" fill="#64748b" stroke="#3b2a1a" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="54,41 49,31 44,39" fill="#64748b" stroke="#3b2a1a" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'chains':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-28 32 32)">
            <rect x="6" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#3b2a1a" strokeWidth="7" />
            <rect x="6" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#94a3b8" strokeWidth="3.2" />
            <rect x="22" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#3b2a1a" strokeWidth="7" />
            <rect x="22" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#cbd5e1" strokeWidth="3.2" />
            <rect x="38" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#3b2a1a" strokeWidth="7" />
            <rect x="38" y="25" width="20" height="13" rx="6.5" fill="none" stroke="#94a3b8" strokeWidth="3.2" />
          </g>
        </svg>
      );
    case 'chest':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M11 28c0-10 9-15 21-15s21 5 21 15z" fill="#b45309" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M16 24c4-5 10-7 16-7" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          <rect x="11" y="28" width="42" height="23" rx="4" fill="#92400e" stroke="#3b2a1a" strokeWidth="3" />
          <path d="M11 31h42" stroke="#ffc94a" strokeWidth="4" />
          <path d="M20 15v36M44 15v36" stroke="#c98a12" strokeWidth="3" />
          <rect x="26" y="26" width="12" height="13" rx="3" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="2" fill="#3b2a1a" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="13" y="10" width="38" height="44" rx="5" fill="#b91c1c" stroke="#3b2a1a" strokeWidth="3" />
          <rect x="15" y="12" width="7" height="40" rx="2" fill="#7f1d1d" />
          <path d="M22 10v44" stroke="#3b2a1a" strokeWidth="2.5" />
          <rect x="28" y="27" width="17" height="14" rx="3" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2.8" />
          <path d="M32 27v-4.5a4.5 4.5 0 0 1 9 0V27" fill="none" stroke="#3b2a1a" strokeWidth="3" />
          <circle cx="36.5" cy="34" r="2.2" fill="#3b2a1a" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 54V20M26 54l-7-28M38 54l7-28" stroke="#854d0e" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="21" cy="18" rx="4.5" ry="7.5" transform="rotate(-22 21 18)" fill="#facc15" stroke="#3b2a1a" strokeWidth="2.5" />
          <ellipse cx="32" cy="15" rx="4.5" ry="7.5" fill="#fde047" stroke="#3b2a1a" strokeWidth="2.5" />
          <ellipse cx="43" cy="18" rx="4.5" ry="7.5" transform="rotate(22 43 18)" fill="#facc15" stroke="#3b2a1a" strokeWidth="2.5" />
          <rect x="22" y="38" width="20" height="6.5" rx="3" fill="#e5484d" stroke="#3b2a1a" strokeWidth="2.5" />
        </svg>
      );
    case 'sword':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M49 11L23 37l5 5L54 16z" fill="#e2e8f0" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M26 36l22-22" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <path d="M17 32l15 15" stroke="#ffc94a" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M17 32l15 15" stroke="#3b2a1a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M23 41l-9 9" stroke="#78350f" strokeWidth="6" strokeLinecap="round" />
          <circle cx="13" cy="51" r="3.5" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2.5" />
        </svg>
      );
    case 'torch':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 8c8 7 10 15 4 21-1-3-3-4-4-4s-3 1-4 4c-6-6-4-14 4-21z" fill="#f97316" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M32 14c3.5 4.5 4.5 9 1.5 13h-3c-3-4-2-8.5 1.5-13z" fill="#fde047" />
          <path d="M23 29h18l-4.5 8h-9z" fill="#c98a12" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M28 37h8l-2 18h-4z" fill="#78350f" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="12" r="4.5" fill="none" stroke="#3b2a1a" strokeWidth="3" />
          <circle cx="32" cy="36" r="20" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="3" />
          <circle cx="32" cy="36" r="14.5" fill="#fbf1d6" stroke="#3b2a1a" strokeWidth="2" />
          <polygon points="32,23 36.5,36 32,34 27.5,36" fill="#e5484d" stroke="#3b2a1a" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="32,49 36.5,36 32,38 27.5,36" fill="#0b3a5b" stroke="#3b2a1a" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="2.5" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function ClassShipSvg({
  className = 'w-16 h-16',
  sailColor = '#fbf1d6',
  flagKey,
}: {
  className?: string;
  sailColor?: string;
  flagKey?: TeamFlagKey;
}) {
  return (
    <svg viewBox="0 0 110 92" className={className} aria-hidden="true">
      {/* Water shadow & foam wake */}
      <ellipse cx="56" cy="80" rx="38" ry="6" fill="#062236" opacity="0.4" />
      <path d="M12 79c10-3 19 3 29 0s20 3 30 0 16 2 22 0" fill="none" stroke="#e8fbff" strokeWidth="3.5" strokeLinecap="round" />
      {/* Mast */}
      <path d="M54 11v52" stroke="#3b2a1a" strokeWidth="4.5" strokeLinecap="round" />
      {/* Top pennant */}
      <path d="M56 12l20 4.5-20 4.5z" fill="#e5484d" stroke="#3b2a1a" strokeWidth="2" strokeLinejoin="round" />
      {/* Main sail */}
      <path
        d="M56 21c20 4 27 19 22 36H56z"
        fill={sailColor}
        stroke="#3b2a1a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Front jib sail */}
      <path
        d="M51 24c-16 4-21 16-18 30h18z"
        fill="#f3e2b8"
        stroke="#3b2a1a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Team emblem on main sail */}
      {flagKey ? (
        <g transform="translate(46, 22) scale(0.95)">
          <FlagEmblemPath flag={flagKey} fill={sailColor === '#fbf1d6' ? '#e5484d' : '#ffffff'} />
        </g>
      ) : (
        <polygon
          points="66,34 68.2,39 73.5,39.4 69.4,42.8 70.8,48 66,45.2 61.2,48 62.6,42.8 58.5,39.4 63.8,39"
          fill="#e5484d"
          stroke="#3b2a1a"
          strokeWidth="1.3"
        />
      )}
      {/* Hull */}
      <path d="M16 58h78l-11 17H27z" fill="#8b4d24" stroke="#3b2a1a" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M21 63h68" stroke="#ffc94a" strokeWidth="3" strokeLinecap="round" />
      <circle cx="38" cy="68" r="2.2" fill="#fbf1d6" />
      <circle cx="55" cy="68" r="2.2" fill="#fbf1d6" />
      <circle cx="72" cy="68" r="2.2" fill="#fbf1d6" />
    </svg>
  );
}

export function ColonialPortSvg({ className = 'w-24 h-24' }: IconProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      {/* Shallow sea shelf */}
      <ellipse cx="60" cy="84" rx="52" ry="11" fill="#3fb6b2" opacity="0.45" />
      {/* Rocky cape */}
      <path d="M8 82c10-18 26-22 50-19 20 3 38 9 50 19z" fill="#78716c" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
      {/* Stone fortress */}
      <rect x="24" y="38" width="46" height="28" rx="2" fill="#d6d3d1" stroke="#3b2a1a" strokeWidth="3" />
      {/* Battlements */}
      <path d="M24 38v-7h8v7h7v-7h8v7h7v-7h8v7h8" fill="#a8a29e" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Fortress gate */}
      <rect x="40" y="48" width="14" height="18" rx="7" fill="#3b2a1a" />
      {/* Colonial flag */}
      <path d="M62 12v20" stroke="#3b2a1a" strokeWidth="3" strokeLinecap="round" />
      <path d="M63 13h22l-4 6.5 4 6.5H63z" fill="#64748b" stroke="#3b2a1a" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M68 16l10 7m0-7l-10 7" stroke="#f8fafc" strokeWidth="2" />
      {/* Wooden pier */}
      <path d="M74 66h34v7H74z" fill="#92400e" stroke="#3b2a1a" strokeWidth="2.8" />
      <path d="M82 73v11M99 73v11" stroke="#3b2a1a" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function IndependenceIslandSvg({ className = 'w-28 h-28' }: IconProps) {
  return (
    <svg viewBox="0 0 150 124" className={className} aria-hidden="true">
      {/* Sunrise aura & rays */}
      <circle cx="75" cy="46" r="40" fill="#ffc94a" opacity="0.22" />
      <circle cx="75" cy="46" r="28" fill="#fde047" opacity="0.34" />
      <g stroke="#ffc94a" strokeWidth="2.5" strokeLinecap="round" opacity="0.65">
        <path d="M75 6v8M35 20l6 6M115 20l-6 6M22 48h9M119 48h9" />
      </g>
      {/* Shallow turquoise halo */}
      <ellipse cx="75" cy="100" rx="64" ry="14" fill="#3fb6b2" opacity="0.5" />
      {/* Golden sand beach */}
      <path d="M12 98c14-24 34-34 63-34s49 10 63 34z" fill="#facc15" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
      {/* Lush green hill */}
      <path d="M26 92c12-16 28-23 49-23s37 7 49 23z" fill="#3ccf7a" stroke="#3b2a1a" strokeWidth="2.8" strokeLinejoin="round" />
      {/* Palm tree left */}
      <path d="M40 76c-2-11-1-20 3-26" fill="none" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M43 51c-9-4-15-1-19 5M43 51c-7-10-15-12-21-8M43 51c7-8 15-8 20-2M43 51c9-1 14 4 15 10" fill="none" stroke="#15803d" strokeWidth="3.5" strokeLinecap="round" />
      {/* Palm tree right */}
      <path d="M112 79c2-9 1-16-2-22" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
      <path d="M110 57c-8-4-14-1-17 4M110 57c8-5 15-2 18 4M110 57c4-8 10-10 15-7" fill="none" stroke="#15803d" strokeWidth="3.2" strokeLinecap="round" />
      {/* Flagpole & Red Star Flag */}
      <path d="M75 18v52" stroke="#3b2a1a" strokeWidth="4" strokeLinecap="round" />
      <circle cx="75" cy="17" r="3" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2" />
      <g className="animate-flag-wave" style={{ transformOrigin: '76px 20px' }}>
        <rect x="77" y="19" width="38" height="24" rx="2.5" fill="#e5484d" stroke="#3b2a1a" strokeWidth="2.8" />
        <polygon
          points="96,23.5 98.4,29 104.2,29.4 99.7,33 101.2,38.8 96,35.6 90.8,38.8 92.3,33 87.8,29.4 93.6,29"
          fill="#ffc94a"
        />
      </g>
    </svg>
  );
}

export function AnchorBadgeSvg({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="8" r="3" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2.2" />
      <path d="M18 11v18M12 15h12" stroke="#ffc94a" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 22c0 6 4.5 9 10 9s10-3 10-9" fill="none" stroke="#ffc94a" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function CompassRoseSvg({ className = 'w-28 h-28' }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="#f3e2b8" strokeWidth="2" />
      <circle cx="60" cy="60" r="42" fill="none" stroke="#f3e2b8" strokeDasharray="4 4" strokeWidth="1.5" />
      <polygon points="60,10 68,52 60,46 52,52" fill="#ffc94a" />
      <polygon points="60,110 68,68 60,74 52,68" fill="#f3e2b8" />
      <polygon points="10,60 52,52 46,60 52,68" fill="#f3e2b8" />
      <polygon points="110,60 68,52 74,60 68,68" fill="#f3e2b8" />
      <circle cx="60" cy="60" r="6" fill="#ffc94a" stroke="#3b2a1a" strokeWidth="2" />
    </svg>
  );
}

export function WhaleSvg({ className = 'w-24 h-16' }: IconProps) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <path d="M22 44c4-14 18-22 34-20 12 2 18 10 20 18-10 3-34 5-54 2z" fill="#7dd3fc" stroke="#0b3a5b" strokeWidth="2.5" />
      <path d="M68 41c8-6 14-8 18-6-2 6-6 9-12 10" fill="#7dd3fc" stroke="#0b3a5b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 22c-2-7-6-10-10-9M44 21c2-7 6-10 10-9" fill="none" stroke="#e8fbff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function SeagullsSvg({ className = 'w-20 h-12' }: IconProps) {
  return (
    <svg viewBox="0 0 80 48" className={className} aria-hidden="true">
      <path d="M8 22c6-6 12-6 16 0 4-6 10-6 16 0" fill="none" stroke="#e8fbff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42 14c5-5 10-5 13 0 3-5 8-5 13 0" fill="none" stroke="#e8fbff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function MiniIslandSvg({ className = 'w-24 h-16' }: IconProps) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <ellipse cx="48" cy="50" rx="40" ry="9" fill="#3fb6b2" opacity="0.45" />
      <path d="M16 49c8-14 20-18 32-18s24 4 32 18z" fill="#e6cfa3" stroke="#3b2a1a" strokeWidth="2.2" />
      <path d="M24 46c7-10 15-13 24-13s17 3 24 13z" fill="#22c55e" stroke="#3b2a1a" strokeWidth="2" />
    </svg>
  );
}
