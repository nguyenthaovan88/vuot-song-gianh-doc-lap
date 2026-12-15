import { useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface Props {
  solvedCount: number;
  totalQuestions: number;
  soundEnabled: boolean;
  isFullscreen: boolean;
  canFullscreen: boolean;
  onToggleSound: () => void;
  onToggleFullscreen: () => void;
  onResetGame: () => void;
}

export function Hud({
  solvedCount,
  totalQuestions,
  soundEnabled,
  isFullscreen,
  canFullscreen,
  onToggleSound,
  onToggleFullscreen,
  onResetGame,
}: Props) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <>
      <div className="hud">
        <div className="hud-title">
          <span className="hud-title-text">Vượt sóng giành độc lập</span>
        </div>

        <div className="hud-progress" aria-label={`Đã qua ${solvedCount}/${totalQuestions} chặng`}>
          <span className="hud-progress-label">
            Chặng <b>{solvedCount}</b>/{totalQuestions}
          </span>
          <div className="hud-pips">
            {Array.from({ length: totalQuestions }, (_, i) => (
              <span key={i} className={`hud-pip ${i < solvedCount ? 'done' : ''}`} />
            ))}
          </div>
        </div>

        <div className="hud-buttons">
          <button type="button" className="brass-btn" onClick={onToggleSound} aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'} title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}>
            {soundEnabled ? <Volume2 /> : <VolumeX />}
          </button>
          {canFullscreen && (
            <button type="button" className="brass-btn" onClick={onToggleFullscreen} aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'} title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}>
              {isFullscreen ? <Minimize2 /> : <Maximize2 />}
            </button>
          )}
          <button type="button" className="brass-btn danger" onClick={() => setConfirmReset(true)} aria-label="Chơi lại từ đầu" title="Chơi lại từ đầu">
            <RotateCcw />
          </button>
        </div>
      </div>

      {confirmReset && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="reset-title">
          <div className="parchment-card confirm-card">
            <h2 id="reset-title" className="confirm-title">Quay về bến xuất phát?</h2>
            <p className="confirm-text">Điểm của các tổ và hải trình hiện tại sẽ bị xoá.</p>
            <div className="confirm-actions">
              <button type="button" className="game-btn ghost" onClick={() => setConfirmReset(false)}>
                Huỷ
              </button>
              <button
                type="button"
                className="game-btn red"
                onClick={() => {
                  setConfirmReset(false);
                  onResetGame();
                }}
              >
                Chơi lại
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
