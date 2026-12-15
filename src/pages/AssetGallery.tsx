import {
  AnchorBadgeSvg,
  ClassShipSvg,
  ColonialPortSvg,
  CompassRoseSvg,
  IndependenceIslandSvg,
  MiniIslandSvg,
  ObjectIcon,
  SeagullsSvg,
  WhaleSvg,
} from '../components/NauticalIcons';
import { TeamFlagBadge } from '../components/TeamFlagIcons';
import { QUESTIONS, TEAM_COLORS, TEAM_FLAGS } from '../data/questions';

export default function AssetGallery() {
  return (
    <div className="min-h-dvh bg-[var(--sea-deep)] text-[var(--foam)] p-6 space-y-8">
      <header className="flex items-center justify-between border-b border-white/20 pb-4">
        <h1 className="font-display text-3xl font-extrabold text-[var(--gold)]">
          Asset Gallery (Dev Only) – Vượt sóng giành độc lập
        </h1>
        <a
          href="/"
          className="px-4 py-2 rounded-xl bg-[var(--parchment)] text-[var(--ink)] font-bold border-2 border-[var(--ink)]"
        >
          Quay lại trò chơi
        </a>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--parchment)]">10 Icon Vật Phẩm</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="rounded-2xl bg-[var(--parchment)] text-[var(--ink)] border-2 border-[var(--ink)] p-4 flex flex-col items-center gap-2"
            >
              <ObjectIcon iconKey={q.iconKey} className="w-16 h-16" />
              <span className="text-sm font-extrabold text-center">
                {q.id}. {q.objectName}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--parchment)]">6 Cờ Đội &amp; 6 Tàu Theo Đội</h2>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-4">
          {TEAM_COLORS.map((color, idx) => (
            <div
              key={color}
              className="rounded-2xl bg-white/10 border border-white/20 p-4 flex flex-col items-center gap-3"
            >
              <TeamFlagBadge color={color} flag={TEAM_FLAGS[idx]} className="w-12 h-12" />
              <ClassShipSvg
                sailColor={color}
                flagKey={TEAM_FLAGS[idx]}
                className="w-20 h-16"
              />
              <span className="text-xs font-bold">
                Đội {idx + 1} ({TEAM_FLAGS[idx]})
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--parchment)]">Công trình &amp; Trang trí bản đồ</h2>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 items-center">
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <ColonialPortSvg className="w-24 h-20" />
            <span className="text-xs font-bold">Pháo đài Thuộc Địa</span>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <IndependenceIslandSvg className="w-28 h-24" />
            <span className="text-xs font-bold">Đảo Độc Lập</span>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <MiniIslandSvg className="w-24 h-16" />
            <span className="text-xs font-bold">Đảo trang trí</span>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <CompassRoseSvg className="w-20 h-20" />
            <span className="text-xs font-bold">La bàn hoa gió</span>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <WhaleSvg className="w-24 h-16" />
            <span className="text-xs font-bold">Cá voi</span>
          </div>
          <div className="rounded-2xl bg-white/10 p-4 flex flex-col items-center gap-2">
            <SeagullsSvg className="w-20 h-12" />
            <AnchorBadgeSvg className="w-8 h-8" />
            <span className="text-xs font-bold">Mòng biển &amp; Mỏ neo</span>
          </div>
        </div>
      </section>
    </div>
  );
}
