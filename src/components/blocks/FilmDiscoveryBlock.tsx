import type { FilmSummary } from '@/lib/types'
import type { Page } from '@/payload-types'
import { FilmBrowser } from '@/components/discovery/FilmBrowser'

type Block = Extract<Page['layout'][number], { blockType: 'filmDiscovery' }>

export function FilmDiscoveryBlock({
  block,
  films,
  activeSlug,
}: {
  block: Block
  films: FilmSummary[]
  activeSlug?: string
}) {
  const picked = new Set((block.films ?? []).map((f) => (typeof f === 'number' ? f : f.id)))
  const shown = picked.size ? films.filter((f) => picked.has(f.id)) : films

  return (
    <FilmBrowser
      films={shown}
      layout={block.layout}
      pageSize={block.pageSize ?? 6}
      showPagination={block.showPagination ?? true}
      initialActiveSlug={activeSlug}
      heading={block.heading}
    />
  )
}
