export type FragranceFamily =
  | 'All'
  | 'Amber & Spice'
  | 'Woody & Oud'
  | 'Floral'
  | 'Fresh & Citrus';

export interface FragranceSize {
  ml: number;
  label: string;
  price: number;
}

export interface OlfactoryPyramid {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Fragrance {
  id: string;
  code: string;
  name: string;
  family: Exclude<FragranceFamily, 'All'>;
  concentration: string;
  editionNote?: string;
  image: string;
  imagePosition?: string;
  tagline: string;
  description: string;
  origin: string;
  perfumer: string;
  macerationWeeks: number;
  longevityHours: string;
  sillage: string;
  notes: OlfactoryPyramid;
  keyNoteIds: string[];
  sizes: FragranceSize[];
  defaultSizeIndex: number;
}

export interface CartItem {
  key: string;
  fragranceId: string;
  sizeMl: number;
  unitPrice: number;
  quantity: number;
  monogram: string;
}

export interface SampleOption {
  id: string;
  name: string;
  family: string;
}

export interface NoteProfile {
  id: string;
  name: string;
  origin: string;
  tier: 'Top' | 'Heart' | 'Base';
  character: string;
}

export interface Boutique {
  id: string;
  city: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  services: string;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: 'card' | 'cod';
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  giftMessage: string;
}

export interface CompletedOrder {
  orderNumber: string;
  placedAt: string;
  estimatedDispatch: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  paymentMethod: 'card' | 'cod';
  cardLastFour?: string;
  items: CartItem[];
  samples: string[];
  subtotal: number;
  shipping: number;
  total: number;
  giftMessage?: string;
}
