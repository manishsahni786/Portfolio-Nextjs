import { HERO_ORBITS, HERO_TECH_ITEMS } from './heroData'

export default function HeroFallbackVisual() {
  return (
    <div className="relative w-full h-full select-none" aria-hidden="true">
      <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.28),rgba(139,92,246,0.14)_50%,transparent_72%)] blur-2xl" />

      {HERO_ORBITS.map((orbit, i) => {
        const sizePct = (orbit.radius / 3.4) * 100
        const insetPct = (100 - sizePct) / 2
        const styles: React.CSSProperties[] = [
          { inset: `${insetPct}%`, transform: 'rotate(-14deg) scaleY(0.86)' },
          { inset: `${insetPct}%`, transform: 'rotate(22deg) scaleY(0.9)' },
          { inset: `${insetPct}%`, transform: 'rotate(48deg) scaleY(0.92)' },
        ]
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              ...styles[i],
              border: `1.5px solid ${orbit.color}55`,
              boxShadow: `0 0 24px ${orbit.color}22`,
            }}
          />
        )
      })}

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36%] aspect-square rounded-full border border-blue-300/30 shadow-[0_0_60px_rgba(59,130,246,0.4),inset_0_0_40px_rgba(59,130,246,0.35)] bg-[radial-gradient(circle_at_32%_28%,#1e40af_0%,#0f2557_42%,#081329_78%,#050b1c_100%)] flex flex-col items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.22),transparent_38%)]" />
        <span className="relative text-2xl sm:text-3xl font-extrabold tracking-[0.18em] pl-[0.18em] text-gradient">MS</span>
        <span className="relative text-[9px] font-medium uppercase tracking-[0.26em] text-blue-200/80 mt-1">Developer</span>
      </div>

      {HERO_TECH_ITEMS.map((item) => {
        const orbit = HERO_ORBITS[item.orbit]
        const r = (orbit.radius / 3.5) * 50
        const angle = item.angleOffset - orbit.speed * 3
        const left = 50 + Math.cos(angle) * r
        const top = 50 + Math.sin(angle) * r * 0.86
        return (
          <div
            key={item.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-blue-400/25 bg-[#0a1024]/90 px-2.5 py-1 text-[10px] sm:text-xs font-medium text-slate-100 shadow-[0_4px_20px_rgba(2,6,23,0.6)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }} />
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
