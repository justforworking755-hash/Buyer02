export type MenuCategoryId =
  | 'arabian-cuisine'
  | 'traditional-platter'
  | 'royal-platter'
  | 'sultan-platter'
  | 'special-set-menu'
  | 'appetizers-soup'
  | 'pizza'
  | 'pan-asian';

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  shortLabel: string;
  subtitle: string;
  sectionNumber: string;
  notes?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  price: number;
  description?: string;
  servingSize?: string;
  isSignature?: boolean;
  imageKey?: string;
  needsConfirmation?: boolean;
  reviewNote?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'arabian-cuisine',
    name: 'Arabian Cuisine',
    shortLabel: 'Arabian Cuisine',
    subtitle: 'Fragrant Kabsa, smoked Mandi, and charcoal-grilled Middle Eastern classics.',
    sectionNumber: '01',
  },
  {
    id: 'traditional-platter',
    name: 'Traditional Arabian Platter',
    shortLabel: 'Traditional Platter',
    subtitle: 'Generous communal platters tailored for 3 to 8 guests.',
    sectionNumber: '02',
  },
  {
    id: 'royal-platter',
    name: 'Arabian Royal Platter',
    shortLabel: 'Royal Platter',
    subtitle: 'Elevated multi-course Arabian feasts crafted for 4 to 8 guests.',
    sectionNumber: '03',
  },
  {
    id: 'sultan-platter',
    name: 'Arabian Sultan Platter',
    shortLabel: 'Sultan Platter',
    subtitle: 'Grand celebratory spreads built for large family gatherings of 10 to 15 guests.',
    sectionNumber: '04',
  },
  {
    id: 'special-set-menu',
    name: 'Special Set Menu',
    shortLabel: 'Set Menu',
    subtitle: 'Individual Arabian Kabsa and fried rice combination plates.',
    sectionNumber: '05',
  },
  {
    id: 'appetizers-soup',
    name: 'Appetizers & Soup',
    shortLabel: 'Appetizers & Soup',
    subtitle: 'Velvet hummus, shawarma, salads, and comforting bowls to begin.',
    sectionNumber: '06',
  },
  {
    id: 'pizza',
    name: 'Italian Traditional Pizza',
    shortLabel: 'Pizza',
    subtitle: 'Stone-baked classics prepared alongside our Arabian kitchen.',
    sectionNumber: '07',
  },
  {
    id: 'pan-asian',
    name: 'Pan Asian Cuisine',
    shortLabel: 'Pan Asian',
    subtitle: 'Wok-tossed rice, chowmein, and savory stir-fries.',
    sectionNumber: '08',
    notes:
      'Note: The original website lists Chicken Chili Onion / Masala twice; consolidated into a single menu entry pending business confirmation.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 01. ARABIAN CUISINE
  {
    id: 'arabian-kabsa-sada',
    name: 'Arabian Kabsa Sada',
    categoryId: 'arabian-cuisine',
    price: 400,
    description: 'Fragrant Arabian spiced long-grain rice cooked with whole aromatics.',
  },
  {
    id: 'ruz-bukhari',
    name: 'Ruz-Bukhari',
    categoryId: 'arabian-cuisine',
    price: 400,
    description: 'Traditional Bukhari spiced rice simmered with warm Middle Eastern aromatics.',
  },
  {
    id: 'arabian-chicken-kabsa',
    name: 'Arabian Chicken Kabsa',
    categoryId: 'arabian-cuisine',
    price: 650,
    description: 'Aromatic long-grain Kabsa rice paired with tender spiced roasted chicken.',
    isSignature: true,
    imageKey: 'signatureKabsa',
  },
  {
    id: 'arabian-mutton-kabsa',
    name: 'Arabian Mutton Kabsa',
    categoryId: 'arabian-cuisine',
    price: 800,
    description: 'Slow-cooked mutton served over fragrant spiced Arabian Kabsa rice.',
    isSignature: true,
    imageKey: 'signatureKabsa',
  },
  {
    id: 'chicken-al-faham',
    name: 'Chicken Al-Faham',
    categoryId: 'arabian-cuisine',
    price: 450,
    description: 'Charcoal-grilled Arabian marinated chicken finished over open embers.',
    isSignature: true,
    imageKey: 'charcoalGrills',
  },
  {
    id: 'chicken-sistowk',
    name: 'Chicken Sistowk',
    categoryId: 'arabian-cuisine',
    price: 450,
    description: 'Charcoal-skewered marinated chicken cubes seasoned with Middle Eastern herbs.',
    isSignature: true,
    imageKey: 'charcoalGrills',
  },
  {
    id: 'chicken-adana-kabab',
    name: 'Chicken Adana Kabab',
    categoryId: 'arabian-cuisine',
    price: 450,
    description: 'Hand-minced spiced chicken kabab grilled on flat skewers.',
  },
  {
    id: 'beef-adana-kabab',
    name: 'Beef Adana Kabab',
    categoryId: 'arabian-cuisine',
    price: 600,
    description: 'Hand-minced spiced beef kabab char-grilled for rich smoky depth.',
  },
  {
    id: 'lahem-meshwi',
    name: 'Lahem Meshwi',
    categoryId: 'arabian-cuisine',
    price: 800,
    description: 'Traditional Middle Eastern grilled meat cuts seared over live charcoal.',
    isSignature: true,
    imageKey: 'charcoalGrills',
  },
  {
    id: 'grilled-king-prawn',
    name: 'Grilled King Prawn',
    categoryId: 'arabian-cuisine',
    price: 700,
    description: 'Charcoal-grilled king prawns marinated in mild Arabian spices and herbs.',
    isSignature: true,
    imageKey: 'kingPrawn',
  },
  {
    id: 'baked-fish-fillet',
    name: 'Baked Fish Fillet',
    categoryId: 'arabian-cuisine',
    price: 550,
    description: 'Oven-baked delicate fish fillet seasoned with light herbs and citrus.',
  },
  {
    id: 'mutton-leg-mandi',
    name: 'Mutton Leg Mandi',
    categoryId: 'arabian-cuisine',
    price: 2000,
    description: 'Whole slow-roasted mutton leg resting on smoked saffron Mandi rice.',
    isSignature: true,
    imageKey: 'muttonMandi',
  },
  {
    id: 'whole-fish-mandi',
    name: 'Whole Fish Mandi',
    categoryId: 'arabian-cuisine',
    price: 2000,
    description: 'Whole spiced fish slow-cooked and served atop aromatic Mandi rice.',
  },
  {
    id: 'arabian-kabab-platter-1-6',
    name: 'Arabian Kabab Platter 1:6',
    categoryId: 'arabian-cuisine',
    price: 6000,
    servingSize: '1:6 Sharing',
    description: 'Generous charcoal kabab assortment curated for six diners.',
    imageKey: 'charcoalGrills',
  },
  {
    id: 'arabian-khabuj',
    name: 'Arabian Khabuj',
    categoryId: 'arabian-cuisine',
    price: 6000,
    needsConfirmation: true,
    reviewNote:
      'Data Review: Published at ৳6,000 on the original menu; price appears unusual for single khubz/bread and requires restaurant confirmation before ordering.',
  },

  // 02. TRADITIONAL ARABIAN PLATTER
  {
    id: 'traditional-platter-3',
    name: 'Traditional Platter — 3 Person',
    categoryId: 'traditional-platter',
    price: 3600,
    servingSize: '3 Persons',
    description: 'Signature Arabian sharing feast prepared for intimate family or small group tables.',
    imageKey: 'heroPlatter',
  },
  {
    id: 'traditional-platter-4',
    name: 'Traditional Platter — 4 Person',
    categoryId: 'traditional-platter',
    price: 4000,
    servingSize: '4 Persons',
    description: 'Balanced communal platter of fragrant rice and charcoal-grilled Arabian specialties.',
  },
  {
    id: 'traditional-platter-5',
    name: 'Traditional Platter — 5 Person',
    categoryId: 'traditional-platter',
    price: 4400,
    servingSize: '5 Persons',
    description: 'Family-sized traditional Arabian platter designed for five guests.',
  },
  {
    id: 'traditional-platter-6',
    name: 'Traditional Platter — 6 Person',
    categoryId: 'traditional-platter',
    price: 7000,
    servingSize: '6 Persons',
    description: 'Abundant centerpiece platter ideal for six diners sharing around one table.',
  },
  {
    id: 'traditional-platter-8',
    name: 'Traditional Platter — 8 Person',
    categoryId: 'traditional-platter',
    price: 7800,
    servingSize: '8 Persons',
    description: 'Full-table traditional spread crafted for eight guests.',
  },

  // 03. ARABIAN ROYAL PLATTER
  {
    id: 'royal-platter-4',
    name: 'Royal Platter — 4 Person',
    categoryId: 'royal-platter',
    price: 8000,
    servingSize: '4 Persons',
    description: 'Elevated royal selection combining signature Arabian roasts, grills, and rice.',
    imageKey: 'muttonMandi',
  },
  {
    id: 'royal-platter-6',
    name: 'Royal Platter — 6 Person',
    categoryId: 'royal-platter',
    price: 9500,
    servingSize: '6 Persons',
    description: 'Refined sharing feast tailored for celebratory dinners of six.',
  },
  {
    id: 'royal-platter-8',
    name: 'Royal Platter — 8 Person',
    categoryId: 'royal-platter',
    price: 11000,
    servingSize: '8 Persons',
    description: 'Comprehensive royal banquet platter generously portioned for eight.',
  },

  // 04. ARABIAN SULTAN PLATTER
  {
    id: 'sultan-platter-10',
    name: 'Sultan Platter — 10 Person',
    categoryId: 'sultan-platter',
    price: 16000,
    servingSize: '10 Persons',
    description: 'Monumental banquet platter created for extended family feasts and gatherings.',
    imageKey: 'heroPlatter',
  },
  {
    id: 'sultan-platter-12',
    name: 'Sultan Platter — 12 Person',
    categoryId: 'sultan-platter',
    price: 18000,
    servingSize: '12 Persons',
    description: 'Grand twelve-guest Arabian celebration spread.',
  },
  {
    id: 'sultan-platter-15',
    name: 'Sultan Platter — 15 Person',
    categoryId: 'sultan-platter',
    price: 20000,
    servingSize: '15 Persons',
    description: 'Our largest communal Sultan Platter built to serve fifteen guests together.',
  },

  // 05. SPECIAL SET MENU
  {
    id: 'set-1',
    name: 'Set 1',
    categoryId: 'special-set-menu',
    price: 350,
    description: 'Arabian kabsa, chicken al-faham, egg and mixed raita.',
  },
  {
    id: 'set-2',
    name: 'Set 2',
    categoryId: 'special-set-menu',
    price: 500,
    description: 'Arabian kabsa, laham meshwi, egg and mixed raita.',
  },
  {
    id: 'set-3',
    name: 'Set 3',
    categoryId: 'special-set-menu',
    price: 450,
    description: 'Arabian kabsa, laham meshwi, chicken al-faham, egg and mixed raita.',
  },
  {
    id: 'set-4',
    name: 'Set 4',
    categoryId: 'special-set-menu',
    price: 450,
    description: 'Arabian kabsa, chicken al-faham, fish fillet mandi, egg and mixed raita.',
  },
  {
    id: 'set-5',
    name: 'Set 5',
    categoryId: 'special-set-menu',
    price: 550,
    description: 'Arabian kabsa, laham meshwi, fish fillet mandi, egg and mixed raita.',
  },
  {
    id: 'set-6',
    name: 'Set 6',
    categoryId: 'special-set-menu',
    price: 650,
    description: 'Arabian kabsa, laham meshwi, chicken al-faham, fish fillet mandi, egg and mixed raita.',
  },
  {
    id: 'set-7',
    name: 'Set 7',
    categoryId: 'special-set-menu',
    price: 350,
    description: 'Special fried rice, fried chicken and special vegetables.',
  },
  {
    id: 'set-8',
    name: 'Set 8',
    categoryId: 'special-set-menu',
    price: 500,
    description: 'Special fried rice, fried chicken, prawn masala and special vegetables.',
  },
  {
    id: 'set-9',
    name: 'Set 9',
    categoryId: 'special-set-menu',
    price: 400,
    description: 'Special fried rice, BBQ chicken and special vegetables.',
  },
  {
    id: 'set-10',
    name: 'Set 10',
    categoryId: 'special-set-menu',
    price: 480,
    description: 'Special fried rice, chicken mozzarella and special vegetables.',
  },

  // 06. APPETIZERS & SOUP
  {
    id: 'cashew-nut-salad',
    name: 'Cashew Nut Salad',
    categoryId: 'appetizers-soup',
    price: 500,
  },
  {
    id: 'hummus',
    name: 'Hummus',
    categoryId: 'appetizers-soup',
    price: 350,
    description: 'Creamy chickpea and tahini purée finished with olive oil.',
    isSignature: true,
    imageKey: 'hummusMezze',
  },
  {
    id: 'hummus-bil-laham',
    name: 'Hummus Bil Laham',
    categoryId: 'appetizers-soup',
    price: 550,
    description: 'Classic velvety hummus crowned with savory spiced meat.',
    imageKey: 'hummusMezze',
  },
  {
    id: 'french-fry',
    name: 'French Fry',
    categoryId: 'appetizers-soup',
    price: 250,
  },
  {
    id: 'arabian-chicken-shawarma',
    name: 'Arabian Chicken Shawarma',
    categoryId: 'appetizers-soup',
    price: 200,
  },
  {
    id: 'mixed-raita-salad',
    name: 'Mixed Raita / Salad',
    categoryId: 'appetizers-soup',
    price: 200,
  },
  {
    id: 'thai-soup',
    name: 'Thai Soup Thick / Clear',
    categoryId: 'appetizers-soup',
    price: 500,
  },
  {
    id: 'chicken-corn-soup',
    name: 'Chicken Corn Soup',
    categoryId: 'appetizers-soup',
    price: 350,
  },
  {
    id: 'chicken-vegetable-soup',
    name: 'Chicken Vegetable Soup',
    categoryId: 'appetizers-soup',
    price: 400,
  },

  // 07. ITALIAN TRADITIONAL PIZZA
  {
    id: 'meat-cheese-lovers',
    name: 'Meat & Cheese Lovers',
    categoryId: 'pizza',
    price: 1000,
  },
  {
    id: 'bbq-chicken-pizza',
    name: 'B.B.Q Chicken',
    categoryId: 'pizza',
    price: 800,
  },
  {
    id: 'american-beef-sausage',
    name: 'American Beef Sausage',
    categoryId: 'pizza',
    price: 900,
  },
  {
    id: 'spicy-chicken-pizza',
    name: 'Spicy Chicken',
    categoryId: 'pizza',
    price: 800,
  },
  {
    id: 'oriental-hot-pizza',
    name: 'Oriental Hot',
    categoryId: 'pizza',
    price: 800,
  },

  // 08. PAN ASIAN CUISINE
  {
    id: 'chef-special-fried-rice',
    name: 'Chef Special Fried Rice',
    categoryId: 'pan-asian',
    price: 500,
  },
  {
    id: 'special-mixed-chowmein',
    name: 'Special Mixed Chowmein',
    categoryId: 'pan-asian',
    price: 500,
  },
  {
    id: 'special-mixed-vegetables',
    name: 'Special Mixed Vegetables',
    categoryId: 'pan-asian',
    price: 450,
  },
  {
    id: 'chicken-chili-onion-masala',
    name: 'Chicken Chili Onion / Masala',
    categoryId: 'pan-asian',
    price: 450,
    reviewNote:
      'Consolidated from two duplicate listings on the original website pending confirmation of distinct variations.',
  },
  {
    id: 'prawn-garlic-sauce-masala',
    name: 'Prawn Garlic Sauce / Masala',
    categoryId: 'pan-asian',
    price: 600,
  },
  {
    id: 'beef-chili-onion',
    name: 'Beef Chili Onion',
    categoryId: 'pan-asian',
    price: 450,
  },
];

export const FEATURED_DISH_IDS: string[] = [
  'arabian-chicken-kabsa',
  'arabian-mutton-kabsa',
  'chicken-al-faham',
  'chicken-sistowk',
  'lahem-meshwi',
  'mutton-leg-mandi',
  'hummus',
  'grilled-king-prawn',
];

export const DRINKS_DESSERT_NOTICE =
  'Drinks and Desserts are listed as a category on Little Arabia’s original website without an itemised public price list. Please confirm daily selections and pricing directly with the restaurant by phone.';

export function formatBDT(amount: number): string {
  return `৳${amount.toLocaleString('en-US')}`;
}
