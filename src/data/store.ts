export type ThemeMode = 'porcelain' | 'obsidian' | 'silk';

export type CategoryKey = 'all' | 'sarees' | 'women' | 'men' | 'kids';

export type FloorKey = 'ground' | 'first' | 'second' | 'third';

export interface ColorOption {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  category: Exclude<CategoryKey, 'all'>;
  categoryLabel: string;
  floorKey: FloorKey;
  departmentFloor: string;
  fabric: string;
  occasion: string;
  description: string;
  care: string;
  sizesAvailable: string[];
  colors: ColorOption[];
  featuredNote?: string;
  image?: string;
  imageAlt?: string;
  weaveVariant?: 'banarasi' | 'oxford' | 'denim' | 'pavadai';
}

export interface FloorZone {
  id: string;
  name: string;
  shortLabel: string;
  kind: 'department' | 'service' | 'amenity' | 'entry';
  x: number;
  y: number;
  w: number;
  h: number;
  summary: string;
  highlights: string[];
}

export interface FloorPlan {
  key: FloorKey;
  levelCode: string;
  label: string;
  title: string;
  categoryKey: Exclude<CategoryKey, 'all'>;
  subtitle: string;
  accentHex: string;
  description: string;
  timingsNote: string;
  zones: FloorZone[];
}

export const BUSINESS_INFO = {
  name: 'M Store Fashion Mall',
  shortName: 'M Store',
  tagline: 'Family Apparel, Silks & Everyday Elegance',
  building: 'Building No.: 3-718',
  street: 'Nagiri Street, Revenue Ward No 3',
  city: 'Srikalahasti, Tirupati',
  statePin: 'Andhra Pradesh - 517644',
  fullAddress:
    'Building No.: 3-718, Nagiri Street, Revenue Ward No 3, Srikalahasti, Tirupati, Andhra Pradesh - 517644',
  phoneDisplay: '+91 90685 68517',
  phoneRaw: '9068568517',
  phoneTel: 'tel:+919068568517',
  whatsappUrl:
    'https://wa.me/919068568517?text=Hello%20M%20Store%20Fashion%20Mall%2C%20I%20would%20like%20to%20inquire%20about%20your%20in-store%20collections.',
  gbpUrl: 'https://share.google/FbDClVTZXpDOLf3D5',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=M+Store+Fashion+Mall+3-718+Nagiri+Street+Srikalahasti+Andhra+Pradesh+517644',
  hours: 'Open Daily · 9:00 AM – 10:00 PM',
  hoursShort: '9:00 AM – 10:00 PM',
  rating: '4.6',
  heroImage: '/src/assets/images/hero_fashion_mall_campaign_1798371089787.jpg',
};

export const CATEGORIES: Array<{ key: CategoryKey; label: string }> = [
  { key: 'all', label: 'All Floors' },
  { key: 'sarees', label: 'Kanchipuram Silks' },
  { key: 'women', label: 'Womenswear' },
  { key: 'men', label: 'Menswear' },
  { key: 'kids', label: 'Kids Festive' },
];

