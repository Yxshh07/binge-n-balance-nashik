export type BranchId = 'makhmalabad' | 'thatte-nagar';

export interface BranchInfo {
  id: BranchId;
  name: string;
  shortName: string;
  badge: string;
  address: string;
  landmark: string;
  hours: string;
  costForTwo: string;
  coordinates: string;
  mapQuery: string;
  googleMapsUrl: string;
  directionsUrl: string;
  highlights: string[];
  rating: string;
}

export interface CafeScene {
  id: string;
  tabLabel: string;
  mobileTabLabel: string;
  eyebrow: string;
  title: string;
  caption: string;
  image: string;
  tag: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'Awadhi & Kebabs'
    | 'Continental & Bistro'
    | 'Brews & Shakes'
    | 'Desserts';
  price: number;
  isVeg: boolean;
  polarity: 'binge' | 'balance';
  prepTime: string;
  signature?: boolean;
  description: string;
  pairWith: string;
  image: string;
}

export type ZoneType = 'bistro' | 'peach' | 'snooker' | 'playstation' | 'community';

export interface FloorSeat {
  id: string;
  branchId: BranchId;
  label: string;
  shortLabel: string;
  zone: ZoneType;
  zoneName: string;
  capacity: string;
  minGuests: number;
  maxGuests: number;
  position: [number, number];
  vibeNote: string;
  addOnPrice?: number;
  addOnLabel?: string;
  availableSlots: string[];
}

export interface SourceAuditEntry {
  platform: string;
  status: string;
  ratingOrSignal: string;
  findings: string;
  opportunity: string;
}

export const CAFE_SCENES: CafeScene[] = [
  {
    id: 'golden-hour',
    tabLabel: '01 / Main Floor & Snooker',
    mobileTabLabel: '01 / Lounge',
    eyebrow: 'Makhmalabad Rd Flagship',
    title: 'Sunlit Terracotta Bistro & Snooker Archway',
    caption:
      'Velvet dining booths and iced coffees in the front wing—framed by an arched passage opening straight into the emerald-felt snooker lounge.',
    image: './images/binge_n_balance_interior_golden_hour_1798480046760.jpg',
    tag: '4.6 ★ • Open 9 AM – 11:30 PM',
  },
  {
    id: 'peach-hour',
    tabLabel: '02 / The Peach Hour Nook',
    mobileTabLabel: '02 / Peach Hour',
    eyebrow: '5:30 PM Sunset Ritual',
    title: 'Arched Window Alcove & Craft Coolers',
    caption:
      'Built for unhurried Nashik conversations over hibiscus peach coolers, whipped cold coffee, and golden-hour light.',
    image: './images/peach_hour_window_alcove_1798480082024.jpg',
    tag: 'AllEvents Community Spot',
  },
  {
    id: 'awadhi-kitchen',
    tabLabel: '03 / Awadhi Fire Kitchen',
    mobileTabLabel: '03 / Kitchen',
    eyebrow: 'Signature Plates',
    title: 'Charcoal Galauti Kebabs & Ulte-Tawe Paratha',
    caption:
      'Slow-smoked Lucknowi flavors paired with modern cafe staples—designed for sharing between snooker racks and PS5 sessions.',
    image: './images/lucknowi_galauti_chicken_kebabs_1798480051639.jpg',
    tag: '₹700–₹1,000 for two',
  },
];

