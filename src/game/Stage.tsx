import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import './game.css';
import { H, W } from './layout';
import { ShipArt } from './Art';

interface StageBox { sw: number; sh: number }
const StageCtx = createContext<StageBox>({ sw: W, sh: H });
export const useStageBox = () => useContext(StageCtx);

// Bản đồ 1600×900 luôn nằm giữa; khung giãn thêm theo tỉ lệ màn hình để không chừa viền trống
export function Stage({ children }: { children: ReactNode }) {
  const [view, setView] = useState({ scale: 1, sw: W, sh: H });

  useEffect(() => {
    const fit = () => {
      const iw = window.innerWidth;
      const ih = window.innerHeight;
      const scale = Math.min(iw / W, ih / H);
      setView({ scale, sw: Math.max(W, iw / scale), sh: Math.max(H, ih / scale) });
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div className="stage-outer">
      <StageCtx.Provider value={{ sw: view.sw, sh: view.sh }}>
        <div
          className={`stage ${view.scale < 0.62 ? 'compact' : ''}`}
          style={{ width: view.sw, height: view.sh, transform: `translate(-50%, -50%) scale(${view.scale})` }}
        >
          {children}
        </div>
      </StageCtx.Provider>
      <div className="rotate-hint" role="alert">
        <div className="rotate-phone">
          <ShipArt size={110} />
        </div>
        <p>Xoay ngang điện thoại để chơi</p>
      </div>
    </div>
  );
}
