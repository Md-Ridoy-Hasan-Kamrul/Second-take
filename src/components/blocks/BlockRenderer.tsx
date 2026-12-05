import type { FilmSummary } from '@/lib/types'
import type { Page } from '@/payload-types'
import { FilmDiscoveryBlock } from './FilmDiscoveryBlock'
import { HeroBlock } from './HeroBlock'

export function BlockRenderer({
  blocks,
  films,
  path,
  activeSlug,
}: {
  blocks: Page['layout']
  films: FilmSummary[]
  path: string
  activeSlug?: string
}) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.blockType) {
          case 'hero': {
            const id = typeof block.film === 'number' ? block.film : block.film.id
            const film = films.find((f) => f.id === id)
            return film ? <HeroBlock key={block.id ?? i} block={block} film={film} from={path} /> : null
          }
          case 'filmDiscovery':
            return (
              <FilmDiscoveryBlock key={block.id ?? i} block={block} films={films} activeSlug={activeSlug} />
            )
          default:
            return null
        }
      })}
    </>
  )
}
