import path from 'path'
import type { Payload } from 'payload'

import { clara, critics, films } from './data'
import { extraReviews, reviewText } from './reviews'

// Resolved from the project root so it also works inside Vercel's serverless bundle.
const IMAGES_DIR = path.join(process.cwd(), 'src', 'seed', 'images')

const ADMIN_EMAIL = 'admin@secondtake.dev'
const ADMIN_PASSWORD = 'secondtake'

export async function seed(payload: Payload) {
  payload.logger.info('Seeding Second Take…')

  for (const collection of ['pages', 'reviews', 'films', 'media'] as const) {
    await payload.delete({ collection, where: { id: { exists: true } } })
  }

  const users = await payload.find({ collection: 'users', limit: 1 })
  if (users.totalDocs === 0) {
    await payload.create({ collection: 'users', data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD } })
    payload.logger.info(`Created admin user ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`)
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: { siteName: 'Second Take', nav: [{ label: 'Films', href: '/#discover' }] },
  })

  const media = new Map<string, number>()
  for (const file of new Set(films.map((f) => f.image))) {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: file.replace('.png', '').replace(/-/g, ' ') },
      filePath: path.join(IMAGES_DIR, file),
    })
    media.set(file, doc.id)
  }

  const created: Record<string, number> = {}
  for (const f of films) {
    const doc = await payload.create({
      collection: 'films',
      data: {
        title: f.title,
        year: f.year,
        genre: f.genre,
        runtime: f.runtime,
        synopsis: f.synopsis,
        note: f.note,
        poster: media.get(f.image)!,
      },
    })
    created[f.title] = doc.id
  }

  await payload.create({
    collection: 'reviews',
    data: { film: created['The Quiet Harbor'], ...clara },
  })

  // Every other film gets a review; scored films keep the Figma ratings, the rest stay "Unrated".
  for (const f of films) {
    const text = reviewText[f.title]
    if (!text) continue
    const scores: (number | undefined)[] = f.scores?.length ? f.scores : [undefined]
    for (const [i, score] of scores.entries()) {
      const t = i === 0 ? text : extraReviews[(i - 1) % extraReviews.length]
      await payload.create({
        collection: 'reviews',
        data: {
          film: created[f.title],
          author: critics[i % critics.length],
          headline: t.headline,
          body: t.body,
          spoilers: t.spoilers,
          ...(score === undefined ? {} : { story: score, performances: score, visuals: score }),
        },
      })
    }
  }

  const heroFilm = created['The Quiet Harbor']
  const hero = { blockType: 'hero' as const, eyebrow: 'Editor’s pick', film: heroFilm, ctaLabel: 'Read reviews' }
  const discovery = (layout: 'list' | 'grid' | 'slider', pageSize: number, showPagination = true, filmIds: number[] = []) => ({
    blockType: 'filmDiscovery' as const,
    heading: 'Discover films',
    layout,
    pageSize,
    showPagination,
    films: filmIds,
  })

  await payload.create({ collection: 'pages', data: { title: 'Home', slug: 'home', layout: [hero, discovery('list', 3, false, [created['The Quiet Harbor'], created['One Stop Away'], created['When Morning Comes']])] } })
  await payload.create({ collection: 'pages', data: { title: 'Home (grid layout)', slug: 'grid', layout: [hero, discovery('grid', 6)] } })
  await payload.create({ collection: 'pages', data: { title: 'Home (slider layout)', slug: 'slider', layout: [hero, discovery('slider', 6)] } })

  payload.logger.info('Seed complete.')
}
