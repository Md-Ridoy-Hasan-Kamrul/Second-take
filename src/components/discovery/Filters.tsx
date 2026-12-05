import { Select } from '@/components/ui/Select'

export type SortKey = 'rated' | 'newest' | 'oldest' | 'title'

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'rated', label: 'Highest rated' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'title', label: 'Title A to Z' },
]

export function Filters(props: {
  genres: string[]
  years: number[]
  genre: string
  year: string
  sort: SortKey
  onGenre: (v: string) => void
  onYear: (v: string) => void
  onSort: (v: SortKey) => void
}) {
  return (
    <div className="grid grid-cols-2 gap-2 md:flex md:items-end md:gap-4">
      <Select
        label="Genre"
        value={props.genre}
        onChange={props.onGenre}
        className="md:w-40"
        options={[{ value: 'all', label: 'All genres' }, ...props.genres.map((g) => ({ value: g, label: g }))]}
      />
      <Select
        label="Release year"
        value={props.year}
        onChange={props.onYear}
        className="md:w-40"
        options={[
          { value: 'all', label: 'All years' },
          ...props.years.map((y) => ({ value: String(y), label: String(y) })),
        ]}
      />
      <Select
        label="Sort"
        value={props.sort}
        onChange={(v) => props.onSort(v as SortKey)}
        className="col-span-2 md:w-40"
        options={SORT_OPTIONS}
      />
    </div>
  )
}
