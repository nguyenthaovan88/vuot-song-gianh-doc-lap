import type { Team } from '../types/game';
import { TEAM_FLAGS } from '../data/questions';
import { TeamFlagBadge } from '../components/TeamFlagIcons';
import { Crown } from './Art';

interface Props {
  teams: Team[];
  lastScoredTeamId: string | null;
  scorePulseKey: number;
}

export function TeamDock({ teams, lastScoredTeamId, scorePulseKey }: Props) {
  const top = Math.max(0, ...teams.map((t) => t.score));
  return (
    <div className="dock">
      <div className="dock-grid" style={{ gridTemplateColumns: `repeat(${teams.length}, minmax(0, 1fr))` }}>
        {teams.map((team, idx) => {
          const leader = top > 0 && team.score === top;
          const scored = scorePulseKey > 0 && lastScoredTeamId === team.id;
          return (
            <div
              key={team.id}
              className={`team-card ${leader ? 'leader' : ''}`}
              style={{ ['--team' as string]: team.color }}
            >
              {leader && (
                <span className="team-crown">
                  <Crown size={38} />
                </span>
              )}
              <span className="team-flag">
                <TeamFlagBadge color={team.color} flag={team.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length]} className="team-flag-svg" />
              </span>
              <span className={`team-name ${team.name.trim().length > 14 ? 'long' : ''}`}>{team.name.trim() || `Tổ ${idx + 1}`}</span>
              <span key={scored ? scorePulseKey : 'idle'} className={`team-score ${scored ? 'bump' : ''}`}>
                {team.score}
              </span>
              {scored && (
                <span key={`p${scorePulseKey}`} className="plus-one">
                  +1
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
