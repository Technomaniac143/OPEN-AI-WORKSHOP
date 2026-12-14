// ─────────────────────────────────────────────────────────────
// AFTERHOURS content. Everything below is PLACEHOLDER content:
// artist names, dates, venue and prices are fictional and meant
// to be replaced once the real festival details are confirmed.
// ─────────────────────────────────────────────────────────────

export const FESTIVAL = {
  name: 'AFTERHOURS',
  tagline: 'A weekend that starts when the city sleeps.',
  edition: 'Weekend 01',
  // Doors open on the Friday. Times use India Standard Time (+05:30).
  doorsOpen: '2027-03-19T20:00:00+05:30',
  dateLabel: '19 — 21 MAR 2027',
  shortDates: 'FRI 19 · SAT 20 · SUN 21',
  venue: 'Placeholder Warehouse District',
  city: 'Your City',
  hours: '20:00 — 05:00',
  // Paste your ticketing provider's checkout link here. While it is empty,
  // the ticket page shows a demo summary and never takes a payment.
  checkoutUrl: ''
};

export const PAGES = [
  { id: 'home', label: 'Lineup', href: 'index.html' },
  { id: 'schedule', label: 'Schedule', href: 'schedule.html' },
  { id: 'tickets', label: 'Tickets', href: 'tickets.html' },
  { id: 'about', label: 'About', href: 'about.html' }
];

export const STAGES = [
  { id: 'quaver', name: 'The Quaver', note: 'Main stage · open air' },
  { id: 'beam', name: 'Beam Room', note: 'Warehouse · techno & house' },
  { id: 'lowend', name: 'Low End Garden', note: 'Courtyard · bass & leftfield' }
];

// Lineup poster. tier 1 = headliner, 2 = main support, 3 = the rest.
export const LINEUP = [
  {
    day: 'fri', label: 'Friday', date: 'MAR 19', mood: 'Warm-up night',
    artists: [
      { name: 'Nova Kadence', tier: 1, genre: 'Melodic techno', origin: 'Live A/V' },
      { name: 'Echo Parlour', tier: 2, genre: 'Nu-disco', origin: 'DJ set' },
      { name: 'Midnight Atlas', tier: 2, genre: 'Progressive house', origin: 'Live' },
      { name: 'Lune Theory', tier: 3, genre: 'Downtempo' },
      { name: 'Velvet Static', tier: 3, genre: 'Electro' },
      { name: 'Paper Satellites', tier: 3, genre: 'Indie dance' },
      { name: 'Koda Wave', tier: 3, genre: 'Breaks' }
    ]
  },
  {
    day: 'sat', label: 'Saturday', date: 'MAR 20', mood: 'Peak night',
    artists: [
      { name: 'Solar Drift', tier: 1, genre: 'Peak-time techno', origin: 'Headline set' },
      { name: 'The Hollow Hours', tier: 2, genre: 'Live electronica', origin: 'Live band' },
      { name: 'Iris Noir', tier: 2, genre: 'Dark disco', origin: 'DJ set' },
      { name: 'Static Bloom', tier: 3, genre: 'Acid house' },
      { name: 'Glass Arcade', tier: 3, genre: 'Synthwave' },
      { name: 'Twin Vesper', tier: 3, genre: 'Minimal' },
      { name: 'Mira Kaze', tier: 3, genre: 'Afro house' }
    ]
  },
  {
    day: 'sun', label: 'Sunday', date: 'MAR 21', mood: 'Sunrise session',
    artists: [
      { name: 'Lumen Vale', tier: 1, genre: 'Ambient techno', origin: 'Sunrise set' },
      { name: 'Afterglow Society', tier: 2, genre: 'Deep house', origin: 'B2B' },
      { name: 'Subtone', tier: 2, genre: 'Bass music', origin: 'Live' },
      { name: 'Cassia Dune', tier: 3, genre: 'Organic house' },
      { name: 'Low Orbit Choir', tier: 3, genre: 'Ambient' },
      { name: 'Nightjar Radio', tier: 3, genre: 'Leftfield' },
      { name: 'Halcyon Rooms', tier: 3, genre: 'Balearic' }
    ]
  }
];

