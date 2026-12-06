import os from 'os'

/** Vercel's filesystem is read-only apart from the temp folder, so the demo database and uploads live there. */
const onVercel = Boolean(process.env.VERCEL)
const tmp = os.tmpdir().replace(/\\/g, '/')

export const DATABASE_URL =
  process.env.DATABASE_URI || (onVercel ? `file:${tmp}/second-take.db` : 'file:./second-take.db')

export const MEDIA_DIR = onVercel ? `${tmp}/second-take-media` : 'media'
