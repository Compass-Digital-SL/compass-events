/**
 * Portfolio. Every entry below is an illustrative demonstration, not a completed
 * Compass Events project. To publish real work: replace the entry, set
 * `demo: false`, and use photographs you have permission to publish.
 */
export interface Project {
  slug: string;
  title: string;
  /** Format slug from formats.ts */
  format: string;
  type: string;
  location: string;
  date: string;
  venue: string | null;
  summary: string;
  overview: string[];
  objectives: string[];
  programme: { time: string; item: string }[];
  production: { name: string; text: string }[];
  hero: string;
  gallery: string[];
  organiser: string | null;
  sponsors: string[];
  demo: boolean;
}

export const projects: Project[] = [
  {
    slug: 'night-shift', title: 'Night Shift', format: 'concerts', type: 'Concert',
    location: 'Colombo', date: 'One Saturday night', venue: null,
    summary: 'An open-air concert that starts at dusk and lets the lighting tell people how late it is.',
    overview: [
      'Night Shift imagines a single-stage concert that begins while there is still colour in the sky. The first act plays with almost no lighting. Each set adds a layer, so the biggest looks arrive with the headliner.',
      'It shows how one simple rule can shape a whole evening: nothing is used until it is needed.',
    ],
    objectives: ['Hold an early crowd without giving away the finale', 'Keep changeovers short enough that people stay near the stage', 'Finish inside the venue’s sound curfew'],
    programme: [
      { time: '17:00', item: 'Doors and music from the sound desk' }, { time: '18:15', item: 'First act, in daylight' },
      { time: '19:20', item: 'Second act, first colour' }, { time: '20:30', item: 'Headline set, full rig' }, { time: '22:15', item: 'House lights and exit route open' },
    ],
    production: [
      { name: 'Lighting', text: 'Three looks held back in turn: side light, then colour, then moving beams.' },
      { name: 'Sound', text: 'Coverage kept inside the audience area to respect nearby homes.' },
      { name: 'Staging', text: 'Rolling risers, so the next band is set while the current one plays.' },
    ],
    hero: 'show', gallery: ['crowd', 'soundcheck', 'beams', 'dome'], organiser: null, sponsors: [], demo: true,
  },
  {
    slug: 'drum-and-lamp', title: 'Drum & Lamp', format: 'community', type: 'Cultural evening',
    location: 'Kandy', date: 'An evening in August', venue: null,
    summary: 'Traditional dance and drumming, staged for a seated audience with light that follows the rhythm.',
    overview: [
      'Drum & Lamp imagines an evening of Sri Lankan dance for families and visitors. The performance leads and the production stays out of its way: a dark stage, warm low light and no screens.',
      'Between pieces, a narrator explains what the audience has just seen, in Sinhala, Tamil and English.',
    ],
    objectives: ['Put the performers first in every decision', 'Welcome people who have never seen the dances', 'Give older guests easy seating and access'],
    programme: [
      { time: '18:00', item: 'Lamp lighting' }, { time: '18:15', item: 'Drum ensemble' }, { time: '18:40', item: 'Dances, with short introductions' },
      { time: '19:45', item: 'Full company finale' }, { time: '20:00', item: 'Guests meet the performers' },
    ],
    production: [
      { name: 'Lighting', text: 'Warm footlights and side light that catch the silver of the costumes.' },
      { name: 'Sound', text: 'Drums left unamplified, with one microphone for the narrator.' },
      { name: 'Guest flow', text: 'Step-free seating at the front and a quiet exit at the side.' },
    ],
    hero: 'dance', gallery: ['dancer', 'drums', 'doors'], organiser: null, sponsors: [], demo: true,
  },
  {
    slug: 'the-long-table', title: 'The Long Table', format: 'awards', type: 'Awards dinner',
    location: 'Colombo', date: 'A Friday in November', venue: null,
    summary: 'A company awards night where the stage comes to the tables, not the other way round.',
    overview: [
      'The Long Table imagines an awards dinner for a company with teams across the island. Winners are announced from different places in the room, so nobody sits far from the action for long.',
      'Dinner service and the running order are written together. Plates never land during a name.',
    ],
    objectives: ['Give every winner equal attention', 'Finish the awards before dessert', 'Leave time for people to talk'],
    programme: [
      { time: '18:30', item: 'Arrival and photographs' }, { time: '19:15', item: 'Welcome and first course' }, { time: '20:00', item: 'Awards, part one' },
      { time: '20:40', item: 'Main course' }, { time: '21:15', item: 'Awards, part two' }, { time: '21:45', item: 'Dessert and music' },
    ],
    production: [
      { name: 'Staging', text: 'One main stage and two small platforms between the tables.' },
      { name: 'Screens', text: 'Names and photographs timed to the walk, not to a slideshow.' },
      { name: 'Guest experience', text: 'Seating plan arranged so that teams from different regions meet.' },
    ],
    hero: 'awards', gallery: ['corporate', 'venue', 'flowers'], organiser: null, sponsors: [], demo: true,
  },
  {
    slug: 'first-light', title: 'First Light', format: 'launches', type: 'Product launch',
    location: 'Colombo', date: 'A weekday evening', venue: null,
    summary: 'A product launch built around a single minute of darkness.',
    overview: [
      'First Light imagines a launch where guests arrive into a softly lit room and find nothing to see. At the agreed minute everything goes dark. The first light to return shows the product.',
      'After the reveal the room opens up, and guests can walk straight to it.',
    ],
    objectives: ['Make the reveal the only thing guests describe afterwards', 'Give press a clean view and enough time', 'Move guests from watching to trying within minutes'],
    programme: [
      { time: '18:30', item: 'Arrival in low light' }, { time: '19:10', item: 'Short welcome' }, { time: '19:20', item: 'Blackout' },
      { time: '19:21', item: 'Reveal' }, { time: '19:30', item: 'Hands-on time and interviews' },
    ],
    production: [
      { name: 'Lighting', text: 'A circular rig above the product, focused to one point.' },
      { name: 'Sound', text: 'A low build that stops completely at the blackout.' },
      { name: 'Safety', text: 'Stewards and marked exits stay visible during the dark minute.' },
    ],
    hero: 'launches', gallery: ['soundcheck', 'activations', 'console'], organiser: null, sponsors: [], demo: true,
  },
  {
    slug: 'common-ground', title: 'Common Ground', format: 'conferences', type: 'Conference',
    location: 'Colombo', date: 'Two days in March', venue: null,
    summary: 'A two-day conference with fewer talks, longer breaks and one shared question.',
    overview: [
      'Common Ground imagines a conference that treats the breaks as part of the programme. Each session ends with a question, and delegates carry it to the next table.',
      'There is one main room, so everybody hears the same talks and has something in common to discuss.',
    ],
    objectives: ['Start and finish every session on time', 'Give each speaker a proper technical check', 'Help first-time delegates meet people'],
    programme: [
      { time: '08:00', item: 'Registration and breakfast' }, { time: '09:00', item: 'Opening session' }, { time: '10:30', item: 'First long break' },
      { time: '11:30', item: 'Talks and discussion' }, { time: '13:00', item: 'Lunch' }, { time: '16:30', item: 'Closing question' },
    ],
    production: [
      { name: 'Technical', text: 'Slides collected the day before and tested on the machine that will show them.' },
      { name: 'Stage', text: 'A visible countdown for speakers, hidden from the audience.' },
      { name: 'Guest experience', text: 'Badges with large first names, readable from two metres.' },
    ],
    hero: 'doors', gallery: ['conferences', 'hall', 'faders'], organiser: null, sponsors: [], demo: true,
  },
  {
    slug: 'two-ceremonies', title: 'Two Ceremonies', format: 'weddings', type: 'Wedding',
    location: 'Galle', date: 'A weekend in January', venue: null,
    summary: 'One wedding, two sets of traditions and a timeline that gives each its own space.',
    overview: [
      'Two Ceremonies imagines a wedding between families with different customs. The poruwa ceremony takes place in the morning, at the auspicious time. The evening ceremony is held outdoors, by candlelight.',
      'The hours between belong to the guests, with shade, food and somewhere to rest.',
    ],
    objectives: ['Give both traditions equal care', 'Protect the auspicious times', 'Let the couple spend the day with people, not logistics'],
    programme: [
      { time: '09:00', item: 'Families arrive' }, { time: '09:42', item: 'Poruwa ceremony' }, { time: '12:30', item: 'Lunch and rest' },
      { time: '17:30', item: 'Evening ceremony' }, { time: '19:00', item: 'Dinner and music' },
    ],
    production: [
      { name: 'Setting', text: 'Two separate settings, so neither ceremony waits for the other to be cleared.' },
      { name: 'Lighting', text: 'Candles and warm uplight, with nothing brighter than the couple.' },
      { name: 'Coordination', text: 'One contact for each family, both working from the same timeline.' },
    ],
    hero: 'weddings', gallery: ['poruwa', 'private', 'flowers'], organiser: null, sponsors: [], demo: true,
  },
];
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
