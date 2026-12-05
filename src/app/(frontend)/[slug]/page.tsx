import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlockRenderer } from '@/components/blocks/BlockRenderer'
import { PageMain } from '@/components/layout/PageMain'
import { getFilms, getPageBySlug } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ active?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPageBySlug((await params).slug)
  return { title: page?.title }
}

export default async function CmsPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { active } = await searchParams
  const [page, films] = await Promise.all([getPageBySlug(slug), getFilms()])
  if (!page) notFound()

  return (
    <PageMain>
      <BlockRenderer blocks={page.layout} films={films} path={`/${slug}`} activeSlug={active} />
    </PageMain>
  )
}
