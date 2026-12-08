import type {
  BankPaymentAccount,
  CustomerMarket,
  DealCampaign,
  DeliveryCity,
  DeliverySlot,
  Product,
} from '../types/store.ts';

export const STORE_NAME = 'Pak Flowers';
export const STORE_CONTACT_EMAIL = 'tarryq@gmail.com';
export const WHATSAPP_DISPLAY_NUMBER = '+92 300 9650835';
export const WHATSAPP_INTL_NUMBER = '923009650835';

export interface SeasonalDealConfig {
  campaign: DealCampaign;
  campaignLabel: string;
  market: CustomerMarket;
  badge: string;
  title: string;
  code: string;
  discountRate: number;
  discountLabel: string;
  summary: string;
  perks: string[];
}

export const CAMPAIGN_DEALS: Record<DealCampaign, Record<CustomerMarket, SeasonalDealConfig>> = {
  christmas: {
    domestic: {
      campaign: 'christmas',
      campaignLabel: '1. Christmas Deal',
      market: 'domestic',
      badge: 'Christmas Domestic Deal',
      title: 'Christmas Deal — Domestic Pakistan Celebration',
      code: 'XMAS15',
      discountRate: 0.15,
      discountLabel: '15% OFF',
      summary:
        '15% Christmas savings on crimson winter roses, festive pine hampers, Premium Single-Layer Cakes, and Ferrero gift boxes delivered city-wide across Pakistan.',
      perks: [
        '15% Christmas Deal discount applied automatically at checkout',
        'Free same-day & midnight delivery on orders Rs. 11,000+',
        'Complimentary gold-sealed Christmas greeting card included',
      ],
    },
    international: {
      campaign: 'christmas',
      campaignLabel: '1. Christmas Deal',
      market: 'international',
      badge: 'Christmas International Deal',
      title: 'Christmas Deal — Overseas & Global Gifting',
      code: 'XMAS20',
      discountRate: 0.2,
      discountLabel: '20% OFF',
      summary:
        '20% Christmas privilege for overseas Pakistanis & international customers sending festive hampers, single-layer cakes, and bouquets home or to global partner hubs.',
      perks: [
        '20% international Christmas discount applied automatically',
        'Multi-currency reference in USD, GBP, and AED alongside PKR',
        'WhatsApp parcel photo confirmation before city dispatch',
      ],
    },
  },
  new_year: {
    domestic: {
      campaign: 'new_year',
      campaignLabel: '2. New Year Deal',
      market: 'domestic',
      badge: 'New Year Domestic Deal',
      title: 'Happy New Year Deal — Domestic Celebration',
      code: 'NEWYEAR16',
      discountRate: 0.16,
      discountLabel: '16% OFF',
      summary:
        '16% Happy New Year savings across midnight hatboxes, single-layer celebration cakes, Ferrero towers, and orchard baskets across Pakistan.',
      perks: [
        '16% New Year Deal discount applied automatically at checkout',
        'Priority Midnight Surprise (11:45 PM – 12:15 AM) New Year delivery',
        'Complimentary embossed Happy New Year greeting card',
      ],
    },
    international: {
      campaign: 'new_year',
      campaignLabel: '2. New Year Deal',
      market: 'international',
      badge: 'New Year International Deal',
      title: 'Happy New Year Deal — Overseas & Global Gifting',
      code: 'NEWYEAR22',
      discountRate: 0.22,
      discountLabel: '22% OFF',
      summary:
        '22% New Year privilege for international & overseas customers celebrating across Dubai, London, Riyadh, Toronto, New York, and Pakistan.',
      perks: [
        '22% international New Year discount applied automatically',
        'International Visa/Mastercard, IBFT & WhatsApp photo proof',
        'Live multi-currency reference in USD, GBP, and AED',
      ],
    },
  },
  valentine: {
    domestic: {
      campaign: 'valentine',
      campaignLabel: "3. Valentine's Day Deal",
      market: 'domestic',
      badge: "Valentine's Domestic Deal",
      title: "Valentine's Day Deal — Romantic Pakistan Celebration",
      code: 'VALENTINE18',
      discountRate: 0.18,
      discountLabel: '18% OFF',
      summary:
        "18% Valentine's Day savings on crimson velvet rose boxes, single-layer fudge cake with roses, and Ferrero & Dairy Milk hampers delivered across Pakistan.",
      perks: [
        "18% instant Valentine's Day discount applied at checkout",
        'Complimentary wax & gold-sealed romantic greeting card',
        'Priority Midnight Surprise & Same-Day delivery in your city',
      ],
    },
    international: {
      campaign: 'valentine',
      campaignLabel: "3. Valentine's Day Deal",
      market: 'international',
      badge: "Valentine's International Deal",
      title: "Valentine's Day Deal — Overseas & Global Love Gifting",
      code: 'VALENTINE25',
      discountRate: 0.25,
      discountLabel: '25% OFF',
      summary:
        "25% Valentine's Day privilege for overseas Pakistanis & international customers sending romantic bouquets, single-layer cakes, and Ferrero chocolates.",
      perks: [
        "25% international Valentine's discount applied automatically",
        'Live multi-currency reference in USD, GBP, and AED',
        'WhatsApp bouquet & hamper photo confirmation before dispatch',
      ],
    },
  },
};

export const SEASONAL_DEALS = CAMPAIGN_DEALS.christmas;

