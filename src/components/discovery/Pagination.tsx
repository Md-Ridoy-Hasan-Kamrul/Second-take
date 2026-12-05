import { ArrowLeft, ArrowRight } from '@/components/ui/Icons'

const btn =
  'flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-sm border px-4 py-3 text-[13px]/[18px] font-medium tracking-[0.1px] transition-colors'

function pagesToShow(page: number, total: number): number[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const start = Math.max(1, Math.min(page - 2, total - 4))
  return Array.from({ length: 5 }, (_, i) => start + i)
}

export function Pagination({
  page,
  pageCount,
  from,
  to,
  total,
  onPage,
}: {
  page: number
  pageCount: number
  from: number
  to: number
  total: number
  onPage: (p: number) => void
}) {
  return (
    <nav
      aria-label="Film directory pagination"
      className="flex flex-col gap-4 border-t border-line pt-4 md:flex-row md:pt-6 md:items-center md:justify-between"
    >
      <p className="text-[14px]/5 text-muted">
        Showing {from}–{to} of {total} films
      </p>
      <div className="flex w-full items-center justify-between md:w-auto md:justify-start md:gap-1">
        <button
          type="button"
          disabled={page === 1}
          onClick={() => onPage(page - 1)}
          aria-label="Previous page"
          className={`${btn} border-line px-3 md:px-4 ${
            page === 1 ? 'cursor-not-allowed bg-surface text-muted' : 'bg-card text-ink hover:bg-surface'
          }`}
        >
          <ArrowLeft />
          <span className="hidden md:inline">Previous</span>
        </button>
        <div className="flex items-center gap-1">
          {pagesToShow(page, pageCount).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onPage(n)}
              aria-current={n === page ? 'page' : undefined}
              aria-label={`Page ${n}`}
              className={`${btn} px-[16.97px] ${
                n === page
                  ? 'border-accent bg-accent text-card'
                  : 'border-line bg-card text-ink hover:bg-surface'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={page === pageCount}
          onClick={() => onPage(page + 1)}
          aria-label="Next page"
          className={`${btn} border-line px-3 md:px-4 ${
            page === pageCount ? 'cursor-not-allowed bg-surface text-muted' : 'bg-card text-ink hover:bg-surface'
          }`}
        >
          <span className="hidden md:inline">Next</span>
          <ArrowRight />
        </button>
      </div>
    </nav>
  )
}