export const FLOOR_PLANS: FloorPlan[] = [
  {
    key: 'ground',
    levelCode: 'G',
    label: 'Ground Floor',
    title: 'Kanchipuram Silks',
    categoryKey: 'sarees',
    subtitle: 'Bridal Sarees, Pure Zari & Temple Weaves',
    accentHex: '#6E1D2A',
    description:
      'Step directly off Nagiri Street into our sunlit Silk Gallery featuring hand-selected Kanchipuram pure mulberry sarees, Uppada weaves, Banarasi organzas, and bridal consultation seating.',
    timingsNote: 'Natural-light saree viewing counters open 9:00 AM – 10:00 PM',
    zones: [
      {
        id: 'g-kanchi',
        name: 'Kanchipuram Pure Zari Pavilion',
        shortLabel: 'Kanchipuram Zari',
        kind: 'department',
        x: 24,
        y: 26,
        w: 224,
        h: 120,
        summary:
          'Signature heavy and lightweight Kanchipuram silk sarees with traditional temple borders, peacock motifs, and pure zari checks.',
        highlights: ['Bridal muhurtham drapes', 'Classic maroon & gold edits', 'Silk mark quality assurance'],
      },
      {
        id: 'g-bridal',
        name: 'Bridal Trousseau & Lounge',
        shortLabel: 'Bridal Lounge',
        kind: 'department',
        x: 262,
        y: 26,
        w: 194,
        h: 120,
        summary:
          'Spacious cushioned family seating where our silk specialists help coordinate wedding sarees for the bride and relatives together.',
        highlights: ['Dedicated wedding stylist', 'Daylight drape mirror wall', 'Custom saree fall & pico guidance'],
      },
      {
        id: 'g-banarasi',
        name: 'Uppada, Banarasi & Soft Silks',
        shortLabel: 'Soft & Banarasi',
        kind: 'department',
        x: 24,
        y: 162,
        w: 184,
        h: 108,
        summary:
          'Featherlight organza, pastel Banarasi weaves, and breathable soft silk sarees curated for daytime receptions and festivals.',
        highlights: ['Pastel organza collection', 'Daily gifting silk sarees', 'Lightweight reception drapes'],
      },
      {
        id: 'g-blouse',
        name: 'Blouse Matching & Fabrics',
        shortLabel: 'Blouse Matching',
        kind: 'department',
        x: 222,
        y: 162,
        w: 132,
        h: 108,
        summary:
          'Raw silk, brocade, and embroidered blouse materials matched directly to your selected saree border.',
        highlights: ['Color-matched borders', 'Maggam & brocade yardage', 'Matching falls & linings'],
      },
      {
        id: 'g-reception',
        name: 'Reception & Billing Desk',
        shortLabel: 'Reception / Billing',
        kind: 'service',
        x: 368,
        y: 162,
        w: 88,
        h: 108,
        summary:
          'Central welcome counter, quick GST billing, gift packaging, and UPI/Card acceptance.',
        highlights: ['Complimentary gift boxes', 'UPI, Card & Cash accepted'],
      },
      {
        id: 'g-lift',
        name: 'Elevator & Stairwell',
        shortLabel: 'Lift / Stairs',
        kind: 'amenity',
        x: 472,
        y: 26,
        w: 104,
        h: 244,
        summary:
          'Easy vertical access connecting all four floors—Ground through 3rd Floor Kids Festive—with spacious elevator cabin for families.',
        highlights: ['Wheelchair-friendly lift', 'Wide family staircase', 'Floor directory signboard'],
      },
      {
        id: 'g-entry',
        name: 'Nagiri Street Main Entrance',
        shortLabel: 'Main Entrance · Nagiri Street',
        kind: 'entry',
        x: 160,
        y: 286,
        w: 240,
        h: 34,
        summary:
          'Direct street-level entrance at Building No. 3-718, Nagiri Street, Revenue Ward No. 3, Srikalahasti.',
        highlights: ['Two-wheeler parking outside', 'Easy access from main road'],
      },
    ],
  },
  {
    key: 'first',
    levelCode: '1F',
    label: '1st Floor',
    title: 'Womenswear',
    categoryKey: 'women',
    subtitle: 'Designer Kurtis, Chanderi Sets & Lehengas',
    accentHex: '#155443',
    description:
      'A serene, brightly lit floor dedicated to contemporary and traditional womenswear—from daily combed mulmul kurtis to embroidered Chanderi festive sets and celebration lehengas.',
    timingsNote: 'Spacious private trial suites & basic alteration support on floor',
    zones: [
      {
        id: 'f1-festive',
        name: 'Chanderi & Festive Kurta Studio',
        shortLabel: 'Festive Kurta Sets',
        kind: 'department',
        x: 24,
        y: 26,
        w: 224,
        h: 120,
        summary:
          'Three-piece embroidered kurta sets, silk-blend anarkalis, and zari-bordered dupattas curated for family functions.',
        highlights: ['Sizes XS through XXL', 'Breathable cotton-lined silhouettes', 'Matching dupattas included'],
      },
      {
        id: 'f1-lehenga',
        name: 'Half-Sarees & Lehenga Gallery',
        shortLabel: 'Lehengas & Half-Sarees',
        kind: 'department',
        x: 262,
        y: 26,
        w: 194,
        h: 120,
        summary:
          'Traditional South Indian half-saree sets, flowing georgette gowns, and festive ghagras for weddings and engagements.',
        highlights: ['Classic & contemporary styles', 'Full-length mirror bay', 'Family pairing options'],
      },
      {
        id: 'f1-daily',
        name: 'Everyday Cotton & Office Kurtis',
        shortLabel: 'Daily Cotton Kurtis',
        kind: 'department',
        x: 24,
        y: 162,
        w: 170,
        h: 108,
        summary:
          'Soft handblock mulmul kurtas, straight tunics, and mix-and-match leggings and palazzos built for coastal summers.',
        highlights: ['100% breathable cotton', 'Functional pocket styles', 'Fresh seasonal prints'],
      },
      {
        id: 'f1-western',
        name: 'Fusion & Western Apparel',
        shortLabel: 'Fusion & Western',
        kind: 'department',
        x: 208,
        y: 162,
        w: 146,
        h: 108,
        summary:
          'Modern tops, tailored trousers, co-ord sets, and smart casual dresses for college and weekend outings.',
        highlights: ['Smart co-ord sets', 'Comfortable stretch denims', 'Minimalist everyday staples'],
      },
      {
        id: 'f1-trials',
        name: 'Private Trial Suites',
        shortLabel: 'Trial Suites',
        kind: 'service',
        x: 368,
        y: 162,
        w: 88,
        h: 108,
        summary:
          'Well-lit fitting rooms with attentive female sales assistance and quick length-check pinning.',
        highlights: ['4 spacious cabins', 'Natural-tone lighting'],
      },
      {
        id: 'f1-lift',
        name: 'Elevator & Stairwell',
        shortLabel: 'Lift / Stairs',
        kind: 'amenity',
        x: 472,
        y: 26,
        w: 104,
        h: 244,
        summary:
          'Quick lift and staircase access down to Ground Floor Silk Gallery or up to 2nd Floor Menswear.',
        highlights: ['Clear floor signage', 'Direct lounge seating nearby'],
      },
      {
        id: 'f1-note',
        name: 'Alteration & Exchange Assistance Desk',
        shortLabel: 'Alteration & Assistance',
        kind: 'entry',
        x: 140,
        y: 286,
        w: 280,
        h: 34,
        summary:
          'In-store size exchange support within 7 days and sleeve/hem alteration tagging for womenswear.',
        highlights: ['Same-day basic pinning', 'Dedicated floor supervisor'],
      },
    ],
  },
  {
    key: 'second',
    levelCode: '2F',
    label: '2nd Floor',
    title: 'Menswear',
    categoryKey: 'men',
    subtitle: 'Pure Linen, Formals, Denim & Ceremonial Kurtas',
    accentHex: '#2B4257',
    description:
      'Designed with crisp tailoring lines, the 2nd Floor brings together everyday executive formals, breathable European-weave linen shirts, stretch denim, and festive raw silk kurtas.',
    timingsNote: 'Tailored fit trial rooms & trouser hemming guidance available',
    zones: [
      {
        id: 'f2-linen',
        name: 'Executive Formals & Pure Linen',
        shortLabel: 'Formals & Linen',
        kind: 'department',
        x: 24,
        y: 26,
        w: 224,
        h: 120,
        summary:
          'Crisp cotton and pure linen dress shirts alongside pleated and slim-fit office trousers tailored for humid weather.',
        highlights: ['Sizes 38 (S) to 46 (XXL)', 'Breathable linen whites & pastels', 'Wrinkle-resistant office blends'],
      },
      {
        id: 'f2-ethnic',
        name: 'Ceremonial Kurtas & Ethnic Wear',
        shortLabel: 'Kurtas & Ethnic',
        kind: 'department',
        x: 262,
        y: 26,
        w: 194,
        h: 120,
        summary:
          'Slub raw silk kurtas, Nehru jackets, wedding sherwanis, and South Indian dhoti sets for festive occasions.',
        highlights: ['Mandarin-collar embroidery', 'Coordinated waistcoat sets', 'Pure silk & cotton dhotis'],
      },
      {
        id: 'f2-denim',
        name: 'Denim Bar & Casual Shirts',
        shortLabel: 'Denim & Casuals',
        kind: 'department',
        x: 24,
        y: 162,
        w: 194,
        h: 108,
        summary:
          'Dark indigo stretch jeans, chino trousers, checked overshirts, and combed-cotton polos for weekend comfort.',
        highlights: ['Waists 30 to 38 in stock', 'Tapered & straight cuts', 'Breathable knit polos'],
      },
      {
        id: 'f2-blazers',
        name: 'Blazers & Accessories',
        shortLabel: 'Blazers & Belts',
        kind: 'department',
        x: 232,
        y: 162,
        w: 122,
        h: 108,
        summary:
          'Structured evening blazers paired with leather-finish belts, pocket squares, and essential everyday innerwear.',
        highlights: ['Reception blazers', 'Matching formal belts'],
      },
      {
        id: 'f2-trials',
        name: 'Menswear Fitting Rooms',
        shortLabel: 'Fitting Rooms',
        kind: 'service',
        x: 368,
        y: 162,
        w: 88,
        h: 108,
        summary:
          'Spacious dressing rooms with triple-angle mirrors and immediate waist/length marking.',
        highlights: ['Express fit check', 'Trouser length pinning'],
      },
      {
        id: 'f2-lift',
        name: 'Elevator & Stairwell',
        shortLabel: 'Lift / Stairs',
        kind: 'amenity',
        x: 472,
        y: 26,
        w: 104,
        h: 244,
        summary:
          'Step up one level to Kids Festive or head down to Womenswear and the Ground Floor Silk Gallery.',
        highlights: ['Direct vertical access', 'Seating bench by lobby'],
      },
      {
        id: 'f2-note',
        name: 'Men’s Grooming & Suit Consultation Corner',
        shortLabel: 'Styling & Fit Support',
        kind: 'entry',
        x: 150,
        y: 286,
        w: 260,
        h: 34,
        summary:
          'Ask our menswear specialists to coordinate family wedding colors with Ground Floor sarees.',
        highlights: ['Groom & groomsmen pairing', 'Quick alteration tag'],
      },
    ],
  },
  {
    key: 'third',
    levelCode: '3F',
    label: '3rd Floor',
    title: 'Kids Festive',
    categoryKey: 'kids',
    subtitle: 'Pattu Pavadais, Kurta Sets & Infant Essentials',
    accentHex: '#9C6B28',
    description:
      'A cheerful, family-friendly top floor dedicated exclusively to newborns, toddlers, and growing kids—prioritizing zero-itch cotton linings and joyful South Indian festive silhouettes.',
    timingsNote: 'Comfortable parent seating & stroller-friendly wide aisles',
    zones: [
      {
        id: 'f3-pavadai',
        name: 'Traditional Pattu Pavadai Corner',
        shortLabel: 'Pattu Pavadai',
        kind: 'department',
        x: 24,
        y: 26,
        w: 214,
        h: 120,
        summary:
          'Heirloom-inspired silk pattu pavadais scaled comfortably for infants through 12 years with soft cotton inner lining.',
        highlights: ['Ages 1 to 12 years', 'Concealed easy side zips', 'Classic temple zari borders'],
      },
      {
        id: 'f3-boys',
        name: 'Boys Festive Kurta & Suit Sets',
        shortLabel: 'Boys Kurta Sets',
        kind: 'department',
        x: 252,
        y: 26,
        w: 204,
        h: 120,
        summary:
          'Saffron-gold silk kurtas, waistcoat pajama sets, and smart crisp shirts crafted for easy all-day movement.',
        highlights: ['Soft silk-cotton blends', 'Elasticated comfy bottoms', 'Matching family wedding tones'],
      },
      {
        id: 'f3-frocks',
        name: 'Girls Birthday Frocks & Gowns',
        shortLabel: 'Girls Party Frocks',
        kind: 'department',
        x: 24,
        y: 162,
        w: 184,
        h: 108,
        summary:
          'Airy embroidered occasion frocks, rose-gold net gowns, and pastel festive dresses ideal for birthdays and family dinners.',
        highlights: ['Skin-safe soft linings', 'Delicate pastel palette', 'Sizes 1 to 14 years'],
      },
      {
        id: 'f3-infant',
        name: 'Infant & Everyday Playwear',
        shortLabel: 'Infants & Playwear',
        kind: 'department',
        x: 222,
        y: 162,
        w: 132,
        h: 108,
        summary:
          'Combed-cotton tees, shorts, cozy rompers, and soft daily-wear sets built for gentle skin and active play.',
        highlights: ['0–24 month essentials', 'Tag-free soft cotton'],
      },
      {
        id: 'f3-seating',
        name: 'Parent Lounge & Kids Trial',
        shortLabel: 'Parent Lounge',
        kind: 'service',
        x: 368,
        y: 162,
        w: 88,
        h: 108,
        summary:
          'Comfortable cushioned seating for parents and grandparents alongside easy-access kid-friendly fitting areas.',
        highlights: ['Stroller parking', 'Drinking water station'],
      },
      {
        id: 'f3-lift',
        name: 'Elevator & Stairwell',
        shortLabel: 'Lift / Stairs',
        kind: 'amenity',
        x: 472,
        y: 26,
        w: 104,
        h: 244,
        summary:
          'Stroller-friendly elevator service directly from the Ground Floor entrance up to Kids Festive.',
        highlights: ['Wide automatic doors', 'Safety-railed staircase'],
      },
      {
        id: 'f3-note',
        name: 'Kids Gift Wrap & Family Exchange Counter',
        shortLabel: 'Family Checkout & Gift Wrap',
        kind: 'entry',
        x: 150,
        y: 286,
        w: 260,
        h: 34,
        summary:
          'Complete your family shopping trip with birthday gift wrapping and hassle-free size guidance.',
        highlights: ['Birthday gift presentation', 'Zero-itch cotton guarantee'],
      },
    ],
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'kanchi-maroon-zari',
    name: 'Kanchipuram Pure Zari Silk Saree',
    category: 'sarees',
    categoryLabel: 'Kanchipuram Silks',
    floorKey: 'ground',
    departmentFloor: 'Ground Floor · Kanchipuram Silks',
    fabric: 'Pure Mulberry Silk with Antique Gold Zari',
    occasion: 'Weddings & Temple Celebrations',
    description:
      'Hand-selected for its lustrous deep burgundy drape and traditional temple-border peacock motifs woven in antique gold zari. Shown with matching silk blouse material in our sunlit Ground Floor gallery.',
    care: 'Dry clean only. Store folded inside a breathable muslin bag.',
    sizesAvailable: ['Free Size (6.2m incl. blouse)'],
    colors: [
      { name: 'Royal Burgundy', hex: '#5D1B28', accentHex: '#C29A49' },
      { name: 'Peacock Green', hex: '#144D43', accentHex: '#C9A255' },
      { name: 'Temple Maroon', hex: '#7A2024', accentHex: '#D1AA60' },
    ],
    featuredNote: 'Signature Weave',
    image: '/src/assets/images/product_silk_saree_maroon_1798371092031.jpg',
    imageAlt: 'Deep burgundy Kanchipuram silk saree with antique gold zari border draped on a stone pedestal',
  },
  {
    id: 'chanderi-emerald-kurta-set',
    name: 'Emerald Chanderi Festive Kurta Set',
    category: 'women',
    categoryLabel: 'Womenswear',
    floorKey: 'first',
    departmentFloor: '1st Floor · Womenswear',
    fabric: 'Chanderi Silk Blend with Cotton Lining',
    occasion: 'Festive Evenings & Family Functions',
    description:
      'Refined straight-cut kurta finished with delicate tonal and antique-gold neckline embroidery, paired with tapered trousers and a matching zari-edged Chanderi dupatta.',
    care: 'Gentle dry clean recommended. Iron inside out on low heat.',
    sizesAvailable: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Emerald Forest', hex: '#0E5D47', accentHex: '#CCA75E' },
      { name: 'Deep Wine', hex: '#632234', accentHex: '#D4B06A' },
    ],
    featuredNote: 'Seasonal Highlight',
    image: '/src/assets/images/product_women_anarkali_emerald_1798371092220.jpg',
    imageAlt: 'Emerald green Chanderi silk embroidered festive kurta and matching dupatta',
  },
  {
    id: 'tailored-ivory-linen-shirt',
    name: 'Signature Pure Linen Shirt & Trouser Edit',
    category: 'men',
    categoryLabel: 'Menswear',
    floorKey: 'second',
    departmentFloor: '2nd Floor · Menswear',
    fabric: '100% Breathable European-Weave Linen',
    occasion: 'Executive Formal & Coastal Casual',
    description:
      'Tailored for Tirupati’s warm climate, this crisp ivory linen shirt pairs cleanly with pleated charcoal trousers for effortless movement from work hours to evening gatherings.',
    care: 'Machine wash cold on gentle cycle. Steam dry while slightly damp.',
    sizesAvailable: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)', '46 (XXL)'],
    colors: [
      { name: 'Chalk Ivory', hex: '#EFECE3' },
      { name: 'Slate Mist', hex: '#8A96A3' },
      { name: 'Sandstone', hex: '#C7B8A1' },
    ],
    featuredNote: 'In-Store Favorite',
    image: '/src/assets/images/product_men_linen_shirt_1798371092740.jpg',
    imageAlt: 'Crisp ivory pure linen button-down shirt folded beside charcoal pleated trousers',
  },
  {
    id: 'slate-raw-silk-kurta',
    name: 'Slate Raw Silk Ceremonial Kurta',
    category: 'men',
    categoryLabel: 'Menswear',
    floorKey: 'second',
    departmentFloor: '2nd Floor · Menswear',
    fabric: 'Slub Raw Silk with Soft Cotton Inner',
    occasion: 'Weddings, Festivals & Reception Wear',
    description:
      'Structured mandarin-collar kurta highlighted by subtle tonal placket embroidery. Breathable natural weave tailored for all-day comfort alongside cream or ivory churidars.',
    care: 'Dry clean only. Avoid direct perfume spray on embroidery.',
    sizesAvailable: ['38 (S)', '40 (M)', '42 (L)', '44 (XL)'],
    colors: [
      { name: 'Slate Blue', hex: '#526573' },
      { name: 'Warm Charcoal', hex: '#3A3A3E' },
      { name: 'Muted Ivory', hex: '#E5DEC9' },
    ],
    featuredNote: 'Festive Edit',
    image: '/src/assets/images/product_men_festive_kurta_1798371091704.jpg',
    imageAlt: 'Muted slate-blue raw silk festive kurta with minimal tonal collar embroidery on a wooden hanger',
  },
  {
    id: 'kids-festive-duo-set',
    name: 'Kids Celebration Kurta & Embroidered Frock',
    category: 'kids',
    categoryLabel: 'Kids Festive',
    floorKey: 'third',
    departmentFloor: '3rd Floor · Kids Festive',
    fabric: 'Soft Silk-Cotton Blend (Skin-Friendly Lining)',
    occasion: 'Birthdays, Festivals & Family Weddings',
    description:
      'Crafted with zero-itch cotton lining for active little ones. Explore matching saffron-gold silk kurtas and ivory rose-gold embroidered occasion frocks on our 3rd Floor.',
    care: 'Gentle hand wash in cold water or mild dry clean.',
    sizesAvailable: ['2–3 Yrs', '4–5 Yrs', '6–7 Yrs', '8–9 Yrs', '10–11 Yrs'],
    colors: [
      { name: 'Saffron Kurta Set', hex: '#D4A15C', accentHex: '#F3EDE0' },
      { name: 'Ivory Rose Frock', hex: '#EDE3DA', accentHex: '#B68077' },
    ],
    featuredNote: 'Family Favorite',
    image: '/src/assets/images/product_kids_festive_set_1798371093042.jpg',
    imageAlt: 'Kids saffron-gold silk kurta pajama alongside an ivory rose-gold embroidered festive frock',
  },
  {
    id: 'banarasi-organza-drape',
    name: 'Pastel Banarasi Organza Weave Saree',
    category: 'sarees',
    categoryLabel: 'Kanchipuram Silks',
    floorKey: 'ground',
    departmentFloor: 'Ground Floor · Kanchipuram Silks',
    fabric: 'Featherlight Silk Organza with Floral Zari',
    occasion: 'Daytime Weddings & Receptions',
    description:
      'Airy, structured silhouette adorned with understated floral butis across the body and a scalloped gold zari pallu, curated in our Soft & Banarasi gallery section.',
    care: 'Dry clean only. Fold along the weave lines.',
    sizesAvailable: ['Free Size (6.2m incl. blouse)'],
    colors: [
      { name: 'Blush Rose', hex: '#D9B5B0', accentHex: '#A68344' },
      { name: 'Pistachio Sage', hex: '#AFC0AA', accentHex: '#A68344' },
      { name: 'Champagne Gold', hex: '#DFCFAF', accentHex: '#8E6D32' },
    ],
    weaveVariant: 'banarasi',
  },
  {
    id: 'women-daily-cotton-kurti',
    name: 'Handblock Mulmul Everyday Kurta',
    category: 'women',
    categoryLabel: 'Womenswear',
    floorKey: 'first',
    departmentFloor: '1st Floor · Womenswear',
    fabric: '100% Combed Mulmul Cotton',
    occasion: 'Daily Wear, College & Office',
    description:
      'Feather-soft breathable cotton kurta featuring classic botanical motifs, deep side pockets, and crisp three-quarter sleeves engineered for everyday Andhra summers.',
    care: 'Wash separately in cold water with mild detergent.',
    sizesAvailable: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Indigo Print', hex: '#2F466B', accentHex: '#E9ECEF' },
      { name: 'Terracotta Clay', hex: '#9A4F41', accentHex: '#F3EAE4' },
      { name: 'Olive Leaf', hex: '#546148', accentHex: '#ECEFE6' },
    ],
    weaveVariant: 'oxford',
  },
  {
    id: 'men-indigo-selvedge-denim',
    name: 'Deep Indigo Stretch Tapered Jeans',
    category: 'men',
    categoryLabel: 'Menswear',
    floorKey: 'second',
    departmentFloor: '2nd Floor · Menswear',
    fabric: '98% Cotton Twill · 2% Comfort Elastane',
    occasion: 'Smart Casual & Weekend Travel',
    description:
      'Clean mid-rise tapered denim rinsed to a rich dark indigo finish with subtle tonal stitching and durable everyday construction.',
    care: 'Turn inside out before machine washing cold.',
    sizesAvailable: ['30', '32', '34', '36', '38'],
    colors: [
      { name: 'Dark Indigo', hex: '#25324A', accentHex: '#927B58' },
      { name: 'Graphite Black', hex: '#2B2B30', accentHex: '#686870' },
      { name: 'Washed Slate', hex: '#5C6C7D', accentHex: '#A7B1BC' },
    ],
    weaveVariant: 'denim',
  },
  {
    id: 'kids-pattu-pavadai-set',
    name: 'Traditional Pattu Pavadai Festive Set',
    category: 'kids',
    categoryLabel: 'Kids Festive',
    floorKey: 'third',
    departmentFloor: '3rd Floor · Kids Festive',
    fabric: 'Pure Art Silk with Soft Cotton Lining',
    occasion: 'Festivals, Naming Ceremonies & Pujas',
    description:
      'Vibrant South Indian heirloom silhouette scaled comfortably for children, finished with a wide gold border and concealed side zip for effortless dressing.',
    care: 'Dry clean recommended to preserve zari brilliance.',
    sizesAvailable: ['1–2 Yrs', '3–4 Yrs', '5–6 Yrs', '7–8 Yrs'],
    colors: [
      { name: 'Rani Pink & Gold', hex: '#A42B52', accentHex: '#CFA34B' },
      { name: 'Peacock Blue & Gold', hex: '#1F5673', accentHex: '#CFA34B' },
      { name: 'Temple Green & Gold', hex: '#2A623D', accentHex: '#CFA34B' },
    ],
    weaveVariant: 'pavadai',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Lakshmi Narayanan',
    location: 'Srikalahasti',
    category: 'Ground Floor · Silks',
    quote:
      'We shopped for all four wedding sarees at M Store on Nagiri Street. Their staff patiently showed every color under natural light and the zari quality matched stores twice the price.',
  },
  {
    name: 'Praveen Kumar Reddy',
    location: 'Tirupati',
    category: '2nd Floor · Menswear',
    quote:
      'Having men’s formals, linen shirts, and kids festive outfits under one roof saves our family an entire weekend trip. Clean fitting rooms and genuine billing.',
  },
  {
    name: 'Swathi Deshpande',
    location: 'Renigunta',
    category: '1st & 3rd Floor',
    quote:
      'Always our first stop before Sankranti and Deepavali. The Chanderi kurta sets wash beautifully and my daughter’s pattu pavadai had the softest cotton lining.',
  },
];
