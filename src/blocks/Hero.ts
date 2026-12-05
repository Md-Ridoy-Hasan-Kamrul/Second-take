import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: "Hero (Editor's pick)", plural: "Heroes (Editor's pick)" },
  fields: [
    { name: 'eyebrow', type: 'text', defaultValue: "Editor's pick" },
    { name: 'film', type: 'relationship', relationTo: 'films', required: true },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Read reviews' },
  ],
}
