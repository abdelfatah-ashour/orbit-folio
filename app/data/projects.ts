/**
 * Orbit Folio content. Every client, project and description here is
 * invented for this concept portfolio.
 */

export const disciplines = [
  "Identity",
  "Digital product",
  "Editorial",
  "Motion",
  "Spatial",
  "Sound",
] as const;

export type Discipline = (typeof disciplines)[number];

export type Project = {
  id: string;
  name: string;
  /** What kind of organisation the (fictional) client is. */
  client: string;
  discipline: Discipline;
  year: number;
  role: string;
  summary: string;
  /** Base hue for the generated cover. */
  color: string;
};

export const projects: Project[] = [
  {
    id: "tidewell-ferries",
    name: "Tidewell Ferries",
    client: "Island ferry operator",
    discipline: "Identity",
    year: 2026,
    role: "Identity system, wayfinding",
    summary:
      "A tide-chart mark and a two-colour livery for a five-route ferry line. Timetables, hull lettering and the boarding app all share one grid.",
    color: "#4c7dff",
  },
  {
    id: "quillstone-press",
    name: "Quillstone Press",
    client: "Independent poetry publisher",
    discipline: "Editorial",
    year: 2026,
    role: "Art direction, book design",
    summary:
      "A series design for twelve debut collections. Each cover is set from the first line of the book, so no two jackets share a layout.",
    color: "#e8a33d",
  },
  {
    id: "marrow-and-pine",
    name: "Marrow & Pine",
    client: "Wood-fired bakery group",
    discipline: "Identity",
    year: 2025,
    role: "Identity, packaging",
    summary:
      "Stamped marks that work on flour sacks, receipts and a shop front. The palette is taken from the crust of a single loaf, shot over a day.",
    color: "#c8553d",
  },
  {
    id: "vantor-grid",
    name: "Vantor Grid",
    client: "Community energy cooperative",
    discipline: "Digital product",
    year: 2025,
    role: "Product design, design system",
    summary:
      "A household dashboard that turns half-hourly meter data into one plain sentence a day, with a deeper view for members who want the numbers.",
    color: "#2fb59a",
  },
  {
    id: "ondine-atelier",
    name: "Ondine Atelier",
    client: "Swimwear label",
    discipline: "Motion",
    year: 2025,
    role: "Title design, launch film",
    summary:
      "A forty-second launch film built from caustic light patterns. The logotype ripples once, then holds still for the rest of the season.",
    color: "#b48cf2",
  },
  {
    id: "fieldnote-almanac",
    name: "Fieldnote Almanac",
    client: "Urban gardening collective",
    discipline: "Editorial",
    year: 2025,
    role: "Editorial design, illustration system",
    summary:
      "A yearly planting guide arranged by week, not by plant. Readers open it to today and see what to sow, harvest and leave alone.",
    color: "#8fb339",
  },
  {
    id: "kestrel-bikes",
    name: "Kestrel Bikes",
    client: "Made-to-order bicycle workshop",
    discipline: "Digital product",
    year: 2024,
    role: "E-commerce, configurator",
    summary:
      "A frame configurator that shows the real price and build time as each part changes, so customers never meet a surprise at checkout.",
    color: "#ff6b4a",
  },
  {
    id: "halcyon-baths",
    name: "Halcyon Baths",
    client: "Restored public bathhouse",
    discipline: "Spatial",
    year: 2024,
    role: "Wayfinding, environmental graphics",
    summary:
      "Steam-proof signage cast in tile. Pool temperatures sit at eye level beside each door, set large enough to read without glasses.",
    color: "#6ec5e9",
  },
  {
    id: "corvid-assembly",
    name: "Corvid Assembly",
    client: "Design research conference",
    discipline: "Motion",
    year: 2024,
    role: "Event identity, stage motion",
    summary:
      "A flock of 300 marks that regroups for every speaker. The stage screens, badges and recap film all draw from the same simulation.",
    color: "#f2c14e",
  },
  {
    id: "lowmoor-archive",
    name: "Lowmoor Archive",
    client: "Regional photography museum",
    discipline: "Digital product",
    year: 2024,
    role: "Collection browser, UX research",
    summary:
      "A collection browser that lets visitors walk the archive by place and decade, with every image linked to the street where it was taken.",
    color: "#9a8cff",
  },
  {
    id: "brindle-coffee",
    name: "Brindle Coffee",
    client: "Neighbourhood roastery",
    discipline: "Identity",
    year: 2023,
    role: "Identity, signage",
    summary:
      "A striped mark that changes width with roast level. Baristas can read a bag from across the counter before the label comes into focus.",
    color: "#d98e5f",
  },
  {
    id: "sonder-hall",
    name: "Sonder Hall",
    client: "Mid-size concert venue",
    discipline: "Spatial",
    year: 2023,
    role: "Wayfinding, poster system",
    summary:
      "Floor-level wayfinding that glows under house lights down, and a weekly poster grid the box office can update in ten minutes.",
    color: "#e25c8a",
  },
  {
    id: "pebblewick",
    name: "Pebblewick",
    client: "Small-batch candle maker",
    discipline: "Identity",
    year: 2023,
    role: "Identity, packaging",
    summary:
      "Labels printed in one colour on recycled stock. Each scent gets a contour drawing of the beach its stones were collected from.",
    color: "#a7c4a0",
  },
  {
    id: "meridian-tide-tables",
    name: "Meridian Tide Tables",
    client: "Coastal survey office",
    discipline: "Editorial",
    year: 2023,
    role: "Information design, typesetting",
    summary:
      "A pocket almanac of a year of tides for forty harbours, reset with tabular figures so a full month fits on one spread.",
    color: "#5b8def",
  },
  {
    id: "fernhill-weekly",
    name: "Fernhill Weekly",
    client: "Architecture newsletter",
    discipline: "Editorial",
    year: 2022,
    role: "Editorial design, email system",
    summary:
      "A newsletter template with one long read and three short notes. The modular layout survives every email client the team tested.",
    color: "#7ed0b8",
  },
  {
    id: "ferrous-type",
    name: "Ferrous Type",
    client: "Metal-type print workshop",
    discipline: "Motion",
    year: 2022,
    role: "Motion identity, specimen film",
    summary:
      "A specimen film that animates scans of real lead type, frame by frame, keeping the bruises and ink gain of every sort.",
    color: "#f07c3c",
  },
  {
    id: "arcwell-health",
    name: "Arcwell Health",
    client: "Community physiotherapy clinic",
    discipline: "Digital product",
    year: 2022,
    role: "Booking flow, accessibility audit",
    summary:
      "A booking flow rebuilt for patients using one hand or a screen reader. Booking time fell from six steps to three.",
    color: "#4fb0c6",
  },
  {
    id: "nightjar-cinema",
    name: "Nightjar Cinema",
    client: "Touring open-air cinema",
    discipline: "Spatial",
    year: 2021,
    role: "Pop-up identity, environmental graphics",
    summary:
      "A flat-pack kit of signs, ticket booth and screen frame that two people can raise in an hour, in fields, car parks and courtyards.",
    color: "#c77dff",
  },
  {
    id: "small-hours",
    name: "Small Hours",
    client: "Late-night radio programme",
    discipline: "Motion",
    year: 2021,
    role: "Broadcast identity, idents",
    summary:
      "A set of slow idents drawn from the station's own waveform, playing once an hour between midnight and dawn.",
    color: "#ffb4a2",
  },
];

