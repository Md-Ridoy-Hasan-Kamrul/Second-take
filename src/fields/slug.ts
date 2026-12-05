import type { Field } from 'payload'

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const slugField: Field = {
  name: 'slug',
  type: 'text',
  unique: true,
  index: true,
  admin: { position: 'sidebar', description: 'Auto-generated from the title if left empty.' },
  hooks: {
    beforeValidate: [
      ({ value, data }) => (value ? slugify(String(value)) : slugify(String(data?.title ?? ''))),
    ],
  },
}
