import { useEffect, useState, type ReactNode } from 'react';
import './game.css';
import { H, W } from './layout';

// Khung 1600×900 cố định, co giãn vừa màn hình để chiếu lên bảng không bị vỡ bố cục
export function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div className="stage-outer">
      <div
        className="stage"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
