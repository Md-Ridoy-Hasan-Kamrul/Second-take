import type { Film } from '@/payload-types'

type Genre = Film['genre']

export type SeedFilm = {
  title: string
  year: number
  genre: Genre
  runtime: number
  synopsis: string
  note: string
  image: string
  scores?: number[]
}

/** The first six films are in the Figma frames; the rest fill the 18-film directory. */
export const films: SeedFilm[] = [
  {
    title: 'The Quiet Harbor',
    year: 2026,
    genre: 'Drama',
    runtime: 104,
    synopsis: 'Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.',
    note: 'A patient, tide-timed drama. Best seen on the biggest screen you can find.',
    image: 'quiet-harbor.png',
  },
  {
    title: 'One Stop Away',
    year: 2025,
    genre: 'Comedy',
    runtime: 96,
    synopsis: 'Two strangers share a roadside bus shelter and a very long delay.',
    note: 'Warm, dry and quietly funny. A comedy that trusts its two leads.',
    image: 'one-stop-away.png',
    scores: [4, 3.5],
  },
  {
    title: 'Lanterns in the Rain',
    year: 2025,
    genre: 'Drama',
    runtime: 112,
    synopsis: 'A lantern-maker’s final festival unfolds over one rain-soaked night.',
    note: 'Gorgeous to look at; the last act asks for a little patience.',
    image: 'lanterns-in-the-rain.png',
    scores: [4, 3.5, 3.5, 3.5, 3.5],
  },
  {
    title: 'The Evening Ferry',
    year: 2024,
    genre: 'Drama',
    runtime: 101,
    synopsis: 'Strangers cross the bay together on the last ferry of the season.',
    note: 'Small stakes, steady hands. The sunset finale earns its stillness.',
    image: 'evening-ferry.png',
    scores: [3.5, 3.5, 3.5, 3, 3.5],
  },
  {
    title: 'Table for Two',
    year: 2023,
    genre: 'Comedy',
    runtime: 92,
    synopsis: 'An awkward first meeting at a rain-streaked café turns into an all-night conversation.',
    note: 'Charming company, a little too fond of its own dialogue.',
    image: 'table-for-two.png',
    scores: [3.5, 3, 3, 3.5, 3],
  },
  {
    title: 'When Morning Comes',
    year: 2024,
    genre: 'Drama',
    runtime: 98,
    synopsis: 'A night-shift worker walks the harbour streets as the city wakes around him.',
    note: 'Not yet reviewed. Screening notes to follow.',
    image: 'when-morning-comes.png',
  },
  { title: 'Salt and Thread', year: 2023, genre: 'Drama', runtime: 108, synopsis: 'Three generations of sailmakers argue over what to keep.', note: 'Queued for review.', image: 'quiet-harbor.png' },
  { title: 'Paper Boats', year: 2023, genre: 'Documentary', runtime: 84, synopsis: 'A year with the children who race paper boats down a flooded street.', note: 'Queued for review.', image: 'one-stop-away.png' },
  { title: 'The Long Intermission', year: 2022, genre: 'Comedy', runtime: 95, synopsis: 'A projectionist keeps the show going after the audience has gone home.', note: 'Queued for review.', image: 'lanterns-in-the-rain.png' },
  { title: 'Winter in Room 4', year: 2022, genre: 'Drama', runtime: 117, synopsis: 'Four tenants, one broken radiator, and a season of secrets.', note: 'Queued for review.', image: 'table-for-two.png' },
  { title: 'After the Credits', year: 2021, genre: 'Thriller', runtime: 103, synopsis: 'A cinema caretaker finds something left behind in row F.', note: 'Queued for review.', image: 'when-morning-comes.png' },
  { title: 'A Small Delay', year: 2021, genre: 'Comedy', runtime: 90, synopsis: 'A cancelled train gives a village its first real holiday.', note: 'Queued for review.', image: 'evening-ferry.png' },
  { title: 'The Second Ferry', year: 2020, genre: 'Drama', runtime: 99, synopsis: 'Two sisters take opposite boats and meet again at the pier.', note: 'Queued for review.', image: 'evening-ferry.png' },
  { title: 'Northbound', year: 2020, genre: 'Thriller', runtime: 106, synopsis: 'A night bus, a missing passenger, and nobody willing to talk.', note: 'Queued for review.', image: 'one-stop-away.png' },
  { title: 'Last Light on Mercer Street', year: 2019, genre: 'Romance', runtime: 110, synopsis: 'Two neighbours, one streetlamp, and the winter they finally speak.', note: 'Queued for review.', image: 'lanterns-in-the-rain.png' },
  { title: 'The Quiet Hours', year: 2019, genre: 'Documentary', runtime: 78, synopsis: 'A portrait of a city library in the hour before it opens.', note: 'Queued for review.', image: 'quiet-harbor.png' },
  { title: 'Harbor Lights', year: 2018, genre: 'Romance', runtime: 102, synopsis: 'A ferry pilot and a cartographer chart the same stretch of coast.', note: 'Queued for review.', image: 'table-for-two.png' },
  { title: 'Echoes of a Slow Summer', year: 2018, genre: 'Sci-Fi', runtime: 121, synopsis: 'A seaside town replays one summer afternoon, a little differently each time.', note: 'Queued for review.', image: 'when-morning-comes.png' },
]

export const clara = {
  author: 'Clara Bennett',
  headline: 'Where the tide keeps secrets',
  story: 4.5,
  performances: 4,
  visuals: 3.5,
  body: 'With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper’s daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.',
  spoilers:
    'The final letter is addressed to her, written by her brother the night he sailed. The film’s last shot holds on the lamp as it is switched off for the first time in forty years.',
}

export const critics = ['Clara Bennett', 'Marcus Webb', 'Priya Nair', 'Tomás Ibarra', 'Helen Okafor']

