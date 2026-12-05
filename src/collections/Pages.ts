import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { HeroBlock } from '../blocks/Hero'
import { FilmDiscoveryBlock } from '../blocks/FilmDiscovery'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'updatedAt'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    {
      name: 'layout',
      type: 'blocks',
      required: true,
      minRows: 1,
      blocks: [HeroBlock, FilmDiscoveryBlock],
    },
  ],
}
