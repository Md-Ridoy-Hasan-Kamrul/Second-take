type Props = {
  /** 0–5, fractional values fill the star partially (e.g. 3.75). `null` renders nothing. */
  value: number | null
  size?: 12 | 14 | 16 | 24
  gap?: 2 | 4
  tone?: 'default' | 'inverse'
  className?: string
}

const STAR = 'M8 1.5L9.94667 5.44667L14.3 6.08L11.1533 9.14667L11.8933 13.48L8 11.4333L4.10667 13.48L4.84667 9.14667L1.7 6.08L6.05333 5.44667L8 1.5Z'

const tones = {
  default: {
    empty: { fill: '#E2DACD', stroke: '#C9BEB0', fillOpacity: 1, strokeOpacity: 1 },
    full: { fill: '#A33C32', stroke: '#A33C32' },
  },
  inverse: {
    empty: { fill: '#FFFCF6', stroke: '#FFFCF6', fillOpacity: 0.25, strokeOpacity: 0.55 },
    full: { fill: '#FFFCF6', stroke: '#FFFCF6' },
  },
}

function Star({ size, fill, tone }: { size: number; fill: number; tone: keyof typeof tones }) {
  const t = tones[tone]
  const svg = (c: { fill: string; stroke: string; fillOpacity?: number; strokeOpacity?: number }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden className="block max-w-none">
      <path d={STAR} fill={c.fill} fillOpacity={c.fillOpacity} stroke={c.stroke} strokeOpacity={c.strokeOpacity} strokeWidth={0.8333} strokeLinejoin="round" />
    </svg>
  )
  return (
    <span className="relative block shrink-0" style={{ width: size, height: size }}>
      {svg(t.empty)}
      {fill > 0 && (
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
          {svg(t.full)}
        </span>
      )}
    </span>
  )
}

export function StarRating({ value, size = 16, gap = 4, tone = 'default', className = '' }: Props) {
  if (value == null) return null
  const v = Math.max(0, Math.min(5, value))
  return (
    <span
      role="img"
      aria-label={`Rated ${v} out of 5 stars`}
      className={`inline-flex shrink-0 items-center ${gap === 2 ? 'gap-0.5' : 'gap-1'} ${className}`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={size} tone={tone} fill={Math.max(0, Math.min(1, v - i))} />
      ))}
    </span>
  )
}
