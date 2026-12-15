import { Anchor, Maximize2, Minimize2, Volume2, VolumeX } from 'lucide-react';
import { TEAM_FLAGS } from '../data/questions';
import type { Team } from '../types/game';
import { TeamFlagBadge } from './TeamFlagIcons';
import { Stage } from '../game/Stage';
import { SeaScene } from '../game/SeaScene';
import { ShipArt } from '../game/Art';
import qrUrl from '../assets/qr.png';

interface SetupScreenProps {
  teams: Team[];
  soundEnabled: boolean;
  isFullscreen: boolean;
  canFullscreen: boolean;
  onTeamCountChange: (count: number) => void;
  onTeamNameChange: (id: string, name: string) => void;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onStart: () => void;
}

export function SetupScreen({
  teams,
  soundEnabled,
  isFullscreen,
  canFullscreen,
  onTeamCountChange,
  onTeamNameChange,
  onToggleSound,
  onToggleFullscreen,
  onStart,
}: SetupScreenProps) {
  return (
    <Stage>
      <SeaScene />
      <div className="setup-shade" />

      <div className="setup-hero">
        <div className="setup-kicker">Lịch sử Đông Nam Á · nửa sau thế kỉ XVI – giữa thế kỉ XIX</div>
        <h1 className="logo">
          <span>Vượt sóng</span>
          <span>giành độc lập</span>
        </h1>
        <p className="setup-sub">
          Cả lớp cùng lái một con tàu từ <b>Bến Thuộc Địa</b> vượt 10 trạm thử thách để cập bến <b>Đảo Độc Lập</b>.
        </p>
        <div className="setup-chips">
          <span className="chip">10 chặng · 10 vật thể</span>
          <span className="chip">15 giây suy nghĩ</span>
          <span className="chip">Đúng: +1 điểm, tàu tiến 1 chặng</span>
        </div>
        <div className="setup-qr parchment-card">
          <img src={qrUrl} alt="Mã QR mở trò chơi trên điện thoại" />
          <div className="setup-qr-text">
            <b>Quét để chơi trên điện thoại</b>
            <span>nguyenthaovan88.github.io/vuot-song-gianh-doc-lap</span>
          </div>
        </div>
        <div className="setup-ship">
          <ShipArt size={300} />
        </div>
      </div>

      <section className="parchment-card setup-card" aria-labelledby="team-setup-heading">
        <div className="setup-card-head">
          <h2 id="team-setup-heading">Các tổ tham gia</h2>
          <div className="count-group" role="group" aria-label="Chọn số tổ">
            {[2, 3, 4, 5, 6].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => onTeamCountChange(count)}
                className={`count-btn ${teams.length === count ? 'active' : ''}`}
                aria-pressed={teams.length === count}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="team-inputs">
          {teams.map((team, idx) => (
            <label key={team.id} className="team-input" style={{ ['--team' as string]: team.color }}>
              <TeamFlagBadge color={team.color} flag={team.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length]} className="team-input-flag" />
              <input
                type="text"
                value={team.name}
                maxLength={22}
                placeholder={`Tổ ${idx + 1}`}
                onChange={(e) => onTeamNameChange(team.id, e.target.value)}
                aria-label={`Tên tổ ${idx + 1}`}
              />
            </label>
          ))}
        </div>

        <div className="setup-actions">
          <button type="button" className="game-btn ghost" onClick={onToggleSound}>
            {soundEnabled ? <Volume2 /> : <VolumeX />}
            <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
          </button>
          {canFullscreen && (
            <button type="button" className="game-btn ghost" onClick={onToggleFullscreen}>
              {isFullscreen ? <Minimize2 /> : <Maximize2 />}
              <span>{isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}</span>
            </button>
          )}
        </div>

        <button type="button" className="game-btn red huge setup-start" onClick={onStart}>
          <Anchor />
          <span>Nhổ neo ra khơi!</span>
        </button>
      </section>
    </Stage>
  );
}