export const BRANCHES: Record<BranchId, BranchInfo> = {
  makhmalabad: {
    id: 'makhmalabad',
    name: 'Makhmalabad Flagship & Gaming Zone',
    shortName: 'Makhmalabad Rd',
    badge: 'Cafe • Bistro • Snooker & PS5',
    address: 'Ganga Wadi, Survey No. 110/3, Makhmalabad Road, Nashik 422003',
    landmark: 'Opp. Grape Embassy Misal, just before The Fizzy Fox',
    hours: '09:00 AM — 11:30 PM Daily',
    costForTwo: '₹800 — ₹1,000',
    coordinates: '20.0265° N, 73.7700° E',
    mapQuery: 'Binge N Balance Cafe and Bistro, Ganga Wadi, Makhmalabad Road, Nashik, Maharashtra 422003',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Binge+N+Balance+Cafe+and+Bistro+Ganga+Wadi+Makhmalabad+Road+Nashik+422003',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=20.026489,73.770040',
    highlights: [
      'Tournament-Grade Snooker Arena',
      'Sunken PlayStation Lounge Pods',
      'The Peach Hour Community Nooks',
      'Awadhi Kebabs & Continental Bistro',
    ],
    rating: '4.6 ★',
  },
  'thatte-nagar': {
    id: 'thatte-nagar',
    name: 'Thatte Nagar Cafe & Study Lounge',
    shortName: 'Thatte Nagar',
    badge: 'Espresso • Comfort Plates • Acoustic',
    address: 'Giri Kale Complex, Thatte Nagar (West), College Road, Nashik 422005',
    landmark: 'Opposite KFC, off College Road',
    hours: '09:00 AM — 11:00 PM Daily',
    costForTwo: '₹700 — ₹900',
    coordinates: '20.0063° N, 73.7621° E',
    mapQuery: 'Binge N Balance, Giri Kale Complex, Thatte Nagar, College Road, Nashik, Maharashtra 422005',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Binge+N+Balance+Giri+Kale+Complex+Thatte+Nagar+Nashik+422005',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Binge+N+Balance+Giri+Kale+Complex+Thatte+Nagar+Nashik',
    highlights: [
      'College Road Sunlit Window Bar',
      'Artisan Cold Coffees & Thick Shakes',
      'Quiet Date & Remote-Work Alcoves',
      'Quick Bistro Rolls, Momos & Pastas',
    ],
    rating: '4.5 ★',
  },
};

