/**
 * Services. `from` and `to` are stages of the planning process (1 Brief,
 * 2 Concept, 3 Preparation, 4 Live) and draw the bars on the service board.
 */
export interface Service {
  slug: string;
  name: string;
  line: string;
  detail: string;
  includes: string[];
  from: 1 | 2 | 3 | 4;
  to: 1 | 2 | 3 | 4;
  image: string;
  status: 'proposed' | 'confirmed';
  show: boolean;
}

const all: Service[] = [
  {
    slug: 'strategy', name: 'Event strategy & concept',
    line: 'Why the event exists, and what it should feel like.',
    detail: 'Before a venue or a date, there is a reason. We help you put it into a sentence, then turn that sentence into a creative direction and a programme.',
    includes: ['Event objectives', 'Creative direction', 'Experience planning', 'Programme development'],
    from: 1, to: 2, image: 'launches', status: 'proposed', show: true,
  },
  {
    slug: 'management', name: 'Event planning & management',
    line: 'One plan, one budget, one team keeping both up to date.',
    detail: 'The working plan: who does what, by when and for how much. You see the same schedule and budget that we do.',
    includes: ['Planning schedules', 'Budget coordination', 'Venue coordination', 'Supplier management', 'Event logistics'],
    from: 1, to: 4, image: 'corporate', status: 'proposed', show: true,
  },
  {
    slug: 'production', name: 'Event production',
    line: 'Stage, sound, light and screens, planned as one show.',
    detail: 'Technical suppliers do their best work from a single drawing and a single schedule. We coordinate both, from the first sketch to the final cue.',
    includes: ['Stage design', 'Sound coordination', 'Lighting', 'LED screens', 'Visual production', 'Technical coordination'],
    from: 2, to: 4, image: 'console', status: 'proposed', show: true,
  },
  {
    slug: 'guests', name: 'Guest experience',
    line: 'From the invitation to the ride home.',
    detail: 'Guests judge an event by its waits: at the gate, at the desk, at the bar. We plan those moments with the same care as the stage.',
    includes: ['Guest registration', 'Invitations and RSVP coordination', 'Seating and guest flow', 'VIP arrangements', 'On-site assistance'],
    from: 3, to: 4, image: 'awards', status: 'proposed', show: true,
  },
  {
    slug: 'brand', name: 'Brand experiences',
    line: 'Spaces that let people meet a brand, not only see it.',
    detail: 'Reveals, installations and sponsor areas that belong to the event rather than interrupting it.',
    includes: ['Product launches', 'Brand activations', 'Sponsor branding', 'Experiential installations'],
    from: 2, to: 4, image: 'activations', status: 'proposed', show: true,
  },
  {
    slug: 'marketing', name: 'Event marketing',
    line: 'Fill the room first. Share the night after.',
    detail: 'Promotion in the weeks before, and photography and video that keep the event useful afterwards.',
    includes: ['Event promotion', 'Digital campaigns', 'Social content', 'Photography and video coordination'],
    from: 2, to: 4, image: 'crowd', status: 'proposed', show: true,
  },
];

export const services = all.filter((s) => s.show);
export const stageNames = ['Brief', 'Concept', 'Preparation', 'Live'] as const;
