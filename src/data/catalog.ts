import { Boutique, Fragrance, NoteProfile, SampleOption } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_ambre_dore_1798428442796.jpg';

export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_FEE = 18;

export const FRAGRANCES: Fragrance[] = [
  {
    id: 'ambre-dore',
    code: 'No. 01',
    name: 'Ambre Doré',
    family: 'Amber & Spice',
    concentration: 'Extrait de Parfum · 28%',
    editionNote: 'Signature House Edition',
    image: '/src/assets/images/hero_ambre_dore_1798428442796.jpg',
    imagePosition: '68% 50%',
    tagline: 'Molten labdanum resin, toasted saffron, and aged Madagascar vanilla.',
    description:
      'Composed around a rare amber accord macerated for sixteen weeks in Grasse, Ambre Doré opens with warm Calabrian bergamot and crimson saffron threads before melting into resinous cistus labdanum and smoky benzoin tears.',
    origin: 'Grasse & Andalusia',
    perfumer: 'Hélène Laurent',
    macerationWeeks: 16,
    longevityHours: '12–14 hrs',
    sillage: 'Enveloping',
    notes: {
      top: ['Saffron', 'Calabrian Bergamot', 'Bitter Almond'],
      heart: ['Cistus Labdanum', 'Somali Incense', 'Warm Suede'],
      base: ['Ambergris Accord', 'Siam Benzoin', 'Tonka Bean'],
    },
    keyNoteIds: ['saffron', 'bergamot', 'ambergris', 'tonka'],
    sizes: [
      { ml: 30, label: '30 ml', price: 165 },
      { ml: 50, label: '50 ml', price: 245 },
      { ml: 100, label: '100 ml', price: 360 },
    ],
    defaultSizeIndex: 1,
  },
  {
    id: 'oud-nocturne',
    code: 'No. 02',
    name: 'Oud Nocturne',
    family: 'Woody & Oud',
    concentration: 'Extrait de Parfum · 30%',
    editionNote: 'Limited Annual Harvest',
    image: '/src/assets/images/perfume_oud_nocturne_1798428443229.jpg',
    imagePosition: '50% 50%',
    tagline: 'Smoked Assam agarwood braided with black cardamom and dark leather.',
    description:
      'An intimate study in dusk and timber. Wild-harvested agarwood resin is tempered with roasted cardamom pods, dry guaiac wood, and a veil of midnight plum for remarkable depth without harshness.',
    origin: 'Assam & Paris',
    perfumer: 'Marc-Antoine Delacroix',
    macerationWeeks: 20,
    longevityHours: '14+ hrs',
    sillage: 'Pronounced',
    notes: {
      top: ['Black Cardamom', 'Pink Pepper', 'Dark Plum'],
      heart: ['Smoked Oud', 'Guaiac Wood', 'Turkish Rose'],
      base: ['Saddle Leather', 'Ambergris Accord', 'Patchouli Heart'],
    },
    keyNoteIds: ['oud', 'rose', 'ambergris', 'saffron'],
    sizes: [
      { ml: 30, label: '30 ml', price: 195 },
      { ml: 50, label: '50 ml', price: 295 },
      { ml: 100, label: '100 ml', price: 420 },
    ],
    defaultSizeIndex: 1,
  },
  {
    id: 'rose-velours',
    code: 'No. 03',
    name: 'Rose Velours',
    family: 'Floral',
    concentration: 'Extrait de Parfum · 25%',
    image: '/src/assets/images/perfume_rose_velours_1798428443816.jpg',
    imagePosition: '50% 50%',
    tagline: 'Dawn-picked Centifolia rose draped over cashmere woods and spice.',
    description:
      'Harvested by hand in May before the Riviera sun warms the petals, Centifolia rose absolute is paired with crushed clove bud, powdery Florentine iris, and silken sandalwood to reveal a moody, velvet floral.',
    origin: 'Pays de Grasse',
    perfumer: 'Hélène Laurent',
    macerationWeeks: 12,
    longevityHours: '10–12 hrs',
    sillage: 'Refined',
    notes: {
      top: ['Lychee Mist', 'Pink Peppercorn', 'Mandarin Peel'],
      heart: ['Damask Rose', 'Centifolia Absolute', 'Iris Pallida'],
      base: ['Mysore Sandalwood', 'Cashmere Musk', 'Tonka Bean'],
    },
    keyNoteIds: ['rose', 'iris', 'tonka'],
    sizes: [
      { ml: 30, label: '30 ml', price: 155 },
      { ml: 50, label: '50 ml', price: 230 },
      { ml: 100, label: '100 ml', price: 335 },
    ],
    defaultSizeIndex: 1,
  },
  {
    id: 'cedre-blanc',
    code: 'No. 04',
    name: 'Cèdre Blanc',
    family: 'Woody & Oud',
    concentration: 'Eau de Parfum · 22%',
    image: '/src/assets/images/perfume_cedre_blanc_1798428445128.jpg',
    imagePosition: '50% 50%',
    tagline: 'Sun-bleached Atlas cedar, cool vetiver root, and crushed juniper.',
    description:
      'Quietly architectural and crisp as linen dried in alpine air. Pale Atlas cedar shavings meet earthy Haitian vetiver and bright juniper berry over a clean mineral musk that wears close to the skin all day.',
    origin: 'Atlas Mountains & Haiti',
    perfumer: 'Claire Beaumont',
    macerationWeeks: 10,
    longevityHours: '8–10 hrs',
    sillage: 'Intimate',
    notes: {
      top: ['Juniper Berry', 'Calabrian Bergamot', 'White Tea'],
      heart: ['Atlas Cedarwood', 'Angelica Root', 'Clary Sage'],
      base: ['Haitian Vetiver', 'Ambrette Seed', 'White Musk'],
    },
    keyNoteIds: ['cedar', 'bergamot'],
    sizes: [
      { ml: 30, label: '30 ml', price: 140 },
      { ml: 50, label: '50 ml', price: 205 },
      { ml: 100, label: '100 ml', price: 295 },
    ],
    defaultSizeIndex: 1,
  },
  {
    id: 'bergamote-solaire',
    code: 'No. 05',
    name: 'Bergamote Solaire',
    family: 'Fresh & Citrus',
    concentration: 'Eau de Parfum · 20%',
    image: '/src/assets/images/perfume_bergamote_solaire_1798428444252.jpg',
    imagePosition: '50% 50%',
    tagline: 'Cold-pressed Calabrian bergamot, sunlit neroli, and coastal cedar.',
    description:
      'Bottled late-afternoon light along the Tyrrhenian coast. Sparkling green bergamot and bitter orange blossom unfold above golden immortelle petals and dry driftwood for effortless warmth from morning through evening.',
    origin: 'Reggio Calabria',
    perfumer: 'Claire Beaumont',
    macerationWeeks: 8,
    longevityHours: '7–9 hrs',
    sillage: 'Luminous',
    notes: {
      top: ['Calabrian Bergamot', 'Petitgrain', 'Citron Zest'],
      heart: ['Tunisian Neroli', 'Orange Blossom', 'Immortelle'],
      base: ['Atlas Cedarwood', 'Ambergris Accord', 'Solar Musk'],
    },
    keyNoteIds: ['bergamot', 'cedar', 'ambergris'],
    sizes: [
      { ml: 30, label: '30 ml', price: 135 },
      { ml: 50, label: '50 ml', price: 195 },
      { ml: 100, label: '100 ml', price: 280 },
    ],
    defaultSizeIndex: 1,
  },
  {
    id: 'iris-sable',
    code: 'No. 06',
    name: 'Iris Sablé',
    family: 'Amber & Spice',
    concentration: 'Extrait de Parfum · 27%',
    editionNote: 'Small Batch Release',
    image: '/src/assets/images/perfume_iris_sable_1798428444322.jpg',
    imagePosition: '50% 50%',
    tagline: 'Aged orris butter folded into warm cardamom, suede, and tonka.',
    description:
      'Three years of patience in every drop: dried Florentine iris rhizomes are ground into silvery orris butter, then illuminated by green cardamom, golden saffron, and roasted Venezuelan tonka bean.',
    origin: 'Tuscany & Grasse',
    perfumer: 'Marc-Antoine Delacroix',
    macerationWeeks: 18,
    longevityHours: '11–13 hrs',
    sillage: 'Balanced',
    notes: {
      top: ['Green Cardamom', 'Saffron', 'Carrot Seed'],
      heart: ['Iris Pallida', 'Violet Leaf', 'Pale Suede'],
      base: ['Tonka Bean', 'Atlas Cedarwood', 'Opoponax'],
    },
    keyNoteIds: ['iris', 'saffron', 'tonka', 'cedar'],
    sizes: [
      { ml: 30, label: '30 ml', price: 175 },
      { ml: 50, label: '50 ml', price: 265 },
      { ml: 100, label: '100 ml', price: 385 },
    ],
    defaultSizeIndex: 1,
  },
];