// Timetable. Times after midnight belong to the same festival night.
const night = (date, nextDate) => (time) => {
  const [h] = time.split(':').map(Number);
  return `${h < 12 ? nextDate : date}T${time}:00+05:30`;
};
const fri = night('2027-03-19', '2027-03-20');
const sat = night('2027-03-20', '2027-03-21');
const sun = night('2027-03-21', '2027-03-22');

const set = (fn, artist, stage, start, end) => ({ artist, stage, start: fn(start), end: fn(end), startLabel: start, endLabel: end });

export const SCHEDULE = {
  fri: [
    set(fri, 'Lune Theory', 'quaver', '20:00', '21:30'),
    set(fri, 'Midnight Atlas', 'quaver', '21:30', '23:30'),
    set(fri, 'Nova Kadence', 'quaver', '23:30', '02:00'),
    set(fri, 'Paper Satellites', 'beam', '21:00', '23:00'),
    set(fri, 'Echo Parlour', 'beam', '23:00', '01:30'),
    set(fri, 'Velvet Static', 'lowend', '22:00', '00:30'),
    set(fri, 'Koda Wave', 'lowend', '00:30', '03:00')
  ],
  sat: [
    set(sat, 'Glass Arcade', 'quaver', '20:00', '21:30'),
    set(sat, 'The Hollow Hours', 'quaver', '21:30', '23:30'),
    set(sat, 'Solar Drift', 'quaver', '23:30', '02:30'),
    set(sat, 'Twin Vesper', 'beam', '21:00', '23:00'),
    set(sat, 'Iris Noir', 'beam', '23:00', '01:30'),
    set(sat, 'Static Bloom', 'lowend', '22:00', '00:30'),
    set(sat, 'Mira Kaze', 'lowend', '00:30', '03:30')
  ],
  sun: [
    set(sun, 'Halcyon Rooms', 'quaver', '20:00', '22:00'),
    set(sun, 'Afterglow Society', 'quaver', '22:00', '01:00'),
    set(sun, 'Lumen Vale', 'quaver', '01:00', '05:00'),
    set(sun, 'Cassia Dune', 'beam', '21:00', '23:30'),
    set(sun, 'Subtone', 'beam', '23:30', '02:00'),
    set(sun, 'Nightjar Radio', 'lowend', '22:00', '00:30'),
    set(sun, 'Low Orbit Choir', 'lowend', '00:30', '03:00')
  ]
};

// A moment during Saturday night, used by the schedule's "preview live" switch.
export const PREVIEW_NOW = '2027-03-20T23:40:00+05:30';

export const UPCOMING = [
  { id: '02', title: 'Rooftop Edition', date: '16 — 18 APR 2027', note: 'Open-air rooftop, sunset to sunrise', status: 'Announcing soon' },
  { id: '03', title: 'Warehouse Edition', date: '14 — 16 MAY 2027', note: 'Three rooms, one long weekend', status: 'Waitlist open' },
  { id: '04', title: 'Monsoon Sessions', date: '18 — 20 JUN 2027', note: 'Indoor, intimate, all night', status: 'Save the date' }
];

export const TICKETS = [
  {
    id: 'night', name: 'Night Pass', price: 2499, kicker: 'One night',
    perks: ['Entry to one night of your choice', 'All three stages', 'Free re-entry until 01:00']
  },
  {
    id: 'weekend', name: 'Weekend Pass', price: 5999, kicker: 'All three nights', featured: true,
    perks: ['Entry Friday, Saturday and Sunday', 'All three stages', 'Fast-track entry lane', 'Festival wristband to keep']
  },
  {
    id: 'vip', name: 'Afterhours VIP', price: 11999, kicker: 'The full night',
    perks: ['Weekend Pass included', 'Raised viewing deck at The Quaver', 'Lounge, lockers and private bar', 'Sunrise breakfast on Sunday']
  }
];

export const FAQ = [
  ['Is there an age limit?', 'AFTERHOURS is an 18+ event. Bring a valid photo ID that matches the name on your ticket.'],
  ['Can I leave and come back?', 'Night Pass and Weekend Pass holders can re-enter until 01:00. VIP holders can re-enter at any time.'],
  ['How do I get my tickets?', 'Tickets are sent to your email after checkout and can be scanned from your phone at the gate.'],
  ['Are tickets refundable?', 'Tickets can be transferred to a friend up to 48 hours before doors. Refunds follow the ticketing partner’s policy.']
];

export const formatPrice = (n) => `₹${n.toLocaleString('en-IN')}`;
