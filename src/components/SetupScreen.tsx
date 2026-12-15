import { Compass, Maximize2, Minimize2, Play, Users, Volume2, VolumeX } from 'lucide-react';
import { TEAM_FLAGS } from '../data/questions';
import type { Team } from '../types/game';
import { ClassShipSvg } from './NauticalIcons';
import { TeamFlagBadge } from './TeamFlagIcons';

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
    <div className="min-h-dvh w-full bg-[radial-gradient(ellipse_at_top,var(--sea-shallow)_0%,var(--sea-mid)_42%,var(--sea-deep)_100%)] text-[var(--ink)] flex flex-col justify-between p-3 sm:p-6">
      {/* Top utility buttons */}
      <div className="w-full max-w-4xl mx-auto flex justify-end gap-2">
        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 text-[var(--ink)] text-sm font-bold border-2 border-[var(--ink)] shadow-[0_3px_0_#3b2a1a] transition cursor-pointer"
          aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span className="hidden sm:inline">{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
        </button>
        {canFullscreen && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 text-[var(--ink)] text-sm font-bold border-2 border-[var(--ink)] shadow-[0_3px_0_#3b2a1a] transition cursor-pointer"
            aria-label={isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}</span>
          </button>
        )}
      </div>

      {/* Main parchment card */}
      <main className="w-full max-w-4xl mx-auto my-3 sm:my-auto bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-[3px] border-[var(--ink)] rounded-3xl shadow-[0_12px_0_#2b1e12,0_24px_48px_rgba(0,0,0,0.45)] p-4 sm:p-8">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border-b-2 border-[var(--parchment-dark)] pb-4 sm:pb-6">
          <div className="shrink-0 w-22 h-22 sm:w-26 sm:h-26 rounded-2xl bg-[var(--sea-deep)] border-[3px] border-[var(--gold)] flex items-center justify-center shadow-lg">
            <ClassShipSvg className="w-18 h-18 sm:w-22 sm:h-22 animate-ship-bob" />
          </div>
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--sea-deep)]/10 border border-[var(--sea-deep)]/25 text-[var(--sea-deep)] text-xs sm:text-sm font-bold mb-2">
              <Compass className="w-4 h-4 text-[var(--gold-dark)]" />
              <span>Lịch sử Đông Nam Á (nửa sau thế kỉ XVI – giữa thế kỉ XIX)</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--sea-deep)] tracking-tight leading-tight">
              Vượt sóng giành độc lập
            </h1>
            <p className="text-sm sm:text-base font-medium text-[var(--ink)]/90 mt-1">
              Hải trình từ <strong>Bến Thuộc Địa</strong> qua 10 vật thể trên biển để cập bến{' '}
              <strong>Đảo Độc Lập</strong>.
            </p>
          </div>
        </div>

        {/* Rules summary pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 my-4 sm:my-5">
          <div className="bg-white/75 border-2 border-[var(--parchment-dark)] rounded-2xl px-3.5 py-2.5 text-center sm:text-left">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--gold-dark)]">Hành trình</div>
            <div className="text-sm sm:text-base font-extrabold text-[var(--sea-deep)]">10 chặng – 10 vật thể</div>
          </div>
          <div className="bg-white/75 border-2 border-[var(--parchment-dark)] rounded-2xl px-3.5 py-2.5 text-center sm:text-left">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--gold-dark)]">Thời gian</div>
            <div className="text-sm sm:text-base font-extrabold text-[var(--sea-deep)]">15 giây suy nghĩ / câu</div>
          </div>
          <div className="bg-white/75 border-2 border-[var(--parchment-dark)] rounded-2xl px-3.5 py-2.5 text-center sm:text-left">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--gold-dark)]">Tính điểm</div>
            <div className="text-sm sm:text-base font-extrabold text-[var(--sea-deep)]">+1 điểm &amp; tiến 1 chặng</div>
          </div>
        </div>

        {/* Team configuration */}
        <section aria-labelledby="team-setup-heading" className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2
              id="team-setup-heading"
              className="flex items-center gap-2 text-base sm:text-lg font-extrabold text-[var(--sea-deep)]"
            >
              <Users className="w-5 h-5 text-[var(--gold-dark)]" />
              <span>Thiết lập các tổ tham gia</span>
            </h2>
            <div className="flex items-center gap-1.5" role="group" aria-label="Chọn số tổ">
              <span className="text-sm font-bold text-[var(--ink)] mr-1">Số tổ:</span>
              {[2, 3, 4, 5, 6].map((count) => {
                const active = teams.length === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => onTeamCountChange(count)}
                    className={`w-9 h-9 rounded-xl font-extrabold text-sm border-2 transition cursor-pointer ${
                      active
                        ? 'bg-[var(--sea-deep)] text-[var(--gold)] border-[var(--ink)] shadow-[0_2px_0_#3b2a1a] scale-105'
                        : 'bg-white/80 text-[var(--ink)] hover:bg-white border-[var(--parchment-dark)]'
                    }`}
                  >
                    {count}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {teams.map((team, idx) => {
              const flag = team.flag ?? TEAM_FLAGS[idx % TEAM_FLAGS.length];
              return (
                <label
                  key={team.id}
                  className="flex items-center gap-2 bg-white/90 border-2 border-[var(--parchment-dark)] rounded-xl px-3 py-2 focus-within:border-[var(--sea-deep)] focus-within:ring-2 focus-within:ring-[var(--gold)]"
                >
                  <TeamFlagBadge color={team.color} flag={flag} className="w-8 h-8 shrink-0" />
                  <span className="sr-only">Tên tổ {idx + 1}</span>
                  <input
                    type="text"
                    value={team.name}
                    maxLength={22}
                    onChange={(e) => onTeamNameChange(team.id, e.target.value)}
                    placeholder={`Tổ ${idx + 1}`}
                    className="w-full bg-transparent text-sm sm:text-base font-bold text-[var(--ink)] focus:outline-none"
                  />
                </label>
              );
            })}
          </div>
        </section>

        {/* Start CTA */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[linear-gradient(180deg,#e5484d_0%,#b91c1c_100%)] hover:brightness-110 active:translate-y-0.5 text-[var(--foam)] font-display font-extrabold text-xl shadow-[0_5px_0_#3b2a1a] border-[3px] border-[var(--ink)] transition cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Bắt đầu hải trình</span>
          </button>
        </div>
      </main>

      <footer className="text-center text-xs sm:text-sm font-medium text-[var(--foam)]/80 py-1">
        Hoạt động luyện tập trên lớp – GV hoặc HS bấm chọn trạm trên bản đồ để mở câu hỏi
      </footer>
    </div>
  );
}
