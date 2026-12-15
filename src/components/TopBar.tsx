import { useState } from 'react';
import { Compass, Maximize2, Minimize2, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { AnchorBadgeSvg } from './NauticalIcons';

interface TopBarProps {
  solvedCount: number;
  totalQuestions: number;
  soundEnabled: boolean;
  isFullscreen: boolean;
  canFullscreen: boolean;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onResetGame: () => void;
}

export function TopBar({
  solvedCount,
  totalQuestions,
  soundEnabled,
  isFullscreen,
  canFullscreen,
  onToggleSound,
  onToggleFullscreen,
  onResetGame,
}: TopBarProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const progressPct = Math.round((solvedCount / totalQuestions) * 100);

  return (
    <>
      <header className="w-full md:h-[9%] md:min-h-[58px] md:max-h-[82px] bg-[linear-gradient(180deg,#082b44_0%,#0b3a5b_100%)] border-b-2 border-[var(--parchment-dark)]/60 px-2.5 sm:px-5 py-1.5 flex items-center justify-between gap-2 sm:gap-4 shrink-0 shadow-lg">
        {/* Parchment Scroll Title Ribbon */}
        <div className="relative flex items-center gap-2 sm:gap-3 bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-2 border-[var(--ink)] rounded-xl sm:rounded-2xl px-2.5 sm:px-4 py-1 sm:py-1.5 shadow-[0_3px_0_#3b2a1a] min-w-0">
          <div className="hidden sm:flex w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--sea-deep)] border-2 border-[var(--gold)] items-center justify-center shrink-0">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--gold)]" />
          </div>
          <h1 className="font-display text-[0.82rem] sm:text-[clamp(1.05rem,1.8vw,2rem)] font-extrabold text-[var(--ink)] tracking-tight leading-tight sm:truncate">
            Vượt sóng giành độc lập
          </h1>
        </div>

        {/* Nautical Stage Progress & Circular Wooden/Bronze Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-2 bg-[var(--sea-deep)]/90 border-2 border-[var(--parchment-dark)] rounded-2xl px-2.5 sm:px-3.5 py-1 sm:py-1.5 shadow-inner">
            <AnchorBadgeSvg className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm lg:text-base font-extrabold text-[var(--gold)] leading-tight whitespace-nowrap">
                {solvedCount}/{totalQuestions} chặng
              </span>
              <div className="hidden sm:block w-24 lg:w-32 h-2 rounded-full bg-[#062236] border border-[var(--parchment-dark)]/50 overflow-hidden mt-0.5">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,var(--gold)_0%,var(--success)_100%)] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleSound}
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 active:translate-y-0.5 border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center shadow-[0_3px_0_#3b2a1a] transition cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {canFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                title={isFullscreen ? 'Thu gọn màn hình' : 'Toàn màn hình'}
                aria-label={isFullscreen ? 'Thu gọn màn hình' : 'Toàn màn hình'}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 active:translate-y-0.5 border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center shadow-[0_3px_0_#3b2a1a] transition cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              title="Thiết lập lại trò chơi"
              aria-label="Thiết lập lại trò chơi"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[linear-gradient(180deg,#e4b45c_0%,#b57c29_100%)] hover:brightness-110 active:translate-y-0.5 border-2 border-[var(--ink)] text-[var(--ink)] flex items-center justify-center shadow-[0_3px_0_#3b2a1a] transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </header>

      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-sm bg-[linear-gradient(180deg,var(--parchment-light)_0%,var(--parchment)_100%)] border-[3px] border-[var(--ink)] rounded-2xl p-5 shadow-2xl text-[var(--ink)]">
            <h2 id="reset-dialog-title" className="font-display text-xl font-extrabold text-[var(--sea-deep)]">
              Thiết lập lại hải trình?
            </h2>
            <p className="text-sm font-medium mt-1.5">
              Tiến độ 10 chặng và điểm số hiện tại của các tổ sẽ được đặt lại từ đầu.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl bg-white/80 hover:bg-white border-2 border-[var(--ink)] text-sm font-bold cursor-pointer"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetGame();
                }}
                className="px-4 py-2 rounded-xl bg-[var(--danger)] hover:brightness-110 border-2 border-[var(--ink)] text-white text-sm font-bold cursor-pointer"
              >
                Xác nhận đặt lại
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
