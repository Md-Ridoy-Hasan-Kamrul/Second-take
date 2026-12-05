import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'

export const GENRES = ['Drama', 'Comedy', 'Thriller', 'Documentary', 'Romance', 'Sci-Fi'] as const

export const Films: CollectionConfig = {
  slug: 'films',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'year', 'genre', 'runtime'] },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField,
    {
      type: 'row',
      fields: [
        { name: 'year', type: 'number', required: true, min: 1900, max: 2100 },
        {
          name: 'genre',
          type: 'select',
          required: true,
          options: GENRES.map((g) => ({ label: g, value: g })),
        },
        { name: 'runtime', type: 'number', required: true, admin: { description: 'Minutes' } },
      ],
    },
    { name: 'synopsis', type: 'textarea', required: true },
    { name: 'poster', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'note',
      type: 'textarea',
      admin: { description: 'Short editorial note shown from the "View note" action on a film card.' },
    },
  ],
}