export const SOURCE_AUDIT: SourceAuditEntry[] = [
  {
    platform: 'Swiggy Dineout & EazyDiner',
    status: 'Active Listing (Aggregator-Locked)',
    ratingOrSignal: '4.5 – 4.7 ★ | ₹800–₹1,000 for two',
    findings:
      'Strong dining-out demand across both Makhmalabad & Thatte Nagar pockets; patrons frequently hunt for table deals and bill discounts via third-party apps.',
    opportunity:
      'Direct reservation flow eliminates platform commissions and lets guests pre-book both dining booths and gaming bays in one tap.',
  },
  {
    platform: 'Zomato / District & Restaurant Guru',
    status: 'High Culinary Discovery',
    ratingOrSignal: 'Continental + Awadhi + Cafe Fusion',
    findings:
      'Praised for generous portions, thoughtful menu pairing (Galauti Kebabs, Mutton Kheema Pav, Butter Chicken Naan Rolls, Tiramisu), and family/group-friendly seating. Management actively engages with candid reviews.',
    opportunity:
      'Visual dish cards with spice/indulgence tags & pairing notes highlight signature Awadhi-Continental dishes upfront.',
  },
  {
    platform: 'AllEvents & r/nashik Reddit',
    status: 'Organic Social Buzz',
    ratingOrSignal: '“The Peach Hour” • @binge_n_balance',
    findings:
      'Discovered organically by Nashik youth as an aesthetic social spot near Grape Embassy for dates, making friends, snooker nights, and curated meetups like The Peach Hour.',
    opportunity:
      'A dedicated experiential web home captures event RSVPs, tells the Binge × Balance story, and converts Instagram discovery into direct bookings.',
  },
  {
    platform: 'Digital Footprint Gap',
    status: 'No Standalone Flagship Site',
    ratingOrSignal: 'IG @binge_n_balance + Directories Only',
    findings:
      'Currently relies solely on Instagram DMs and third-party food aggregators—none of which showcase the 3D spatial duality of cozy dining + tournament snooker + PlayStation.',
    opportunity:
      'The interactive 3D Lounge Planner lets Nashik guests visually pick their snooker table, PS5 pod, or sunlit Peach Hour booth before arriving.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'galauti-kebab',
    name: 'Awadhi Galauti Chicken Kebabs',
    category: 'Awadhi & Kebabs',
    price: 340,
    isVeg: false,
    polarity: 'binge',
    prepTime: '16 min',
    signature: true,
    description:
      'Melt-in-mouth Lucknowi minced chicken medallions smoked with clove & ghee, served on crisp ulte-tawe parathas with charred mint emulsion.',
    pairWith: 'Smoked Kala-Namak Masala Coke',
    image: './images/lucknowi_galauti_chicken_kebabs_1798480051639.jpg',
  },
  {
    id: 'mutton-kheema-pav',
    name: 'Spiced Mutton Kheema & Buttered Pav',
    category: 'Awadhi & Kebabs',
    price: 390,
    isVeg: false,
    polarity: 'binge',
    prepTime: '18 min',
    signature: true,
    description:
      'Slow-simmered minced mutton braised with whole spices, sweet peas, and ginger juliennes alongside two toasted Amul-buttered ladi pavs.',
    pairWith: 'Signature BNB Cold Coffee',
    image: './images/mutton_kheema_pav_1798480082134.jpg',
  },
  {
    id: 'tikka-masala-platter',
    name: 'Chicken Tikka Masala & Tandoori Roti',
    category: 'Awadhi & Kebabs',
    price: 420,
    isVeg: false,
    polarity: 'binge',
    prepTime: '20 min',
    description:
      'Smoky boneless tikka simmered in caramelized tomato-cashew reduction, plated with blistered tandoori rotis and laccha onion.',
    pairWith: 'Belgian 70% Dark Chocolate Shake',
    image: './images/chicken_tikka_masala_editorial_1798480085029.jpg',
  },
  {
    id: 'bnb-smash-burger',
    name: 'BNB Double-Crust Smash Burger & Fries',
    category: 'Continental & Bistro',
    price: 295,
    isVeg: false,
    polarity: 'binge',
    prepTime: '14 min',
    signature: true,
    description:
      'Double-seared herb-chicken smash patties, aged cheddar melt, smoky chipotle aioli, and house pickles in toasted brioche with skin-on fries.',
    pairWith: 'Belgian 70% Dark Chocolate Shake',
    image: './images/herb_chicken_burger_bistro_1798480080794.jpg',
  },
  {
    id: 'peach-hour-cooler',
    name: 'The Peach Hour Hibiscus & Rosemary Fizz',
    category: 'Brews & Shakes',
    price: 210,
    isVeg: true,
    polarity: 'balance',
    prepTime: '5 min',
    signature: true,
    description:
      'Named after BNB’s signature sunset social hour: white peach purée, cold-brewed hibiscus tea, charred rosemary, and sparkling tonic.',
    pairWith: 'Awadhi Galauti Chicken Kebabs',
    image: './images/peach_hour_cooler_1798480124341.jpg',
  },
  {
    id: 'belgian-choco-shake',
    name: 'Belgian 70% Dark Chocolate Thick Shake',
    category: 'Brews & Shakes',
    price: 245,
    isVeg: true,
    polarity: 'binge',
    prepTime: '6 min',
    signature: true,
    description:
      'Stone-ground Belgian dark chocolate spun thick with artisanal gelato, roasted cacao nibs, and torched marshmallow garnish.',
    pairWith: 'BNB Double-Crust Smash Burger',
    image: './images/belgian_dark_chocolate_milkshake_1798480093233.jpg',
  },
  {
    id: 'masala-coke-fizz',
    name: 'Smoked Kala-Namak Masala Coke',
    category: 'Brews & Shakes',
    price: 145,
    isVeg: true,
    polarity: 'balance',
    prepTime: '4 min',
    description:
      'Chilled cola lifted with roasted cumin, Himalayan pink salt rim, fresh lime wheel, crushed ice, and garden mint.',
    pairWith: 'Spiced Mutton Kheema & Pav',
    image: './images/masala_coke_craft_fizz_v2_1798480113156.jpg',
  },
  {
    id: 'bnb-cold-coffee',
    name: 'Signature BNB Cold Coffee & Peach Table Pour',
    category: 'Brews & Shakes',
    price: 195,
    isVeg: true,
    polarity: 'balance',
    prepTime: '5 min',
    signature: true,
    description:
      'Double-shot Chikmagalur Arabica espresso whipped with chilled cream and raw cane syrup—our sunlit window bar classic.',
    pairWith: 'Espresso-Soaked House Tiramisu',
    image: './images/peach_hour_window_alcove_1798480082024.jpg',
  },
  {
    id: 'house-tiramisu',
    name: 'Espresso-Soaked House Tiramisu',
    category: 'Desserts',
    price: 275,
    isVeg: true,
    polarity: 'binge',
    prepTime: '5 min',
    signature: true,
    description:
      'Savoiardi fingers steeped in dark BNB espresso, layered under whipped mascarpone cloud and Valrhona cocoa snow.',
    pairWith: 'Signature BNB Cold Coffee',
    image: './images/tiramisu_editorial_1798480096061.jpg',
  },
];

