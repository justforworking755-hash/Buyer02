export interface PlatterShowcase {
  id: string;
  categoryId: 'traditional-platter' | 'royal-platter' | 'sultan-platter';
  title: string;
  servingRange: string;
  priceRange: string;
  description: string;
  imageKey: 'charcoalGrills' | 'muttonMandi' | 'heroPlatter';
  tiers: { label: string; price: string }[];
}

export interface GuestReview {
  id: string;
  reviewer: string;
  sourceLabel: string;
  summary: string;
  languageNote?: string;
}

export const BRAND_CONTENT = {
  name: 'LITTLE ARABIA',
  fullTitle: 'Little Arabia Restaurant',
  tagline: 'Taste the tradition. Share the experience.',
  establishedYear: '2012',
  sisterConcern: 'Arabian Grill & Platter Restaurant',
  heroHeadline: 'The Art of Arabian Hospitality',
  heroSubheadline:
    'Fragrant saffron rice, live-ember grills, and generous sharing platters crafted for Dhaka’s table since 2012.',
  storyIntroHeadline: 'A Taste of Arabia, Since 2012',
  storyIntroLead:
    'Introduced in 2012 as a sister concern of Arabian Grill & Platter Restaurant, Little Arabia brought traditional Middle Eastern cuisine to Dhaka with an emphasis on fragrant whole spices, lighter oil, and premium ingredients.',
  storyParagraphs: [
    'Opened in 2012 as a sister concern of Arabian Grill & Platter Restaurant, Little Arabia Restaurant introduced authentic Arabian and Middle Eastern dining to Bangladesh with measured warmth—celebrating aromatic whole spices, lighter oil, and tender slow-cooked cuts.',
    'From Shantinagar, the kitchen places ingredient integrity and unhurried preparation at the center of every plate, pairing classic Arabian rice and charcoal grills with Italian pizza and Pan-Asian selections for multi-generational family tables.',
    'At the heart of every meal is the timeless spirit of Arabian hospitality: generous communal platters designed to bring families, friends, and colleagues together around one abundant centerpiece.',
  ],
  experiencePillars: [
    {
      index: '01',
      title: 'Authentic Arabian Flavors',
      description:
        'Aromatic Kabsa, smoked Mandi, and charcoal-seared grills balanced with delicate spices and lighter oil.',
    },
    {
      index: '02',
      title: 'Generous Sharing Platters',
      description:
        'Curated communal trays sized for three to fifteen guests so every gathering shares from one abundant centerpiece.',
    },
    {
      index: '03',
      title: 'Family Dining Tradition',
      description:
        'Alongside Arabian cuisine, thoughtfully prepared Set Menus, Italian pizza, and Pan-Asian dishes welcome every palate at the table.',
    },
    {
      index: '04',
      title: 'Warm Hospitality',
      description:
        'Guided by the philosophy “Taste the tradition. Share the experience.” in the heart of Shantinagar, Dhaka.',
    },
  ],
};

export const PLATTER_EXPERIENCES: PlatterShowcase[] = [
  {
    id: 'traditional',
    categoryId: 'traditional-platter',
    title: 'Traditional Arabian Platter',
    servingRange: '3 – 8 Persons',
    priceRange: '৳3,600 – ৳7,800',
    description:
      'Classic communal platters uniting spiced Arabian rice and charcoal-grilled meats for everyday family dining.',
    imageKey: 'charcoalGrills',
    tiers: [
      { label: '3 Person', price: '৳3,600' },
      { label: '4 Person', price: '৳4,000' },
      { label: '5 Person', price: '৳4,400' },
      { label: '6 Person', price: '৳7,000' },
      { label: '8 Person', price: '৳7,800' },
    ],
  },
  {
    id: 'royal',
    categoryId: 'royal-platter',
    title: 'Arabian Royal Platter',
    servingRange: '4 – 8 Persons',
    priceRange: '৳8,000 – ৳11,000',
    description:
      'An elevated feast combining slow-cooked cuts, charcoal skewers, and fragrant rice for milestone dinners.',
    imageKey: 'muttonMandi',
    tiers: [
      { label: '4 Person', price: '৳8,000' },
      { label: '6 Person', price: '৳9,500' },
      { label: '8 Person', price: '৳11,000' },
    ],
  },
  {
    id: 'sultan',
    categoryId: 'sultan-platter',
    title: 'Little Arabia Sultan Platter',
    servingRange: '10 – 15 Persons',
    priceRange: '৳16,000 – ৳20,000',
    description:
      'Our grandest hospitality centerpiece crafted for large celebrations, extended families, and group banquets.',
    imageKey: 'heroPlatter',
    tiers: [
      { label: '10 Person', price: '৳16,000' },
      { label: '12 Person', price: '৳18,000' },
      { label: '15 Person', price: '৳20,000' },
    ],
  },
];

/**
 * Genuine reviewers published on Little Arabia's original website (littlearabia.com.bd).
 * Summaries reflect published attribution without invented ratings, portraits, or fabricated quotes.
 */
export const PUBLISHED_REVIEWS: GuestReview[] = [
  {
    id: 'sabique-islam',
    reviewer: 'Sabique Islam',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    summary:
      'Commended the quality of the Mutton Kabsa and the generosity of Little Arabia’s signature Arabian sharing platter.',
  },
  {
    id: 'debashis-ray',
    reviewer: 'Debashis Ray',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    summary:
      'Highlighted the Arabian Kabsa rice for its soft texture, fragrant spices, and distinction as a must-try dish.',
  },
  {
    id: 'fahria-sharmin-khan',
    reviewer: 'Fahria Sharmin Khan',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    summary:
      'Shared appreciative feedback on the restaurant’s Arabian dishes and overall dining value in Dhaka.',
  },
  {
    id: 'mohammad-ibna-hassan',
    reviewer: 'Mohammad Ibna Hassan',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    summary:
      'Featured guest review from Little Arabia’s original website recognizing the Arabian dining experience.',
  },
  {
    id: 'rana-iqbal',
    reviewer: 'Rana Iqbal',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    summary:
      'Featured guest review from Little Arabia’s original website praising the hospitality and cuisine.',
  },
  {
    id: 'tarek-mahmud-noman',
    reviewer: 'তারেক মাহমুদ নোমান',
    sourceLabel: 'Published Guest Review · littlearabia.com.bd',
    languageNote: 'Original Bengali Guest Attribution',
    summary:
      'Featured guest feedback published in Bengali on Little Arabia’s original website.',
  },
];
