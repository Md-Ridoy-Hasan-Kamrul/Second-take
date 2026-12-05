import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { ReviewsPanel } from '@/components/film/ReviewsPanel'
import { PageMain } from '@/components/layout/PageMain'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { BackArrow } from '@/components/ui/Icons'
import { backHref } from '@/lib/links'
import { getFilmBySlug } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ from?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getFilmBySlug((await params).slug)
  return { title: data?.film.title, description: data?.film.synopsis }
}

export default async function FilmPage({ params, searchParams }: Props) {
  const { slug } = await params
  const { from } = await searchParams
  const data = await getFilmBySlug(slug)
  if (!data) notFound()
  const { film, reviews } = data

  return (
    <PageMain tight>
      <div>
        <ButtonLink href={backHref(film.slug, from)} variant="outline">
          <BackArrow className="text-muted" />
          Back to films
        </ButtonLink>
      </div>

      <section className="flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="contents lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-4">
          <h1 className="font-serif text-[32px]/9 tracking-[-0.25px] text-ink md:text-[48px]/[52px] md:tracking-[-0.4px] lg:max-w-[269px] lg:text-[64px]/[68px] lg:tracking-[-0.5px]">
            {film.title}
          </h1>
          <p className="text-[14px]/5 text-muted">
            {film.year} · {film.genre} · {film.runtime} min
          </p>
          <p className="order-2 text-[15px]/6 text-ink md:text-[17px]/[27px] lg:max-w-[352px]">{film.synopsis}</p>
        </div>
        <figure className="relative order-1 aspect-[624/390.75] border border-line bg-surface lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <div className="absolute inset-px">
            {film.poster && (
              <Image
                src={film.poster.url}
                alt={film.poster.alt}
                fill
                priority
                sizes="(min-width: 1440px) 624px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            )}
          </div>
        </figure>
      </section>

      <ReviewsPanel film={film} reviews={reviews} />
    </PageMain>
  )
}
