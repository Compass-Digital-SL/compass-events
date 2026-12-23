export const production = [
  { id: 'stage', name: 'Stage & set', text: 'Platform size, sight lines, steps and access, drawn before anything is built.' },
  { id: 'backdrop', name: 'Backdrops & venue branding', text: 'Scenic panels, entrances and signs that share one design.' },
  { id: 'led', name: 'LED displays', text: 'Screen size and position, and content made to fit them.' },
  { id: 'sound', name: 'Sound systems', text: 'Coverage planned for the room, so the back row hears what the front row hears.' },
  { id: 'light', name: 'Lighting', text: 'Looks for each part of the programme, from guest arrival to finale.' },
  { id: 'effects', name: 'Projection & effects', text: 'Haze, projection and confetti, used where the venue allows them.' },
  { id: 'calling', name: 'Live show coordination', text: 'One person calls every cue, and the whole crew hears it.' },
];

export const principles = [
  { name: 'Creative thinking', text: 'We look for the one idea that guests will describe to someone else the next day.' },
  { name: 'Detailed planning', text: 'If it matters on the day, it has a time, an owner and a line in the schedule.' },
  { name: 'Clear communication', text: 'One point of contact, plain language and no surprises in the budget.' },
  { name: 'Professional coordination', text: 'Venue, caterer, crew and performers all work from the same plan.' },
  { name: 'Guest-focused experiences', text: 'We walk the event as a guest would, from the car park to the last song.' },
  { name: 'Reliable event execution', text: 'We rehearse what we can and agree a second plan for what we cannot.' },
];

/** An illustrative show day, not the record of a real event. */
export const showDay = [
  { time: '06:00', name: 'Load-in', text: 'Trucks, cases and the first coffee.', image: 'loadin' },
  { time: '09:30', name: 'Lights go up', text: 'Fixtures are hung, cabled and pointed.', image: 'rigging' },
  { time: '13:00', name: 'The room changes', text: 'An empty hall starts to look like the drawing.', image: 'venue' },
  { time: '15:30', name: 'Sound check', text: 'Every microphone, one at a time.', image: 'soundcheck' },
  { time: '17:00', name: 'Rehearsal', text: 'The running order gets its first real test.', image: 'rehearsal' },
  { time: '18:30', name: 'Doors', text: 'Guests arrive. The crew goes quiet.', image: 'doors' },
  { time: '19:30', name: 'Show', text: 'Stand by. Go.', image: 'show' },
];

export const audiences = [
  { name: 'Corporate organisations', text: 'Staff events, conferences and anniversaries', format: 'corporate' },
  { name: 'Brands & marketing teams', text: 'Launches, activations and sponsor spaces', format: 'launches' },
  { name: 'Educational institutions', text: 'Convocations, open days and symposiums', format: 'conferences' },
  { name: 'Event organisers', text: 'Production and show-day support', format: 'concerts' },
  { name: 'Hospitality businesses', text: 'Seasonal programmes and hosted dinners', format: 'awards' },
  { name: 'Community organisations', text: 'Races, fairs and cultural days', format: 'community' },
  { name: 'Private customers', text: 'Weddings, birthdays and family occasions', format: 'weddings' },
];

export interface Testimonial { quote: string; name: string; role: string }
/** Add genuine, approved quotes only. The section stays hidden while this is empty. */
export const testimonials: Testimonial[] = [];

export const faqs = [
  { q: 'What types of events do you manage?', a: 'The planned scope covers corporate events, conferences, concerts, launches, awards, exhibitions, activations, weddings, private celebrations and community events. If yours is not on the list, describe it in the enquiry and we will tell you whether it is a good fit.' },
  { q: 'How early should we contact you?', a: 'As soon as you have a rough date. Larger events need more time for venues, permissions and suppliers. If your date is close, send the enquiry anyway and say so: we will be honest about what is realistic.' },
  { q: 'Can you manage an event from planning to execution?', a: 'Yes, that is how the service is designed: brief, concept, preparation and the live day. You can also ask for a single part, such as production coordination.' },
  { q: 'Can we request a specific event concept?', a: 'Yes. Bring a theme, a sketch or a folder of references. We will work out what it needs in the space and budget you have.' },
  { q: 'Can you help with venue selection?', a: 'Venue coordination is part of planning. Tell us the area, guest count and style you have in mind. We do not claim partnerships with any venue.' },
  { q: 'Do you coordinate sound and lighting?', a: 'Yes, as part of event production, along with stage, screens and show calling. Your proposal will say which supplier provides each item.' },
  { q: 'Can you work within a defined budget?', a: 'Yes. Give us a range in the enquiry form and we will plan to it. If the idea and the budget do not match, we will say so early.' },
  { q: 'Do you manage events outside Colombo?', a: 'Events elsewhere in Sri Lanka can be discussed. Travel, accommodation and local suppliers affect the plan, so include the location in your enquiry.' },
  { q: 'What information should we provide when requesting a quotation?', a: 'The type of event, a preferred date, the location, a guest estimate, a budget range and the services you need. Estimates are fine.' },
];