export const NOTE_PROFILES: NoteProfile[] = [
  {
    id: 'bergamot',
    name: 'Calabrian Bergamot',
    origin: 'Reggio Calabria, Italy',
    tier: 'Top',
    character: 'Bright, bitter-citrus zest pressed cold from winter harvests.',
  },
  {
    id: 'saffron',
    name: 'Crimson Saffron',
    origin: 'La Mancha, Spain',
    tier: 'Top',
    character: 'Dry metallic warmth with faint honeyed leather undertones.',
  },
  {
    id: 'rose',
    name: 'Damask & Centifolia Rose',
    origin: 'Pays de Grasse, France',
    tier: 'Heart',
    character: 'Dew-soaked crimson petals layered with gentle clove spice.',
  },
  {
    id: 'iris',
    name: 'Iris Pallida',
    origin: 'Florence, Italy',
    tier: 'Heart',
    character: 'Silvery, rooty powder distilled from three-year aged rhizomes.',
  },
  {
    id: 'oud',
    name: 'Assam Agarwood',
    origin: 'Assam, India',
    tier: 'Heart',
    character: 'Deep balsamic smoke, resinous bark, and dark dried fruit.',
  },
  {
    id: 'cedar',
    name: 'Atlas Cedarwood',
    origin: 'Middle Atlas, Morocco',
    tier: 'Base',
    character: 'Crisp, sun-warmed pencil shavings with tranquil mineral poise.',
  },
  {
    id: 'ambergris',
    name: 'Ambergris Accord',
    origin: 'Botanical Lab, Grasse',
    tier: 'Base',
    character: 'Warm marine radiance that binds citrus brightness to deep resin.',
  },
  {
    id: 'tonka',
    name: 'Roasted Tonka Bean',
    origin: 'Orinoco Basin, Venezuela',
    tier: 'Base',
    character: 'Creamy toasted almond, coumarin hay, and understated vanilla.',
  },
];

