'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { StarRating } from '@/components/ui/StarRating'
import { filmHref } from '@/lib/links'
import type { FilmSummary } from '@/lib/types'

export function FilmRow({ film }: { film: FilmSummary }) {
  const href = filmHref(film.slug, usePathname())
  return (
    <li className="border-t border-line first:border-t-0">
      <Link
        href={href}
        className="-mx-2 flex items-center justify-between gap-3 rounded-sm px-2 py-4 min-[360px]:gap-4 transition-colors hover:bg-surface/70"
      >
        {/* From 390px rated rows leave room for the stars, so long titles wrap as in Figma */}
        <span className={`flex min-w-0 items-center gap-3 min-[360px]:gap-4 sm:gap-6 ${film.rating == null ? '' : 'min-[390px]:pr-6 sm:pr-0'}`}>
          <span className="relative block h-8 w-12 shrink-0 border border-line min-[360px]:h-10 min-[360px]:w-16 sm:h-14 sm:w-22">
            {film.poster && (
              <Image src={film.poster.url} alt="" fill sizes="88px" className="object-cover" />
            )}
          </span>
          <span className="flex min-w-0 flex-col gap-1">
            <span className="font-sans text-[14px]/5 font-medium text-ink min-[360px]:text-[16px]/[22px] min-[390px]:text-[18px]/[26px] sm:font-serif sm:text-[26px]/8 sm:font-normal">
              {film.title}
            </span>
            <span className="text-[14px]/5 text-muted">
              {film.year} · {film.genre}
            </span>
          </span>
        </span>
        {film.rating == null ? (
          <span className="shrink-0 text-[14px]/5 text-muted">Unrated</span>
        ) : (
          <>
            <span className="min-[360px]:hidden">
              <StarRating value={film.rating} size={12} />
            </span>
            <span className="hidden min-[360px]:block sm:hidden">
              <StarRating value={film.rating} size={14} />
            </span>
            <span className="hidden sm:block">
              <StarRating value={film.rating} size={16} />
            </span>
          </>
        )}
      </Link>
    </li>
  )
}
