import config from '@payload-config'
import { cache } from 'react'
import { getPayload } from 'payload'

import type { Film, Media, Page, Review } from '@/payload-types'
import type { FilmSummary, ReviewView } from './types'

const payload = () => getPayload({ config })

const toPoster = (media: Film['poster']): FilmSummary['poster'] => {
  const m = media as Media | number | null | undefined
  if (!m || typeof m === 'number' || !m.url) return null
  return { url: m.url, alt: m.alt, width: m.width ?? 1600, height: m.height ?? 1000 }
}

const toSummary = (film: Film, scores: number[]): FilmSummary => ({
  id: film.id,
  slug: film.slug ?? String(film.id),
  title: film.title,
  year: film.year,
  genre: film.genre,
  runtime: film.runtime,
  synopsis: film.synopsis,
  note: film.note ?? null,
  poster: toPoster(film.poster),
  rating: scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null,
  reviewCount: scores.length,
})

export const getFilms = cache(async (): Promise<FilmSummary[]> => {
  const p = await payload()
  const [films, reviews] = await Promise.all([
    p.find({ collection: 'films', limit: 0, pagination: false, depth: 1 }),
    p.find({
      collection: 'reviews',
      limit: 0,
      pagination: false,
      depth: 0,
      select: { film: true, score: true },
    }),
  ])

  const byFilm = new Map<number, number[]>()
  for (const r of reviews.docs) {
    if (typeof r.score !== 'number') continue
    const id = typeof r.film === 'number' ? r.film : r.film.id
    byFilm.set(id, [...(byFilm.get(id) ?? []), r.score])
  }
  return films.docs.map((f) => toSummary(f, byFilm.get(f.id) ?? []))
})

export const getFilmBySlug = cache(async (slug: string) => {
  const films = await getFilms()
  const film = films.find((f) => f.slug === slug)
  if (!film) return null

  const p = await payload()
  const res = await p.find({
    collection: 'reviews',
    where: { film: { equals: film.id } },
    sort: 'createdAt',
    limit: 0,
    pagination: false,
    depth: 0,
  })
  const reviews: ReviewView[] = res.docs.map((r: Review) => ({
    id: r.id,
    author: r.author,
    headline: r.headline,
    body: r.body,
    spoilers: r.spoilers ?? null,
    story: r.story ?? null,
    performances: r.performances ?? null,
    visuals: r.visuals ?? null,
    score: r.score ?? null,
  }))
  return { film, reviews }
})

export const getPageBySlug = cache(async (slug: string): Promise<Page | null> => {
  const p = await payload()
  const res = await p.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0 })
  return res.docs[0] ?? null
})

export const getSiteSettings = cache(async () => {
  const p = await payload()
  return p.findGlobal({ slug: 'site-settings' })
})
