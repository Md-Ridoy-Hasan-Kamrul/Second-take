import type { ReactNode } from 'react'

/** Page gutter: 24px on mobile → 168px at the 1440 design width (content is 1104px wide). */
export function Shell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-6 md:px-8 xl:px-[168px] ${className}`}>
      {children}
    </div>
  )
}
