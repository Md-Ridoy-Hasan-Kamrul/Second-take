/** Hand-written review for each film except The Quiet Harbor. */
export type ReviewText = { headline: string; body: string; spoilers: string }

export const reviewText: Record<string, ReviewText> = {
  'One Stop Away': {
    headline: 'A comedy of small talk',
    body: 'Two strangers, a bus shelter and a delay that keeps getting longer. The script lets the silences do half the work, and the two leads find a warmth that never tips into sentiment. It is gentle, dry and very easy to like.',
    spoilers: 'The bus never arrives. The final shot is the shelter, empty, with both their umbrellas left behind.',
  },
  'Lanterns in the Rain': {
    headline: 'Light against the dark',
    body: 'A lantern-maker prepares for her final festival while the rain threatens everything she has built. The photography is the star: every frame glows. The last act asks for a little patience, but the payoff is worth it.',
    spoilers: 'The rain stops just as the last lantern is lit, and she hands the workshop keys to her apprentice.',
  },
  'The Evening Ferry': {
    headline: 'A crossing worth taking',
    body: 'Strangers share the last ferry of the season and slowly reveal why each of them is leaving. Small stakes, steady hands, and a sunset finale that earns its stillness.',
    spoilers: 'The ferry docks and nobody gets off. The crossing was the whole point.',
  },
  'Table for Two': {
    headline: 'Charming, if a little talky',
    body: 'An awkward first meeting at a rain-streaked cafe stretches into an all-night conversation. The leads are lovely company, though the film is a little too fond of its own dialogue.',
    spoilers: 'They never exchange numbers. The last scene is the waiter turning the sign to Closed.',
  },
  'When Morning Comes': {
    headline: 'Notes from the harbour',
    body: 'A night-shift worker walks the harbour streets as the city wakes around him. A quiet portrait built from small observations. Our full scored review will follow.',
    spoilers: 'The film ends at first light on the water, before he reaches home.',
  },
  'Salt and Thread': {
    headline: 'Generations, stitched together',
    body: 'Three generations of sailmakers argue over what to keep and what to let go. Patient and tactile, with performances that feel lived in.',
    spoilers: 'The youngest sews her own sail, and the old workshop is sold in the final minutes.',
  },
  'Paper Boats': {
    headline: 'Small boats, big weather',
    body: 'A year with the children who race paper boats down a flooded street. Funny, observant and never condescending to its subjects.',
    spoilers: 'The street is finally drained, and the race moves to the river.',
  },
  'The Long Intermission': {
    headline: 'Happiest in an empty auditorium',
    body: 'A projectionist keeps the show going long after the audience has gone home. A dry, deadpan comedy with a lovely feel for old cinemas.',
    spoilers: 'The last reel is blank, and he screens it anyway.',
  },
  'Winter in Room 4': {
    headline: 'A cold room, a warm cast',
    body: 'Four tenants, one broken radiator and a season of secrets. Claustrophobic in the best way, with sharp, overlapping dialogue.',
    spoilers: 'The radiator is fixed in the final scene, and the tenants leave one by one.',
  },
  'After the Credits': {
    headline: 'Row F',
    body: 'A cinema caretaker finds something left behind in row F. A slow-burn thriller that makes good use of an empty building.',
    spoilers: 'What he finds is a ticket for a screening that has not happened yet.',
  },
  'A Small Delay': {
    headline: 'A holiday by accident',
    body: 'A cancelled train gives a village its first real holiday. Gentle, funny and full of small, well-observed moments.',
    spoilers: 'The train finally arrives, and nobody wants to board it.',
  },
  'The Second Ferry': {
    headline: 'Two boats, one pier',
    body: 'Two sisters take opposite boats and meet again at the pier. A restrained drama with a lovely sense of place.',
    spoilers: 'They swap boats for the return trip without saying a word.',
  },
  Northbound: {
    headline: 'Last stop',
    body: 'A night bus, a missing passenger and nobody willing to talk. Tense without ever raising its voice.',
    spoilers: 'The missing passenger was the driver all along.',
  },
  'Last Light on Mercer Street': {
    headline: 'A streetlamp and a conversation',
    body: 'Two neighbours, one streetlamp and the winter they finally speak. Tender, unhurried and beautifully lit.',
    spoilers: 'The streetlamp is replaced in the last scene, and neither of them notices.',
  },
  'The Quiet Hours': {
    headline: 'Before the doors open',
    body: 'A portrait of a city library in the hour before it opens. A calm, observant documentary for anyone who loves a reading room.',
    spoilers: 'The doors open on an empty street, and the film cuts to black.',
  },
  'Harbor Lights': {
    headline: 'Charting the same coast',
    body: 'A ferry pilot and a cartographer chart the same stretch of coast without ever meeting. A patient romance with a sharp eye for place.',
    spoilers: 'They finally meet on the pier the film opened with.',
  },
  'Echoes of a Slow Summer': {
    headline: 'Same afternoon, different light',
    body: 'A seaside town replays one summer afternoon, a little differently each time. Quiet science fiction with more heart than gadgets.',
    spoilers: 'The loop ends only when the child on the beach wins the sandcastle contest.',
  },
}

/** Extra reviews for films with several scored reviews. */
export const extraReviews: ReviewText[] = [
  {
    headline: 'Better the second time',
    body: 'It rewards a second viewing: the small details land harder once you know where it is going. The cast keep everything grounded.',
    spoilers: 'On a rewatch the opening scene quietly gives away the ending.',
  },
  {
    headline: 'Handsome, but a little hushed',
    body: 'Beautifully made and sometimes too quiet for its own good. Patient viewers will be rewarded with a few lovely moments.',
    spoilers: 'The best scene is the wordless one just before the credits.',
  },
  {
    headline: 'Worth the detour',
    body: 'Not a film that shouts, but one that stays with you. A confident piece of small-scale filmmaking.',
    spoilers: 'The final image recasts the first ten minutes.',
  },
  {
    headline: 'Small, sure and sincere',
    body: 'A modest film with a clear sense of what it wants to be. Sincere performances carry it through its slower stretches.',
    spoilers: 'The last line of dialogue is the only one that was improvised.',
  },
]
