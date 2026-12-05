/** Only same-site paths may be used as a return target (blocks `//evil.com` style links). */
const isSafePath = (p: string) => p.startsWith('/') && !p.startsWith('//')

export const filmHref = (slug: string, from?: string) =>
  from && isSafePath(from) ? `/films/${slug}?from=${encodeURIComponent(from)}` : `/films/${slug}`

export const backHref = (slug: string, from?: string) =>
  `${from && isSafePath(from) ? from : '/'}?active=${encodeURIComponent(slug)}#discover`