export const CAFE_EXTRA_STAPLES = [
  'Charcoal Butter Chicken Naan Roll',
  'Stone-Baked Margherita & Peri-Peri Pizzas',
  'Velvet Alfredo & Arrabbiata Penne',
  'Pan-Seared Schezwan Paneer Momos',
  'Late-Night Chilly Cheese Maggi',
  'Triple-Decker Cheese Corn Club',
  'Warm Walnut Brownie & Vanilla Bean',
];

export const TIME_SLOTS = [
  '10:00 AM',
  '12:30 PM',
  '03:00 PM',
  '05:30 PM (Peach Hour)',
  '07:30 PM',
  '09:30 PM',
];

export const FLOOR_SEATS: FloorSeat[] = [
  // MAKHMALABAD FLAGSHIP (CAFE + BISTRO + GAMING ZONE)
  {
    id: 'M-B1',
    branchId: 'makhmalabad',
    label: 'Bistro Booth 01',
    shortLabel: 'Booth 01',
    zone: 'bistro',
    zoneName: 'Terracotta Dining',
    capacity: '2–4 Guests',
    minGuests: 2,
    maxGuests: 4,
    position: [-3.2, -2.2],
    vibeNote: 'Plush velvet banquette right under warm brass pendants—ideal for Awadhi feasts.',
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM'],
  },
  {
    id: 'M-B2',
    branchId: 'makhmalabad',
    label: 'Bistro Booth 02',
    shortLabel: 'Booth 02',
    zone: 'bistro',
    zoneName: 'Terracotta Dining',
    capacity: '2–4 Guests',
    minGuests: 2,
    maxGuests: 4,
    position: [-3.2, 0.3],
    vibeNote: 'Central bistro table facing the open espresso & cold-coffee bar.',
    availableSlots: ['10:00 AM', '12:30 PM', '05:30 PM (Peach Hour)', '07:30 PM', '09:30 PM'],
  },
  {
    id: 'M-P1',
    branchId: 'makhmalabad',
    label: 'Peach Hour Alcove',
    shortLabel: 'Peach Nook',
    zone: 'peach',
    zoneName: 'Sunlit Peach Nook',
    capacity: '2 Guests',
    minGuests: 1,
    maxGuests: 2,
    position: [-3.2, 2.8],
    vibeNote: 'Arched sunlit window nook built for golden-hour dates, coffee & reading.',
    availableSlots: ['10:00 AM', '03:00 PM', '05:30 PM (Peach Hour)', '09:30 PM'],
  },
  {
    id: 'M-S1',
    branchId: 'makhmalabad',
    label: 'Emerald Snooker Table I',
    shortLabel: 'Snooker I',
    zone: 'snooker',
    zoneName: 'Snooker Arena',
    capacity: '2–6 Players',
    minGuests: 2,
    maxGuests: 6,
    position: [2.5, -2.0],
    vibeNote: 'Full-size emerald baize tournament table with brass pockets & dedicated snack caddy.',
    addOnPrice: 280,
    addOnLabel: '₹280 / hr Snooker Rack',
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '07:30 PM', '09:30 PM'],
  },
  {
    id: 'M-S2',
    branchId: 'makhmalabad',
    label: 'Emerald Snooker Table II',
    shortLabel: 'Snooker II',
    zone: 'snooker',
    zoneName: 'Snooker Arena',
    capacity: '2–6 Players',
    minGuests: 2,
    maxGuests: 6,
    position: [2.5, 1.0],
    vibeNote: 'Championship cue table tucked beside the drinks pass for uninterrupted breaks.',
    addOnPrice: 280,
    addOnLabel: '₹280 / hr Snooker Rack',
    availableSlots: ['12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM', '09:30 PM'],
  },
  {
    id: 'M-G1',
    branchId: 'makhmalabad',
    label: 'PlayStation Pod Alpha',
    shortLabel: 'PS5 Alpha',
    zone: 'playstation',
    zoneName: 'PS5 Gaming Lounge',
    capacity: '2–5 Players',
    minGuests: 2,
    maxGuests: 5,
    position: [0.0, 2.9],
    vibeNote: 'Sunken bouclé couch, 65" 4K OLED & DualSense controllers (FIFA, Tekken, Co-Op).',
    addOnPrice: 320,
    addOnLabel: '₹320 / hr PS5 Pod',
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '09:30 PM'],
  },
  {
    id: 'M-E1',
    branchId: 'makhmalabad',
    label: 'Social Long Table',
    shortLabel: 'Long Table',
    zone: 'community',
    zoneName: 'Community & Events',
    capacity: '6–10 Guests',
    minGuests: 5,
    maxGuests: 10,
    position: [-0.2, -0.5],
    vibeNote: 'Monolithic walnut table for squad birthdays, board games & Peach Hour meetups.',
    availableSlots: ['12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM'],
  },

  // THATTE NAGAR LOUNGE (GIRI KALE COMPLEX, COLLEGE ROAD)
  {
    id: 'T-P1',
    branchId: 'thatte-nagar',
    label: 'College Rd Window Bar',
    shortLabel: 'Window Bar',
    zone: 'peach',
    zoneName: 'Sunlit Espresso Bar',
    capacity: '1–2 Guests',
    minGuests: 1,
    maxGuests: 2,
    position: [-3.0, 2.2],
    vibeNote: 'Sun-drenched travertine counter overlooking Thatte Nagar—power outlets & fast Wi-Fi.',
    availableSlots: ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM'],
  },
  {
    id: 'T-B1',
    branchId: 'thatte-nagar',
    label: 'Giri Kale Booth 01',
    shortLabel: 'Booth 01',
    zone: 'bistro',
    zoneName: 'Bistro Seating',
    capacity: '2–4 Guests',
    minGuests: 2,
    maxGuests: 4,
    position: [-2.4, -1.6],
    vibeNote: 'Cozy cushioned booth for signature cold coffees, burgers & unhurried catch-ups.',
    availableSlots: ['10:00 AM', '12:30 PM', '05:30 PM (Peach Hour)', '07:30 PM', '09:30 PM'],
  },
  {
    id: 'T-B2',
    branchId: 'thatte-nagar',
    label: 'Giri Kale Booth 02',
    shortLabel: 'Booth 02',
    zone: 'bistro',
    zoneName: 'Bistro Seating',
    capacity: '2–4 Guests',
    minGuests: 2,
    maxGuests: 4,
    position: [1.6, -1.8],
    vibeNote: 'Corner banquette set back from the street hum—great for evening shakes & pasta.',
    availableSlots: ['12:30 PM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM', '09:30 PM'],
  },
  {
    id: 'T-E1',
    branchId: 'thatte-nagar',
    label: 'Acoustic Squad Table',
    shortLabel: 'Squad Table',
    zone: 'community',
    zoneName: 'Group Lounge',
    capacity: '4–6 Guests',
    minGuests: 3,
    maxGuests: 6,
    position: [2.2, 1.8],
    vibeNote: 'Round travertine social table in the heart of the Thatte Nagar lounge.',
    availableSlots: ['10:00 AM', '03:00 PM', '05:30 PM (Peach Hour)', '07:30 PM', '09:30 PM'],
  },
];

export const GUEST_VOICES = [
  {
    source: 'Swiggy Dineout Verified',
    rating: '4.7 ★',
    quote:
      'Finally a spot on Makhmalabad Road where you don’t have to choose between legit Galauti kebabs and an hour of snooker with the gang.',
    author: 'Aarav D. • Nashik',
    tag: 'Binge + Snooker',
  },
  {
    source: 'r/nashik Community',
    rating: 'Local Pick',
    quote:
      'Saw @binge_n_balance near Grape Embassy and walked in for The Peach Hour. Super chill aesthetic, great cold coffee, zero pretentious vibes.',
    author: 'Rhea K. • College Road',
    tag: 'The Peach Hour',
  },
  {
    source: 'Restaurant Guru & EazyDiner',
    rating: '4.6 ★',
    quote:
      'Mutton Kheema Pav and Butter Chicken Naan Roll hit the comfort spot, followed by PlayStation matches. Management actually listens to feedback too.',
    author: 'Siddharth M. • Gangapur Rd',
    tag: 'Awadhi + PS5',
  },
];
