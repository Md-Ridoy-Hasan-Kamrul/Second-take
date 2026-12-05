'use client'

import { useEffect, useMemo, useState } from 'react'

import type { FilmSummary } from '@/lib/types'
import { FilmCard } from './FilmCard'
import { FilmRow } from './FilmRow'
import { FilmSlider } from './FilmSlider'
import { Filters, type SortKey } from './Filters'
import { Pagination } from './Pagination'

export type DiscoveryLayout = 'list' | 'grid' | 'slider'

const sorters: Record<SortKey, (a: FilmSummary, b: FilmSummary) => number> = {
  // Unrated films sink to the bottom.
  rated: (a, b) => (b.rating ?? -1) - (a.rating ?? -1) || b.year - a.year || a.title.localeCompare(b.title),
  newest: (a, b) => b.year - a.year || a.title.localeCompare(b.title),
  oldest: (a, b) => a.year - b.year || a.title.localeCompare(b.title),
  title: (a, b) => a.title.localeCompare(b.title),
}

export function FilmBrowser({
  films,
  layout,
  pageSize,
  showPagination,
  initialActiveSlug,
  heading,
}: {
  films: FilmSummary[]
  layout: DiscoveryLayout
  pageSize: number
  showPagination: boolean
  initialActiveSlug?: string
  heading: string
}) {
  const [genre, setGenre] = useState('all')
  const [year, setYear] = useState('all')
  const [sort, setSort] = useState<SortKey>('rated')
  // The reader's pick; until they pick one, the first visible card is the active one.
  const [selectedId, setSelectedId] = useState<number | null>(
    () => films.find((f) => f.slug === initialActiveSlug)?.id ?? null,
  )
  // Start on the page that contains the active film (Back to films from page 2, for example).
  const [page, setPage] = useState(() => {
    if (!showPagination || selectedId == null) return 1
    const at = [...films].sort(sorters.rated).findIndex((f) => f.id === selectedId)
    return at < 0 ? 1 : Math.floor(at / pageSize) + 1
  })

  useEffect(() => {
    setSelectedId(films.find((f) => f.slug === initialActiveSlug)?.id ?? null)
  }, [films, initialActiveSlug])

  const genres = useMemo(() => [...new Set(films.map((f) => f.genre))].sort(), [films])
  const years = useMemo(() => [...new Set(films.map((f) => f.year))].sort((a, b) => b - a), [films])

  const filtered = useMemo(
    () =>
      films
        .filter((f) => (genre === 'all' || f.genre === genre) && (year === 'all' || f.year === Number(year)))
        .sort(sorters[sort]),
    [films, genre, year, sort],
  )

  const paged = layout !== 'slider'
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const current = Math.min(page, pageCount)
  const visible = paged ? filtered.slice((current - 1) * pageSize, current * pageSize) : filtered
  const from = filtered.length ? (current - 1) * pageSize + 1 : 0
  const to = Math.min(current * pageSize, filtered.length)

  const activeId = selectedId ?? visible[0]?.id ?? null
  const reelFilms = filtered.slice(0, pageSize)

  const reset = <T,>(set: (v: T) => void) => (v: T) => {
    set(v)
    setPage(1)
  }

  return (
    <section id="discover" className="flex scroll-mt-6 flex-col gap-6" aria-labelledby="discover-heading">
      <div className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <h2 id="discover-heading" className="font-serif text-[28px]/[34px] text-ink md:text-4xl/[42px]">
            {heading}
          </h2>
          {layout === 'slider' && (
            <p className="text-[12px]/4 font-medium tracking-[0.2px] text-muted">
              Auto-looping reel · <span className="md:hidden">Use arrows to step</span>
              <span className="hidden md:inline">Hover to pause</span>
            </p>
          )}
        </div>
        <Filters
          genres={genres}
          years={years}
          genre={genre}
          year={year}
          sort={sort}
          onGenre={reset(setGenre)}
          onYear={reset(setYear)}
          onSort={reset(setSort)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="border-y border-line py-12 text-center text-[14px]/5 text-muted" role="status">
          No films match these filters.
        </p>
      ) : layout === 'list' ? (
        <ul className="border-y border-line">
          {visible.map((film) => (
            <FilmRow key={film.id} film={film} />
          ))}
        </ul>
      ) : layout === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((film) => (
            <FilmCard
              key={film.id}
              film={film}
              active={film.id === activeId}
              onSelect={() => setSelectedId(film.id)}
            />
          ))}
        </div>
      ) : (
        <FilmSlider
          films={reelFilms}
          activeId={activeId}
          onSelect={setSelectedId}
          initialIndex={Math.max(0, reelFilms.findIndex((f) => f.id === selectedId))}
        />
      )}

      {paged && showPagination && filtered.length > 0 && pageCount > 1 && (
        <Pagination
          page={current}
          pageCount={pageCount}
          from={from}
          to={to}
          total={filtered.length}
          onPage={setPage}
        />
      )}
    </section>
  )
}
