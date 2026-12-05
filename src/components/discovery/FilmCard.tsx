'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { StarRating } from '@/components/ui/StarRating'
import { filmHref } from '@/lib/links'
import type { FilmSummary } from '@/lib/types'

/** Notched card for the Grid and Slider layouts. `active` is the red card. */
export function FilmCard({
  film,
  active = false,
  slide = false,
  lead = false,
  onSelect,
}: {
  film: FilmSummary
  active?: boolean
  slide?: boolean
  lead?: boolean
  onSelect?: () => void
}) {
  const href = filmHref(film.slug, usePathname())
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const popId = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const surface = active ? 'bg-accent p-4' : 'border border-line bg-card p-4'
  const frame = active
    ? 'border border-card/30 bg-[#640d0a]/20'
    : 'border border-line bg-surface'
  const dot = active ? 'bg-card/70' : 'bg-line'

  return (
    <article ref={ref} className="relative flex min-w-0 flex-col gap-1">
      {/* -0.5px: Figma card bodies are half a pixel shorter than the 4:3 image math */}
      <Link
        href={href}
        onClick={onSelect}
        className="-mb-[0.5px] block"
        aria-label={`${film.title}, read reviews`}
      >
        {/* Slider on mobile: 8px title gap; the lead card may wrap its title to two lines, peeking cards stay on one */}
        <div className={`notch-bottom flex flex-col ${slide ? 'gap-2 md:gap-4' : 'gap-4'} ${surface}`}>
          {/* Lead card in the slider always reserves two title lines, so it stays taller than the peeking cards */}
          <div className={`flex items-center justify-between gap-3 ${slide && lead ? 'min-h-16 md:min-h-0' : ''}`}>
            <h3
              className={`min-w-0 font-serif text-[26px]/8 ${slide && !lead ? 'max-md:truncate' : ''} ${active ? 'text-card' : 'text-ink'}`}
            >
              {film.title}
            </h3>
            {film.rating == null ? (
              <span className={`shrink-0 text-[14px]/5 ${active ? 'text-card' : 'text-muted'}`}>Unrated</span>
            ) : (
              <StarRating
                value={film.rating}
                size={14}
                gap={2}
                tone={active ? 'inverse' : 'default'}
              />
            )}
          </div>
          <div className={`p-[9px] ${frame}`}>
            <div className="relative aspect-[4/3] w-full">
              {film.poster && (
                <Image
                  src={film.poster.url}
                  alt={film.poster.alt}
                  fill
                  sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </Link>

      <div
        className={`notch-top flex grow items-center justify-between gap-3 ${
          active ? 'bg-accent p-4' : 'border border-line bg-card p-4'
        }`}
      >
        <div className="flex min-w-0 flex-col gap-1">
          <span className={`text-[14px]/5 ${active ? 'text-card' : 'text-muted'}`}>
            {film.year} · {film.genre}
            {active && (
              <span className={slide ? 'hidden md:inline' : ''}> · {film.runtime} min</span>
            )}
          </span>
          {active ? (
            <Link
              href={href}
              onClick={onSelect}
              className="w-fit text-[13px]/[18px] font-medium tracking-[0.1px] text-card underline"
            >
              Read review
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={popId}
              className="w-fit text-left text-[13px]/[18px] font-medium tracking-[0.1px] text-ink"
            >
              View note
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={`More about ${film.title}`}
          aria-expanded={open}
          aria-controls={popId}
          className="-m-3 flex flex-col gap-1 p-3 pr-4"
        >
          <span className={`size-1 rounded-full ${dot}`} />
          <span className={`size-1 rounded-full ${dot}`} />
          <span className={`size-1 rounded-full ${dot}`} />
        </button>
      </div>

      {open && (
        <div
          id={popId}
          role="dialog"
          aria-label={`Note on ${film.title}`}
          className="absolute inset-x-0 bottom-full z-20 mb-2 rounded-sm border border-line bg-card p-4 shadow-[0_8px_24px_rgba(36,33,31,0.12)]"
        >
          <p className="text-[14px]/5 text-ink">{film.note || 'No editor’s note for this film yet.'}</p>
          <Link
            href={href}
            onClick={onSelect}
            className="mt-3 inline-block text-[13px]/[18px] font-medium tracking-[0.1px] text-accent underline"
          >
            Read review
          </Link>
        </div>
      )}
    </article>
  )
}
