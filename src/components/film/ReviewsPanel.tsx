import { StarRating } from '@/components/ui/StarRating'
import type { FilmSummary, ReviewView } from '@/lib/types'
import { ReviewItem } from './ReviewItem'

export function ReviewsPanel({ film, reviews }: { film: FilmSummary; reviews: ReviewView[] }) {
  const scored = film.reviewCount

  return (
    <section
      aria-labelledby="reviews-heading"
      className="flex flex-col gap-6 rounded-sm border border-line bg-card p-6 md:p-12 lg:gap-0"
    >
      <h2
        id="reviews-heading"
        className="border-b border-line pb-4 font-serif text-[28px]/[34px] text-ink md:pb-6 md:text-4xl/[42px]"
      >
        Reviews
      </h2>

      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:gap-12 lg:pt-8">
        <div className="flex flex-col gap-2 border-b border-line pb-6 lg:col-span-4 lg:self-start lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
          {film.rating != null ? (
            <>
              <StarRating value={film.rating} size={24} />
              <p className="text-[14px]/5 text-muted">
                Based on {scored} scored review{scored === 1 ? '' : 's'}
              </p>
            </>
          ) : (
            <p className="text-[14px]/5 text-muted">Unrated, no scored reviews yet</p>
          )}
        </div>

        <div className="flex flex-col gap-6 lg:col-span-8">
          {reviews.length === 0 ? (
            <p className="text-[15px]/6 text-muted">No reviews have been published for this film yet.</p>
          ) : (
            reviews.map((r, i) => (
              <ReviewItem key={r.id} review={r} className={i > 0 ? 'border-t border-line pt-6' : ''} />
            ))
          )}
        </div>
      </div>
    </section>
  )
}
