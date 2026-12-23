import type { ImageMetadata } from 'astro';
import credits from './credits.json';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.jpg', { eager: true });

/** Alt text describes the photograph itself, never a Compass Events project. */
const alt: Record<string, string> = {
  hero: 'Festival crowd lit in violet in front of a pyramid stage wrapped in flames and smoke',
  crowd: 'Front rows of a night-time concert crowd clapping above their heads in pink and violet light',
  concerts: 'Band on a wide stage under fans of amber and green light, seen from the audience',
  corporate: 'Round tables set for a company dinner in a timber hall with warm wall lights',
  conferences: 'Black and white view over hundreds of seated people, seen from behind',
  launches: 'White and blue spotlights fanning out from a circular rig above a glowing column',
  awards: 'Dark ballroom under tall chandeliers, with dinner tables and a red-lit stage at the far end',
  exhibitions: 'Visitors filling a bright exhibition hall under a steel roof',
  activations: 'Close view of a wall of violet, pink and pearl balloons',
  weddings: 'Night-time wedding aisle lined with tall flower arrangements, leading to a draped canopy',
  private: 'Chandelier of candle lamps glowing beside the sea at dusk, with strings of flowers behind',
  community: 'Runners’ shoes blurred with speed on a city road',
  console: 'Lighting operator in silhouette at a control desk, facing a blue-lit stage',
  loadin: 'Sticker-covered red guitar case on a stage floor while two musicians set up behind it',
  rigging: 'Technician adjusting a row of stage lights on an outdoor truss',
  venue: 'Large ballroom with white round tables laid out before guests arrive',
  soundcheck: 'Microphone on a stand in front of violet and coral stage haze',
  rehearsal: 'Performers in silhouette behind a teal-lit strip curtain',
  doors: 'Guests filling the red seats of a large auditorium',
  show: 'Band on stage below rows of violet and white spotlights',
  dome: 'Open-air domed stage glowing at dusk behind a dark audience',
  faders: 'Hand moving faders on a large sound desk',
  hall: 'Delegates seated in a tiered lecture hall with blue chairs',
  beams: 'Amber and blue light beams over a band on a large stage',
  dance: 'Sri Lankan dancers and drummers in traditional costume lined up on stage at the end of a performance',
  drums: 'Kandyan dancers leaping and spinning on stage beside drummers',
  dancer: 'Kandyan dancer in a silver headdress and beaded breastplate, one hand raised',
  poruwa: 'Wedding dais with gold and white drapes, flowers and a brass vase of coconut blossom',
  flowers: 'White orchids, hanging crystals and candles on a reception table in violet light',
};

export type Credit = { title: string; artist: string; licence: string; licenceUrl: string | null; source: string };

export function photo(key: string) {
  const file = files[`../assets/img/${key}.jpg`];
  if (!file || !alt[key]) throw new Error(`Unknown photo: ${key}`);
  return { src: file.default, alt: alt[key], credit: (credits as Record<string, Credit>)[key] };
}
export const allCredits = Object.entries(credits as Record<string, Credit>);
