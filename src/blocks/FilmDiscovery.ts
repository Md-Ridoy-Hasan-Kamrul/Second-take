import type { Block } from 'payload'

export const FilmDiscoveryBlock: Block = {
  slug: 'filmDiscovery',
  labels: { singular: 'Film discovery', plural: 'Film discovery sections' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'Discover films', required: true },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'list',
      required: true,
      options: [
        { label: 'List', value: 'list' },
        { label: 'Grid cards', value: 'grid' },
        { label: 'Slider cards', value: 'slider' },
      ],
    },
    {
      name: 'films',
      type: 'relationship',
      relationTo: 'films',
      hasMany: true,
      admin: { description: 'Pick the films to show. Leave empty to show every film.' },
    },
    {
      name: 'pageSize',
      type: 'number',
      defaultValue: 6,
      min: 1,
      admin: {
        description: 'Films per page (list and grid) or films in the reel (slider).',
      },
    },
    {
      name: 'showPagination',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Off: only the first page of films is shown, with no pagination bar.',
        condition: (_, s) => s?.layout !== 'slider',
      },
    },
  ],
}
