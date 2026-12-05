'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

import { ChevronLeft, ChevronRight } from '@/components/ui/Icons'
import type { FilmSummary } from '@/lib/types'
import { FilmCard } from './FilmCard'

const AUTOPLAY_MS = 4500

const arrow =
  'flex size-11 shrink-0 items-center justify-center rounded-sm border border-line bg-card transition-colors hover:bg-surface'

/** Auto-looping reel of cards. Pauses on hover/focus; arrows and dots step manually. */
export function FilmSlider({
  films,
  activeId,
  onSelect,
  initialIndex = 0,
}: {
  films: FilmSummary[]
  activeId: number | null
  onSelect: (id: number) => void
  initialIndex?: number
}) {
  const viewRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(initialIndex)
  const firstRun = useRef(true)
  const [paused, setPaused] = useState(false)
  const [m, setM] = useState({ step: 364, maxX: 0, stops: 1 })

  useLayoutEffect(() => {
    const view = viewRef.current
    const track = trackRef.current
    if (!view || !track) return
    const measure = () => {
      const kids = Array.from(track.children) as HTMLElement[]
      if (!kids.length) return
      const step = kids.length > 1 ? kids[1].offsetLeft - kids[0].offsetLeft : kids[0].offsetWidth
      const maxX = Math.max(0, track.scrollWidth - view.clientWidth)
      const stops = maxX === 0 ? 1 : Math.max(2, kids.length - Math.round(view.clientWidth / step) + 1)
      setM({ step, maxX, stops })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(view)
    ro.observe(track)
    return () => ro.disconnect()
  }, [films])

  // Back to the first slide when the film list changes (filters), but not on the first render.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    setIndex(0)
  }, [films])

  const go = useCallback((i: number) => setIndex(((i % m.stops) + m.stops) % m.stops), [m.stops])

  useEffect(() => {
    if (paused || m.stops < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIndex((i) => (i + 1) % m.stops), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, m.stops])

  const cur = Math.min(index, m.stops - 1)
  const x = cur >= m.stops - 1 ? m.maxX : Math.min(cur * m.step, m.maxX)
  const leadIndex = Math.min(films.length - 1, Math.round(x / m.step))

  // At most four indicator dots; with more slide positions each dot stands for a range of them.
  const dots = Math.min(m.stops, 4)
  const dotIndex = m.stops <= 4 ? cur : Math.round((cur / (m.stops - 1)) * (dots - 1))
  const goToDot = (i: number) => go(m.stops <= 4 ? i : Math.round((i / (dots - 1)) * (m.stops - 1)))

  return (
    <div
      className="border-y border-line py-4 md:py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Films"
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-y-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-x-4">
        {/* Card widths come from the reel width: at 390px the active card is 260px and the next one peeks out (Figma); below 360px one card fills the reel */}
        <div ref={viewRef} className="@container col-span-2 overflow-hidden md:col-span-1 md:col-start-2 md:row-start-1">
          <div
            ref={trackRef}
            className="flex w-max gap-4 transition-transform duration-500 ease-out motion-reduce:transition-none md:gap-6"
            style={{ transform: `translateX(${-x}px)` }}
          >
            {films.map((film, i) => (
              <div key={film.id} className="w-[100cqw] shrink-0 min-[360px]:w-[calc(100cqw-82px)] md:w-85">
                <FilmCard
                  film={film}
                  active={film.id === activeId}
                  onSelect={() => onSelect(film.id)}
                  slide
                  lead={i === leadIndex}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1 md:col-span-3 md:row-start-2 md:px-14">
          <div className="flex items-center gap-1" role="group" aria-label="Slide indicators">
            {Array.from({ length: dots }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === dotIndex}
                onClick={() => goToDot(i)}
                className="-my-2 py-2"
              >
                <span
                  className={`block h-1 rounded-sm transition-all ${i === dotIndex ? 'w-6 bg-accent' : 'w-2 bg-line'}`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-1 md:contents">
          <button
            type="button"
            aria-label="Previous film"
            onClick={() => go(cur - 1)}
            className={`${arrow} md:col-start-1 md:row-start-1`}
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next film"
            onClick={() => go(cur + 1)}
            className={`${arrow} md:col-start-3 md:row-start-1`}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}