export const disciplineNotes: Partial<Record<Discipline, string>> = {
  Sound:
    "Our first sound identity is in production for a release next spring.",
};

export const capabilities = [
  {
    id: "identity",
    title: "Identity systems",
    text: "Marks, type and rules that hold up from a ferry hull to a favicon. We design the system first, then the logo that lives inside it.",
  },
  {
    id: "product",
    title: "Digital products",
    text: "Interfaces for tools people open every day. We prototype in code early, so the details are tested in a browser rather than a slide deck.",
  },
  {
    id: "editorial",
    title: "Editorial and type",
    text: "Books, almanacs and newsletters with a clear reading order and a typographic voice that suits the material.",
  },
  {
    id: "motion",
    title: "Motion and sequencing",
    text: "Title sequences, launch films and interface motion that explain what changed rather than decorate it.",
  },
  {
    id: "spatial",
    title: "Spatial and wayfinding",
    text: "Signage and environmental graphics for venues, stations and pop-ups, tested at full scale before anything is printed.",
  },
] as const;

export const studio = {
  name: "Orbit",
  product: "Orbit Folio",
  email: "hello@orbit.example",
  founded: 2021,
};

/** Wrap any integer into a valid project index. */
export function wrapIndex(index: number, length = projects.length) {
  return ((index % length) + length) % length;
}

/** Two-digit, zero-padded position used by counters. */
export function padPosition(position: number) {
  return String(position).padStart(2, "0");
}
