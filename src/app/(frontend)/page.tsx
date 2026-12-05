import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { PageMain } from '@/components/layout/PageMain'
import { getFilms, getPageBySlug } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function HomePage({ searchParams }: { searchParams: Promise<{ active?: string }> }) {
  const { active } = await searchParams
  const [page, films] = await Promise.all([getPageBySlug('home'), getFilms()])
  if (!page) notFound()

  return (
    <PageMain>
      <BlockRenderer blocks={page.layout} films={films} path="/" activeSlug={active} />
    </PageMain>
  )
}
