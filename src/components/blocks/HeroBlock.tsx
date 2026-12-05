import Image from 'next/image'

import { ButtonLink } from '@/components/ui/ButtonLink'
import { StarRating } from '@/components/ui/StarRating'
import { filmHref } from '@/lib/links'
import type { FilmSummary } from '@/lib/types'
import type { Page } from '@/payload-types'

type Block = Extract<Page['layout'][number], { blockType: 'hero' }>

export function HeroBlock({ block, film, from }: { block: Block; film: FilmSummary; from: string }) {
  return (
    <section className="flex flex-col gap-6 border-b border-line pb-(--section-pad-b) lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
      <div className="contents lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-4">
        <div className="flex flex-col gap-2 lg:gap-4">
          {block.eyebrow && (
            <p className="text-[13px]/[18px] font-medium uppercase tracking-[0.65px] text-accent">
              {block.eyebrow}
            </p>
          )}
          <h1 className="font-serif text-[32px]/9 tracking-[-0.25px] text-ink md:text-[48px]/[52px] md:tracking-[-0.4px] lg:max-w-[269px] lg:text-[64px]/[68px] lg:tracking-[-0.5px]">
            {film.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 lg:gap-x-4">
            <p className="text-[14px]/5 text-muted">
              {film.year} · {film.genre} · {film.runtime} min
            </p>
            {film.rating != null && (
              <>
                <span aria-hidden className="text-base/6 text-line">
                  |
                </span>
                <StarRating value={film.rating} size={16} />
              </>
            )}
          </div>
        </div>
        <p className="order-2 text-[15px]/6 text-ink md:text-[17px]/[27px] lg:max-w-[352px]">{film.synopsis}</p>
        <div className="order-2 lg:pt-2">
          <ButtonLink variant="primary" href={filmHref(film.slug, from)} className="w-full lg:w-auto">
            {block.ctaLabel || 'Read reviews'}
          </ButtonLink>
        </div>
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
  )
}
