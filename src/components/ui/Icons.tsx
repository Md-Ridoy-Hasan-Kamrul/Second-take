import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

/** Pagination arrows (14px). */
export function ArrowLeft({ size = 14, ...p }: P & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden {...p}>
      <path d="M4.56458 5.25L7.83125 8.51667L7 9.33333L2.33333 4.66667L7 0L7.83125 0.816667L4.56458 4.08333H11.6667V5.25H4.56458Z" transform="translate(0 2.3)" />
    </svg>
  )
}

export function ArrowRight({ size = 14, ...p }: P & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" aria-hidden {...p}>
      <path d="M7.10208 5.25H0V4.08333H7.10208L3.83542 0.816667L4.66667 0L9.33333 4.66667L4.66667 9.33333L3.83542 8.51667L7.10208 5.25Z" transform="translate(2.33 2.33)" />
    </svg>
  )
}

/** "Back to films" arrow (15px). */
export function BackArrow(p: P) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="currentColor" aria-hidden {...p}>
      <path d="M2.39062 5.625L5.89062 9.125L5 10L0 5L5 0L5.89062 0.875L2.39062 4.375H10V5.625H2.39062Z" transform="translate(2.5 2.5)" />
    </svg>
  )
}

export function ChevronDown(p: P) {
  return (
    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden {...p}>
      <path d="M6.3 8.4L10.5 12.6L14.7 8.4" stroke="#6B7280" strokeWidth="1.575" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ChevronLeft(p: P) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden {...p}>
      <path d="M10.1292 12.75L5.87917 8.5L10.1292 4.25L11.1208 5.24167L7.8625 8.5L11.1208 11.7583L10.1292 12.75Z" fill="#24211F" />
    </svg>
  )
}

export function ChevronRight(p: P) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden {...p}>
      <path d="M9.1375 8.5L5.87917 5.24167L6.87083 4.25L11.1208 8.5L6.87083 12.75L5.87917 11.7583L9.1375 8.5Z" fill="#24211F" />
    </svg>
  )
}
