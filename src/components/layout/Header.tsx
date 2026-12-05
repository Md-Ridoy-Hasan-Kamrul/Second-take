import Link from 'next/link'

import { getSiteSettings } from '@/lib/queries'
import { Shell } from './Shell'

export async function Header() {
  const settings = await getSiteSettings()
  const nav = settings.nav?.length ? settings.nav : [{ label: 'Films', href: '/#discover' }]

  return (
    <header className="border-b border-line bg-paper">
      <Shell className="flex h-16 items-center justify-between md:h-[72px]">
        <Link
          href="/"
          className="flex min-h-11 items-center py-1.5 font-serif text-[26px]/8 tracking-[-0.65px] text-ink"
        >
          {settings.siteName}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href + item.label}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-2 py-3 text-[14px]/5 font-medium tracking-[0.1px] text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Shell>
    </header>
  )
}
