import Link from 'next/link'
import type { ComponentProps } from 'react'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border px-4 py-[11px] text-[14px]/5 font-medium tracking-[0.1px] transition-colors'

export const buttonStyles = {
  primary: `${base} border-accent bg-accent px-6 text-card hover:bg-[#8f332a]`,
  outline: `${base} border-line bg-card text-ink hover:bg-surface`,
}

export function ButtonLink({
  variant = 'outline',
  className = '',
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonStyles }) {
  return <Link className={`${buttonStyles[variant]} ${className}`} {...props} />
}