export function getActiveDeal(
  campaign: DealCampaign,
  market: CustomerMarket
): SeasonalDealConfig {
  return CAMPAIGN_DEALS[campaign][market];
}

export const INTERNATIONAL_SENDER_COUNTRIES = [
  'United Kingdom',
  'United States',
  'United Arab Emirates',
  'Saudi Arabia',
  'Canada',
  'Australia',
  'European Union',
  'Other International',
];

export const DELIVERY_CITIES: {
  city: DeliveryCity;
  cutoff: string;
  hub: string;
  scope: 'domestic' | 'international';
}[] = [
  { city: 'Faisalabad', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 8:00 PM PKT', hub: 'Faisalabad Flagship Studio', scope: 'domestic' },
  { city: 'Lahore', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 8:00 PM PKT', hub: 'Lahore City Studio', scope: 'domestic' },
  { city: 'Karachi', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 8:00 PM PKT', hub: 'Karachi City Studio', scope: 'domestic' },
  { city: 'Islamabad', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 7:30 PM PKT', hub: 'Islamabad City Studio', scope: 'domestic' },
  { city: 'Rawalpindi', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 7:30 PM PKT', hub: 'Rawalpindi City Studio', scope: 'domestic' },
  { city: 'Multan', cutoff: 'Same-day cutoff 2:00 PM PKT · Midnight 7:00 PM PKT', hub: 'Multan City Studio', scope: 'domestic' },
  { city: 'Peshawar', cutoff: 'Same-day cutoff 1:30 PM PKT · Midnight 6:30 PM PKT', hub: 'Peshawar City Studio', scope: 'domestic' },
  { city: 'Dubai', cutoff: 'International Partner · 24–48 hr Dispatch', hub: 'Dubai Partner Desk', scope: 'international' },
  { city: 'London', cutoff: 'International Partner · 24–48 hr Dispatch', hub: 'London Partner Desk', scope: 'international' },
  { city: 'Riyadh', cutoff: 'International Partner · 24–48 hr Dispatch', hub: 'Riyadh Partner Desk', scope: 'international' },
  { city: 'Toronto', cutoff: 'International Partner · 24–48 hr Dispatch', hub: 'Toronto Partner Desk', scope: 'international' },
  { city: 'New York', cutoff: 'International Partner · 24–48 hr Dispatch', hub: 'New York Partner Desk', scope: 'international' },
];

export const DELIVERY_SLOTS: DeliverySlot[] = [
  'Same-Day Express (3-4 hrs)',
  'Midnight Surprise (11:45 PM - 12:15 AM)',
  'Scheduled Morning (10 AM - 1 PM)',
  'Scheduled Evening (5 PM - 8 PM)',
];

export const BANK_PAYMENT_ACCOUNTS: BankPaymentAccount[] = [
  {
    id: 'Askari Bank',
    name: 'Askari Bank Limited',
    channelType: 'Direct Bank IBFT',
    accountTitle: 'SHAHZADA TARIQ HUSSAIN',
    accountNumber: '00501000001130',
    iban: 'PK61ASCM0000501000001130',
    helperText: 'Direct PKR IBFT / bank transfer. Share payment slip on WhatsApp +92 300 9650835.',
  },
  {
    id: 'Meezan Bank',
    name: 'Meezan Bank Limited',
    channelType: 'Direct Bank IBFT',
    accountTitle: 'SHAHZADA TARIQ HUSSAIN',
    accountNumber: '04110103855492',
    iban: 'PK08MEZN0004110103855492',
    branch: 'JHANG RD BR-FAISALABAD',
    helperText: 'Islamic banking PKR account. Send transfer screenshot on WhatsApp +92 300 9650835.',
  },
  {
    id: 'Meezan Bank (USD)',
    name: 'Meezan Bank Dollar Account',
    channelType: 'USD Dollar Account',
    accountTitle: 'SHAHZADA TARIQ HUSSAIN',
    accountNumber: '04110103803478',
    iban: 'PK20MEZN0004110103803478',
    branch: 'JHANG RD BR-FAISALABAD',
    helperText: 'USD remittance account for UK, US, UAE, Saudi & international customers.',
  },
  {
    id: 'JazzCash',
    name: 'JazzCash',
    channelType: 'Mobile Wallet',
    accountTitle: 'SHAHZADA TARIQ HUSSAIN',
    accountNumber: '03009650835',
    helperText: 'Instant mobile wallet transfer (+92 300 9650835). Share screenshot after sending.',
  },
];

export const FREE_DELIVERY_THRESHOLD_PKR = 11000;
export const STANDARD_DELIVERY_FEE_PKR = 450;

export const HERO_IMAGE_PATH = '/src/assets/images/hero_floral_gifting_1796648507490.webp';

export const MIN_CAKE_ONLY_PKR = 15000;
export const MIN_CAKE_WITH_FLOWERS_PKR = 18000;

export const CATALOG_PRODUCTS: Product[] = [
  // === PREMIUM SINGLE-LAYER CAKES (Cake Only min Rs. 15,000 · With Flowers min Rs. 18,000) ===
  {
    id: 'ck-single-chocolate-fudge',
    slug: 'simple-single-layer-belgian-fudge-cake',
    name: 'Simple Single-Layer Belgian Chocolate Fudge Cake',
    department: 'cakes',
    category: 'Single-Layer Cakes · Cake Only',
    occasions: ['Birthday', 'Christmas', 'New Year', "Valentine's Day", 'Best Sellers', 'Congratulations'],
    pricePkr: 15000,
    unitLabel: 'Single Layer · 2 lb (Cake Only)',
    originNote: 'Premium Cake Quality: Simple single-layer moist dark chocolate fudge cake glazed in silky ganache',
    description:
      'Baked fresh to order in our chilled studio patisserie using Premium Cake Quality couverture chocolate: a clean, simple single-layer round sponge smoothly finished in glossy Belgian fudge ganache and dark chocolate curls. Minimum cake-only price Rs. 15,000.',
    image: '/src/assets/images/cake_single_chocolate_fudge_1796728672729.webp',
    tag: 'Premium Cake Quality',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Single Layer 2 lb', spec: 'Simple Single Layer · Cake Only', priceDelta: 0 },
      { id: 'dlx', label: 'Single Layer 3 lb', spec: 'Simple Single Layer · Family Size', priceDelta: 3000 },
    ],
  },
  {
    id: 'ck-single-pineapple-cream',
    slug: 'simple-single-layer-pineapple-vanilla-cream-cake',
    name: 'Simple Single-Layer Pineapple & Fresh Cream Cake',
    department: 'cakes',
    category: 'Single-Layer Cakes · Cake Only',
    occasions: ['Birthday', 'Christmas', 'New Year', 'Mother’s Day', 'Get Well Soon', 'Corporate & Family'],
    pricePkr: 15800,
    unitLabel: 'Single Layer · 2 lb (Cake Only)',
    originNote: 'Premium Cake Quality: Simple single-layer light vanilla sponge with whipped cream, pineapple & almonds',
    description:
      'A refined Pakistani classic crafted to Premium Cake Quality standards: a soft single-layer vanilla sponge frosted smoothly in fresh dairy whipped cream, ringed with toasted almond flakes and golden pineapple garnish.',
    image: '/src/assets/images/cake_single_pineapple_cream_1796728675913.webp',
    tag: 'Single-Layer Classic',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Single Layer 2 lb', spec: 'Simple Single Layer · Cake Only', priceDelta: 0 },
      { id: 'dlx', label: 'Single Layer 3 lb', spec: 'Simple Single Layer · Family Size', priceDelta: 3200 },
    ],
  },
  {
    id: 'ck-single-fudge-roses-combo',
    slug: 'single-layer-fudge-cake-and-crimson-roses-combo',
    name: 'Single-Layer Fudge Cake & 18 Red Roses Combo',
    department: 'cakes',
    category: 'Single-Layer Cake + Flowers',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Birthday', 'Best Sellers', 'Christmas', 'New Year'],
    pricePkr: 18000,
    unitLabel: 'Single-Layer Cake + 18 Red Roses',
    originNote: 'Premium Cake Quality: Simple single-layer dark chocolate fudge cake paired with 18 hand-tied red roses',
    description:
      'Our curated Cake & Flowers pairing starting at Rs. 18,000 minimum: a simple single-layer Belgian chocolate fudge cake topped with cocoa curls and fresh berries alongside 18 hand-tied crimson roses in matte black & gold wrap.',
    image: '/src/assets/images/cake_single_fudge_roses_combo_1796728674000.webp',
    tag: 'Cake + Flowers',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: '2 lb Single Cake + 18 Roses', spec: 'Single Layer + 18 Red Roses', priceDelta: 0 },
      { id: 'dlx', label: '3 lb Single Cake + 24 Roses', spec: 'Single Layer + 24 Red Roses', priceDelta: 4500 },
    ],
  },
  {
    id: 'ck-single-vanilla-roses-combo',
    slug: 'single-layer-vanilla-berry-cake-and-blush-roses-combo',
    name: 'Single-Layer Vanilla Berry Cake & Blush Roses',
    department: 'cakes',
    category: 'Single-Layer Cake + Flowers',
    occasions: ["Valentine's Day", 'Birthday', 'Mother’s Day', 'Love & Anniversary', 'Wedding & Nikah'],
    pricePkr: 19500,
    unitLabel: 'Single-Layer Cake + Blush Roses',
    originNote: 'Premium Cake Quality: Simple single-layer vanilla bean cream cake with berries & blush-ivory rose bouquet',
    description:
      'Clean, understated celebration gifting: a simple single-layer Madagascar vanilla cream cake crowned with seasonal berries alongside a hand-tied bouquet of blush pink and ivory roses wrapped in cream linen paper.',
    image: '/src/assets/images/cake_single_vanilla_roses_combo_1796728675451.webp',
    tag: 'Premium Cake Quality',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: '2 lb Single Cake + Bouquet', spec: 'Single Layer + 16 Roses', priceDelta: 0 },
      { id: 'dlx', label: '3 lb Single Cake + Grand Bouquet', spec: 'Single Layer + 24 Roses', priceDelta: 4800 },
    ],
  },

  // === FLOWER SHOP ===
  {
    id: 'fl-valentine-crimson-reserve',
    slug: 'valentine-velvet-crimson-rose-and-ferrero-keepsake',
    name: "Valentine's Velvet Rose & Ferrero Keepsake",
    department: 'flowers',
    category: "Valentine's Day",
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Luxury Gift Boxes', 'Best Sellers'],
    pricePkr: 21000,
    compareAtPkr: 15000,
    unitLabel: '24 Crimson Roses + Ferrero T16',
    originNote: 'Burgundy velvet keepsake chest with long-stemmed crimson roses & Ferrero Rocher T16 (available in Pakistan)',
    description:
      "Created for romantic gifting across Pakistan and overseas senders: 24 velvety crimson roses arranged inside a hinged burgundy velvet presentation chest alongside 16 golden Ferrero Rocher pralines and a wax-sealed cotton card.",
    image: '/src/assets/images/valentine_velvet_rose_chocolate_1796698486547.webp',
    tag: "Valentine's Special",
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Keepsake', spec: '24 Crimson Roses + Ferrero T16', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Romantic Suite', spec: '36 Crimson Roses + Ferrero T24', priceDelta: 6440 },
    ],
  },
  {
    id: 'fl-imperial-orchid-roses',
    slug: 'imperial-purple-orchid-and-ivory-rose-bouquet',
    name: 'Imperial Purple Orchid & Ivory Rose Bouquet',
    department: 'flowers',
    category: 'Orchid & Exotic Blooms',
    occasions: ["Valentine's Day", 'Birthday', 'Congratulations', 'Mother’s Day', 'Luxury Gift Boxes'],
    pricePkr: 22400,
    compareAtPkr: 16000,
    unitLabel: 'Phalaenopsis Orchids + 16 Roses',
    originNote: 'Cascading purple Phalaenopsis orchids & ivory roses in navy-champagne wrap',
    description:
      'An architectural couture bouquet uniting cascading royal purple Phalaenopsis orchids with creamy ivory roses and fresh eucalyptus, finished in matte navy linen wrap and an antique gold satin bow.',
    image: '/src/assets/images/flower_purple_orchid_bouquet_1796698486673.webp',
    tag: 'Exotic Couture',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Orchid Tie', spec: '2 Orchid Stems + 12 Ivory Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Royal Cascade', spec: '4 Orchid Stems + 20 Ivory Roses', priceDelta: 7280 },
    ],
  },
  {
    id: 'fl-blush-peony-tulip-vase',
    slug: 'blush-peony-coral-tulip-and-crystal-vase',
    name: 'Blush Peony, Tulip & Crystal Vase Arrangement',
    department: 'flowers',
    category: 'Vase Arrangements',
    occasions: ["Valentine's Day", 'Mother’s Day', 'Love & Anniversary', 'Get Well Soon'],
    pricePkr: 25900,
    compareAtPkr: 18500,
    unitLabel: 'Peonies, Tulips & Fluted Vase',
    originNote: 'Blush pink peonies, coral tulips & ivory spray roses in a fluted crystal vase',
    description:
      'Hand-arranged directly in a keepsake fluted crystal glass vase with blush pink peonies, coral tulips, creamy spray roses, and silver-dollar eucalyptus—delivered water-hydrated and ready to grace any table.',
    image: '/src/assets/images/flower_pastel_peony_tulip_vase_1796698487660.webp',
    tag: 'Crystal Vase Included',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Crystal Vase', spec: '6 Peonies + 8 Tulips + Spray Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Imperial Centerpiece', spec: '10 Peonies + 14 Tulips + Vase', priceDelta: 7840 },
    ],
  },
  {
    id: 'fl-christmas-crimson-hamper',
    slug: 'royal-christmas-crimson-rose-and-ferrero-hamper',
    name: 'Royal Christmas Crimson Rose & Ferrero Hamper',
    department: 'flowers',
    category: 'Christmas Gift Boxes',
    occasions: ['Christmas', 'New Year', 'Luxury Gift Boxes', 'Best Sellers', 'Corporate & Family'],
    pricePkr: 19320,
    compareAtPkr: 13800,
    unitLabel: 'Roses, Noble Fir & Ferrero T16',
    originNote: 'Crimson velvet roses, winter pine, gold ornaments & Ferrero Rocher T16',
    description:
      'Crafted for Christmas Eve and holiday gifting in Pakistan and abroad: long-stemmed crimson velvet roses nestled with fragrant noble fir pine sprigs, antique gold accents, and 16 Ferrero Rocher pralines in a satin-ribboned royal navy box.',
    image: '/src/assets/images/christmas_floral_chocolate_hamper_1796657999468.webp',
    tag: 'Christmas Deal',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Festive Box', spec: '18 Roses + Fir + Ferrero T16', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Family Hamper', spec: '30 Roses + Fir + Ferrero T24 + Dairy Milk Silk', priceDelta: 6440 },
    ],
  },
  {
    id: 'fl-red-roses-love',
    slug: 'red-roses-bouquet-for-love',
    name: 'Red Roses Bouquet For Love',
    department: 'flowers',
    category: 'Rose Bouquets',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Birthday', 'Best Sellers', 'Christmas', 'New Year'],
    pricePkr: 14700,
    compareAtPkr: 10500,
    unitLabel: '24 Imported Stems',
    originNote: 'Long-stemmed crimson roses in matte charcoal & gold satin wrap',
    description:
      'Signature hand-tied bouquet of 24 velvet crimson roses paired with fresh eucalyptus foliage, wrapped in heavy matte black paper and finished with an antique gold satin ribbon.',
    image: '/src/assets/images/flower_red_roses_black_wrap_1796648507405.webp',
    tag: 'Best Seller',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic', spec: '24 Red Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Deluxe', spec: '36 Red Roses', priceDelta: 4480 },
      { id: 'grand', label: 'Royal Grand', spec: '50 Imported Roses', priceDelta: 9100 },
    ],
  },
  {
    id: 'fl-pink-white-lilies',
    slug: 'pink-white-roses-with-lilies',
    name: 'Pink & White Roses with Lilies',
    department: 'flowers',
    category: 'Lilies Bouquet',
    occasions: ["Valentine's Day", 'Birthday', 'Mother’s Day', 'Get Well Soon', 'Best Sellers'],
    pricePkr: 17920,
    compareAtPkr: 12800,
    unitLabel: '18 Stems + Lilies',
    originNote: 'Fragrant white oriental lilies, blush roses & baby’s breath',
    description:
      'An airy, fragrant arrangement pairing crisp white oriental lilies with soft blush pink roses and cloud-like baby’s breath, wrapped in unbleached cream linen paper for refined celebrations.',
    image: '/src/assets/images/flower_lilies_pink_roses_1796648508047.webp',
    tag: 'Fragrant Blooms',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic', spec: '3 Lilies + 12 Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Deluxe', spec: '5 Lilies + 18 Roses', priceDelta: 4760 },
      { id: 'grand', label: 'Crystal Vase', spec: 'Arranged in Glass Vase', priceDelta: 6720 },
    ],
  },
  {
    id: 'fl-sunflower-meadow',
    slug: 'golden-sunflower-bouquet',
    name: 'Golden Sunflower Meadow Bouquet',
    department: 'flowers',
    category: 'Sunflower Bouquet',
    occasions: ['Birthday', 'Congratulations', 'Get Well Soon'],
    pricePkr: 13300,
    compareAtPkr: 9500,
    unitLabel: '12 Stems',
    originNote: 'Radiant seasonal sunflowers with ivory spray roses & eucalyptus',
    description:
      'Cheerful golden sunflowers balanced with creamy white roses, waxflower sprigs, and silver-dollar eucalyptus in warm kraft linen wrapping. Designed for uplifting birthdays and congratulations.',
    image: '/src/assets/images/flower_sunflower_bouquet_1796648508342.webp',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic', spec: '5 Sunflowers + 6 White Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Deluxe', spec: '8 Sunflowers + 10 White Roses', priceDelta: 3640 },
    ],
  },
  {
    id: 'fl-sweet-love-heart-box',
    slug: 'sweet-love-heart-shaped-box',
    name: 'Royal Velvet Heart Rose Box',
    department: 'flowers',
    category: 'Heart-Shaped Boxes',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Luxury Gift Boxes', 'Best Sellers', 'Christmas', 'New Year'],
    pricePkr: 28700,
    compareAtPkr: 20500,
    unitLabel: '50 Roses + Gold Leaf',
    originNote: 'Imperial velvet heart box with crimson, blush roses & gilded foliage',
    description:
      'Grand romantic statement arrangement with 50 closely nested crimson and blush roses accented with subtle gold-dipped leaves inside a royal velvet heart-shaped hatbox.',
    image: '/src/assets/images/royal_heart_hatbox_roses_1796649411109.webp',
    tag: 'Royal Edition',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Heart', spec: '40 Crimson & Blush Roses', priceDelta: 0 },
      { id: 'grand', label: 'Imperial Heart', spec: '55 Imported Roses + Tassel Box', priceDelta: 6300 },
    ],
  },
  {
    id: 'fl-royal-hatbox',
    slug: 'imperial-navy-gold-hatbox',
    name: 'Imperial Navy & Gold Rose Hatbox',
    department: 'flowers',
    category: 'Luxury Hatboxes',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Luxury Gift Boxes', 'Eid & Festive', 'Christmas', 'New Year'],
    pricePkr: 24080,
    compareAtPkr: 17200,
    unitLabel: '35 Imported Stems',
    originNote: 'Deep burgundy & ivory roses in royal navy-black gilded hatbox',
    description:
      'Structured circular imperial hatbox holding velvety deep burgundy and ivory roses, silver-dollar eucalyptus, and embossed gold satin ribbon—ready for immediate tabletop display.',
    image: '/src/assets/images/royal_black_gold_hatbox_1796649411800.webp',
    tag: 'Signature Crown',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Burgundy & Ivory', spec: '35 Imported Stems', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Royal Box', spec: '48 Imported Stems', priceDelta: 5320 },
    ],
  },
  {
    id: 'fl-bridal-nikah',
    slug: 'royal-nikah-bridal-bouquet',
    name: 'Royal Nikah & Motia Jasmine Bouquet',
    department: 'flowers',
    category: 'Bridal & Wedding',
    occasions: ['Wedding & Nikah', 'Congratulations'],
    pricePkr: 20300,
    compareAtPkr: 14500,
    unitLabel: 'Hand-Tied + Motia Garlands',
    originNote: 'Ivory garden roses, Kasur motia jasmine & champagne silk ribbon',
    description:
      'Crafted for Pakistani Nikah and Walima ceremonies, combining ivory garden roses, delicate baby’s breath, and fresh motia jasmine garlands finished with champagne silk and pearl tassels.',
    image: '/src/assets/images/royal_nikah_bridal_bouquet_1796649411333.webp',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Bouquet + 2 Gajras', spec: 'Ivory Roses & Motia', priceDelta: 0 },
      { id: 'dlx', label: 'Royal Bridal Suite', spec: 'Bouquet + 6 Gajras + Pearl Brooch', priceDelta: 4900 },
    ],
  },

  // === PAKISTAN-AVAILABLE CHOCOLATE BOUTIQUE (Ferrero, Raffaello, Dairy Milk, KitKat, Toblerone, Lindt, Galaxy, Snickers, Mars) ===
  {
    id: 'ch-royal-ferrero-tower',
    slug: 'royal-golden-ferrero-rocher-celebration-tower',
    name: 'Royal Golden Ferrero Rocher Celebration Tower',
    department: 'chocolates',
    category: 'Ferrero Rocher Towers',
    occasions: ["Valentine's Day", 'Christmas', 'New Year', 'Wedding & Nikah', 'Luxury Gift Boxes', 'Best Sellers'],
    pricePkr: 27300,
    compareAtPkr: 19500,
    unitLabel: '48+ Ferrero Rocher Pyramid',
    originNote: 'Authentic Ferrero Rocher chocolates (stocked across Pakistan) crowned with crimson roses',
    description:
      'Showstopping celebration centerpiece stacked with authentic gold-foil Ferrero Rocher hazelnut chocolates widely stocked in Pakistan, crowned with fresh crimson roses and satin ribboning.',
    image: '/src/assets/images/royal_ferrero_tower_gold_1796649412369.webp',
    tag: 'Pakistan Favorite',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: '48-Piece Tower', spec: '48 Ferrero + Crown Roses', priceDelta: 0 },
      { id: 'grand', label: '72-Piece Banquet Tower', spec: '72 Ferrero + Gold Ribbon Base', priceDelta: 8400 },
    ],
  },
  {
    id: 'ch-new-year-hatbox',
    slug: 'happy-new-year-midnight-hatbox-and-ferrero-lindt-collection',
    name: 'New Year Midnight Hatbox with Ferrero & Lindt',
    department: 'chocolates',
    category: 'New Year Gift Boxes',
    occasions: ['Christmas', 'New Year', 'Luxury Gift Boxes', 'Best Sellers', 'Congratulations'],
    pricePkr: 22260,
    compareAtPkr: 15900,
    unitLabel: 'Roses + Ferrero Rocher & Lindt Lindor',
    originNote: 'Ivory & champagne roses paired with Ferrero Rocher & Lindt Lindor chocolates available in Pakistan',
    description:
      'Ring in the New Year with our midnight-navy and gold velvet hatbox combining ivory and champagne roses, gilded eucalyptus, authentic Ferrero Rocher chocolates, and Swiss Lindt Lindor cornet balls stocked locally across Pakistan.',
    image: '/src/assets/images/new_year_royal_gift_box_1796658021090.webp',
    tag: 'New Year Deal',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Midnight Hatbox', spec: '20 Roses + Ferrero T16 + Lindt Lindor', priceDelta: 0 },
      { id: 'grand', label: 'Imperial 2027 Edition', spec: '32 Roses + Ferrero T24 + 2 Lindt Boxes', priceDelta: 7280 },
    ],
  },
  {
    id: 'ch-lindt-ferrero-box',
    slug: 'lindt-excellence-and-ferrero-rocher-pakistan-hamper',
    name: 'Lindt Excellence, Lindor & Ferrero Gift Box',
    department: 'chocolates',
    category: 'Lindt & Ferrero Boxes',
    occasions: ["Valentine's Day", 'Christmas', 'New Year', 'Eid & Festive', 'Corporate & Family', 'Luxury Gift Boxes'],
    pricePkr: 23520,
    compareAtPkr: 16800,
    unitLabel: 'Lindt Bars + Lindor + Ferrero T16',
    originNote: 'Fresh-sealed Lindt Excellence 70%, Lindt Milk, Lindor & Ferrero Rocher stocked in Pakistan',
    description:
      'Curated exclusively from Pakistan’s verified gourmet retail stock: Swiss Lindt Excellence dark and milk bars paired with Lindt Lindor truffles and a 16-piece Ferrero Rocher box in an embossed presentation case.',
    image: '/src/assets/images/royal_lindt_kunafa_hamper_1796649412534.webp',
    tag: 'Stocked in Pakistan',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Signature Pairing', spec: '3 Lindt Bars + Lindor + Ferrero T16', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Majlis Box', spec: '5 Lindt Bars + Lindor + Ferrero T24', priceDelta: 6720 },
    ],
  },
  {
    id: 'ch-ferrero-galaxy-box',
    slug: 'ferrero-rocher-galaxy-and-toblerone-gift-box',
    name: 'Ferrero Rocher, Galaxy & Toblerone Gift Box',
    department: 'chocolates',
    category: 'Pakistan Chocolate Boxes',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Birthday', 'Thank You', 'New Year'],
    pricePkr: 16100,
    compareAtPkr: 11500,
    unitLabel: 'Ferrero T16 + Galaxy + Toblerone',
    originNote: 'Authentic Ferrero Rocher, Galaxy Smooth Milk, Lindt & Toblerone available nationwide in Pakistan',
    description:
      'Sleek matte black and gold gift box filled strictly with chocolates widely available in Pakistan: 16-piece Ferrero Rocher hazelnuts, Galaxy Smooth Milk & Hazelnut bars, Swiss Toblerone honey-almond bars, and Lindt Lindor balls.',
    image: '/src/assets/images/chocolate_ferrero_truffle_box_1796648508834.webp',
    tag: '100% PK Available',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Assortment', spec: 'Ferrero T16 + 2 Galaxy + 2 Toblerone', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Reserve', spec: 'Ferrero T24 + 3 Galaxy + 3 Toblerone', priceDelta: 4900 },
    ],
  },
  {
    id: 'ch-cadbury-ferrero-executive',
    slug: 'cadbury-dairy-milk-lindt-and-ferrero-executive-chest',
    name: 'Cadbury Dairy Milk, Lindt & Ferrero Executive Chest',
    department: 'chocolates',
    category: 'Executive Chocolate Chests',
    occasions: ["Valentine's Day", 'Eid & Festive', 'Wedding & Nikah', 'Corporate & Family', 'Christmas', 'New Year'],
    pricePkr: 24500,
    compareAtPkr: 17500,
    unitLabel: 'Ferrero T24 + Dairy Milk Silk + Lindt',
    originNote: 'Embossed keepsake chest filled with Ferrero Rocher, Cadbury Dairy Milk Silk & Lindt stocked in Pakistan',
    description:
      'Heirloom hinged navy-and-gold chest packed strictly with Pakistan’s favorite supermarket & gourmet chocolates: 24 Ferrero Rocher chocolates, 4 Cadbury Dairy Milk Silk bars, Lindt Excellence slabs, and KitKat Chunky wafers.',
    image: '/src/assets/images/chocolate_patchi_belgian_hamper_1796698488130.webp',
    tag: 'Executive Chest',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Executive Chest', spec: 'Ferrero T24 + 4 Silk + 2 Lindt', priceDelta: 0 },
      { id: 'grand', label: 'Imperial Family Chest', spec: 'Ferrero T30 + 6 Silk + 3 Lindt + KitKat', priceDelta: 7560 },
    ],
  },
  {
    id: 'ch-ferrero-raffaello',
    slug: 'ferrero-rocher-and-raffaello-gift-pair',
    name: 'Ferrero Rocher T24 & Raffaello Gift Pair',
    department: 'chocolates',
    category: 'Ferrero & Raffaello',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Birthday', 'Luxury Gift Boxes', 'Best Sellers', 'Christmas', 'New Year'],
    pricePkr: 13720,
    compareAtPkr: 9800,
    unitLabel: '24 Ferrero + 15 Raffaello',
    originNote: 'Authentic 24-piece Ferrero Rocher T24 box with 15-piece Raffaello almond box',
    description:
      'Two of Pakistan’s most loved gifting chocolates paired together: an original 24-piece gold Ferrero Rocher T24 hazelnut box alongside a ribboned 15-piece Raffaello coconut-almond box.',
    image: '/src/assets/images/pk_ferrero_raffaello_box_1796650801049.webp',
    tag: 'Pakistan Bestseller',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'T24 + Raffaello T15', spec: '39 Pieces Total', priceDelta: 0 },
      { id: 'grand', label: 'Double T24 Pair', spec: '48 Ferrero + 15 Raffaello', priceDelta: 6160 },
    ],
  },
  {
    id: 'ch-ferrero-dairymilk-roses',
    slug: 'red-roses-ferrero-and-dairy-milk-silk-box',
    name: 'Red Roses, Ferrero & Dairy Milk Silk Box',
    department: 'chocolates',
    category: 'Flower & Chocolate Combos',
    occasions: ["Valentine's Day", 'Love & Anniversary', 'Birthday', 'Eid & Festive', 'Wedding & Nikah', 'Christmas', 'New Year'],
    pricePkr: 17360,
    compareAtPkr: 12400,
    unitLabel: '16 Roses + 12 Ferrero + 3 Silk',
    originNote: 'Fresh crimson roses paired with Ferrero Rocher & Cadbury Dairy Milk Silk',
    description:
      'Signature black-and-gold two-compartment gift box combining fresh long-stemmed crimson roses with 12 Ferrero Rocher chocolates and 3 full-size Cadbury Dairy Milk Silk bars.',
    image: '/src/assets/images/pk_ferrero_dairymilk_roses_box_1796650801008.webp',
    tag: 'Signature Combo',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Duet Box', spec: '16 Roses + 12 Ferrero + 3 Silk', priceDelta: 0 },
      { id: 'dlx', label: 'Royal Grand Box', spec: '24 Roses + 24 Ferrero + 4 Silk', priceDelta: 6440 },
    ],
  },
  {
    id: 'ch-dairymilk-kitkat-hamper',
    slug: 'cadbury-dairy-milk-kitkat-toblerone-basket',
    name: 'Cadbury Dairy Milk, KitKat & Toblerone Basket',
    department: 'chocolates',
    category: 'Chocolate Baskets',
    occasions: ["Valentine's Day", 'Birthday', 'Congratulations', 'Corporate & Family', 'Eid & Festive', 'Christmas', 'New Year'],
    pricePkr: 19880,
    compareAtPkr: 14200,
    unitLabel: '15+ Pakistan-Favorite Bars',
    originNote: 'Cadbury Dairy Milk, KitKat, Toblerone, Snickers & Mars in woven basket',
    description:
      'Generous gold-ribboned gift basket stocked exclusively with Pakistan’s favourite chocolates: Cadbury Dairy Milk bars, Nestlé KitKat 4-finger wafers, Toblerone honey-almond bars, Snickers, and Mars.',
    image: '/src/assets/images/pk_dairy_milk_kitkat_hamper_1796650800979.webp',
    tag: 'Grand Hamper',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Signature Basket', spec: '15 Full-Size Chocolate Bars', priceDelta: 0 },
      { id: 'dlx', label: 'Executive Basket', spec: '22 Bars + Ferrero T16', priceDelta: 6860 },
    ],
  },

  // === ORCHARD FRUIT SHOP ===
  {
    id: 'fr-royal-orchard-basket',
    slug: 'royal-pakistani-orchard-basket',
    name: 'Royal Pakistani Orchard Gift Basket',
    department: 'fruits',
    category: 'Signature Fruit Baskets',
    occasions: ['Get Well Soon', 'Corporate & Family', 'Eid & Festive', 'Best Sellers', 'Christmas', 'New Year'],
    pricePkr: 15260,
    compareAtPkr: 10900,
    unitLabel: '5.5 kg Hand-Picked Basket',
    originNote: 'Sindhri mangoes, Kandahari anar, Swat apples, black grapes & citrus',
    description:
      'Woven willow basket hand-packed every morning with Grade-A export mangoes, ruby Kandahari pomegranates, crisp Swat Gala apples, seedless black grapes, and sweet Valencia oranges.',
    image: '/src/assets/images/fruit_royal_orchard_basket_1796648508250.webp',
    tag: 'Farm Fresh Daily',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Basket', spec: '5.5 kg Seasonal Mix', priceDelta: 0 },
      { id: 'dlx', label: 'Grand Family Basket', spec: '8.5 kg + Raw Sidr Honey', priceDelta: 5460 },
    ],
  },
  {
    id: 'fr-majlis-mango-pomegranate',
    slug: 'royal-multan-mango-pomegranate-majlis',
    name: 'Royal Multan Mango & Anar Majlis Crate',
    department: 'fruits',
    category: 'Orchard Crates',
    occasions: ['Eid & Festive', 'Wedding & Nikah', 'Corporate & Family', 'Luxury Gift Boxes'],
    pricePkr: 21700,
    compareAtPkr: 15500,
    unitLabel: 'Carved Wood Crate · 6 kg',
    originNote: 'Multan Chaunsa mangoes, Kandahari anar, pistachios, Medjool dates & honey',
    description:
      'Heirloom carved wooden crate showcasing tree-ripened Multan mangoes and ruby pomegranates alongside bowls of roasted Quetta pistachios, Medjool dates, and northern mountain honey.',
    image: '/src/assets/images/royal_mango_pomegranate_majlis_1796649412711.webp',
    tag: 'Royal Majlis',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Signature Majlis Crate', spec: '6 kg Fresh + Dry Fruit + Honey', priceDelta: 0 },
      { id: 'grand', label: 'Grand Banquet Crate', spec: '9 kg + Brass Seal Keepsake', priceDelta: 7280 },
    ],
  },
  {
    id: 'fr-orchard-floral-combo',
    slug: 'royal-orchard-mango-rose-chocolate-combo',
    name: 'Royal Fruit, Ferrero & Crimson Rose Trio',
    department: 'fruits',
    category: 'Wellness & Gift Combos',
    occasions: ["Valentine's Day", 'Get Well Soon', 'Mother’s Day', 'Love & Anniversary', 'Thank You', 'Christmas', 'New Year'],
    pricePkr: 16240,
    compareAtPkr: 11600,
    unitLabel: 'Mangoes, Pomegranates, Ferrero & Roses',
    originNote: 'Fresh seasonal fruit platter paired with Ferrero Rocher & 18 crimson roses',
    description:
      'Our signature three-house pairing combining fresh golden mangoes and ruby pomegranates with a Ferrero Rocher chocolate box and a hand-tied black & gold crimson rose bouquet.',
    image: '/src/assets/images/hero_floral_gifting_1796648507490.webp',
    tag: '3-House Trio',
    sameDayEligible: true,
    variants: [
      { id: 'std', label: 'Classic Trio', spec: 'Fruit Bowl + Ferrero T16 + 18 Roses', priceDelta: 0 },
      { id: 'dlx', label: 'Royal Trio', spec: 'Grand Basket + Ferrero T24 + 24 Roses', priceDelta: 6720 },
    ],
  },
];