export const COMPLIMENTARY_SAMPLES: SampleOption[] = [
  { id: 'ambre-dore', name: 'Ambre Doré', family: 'Amber & Spice' },
  { id: 'oud-nocturne', name: 'Oud Nocturne', family: 'Woody & Oud' },
  { id: 'rose-velours', name: 'Rose Velours', family: 'Floral' },
  { id: 'cedre-blanc', name: 'Cèdre Blanc', family: 'Woody & Oud' },
  { id: 'bergamote-solaire', name: 'Bergamote Solaire', family: 'Fresh & Citrus' },
  { id: 'iris-sable', name: 'Iris Sablé', family: 'Amber & Spice' },
];

export const BOUTIQUES: Boutique[] = [
  {
    id: 'paris',
    city: 'Paris',
    district: '1er Arrondissement',
    address: '214 Rue Saint-Honoré, 75001 Paris',
    hours: 'Mon – Sat · 10:30 – 19:30',
    phone: '+33 1 42 68 50 19',
    services: 'Private fitting · Flacon engraving · Refill bar',
  },
  {
    id: 'london',
    city: 'London',
    district: 'Mayfair',
    address: '18 Mount Street, London W1K 2RN',
    hours: 'Mon – Sat · 10:00 – 18:30',
    phone: '+44 20 7946 0821',
    services: 'Olfactory profiling · Bespoke gifting · Refill bar',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    district: 'Minami-Aoyama',
    address: '5-7-21 Minami-Aoyama, Minato-ku',
    hours: 'Daily · 11:00 – 20:00',
    phone: '+81 3 5555 0148',
    services: 'Tea & scent salon · Flacon engraving · Archive room',
  },
];

export const SCENT_FAMILIES = [
  'All',
  'Amber & Spice',
  'Woody & Oud',
  'Floral',
  'Fresh & Citrus',
] as const;

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
