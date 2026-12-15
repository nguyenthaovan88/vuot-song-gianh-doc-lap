import { Crown } from 'lucide-react';
import { TEAM_FLAGS } from '../data/questions';
import type { Team } from '../types/game';
import { TeamFlagBadge } from './TeamFlagIcons';

interface ScoreboardBarProps {
  teams: Team[];
  lastScoredTeamId: string | null;
  scorePulseKey: number;
}

export function ScoreboardBar({
  teams,
  lastScoredTeamId,
  scorePulseKey,
}: ScoreboardBarProps) {
  const maxScore = Math.max(...teams.map((t) => t.score), 0);

  return (
    <section
      aria-label="Bảng điểm các tổ"
      className="w-full md:h-[18%] md:min-h-[104px] md:max-h-[168px] bg-[linear-gradient(180deg,#082b44_0%,#061f33_100%)] border-t-2 border-[var(--parchment-dark)]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shrink-0 flex items-center"
    >
      <div
        className="w-full max-w-[1860px] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-[var(--team-cols)] gap-2 sm:gap-2.5 lg:gap-3"
        style={
          {
            '--team-cols': `repeat(${teams.length}, minmax(0, 1fr))`,
          } as React.CSSProperties
        }
      >
        {teams.map((team, idx) => {
          const isLeading = maxScore > 0 && team.score === maxScore;
          const isPulsing = scorePulseKey > 0 && lastScoredTeamId === team.id;
          const flag = team.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length];
          const progressPct = Math.min(100, (team.score / 10) * 100);

          return (
            <div
              key={team.id}
              className={`relative flex flex-col justify-between rounded-2xl px-2.5 sm:px-3 py-2 border-[2.5px] transition-transform duration-300 ${
                isLeading
                  ? 'md:-translate-y-2 bg-[linear-gradient(180deg,#fff6d6_0%,#fde39c_100%)] border-[var(--gold)] shadow-[0_6px_0_#92610a]'
                  : 'bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-[var(--ink)] shadow-[0_4px_0_#3b2a1a]'
              }`}
            >
              {/* Leading team big corner crown */}
              {isLeading && (
                <div
                  className="absolute -top-3 -right-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[var(--gold)] border-2 border-[var(--ink)] flex items-center justify-center shadow-md"
                  aria-label="Đang dẫn đầu"
                >
                  <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--ink)] fill-current" />
                </div>
              )}

              {/* +1 Fly-up popup on score increase */}
              {isPulsing && (
                <span
                  key={scorePulseKey}
                  className="animate-score-pop pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[var(--success)] border-2 border-[var(--ink)] text-[var(--ink)] font-display font-extrabold text-sm sm:text-base shadow-md z-20"
                >
                  +1
                </span>
              )}

              {/* Top row: Flag badge + Full Team Name (max 2 lines, never truncated to 1 letter) + Big Score */}
              <div className="flex items-center justify-between gap-1.5 min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <TeamFlagBadge
                    color={team.color}
                    flag={flag}
                    className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 shrink-0"
                  />
                  <span className="text-[clamp(0.78rem,1.05vw,1.15rem)] font-extrabold text-[var(--ink)] leading-tight line-clamp-2 break-words">
                    {team.name.trim() || `Tổ ${idx + 1}`}
                  </span>
                </div>

                <div className="flex items-baseline gap-0.5 shrink-0 pl-1">
                  <span className="font-display text-[clamp(1.25rem,1.85vw,2.15rem)] font-extrabold text-[var(--sea-deep)] tabular-nums leading-none">
                    {team.score}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-[var(--ink)]/75">
                    đ
                  </span>
                </div>
              </div>

              {/* Bottom row: Mini x/10 progress bar */}
              <div className="mt-1.5 flex items-center gap-1.5">
                <div className="flex-1 h-2 rounded-full bg-[#3b2a1a]/15 border border-[#3b2a1a]/30 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: team.color,
                    }}
                  />
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-[var(--ink)]/80 tabular-nums shrink-0">
                  {team.score}/10
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
