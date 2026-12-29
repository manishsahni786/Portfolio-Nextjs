'use client'

export function NodeTooltipCard({
  label,
  sublabel,
  color = '#e2e8f0',
}: {
  label: string
  sublabel?: string
  color?: string
}) {
  return (
    <div
      className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-center shadow-lg border backdrop-blur-sm"
      style={{
        background: 'rgba(7,13,31,0.94)',
        borderColor: `${color}66`,
      }}
    >
      <div className="text-[11px] font-medium text-white leading-tight">{label}</div>
      {sublabel && (
        <div className="text-[9px] text-zinc-400 mt-0.5 leading-tight">{sublabel}</div>
      )}
    </div>
  )
}