export const OCCASIONS_BY_DEPARTMENT: Record<string, string[]> = {
  all: ['All', 'Christmas', 'New Year', "Valentine's Day", 'Best Sellers', 'Love & Anniversary', 'Birthday', 'Get Well Soon', 'Wedding & Nikah', 'Luxury Gift Boxes', 'Corporate & Family', 'Eid & Festive'],
  flowers: ['All', 'Christmas', 'New Year', "Valentine's Day", 'Best Sellers', 'Love & Anniversary', 'Birthday', 'Wedding & Nikah', 'Get Well Soon', 'Luxury Gift Boxes'],
  chocolates: ['All', 'Christmas', 'New Year', "Valentine's Day", 'Best Sellers', 'Love & Anniversary', 'Birthday', 'Eid & Festive', 'Luxury Gift Boxes', 'Corporate & Family'],
  cakes: ['All', 'Christmas', 'New Year', "Valentine's Day", 'Birthday', 'Love & Anniversary', 'Wedding & Nikah', 'Best Sellers', 'Corporate & Family'],
  fruits: ['All', 'Christmas', 'New Year', "Valentine's Day", 'Best Sellers', 'Get Well Soon', 'Corporate & Family', 'Eid & Festive', 'Luxury Gift Boxes', 'Thank You'],
};
