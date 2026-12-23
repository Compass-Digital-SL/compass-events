export interface Extra { name: string; label: string; type: 'text' | 'date' | 'number' | 'textarea'; hint?: string }

/** Questions that appear only for some event types. Keys are format slugs. */
export const extras: Record<string, Extra[]> = {
  corporate: [{ name: 'objectives', label: 'What should the event achieve?', type: 'textarea', hint: 'For example: thank the team, share a new strategy, mark an anniversary.' }],
  conferences: [
    { name: 'sessions', label: 'Number of sessions', type: 'number', hint: 'Include workshops and breakouts.' },
    { name: 'delegates', label: 'Number of delegates', type: 'number' },
  ],
  concerts: [
    { name: 'capacity', label: 'Audience capacity', type: 'number', hint: 'The venue limit, if you know it.' },
    { name: 'production', label: 'Production requirements', type: 'textarea', hint: 'Stage, sound, light, screens or an artist rider.' },
  ],
  weddings: [
    { name: 'ceremony', label: 'Ceremony date', type: 'date' },
    { name: 'reception', label: 'Reception or homecoming date', type: 'date' },
  ],
  launches: [{ name: 'reveal', label: 'What are you launching?', type: 'text', hint: 'Leave out anything confidential.' }],
  awards: [{ name: 'categories', label: 'Number of award categories', type: 'number' }],
  exhibitions: [{ name: 'stands', label: 'Expected number of stands', type: 'number' }],
};

export const budgets = [
  'Not sure yet', 'Under LKR 500,000', 'LKR 500,000 to 1.5 million', 'LKR 1.5 to 5 million', 'LKR 5 to 15 million', 'Over LKR 15 million',
];
export const guestRanges = ['Up to 50', '51 to 150', '151 to 300', '301 to 700', '701 to 2,000', 'More than 2,000', 'Not sure yet'];
export const contactMethods = ['Email', 'Phone', 'WhatsApp'];

export type Values = Record<string, string | string[] | undefined>;
export type Errors = Record<string, string>;

const str = (v: Values, k: string) => (typeof v[k] === 'string' ? (v[k] as string).trim() : '');
const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

/** `today` is YYYY-MM-DD in the visitor's own time zone. */
export function validate(v: Values, today: string): Errors {
  const e: Errors = {};
  if (str(v, 'name').length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str(v, 'email'))) e.email = 'Enter an email address, like name@example.com.';
  const phone = str(v, 'phone');
  const digits = phone.replace(/\D/g, '').length;
  if (!/^[+\d][\d\s().-]*$/.test(phone) || digits < 9 || digits > 15) e.phone = 'Enter a phone number with 9 to 15 digits, like 077 000 0000.';
  if (!str(v, 'type')) e.type = 'Choose the type of event.';
  if (str(v, 'type') === 'corporate' && !str(v, 'organisation')) e.organisation = 'Enter your organisation. We need it for corporate events.';
  const date = str(v, 'date');
  if (!validDate(date)) e.date = 'Choose a preferred date. It can change later.';
  else if (date < today) e.date = 'This date has passed. Choose a later one.';
  const alt = str(v, 'altDate');
  if (alt) {
    if (!validDate(alt)) e.altDate = 'Choose a valid date or leave this empty.';
    else if (alt < today) e.altDate = 'This date has passed. Choose a later one.';
    else if (alt === date) e.altDate = 'This is the same as your preferred date. Choose another or leave it empty.';
  }
  if (!str(v, 'location')) e.location = 'Enter a venue, town or area. "Undecided, near Colombo" is fine.';
  if (!str(v, 'guests')) e.guests = 'Choose an estimated guest count.';
  if (!str(v, 'budget')) e.budget = 'Choose a budget range, or "Not sure yet".';
  if (!Array.isArray(v.services) || v.services.length === 0) e.services = 'Choose at least one service.';
  if (str(v, 'description').length < 20) e.description = 'Tell us a little more: at least 20 characters.';
  if (!str(v, 'contactMethod')) e.contactMethod = 'Choose how we should reply.';
  for (const x of extras[str(v, 'type')] ?? []) {
    const val = str(v, x.name);
    if (!val) continue;
    if (x.type === 'number' && !(Number.isInteger(Number(val)) && Number(val) > 0)) e[x.name] = 'Enter a whole number above zero, or leave it empty.';
    if (x.type === 'date' && (!validDate(val) || val < today)) e[x.name] = 'Choose a date from today onwards, or leave it empty.';
  }
  return e;
}

/** Only the answers that apply to the chosen event type, as label and value pairs. */
/** 2027-06-01 becomes 1 June 2027. Anything else is returned as it is. */
export const niceDate = (s: string) => (/^\d{4}-\d{2}-\d{2}$/.test(s)
  ? new Date(`${s}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : s);

export function summarise(v: Values, typeName: string): [string, string][] {
  const rows: [string, string][] = [
    ['Name', str(v, 'name')], ['Organisation', str(v, 'organisation')], ['Email', str(v, 'email')], ['Phone', str(v, 'phone')],
    ['Reply by', str(v, 'contactMethod')], ['Event type', typeName], ['Event name', str(v, 'eventName')],
    ['Preferred date', str(v, 'date')], ['Alternative date', str(v, 'altDate')], ['Location', str(v, 'location')],
    ['Guests', str(v, 'guests')], ['Budget', str(v, 'budget')],
    ['Services', Array.isArray(v.services) ? v.services.join(', ') : ''],
    ...(extras[str(v, 'type')] ?? []).map((x): [string, string] => [x.label, str(v, x.name)]),
    ['Description', str(v, 'description')], ['Additional requirements', str(v, 'requirements')],
  ];
  return rows.filter(([, val]) => val).map(([k, val]) => [k, niceDate(val)]);
}

export const toText = (rows: [string, string][]) =>
  ['Event enquiry for Compass Events', '', ...rows.map(([k, val]) => `${k}: ${val}`)].join('\n');
