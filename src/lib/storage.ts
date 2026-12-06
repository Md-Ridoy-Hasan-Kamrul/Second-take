import os from 'os'

/** Vercel's filesystem is read-only apart from the temp folder, so the demo database and uploads live there. */
const onVercel = Boolean(process.env.VERCEL)
const tmp = os.tmpdir().replace(/\\/g, '/')

const configured = process.env.DATABASE_URI
const isRemote = Boolean(configured && !configured.startsWith('file:'))

// A local `file:` path set in the Vercel dashboard points into the read-only deployment, so it is ignored there.
export const DATABASE_URL =
  configured && (isRemote || !onVercel)
    ? configured
    : onVercel
      ? `file:${tmp}/second-take.db`
      : 'file:./second-take.db'

export const MEDIA_DIR = onVercel ? `${tmp}/second-take-media` : 'media'
