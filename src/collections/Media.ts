import type { CollectionConfig } from 'payload'

import { MEDIA_DIR } from '../lib/storage'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  upload: { staticDir: MEDIA_DIR },
  fields: [{ name: 'alt', type: 'text', required: true }],
}
