import type { ReactNode } from 'react'
import { Shell } from './Shell'

/** Page body; spacing comes from the page-stack utilities in globals.css (`tight` is the detail page). */
export function PageMain({ children, tight = false }: { children: ReactNode; tight?: boolean }) {
  return (
    <main>
      <Shell className={tight ? 'page-stack-tight' : 'page-stack'}>{children}</Shell>
    </main>
  )
}
