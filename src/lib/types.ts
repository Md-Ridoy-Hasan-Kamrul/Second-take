export type FilmSummary = {
  id: number
  slug: string
  title: string
  year: number
  genre: string
  runtime: number
  synopsis: string
  note: string | null
  poster: { url: string; alt: string; width: number; height: number } | null
  rating: number | null
  reviewCount: number
}

export type ReviewView = {
  id: number
  author: string
  headline: string
  body: string
  spoilers: string | null
  story: number | null
  performances: number | null
  visuals: number | null
  score: number | null
}
