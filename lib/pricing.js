// Central configuration for FreshFold services, pricing, and settings

export const SERVICES = [
  {
    id: 'washing',
    name: 'Regular Washing',
    tagline: 'Fresh, clean clothes for your everyday wear',
    rate: 60,
    unit: 'kg',
    unitLabel: 'Kilogram (kg)',
    minQty: 1,
    defaultQty: 4,
    turnaround: '24 Hours',
    popular: false,
    badge: 'Everyday Essential',
    icon: 'Waves',
    description: 'Eco-friendly machine washing with premium detergents and fabric softeners, followed by tumble drying and neat folding.',
    features: [
      'Gentle & hygienic washing cycle',
      'Quality allergen-free detergents',
      'Temperature controlled drying',
      'Neatly folded & ready to wear'
    ]
  },
  {
    id: 'wash-iron',
    name: 'Washing + Ironing',
    tagline: 'Complete care for your work and casual wardrobe',
    rate: 90,
    unit: 'kg',
    unitLabel: 'Kilogram (kg)',
    minQty: 1,
    defaultQty: 3,
    turnaround: '24-48 Hours',
    popular: true,
    badge: 'Most Popular',
    icon: 'Sparkles',
    description: 'Our all-in-one package. Professional thorough washing, crisp steam pressing, and wrinkle-free packaging.',
    features: [
      'Deep stain pre-treatment',
      'Fabric-softening rinse',
      'Professional steam press',
      'Individually hung or folded'
    ]
  },
  {
    id: 'ironing',
    name: 'Ironing Only',
    tagline: 'Wrinkle-free perfection for your crisp look',
    rate: 10,
    unit: 'item',
    unitLabel: 'Clothing Item',
    minQty: 1,
    defaultQty: 10,
    turnaround: '24 Hours',
    popular: false,
    badge: 'Quick & Crisp',
    icon: 'Shirt',
    description: 'High-grade commercial steam pressing that removes tough wrinkles and keeps your formal shirts, trousers, and sarees crisp.',
    features: [
      'Multi-temperature steam press',
      'Crease definition & cuff care',
      'Hanger packaging included',
      'Delicate fabric protection'
    ]
  },
  {
    id: 'dry-clean',
    name: 'Dry Cleaning',
    tagline: 'Specialized chemical care for delicate garments',
    rate: 120,
    unit: 'item',
    unitLabel: 'Delicate Item',
    minQty: 1,
    defaultQty: 2,
    turnaround: '48-72 Hours',
    popular: false,
    badge: 'Special Care',
    icon: 'ShieldCheck',
    description: 'Gentle solvent-based cleaning specifically suited for suits, blazers, silk sarees, lehengas, and designer garments.',
    features: [
      'Zero-water solvent cleaning',
      'Individual garment inspection',
      'Stain-spotting treatment',
      'Breathable garment bag cover'
    ]
  },
  {
    id: 'premium',
    name: 'Premium Laundry Package',
    tagline: 'Luxury antimicrobial washing with anti-bacterial rinse',
    rate: 149,
    unit: 'kg',
    unitLabel: 'Kilogram (kg)',
    minQty: 1,
    defaultQty: 3,
    turnaround: '24 Hours Priority',
    popular: false,
    badge: 'VIP Care',
    icon: 'Crown',
    description: 'White-glove treatment featuring imported hypoallergenic detergents, germicidal sanitize rinse, custom scenting, and hanger delivery.',
    features: [
      'Imported luxury detergents',
      'Antimicrobial ozone sanitize cycle',
      'Color-brightening treatment',
      'Complimentary hanger packaging'
    ]
  }
];

export const TIME_SLOTS = [
  '9 AM – 12 PM',
  '12 PM – 3 PM',
  '3 PM – 6 PM',
  '6 PM – 9 PM'
];

export const ORDER_STATUSES = [
  'Booking Confirmed',
  'Laundry Picked Up',
  'Washing / Processing',
  'Ready for Delivery',
  'Delivered'
];

export const STATUS_COLORS = {
  'Booking Confirmed': {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-300',
    dot: 'bg-blue-500',
  },
  'Laundry Picked Up': {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    border: 'border-amber-300',
    dot: 'bg-amber-500',
  },
  'Washing / Processing': {
    bg: 'bg-purple-100',
    text: 'text-purple-800',
    border: 'border-purple-300',
    dot: 'bg-purple-500',
  },
  'Ready for Delivery': {
    bg: 'bg-indigo-100',
    text: 'text-indigo-800',
    border: 'border-indigo-300',
    dot: 'bg-indigo-500',
  },
  'Delivered': {
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    border: 'border-emerald-300',
    dot: 'bg-emerald-500',
  }
};

export function getServiceById(id) {
  return SERVICES.find(s => s.id === id) || SERVICES[0];
}

export function calculateEstimatedPrice(serviceId, quantity) {
  const service = getServiceById(serviceId);
  const qty = Math.max(0, parseFloat(quantity) || 0);
  return Math.round(qty * service.rate);
}
