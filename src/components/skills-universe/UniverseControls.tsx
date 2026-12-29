'use client'

import { Maximize2, Mouse, ZoomIn, ZoomOut } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UniverseControlsProps {
  onZoomIn: () => void
  onZoomOut: () => void
  onReset: () => void
  wheelZoomEnabled?: boolean
  onToggleWheelZoom?: () => void
  className?: string
}

const btnClass =
  'flex items-center justify-center w-9 h-9 rounded-lg bg-surface/85 backdrop-blur-md border border-white/10 text-slate-300 hover:text-white hover:border-blue-400/40 hover:bg-blue-500/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60'

export default function UniverseControls({
  onZoomIn,
  onZoomOut,
  onReset,
  wheelZoomEnabled = false,
  onToggleWheelZoom,
  className,
}: UniverseControlsProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button type="button" onClick={onZoomIn} aria-label="Zoom in" className={btnClass}>
        <ZoomIn size={16} />
      </button>
      <button type="button" onClick={onZoomOut} aria-label="Zoom out" className={btnClass}>
        <ZoomOut size={16} />
      </button>
      {onToggleWheelZoom && (
        <button
          type="button"
          onClick={onToggleWheelZoom}
          aria-label={wheelZoomEnabled ? 'Disable scroll wheel zoom' : 'Enable scroll wheel zoom'}
          aria-pressed={wheelZoomEnabled}
          title={wheelZoomEnabled ? 'Scroll wheel zoom: On' : 'Scroll wheel zoom: Off'}
          className={cn(
            btnClass,
            'hidden md:flex',
            wheelZoomEnabled && 'bg-blue-500/20 border-blue-400/50 text-blue-200',
          )}
        >
          <Mouse size={16} />
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        aria-label="Reset universe"
        className={cn(btnClass, 'gap-1.5 w-auto px-3 text-xs')}
      >
        <Maximize2 size={14} />
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  )
}
