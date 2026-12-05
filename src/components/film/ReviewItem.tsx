'use client'

import { useId, useState } from 'react'

import { buttonStyles } from '@/components/ui/ButtonLink'
import { StarRating } from '@/components/ui/StarRating'
import type { ReviewView } from '@/lib/types'

const criteria = [
  ['Story', 'story'],
  ['Performances', 'performances'],
  ['Visuals', 'visuals'],
] as const

const paragraphs = (text: string) => text.split(/\n{1,}/).filter(Boolean)

export function ReviewItem({ review, className = '' }: { review: ReviewView; className?: string }) {
  const [showSpoilers, setShowSpoilers] = useState(false)
  const spoilerId = useId()

  return (
    <article className={`flex flex-col gap-4 lg:gap-6 ${className}`}>
      <header className="flex flex-col gap-1">
        <p className="text-[13px]/[18px] font-medium tracking-[0.1px] text-accent">{review.author}</p>
        <h3 className="font-serif text-[26px]/8 text-ink">{review.headline}</h3>
      </header>

      {criteria.some(([, key]) => review[key] != null) && (
        <dl className="flex flex-col gap-2 border-y border-line py-4 md:flex-row md:flex-wrap md:items-center md:gap-x-8">
          {criteria.map(([label, key]) =>
            review[key] == null ? null : (
              <div key={key} className="flex items-center gap-2">
                <dt className="text-[13px]/[18px] font-medium tracking-[0.1px] text-muted">{label}</dt>
                <dd className="flex pb-1.75 pt-0.75">
                  <StarRating value={review[key]} size={14} />
                </dd>
              </div>
            ),
          )}
        </dl>
      )}

      <div className="flex max-w-155 flex-col gap-4 text-[15px]/6 text-ink md:text-[17px]/[27px]">
        {paragraphs(review.body).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {showSpoilers && review.spoilers && (
          <div id={spoilerId} className="flex flex-col gap-4 border-l-2 border-accent pl-4">
            {paragraphs(review.spoilers).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
      </div>

      {review.spoilers && (
        <div>
          <button
            type="button"
            aria-expanded={showSpoilers}
            aria-controls={spoilerId}
            onClick={() => setShowSpoilers((s) => !s)}
            className={`${buttonStyles.outline} w-full md:w-auto`}
          >
            {showSpoilers ? 'Hide spoilers' : 'Show spoilers'}
          </button>
        </div>
      )}
    </article>
  )
}
