import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Films } from './collections/Films'
import { Reviews } from './collections/Reviews'
import { Pages } from './collections/Pages'
import { SiteSettings } from './globals/SiteSettings'
import { DATABASE_URL } from './lib/storage'
import { migrations } from './migrations'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' | Second Take' },
  },
  collections: [Pages, Films, Reviews, Media, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  // Dev falls back to a fixed secret; production needs PAYLOAD_SECRET.
  secret: process.env.PAYLOAD_SECRET || (process.env.NODE_ENV === 'production' ? '' : 'dev-only-secret'),
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Development syncs the schema automatically; production runs the migrations on startup.
  db: sqliteAdapter({ client: { url: DATABASE_URL }, prodMigrations: migrations }),
  sharp,
  // Empty database on first run: load the sample content.
  onInit: async (payload) => {
    if (process.env.NEXT_PHASE === 'phase-production-build') return
    const { totalDocs } = await payload.count({ collection: 'pages' })
    if (totalDocs > 0) return
    const { seed } = await import('./seed')
    await seed(payload)
  },
})
