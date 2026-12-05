import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

const half = { min: 0, max: 5, step: 0.5 }

/** Overall score = mean of the three sub-scores, rounded to the nearest half star. */
const computeScore: CollectionBeforeChangeHook = ({ data }) => {
  const parts = [data.story, data.performances, data.visuals].filter(
    (n): n is number => typeof n === 'number',
  )
  data.score = parts.length
    ? Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 2) / 2
    : null
  return data
}

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { useAsTitle: 'headline', defaultColumns: ['headline', 'film', 'author', 'score'] },
  access: { read: () => true },
  hooks: { beforeChange: [computeScore] },
  fields: [
    { name: 'film', type: 'relationship', relationTo: 'films', required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'headline', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'story', type: 'number', ...half },
        { name: 'performances', type: 'number', ...half },
        { name: 'visuals', type: 'number', ...half },
      ],
    },
    {
      name: 'score',
      type: 'number',
      admin: { readOnly: true, position: 'sidebar', description: 'Calculated from the three scores.' },
    },
    { name: 'body', type: 'textarea', required: true },
    {
      name: 'spoilers',
      type: 'textarea',
      admin: { description: 'Hidden until the reader clicks "Show spoilers".' },
    },
  ],
}
