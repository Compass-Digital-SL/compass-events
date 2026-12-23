/**
 * Event formats. `status` records whether the business has confirmed that it
 * takes this format on. Set `show: false` to remove one everywhere.
 */
export type FormatGroup = 'business' | 'live' | 'private';

export interface EventFormat {
  slug: string;
  name: string;
  /** Used in "Plan ..." buttons. */
  one: string;
  group: FormatGroup;
  line: string;
  detail: string;
  plan: string[];
  image: string;
  status: 'proposed' | 'confirmed';
  show: boolean;
}

export const groups: { id: FormatGroup; label: string }[] = [
  { id: 'business', label: 'Business & brand' },
  { id: 'live', label: 'Live & public' },
  { id: 'private', label: 'Private' },
];

const all: EventFormat[] = [
  {
    slug: 'concerts', name: 'Concerts & Live Entertainment', one: 'a concert', group: 'live',
    line: 'Doors, support, headline, encore. The audience sees one night; we plan all of it.',
    detail: 'A live show is a schedule with an audience. Load-in, sound check, doors and curfew all depend on each other, so we plan them as one document and call the show from it.',
    plan: ['Expected audience and venue capacity', 'Artist and technical requirements', 'Sound check, doors and curfew times', 'Crowd flow, entry and security partners'],
    image: 'concerts', status: 'proposed', show: true,
  },
  {
    slug: 'corporate', name: 'Corporate Events', one: 'a corporate event', group: 'business',
    line: 'Town halls, anniversaries and staff nights that people talk about on Monday.',
    detail: 'Your people give up an evening or a working day to be there. We start with what they should leave knowing or feeling, then build the programme around it.',
    plan: ['What the event needs to achieve', 'Who speaks, and for how long', 'Venue, catering and transport', 'Internal approvals and brand rules'],
    image: 'corporate', status: 'proposed', show: true,
  },
  {
    slug: 'conferences', name: 'Conferences & Summits', one: 'a conference', group: 'business',
    line: 'Clear stages, sessions that start on time and slides that work first time.',
    detail: 'Delegates remember the content when nothing gets in its way. We plan the rooms, the speaker flow and the technical checks so that sessions can simply begin.',
    plan: ['Session count and parallel rooms', 'Delegate numbers and registration', 'Speaker briefing and slide checks', 'Interpretation, recording or streaming needs'],
    image: 'conferences', status: 'proposed', show: true,
  },
  {
    slug: 'launches', name: 'Product Launches', one: 'a product launch', group: 'business',
    line: 'A single reveal, built up properly.',
    detail: 'A launch turns on one moment. We work backwards from the reveal: what guests see on arrival, what they hear first, and what they can touch once the lights come up.',
    plan: ['The reveal and what leads into it', 'Press, partner and guest lists', 'Demonstration areas', 'Content that has to be captured on the night'],
    image: 'launches', status: 'proposed', show: true,
  },
  {
    slug: 'awards', name: 'Awards Ceremonies', one: 'an awards ceremony', group: 'business',
    line: 'Every winner gets their walk, and dinner still arrives hot.',
    detail: 'Awards nights run on timing: names, music, trophies and plates. We script the order, rehearse the presenters and keep the kitchen and the stage talking to each other.',
    plan: ['Categories and running order', 'Presenter and winner cues', 'Seating plan and table service', 'Trophies, stings and screen content'],
    image: 'awards', status: 'proposed', show: true,
  },
  {
    slug: 'exhibitions', name: 'Exhibitions & Trade Shows', one: 'an exhibition', group: 'business',
    line: 'Floor plans that visitors can read with their feet.',
    detail: 'A good hall pulls people through it. We plan the floor around entrances, sight lines and rest points, and coordinate exhibitors through build and breakdown.',
    plan: ['Floor plan and stand sizes', 'Exhibitor manual and build schedule', 'Power, rigging and access', 'Visitor registration and flow'],
    image: 'exhibitions', status: 'proposed', show: true,
  },
  {
    slug: 'activations', name: 'Brand Activations', one: 'a brand activation', group: 'business',
    line: 'Something people stop for, and then join in with.',
    detail: 'An activation has a few seconds to earn a stop. We shape one clear thing to do, put it where people already are, and staff it so that nobody waits long.',
    plan: ['The one action you want people to take', 'Location and permissions', 'Installation build and staffing', 'Giveaways, sampling and data consent'],
    image: 'activations', status: 'proposed', show: true,
  },
  {
    slug: 'weddings', name: 'Weddings', one: 'a wedding', group: 'private',
    line: 'Your traditions, your families and one calm timeline.',
    detail: 'Ceremony, homecoming or both. We plan around the customs that matter to your families, then look after suppliers and timing so that you can be a guest at your own day.',
    plan: ['Ceremony and reception dates', 'Customs and auspicious times', 'Decoration, music and photography', 'Guest list, seating and travel'],
    image: 'weddings', status: 'proposed', show: true,
  },
  {
    slug: 'private', name: 'Private Celebrations', one: 'a celebration', group: 'private',
    line: 'Birthdays, anniversaries and dinners with a reason.',
    detail: 'Smaller does not mean simpler. We help with the setting, the food, the music and the surprise, and we stay in the background while it happens.',
    plan: ['The occasion and who it is for', 'Home, garden or venue', 'Food, music and decoration', 'Any surprises we need to protect'],
    image: 'private', status: 'proposed', show: true,
  },
  {
    slug: 'community', name: 'Sports & Community Events', one: 'a community event', group: 'live',
    line: 'Start lines, processions, open days and everyone who turns up.',
    detail: 'Public events welcome people you cannot count in advance. We plan routes, permissions, volunteers and shade with that in mind.',
    plan: ['Route or site plan', 'Permissions and local authorities', 'Volunteers, first aid and water', 'Family areas and accessibility'],
    image: 'community', status: 'proposed', show: true,
  },
];

export const formats = all.filter((f) => f.show);
export const formatBySlug = (slug: string) => formats.find((f) => f.slug === slug);
