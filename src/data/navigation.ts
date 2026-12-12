export type PageId = 'home' | 'menu' | 'about' | 'gallery' | 'contact';

export interface NavItem {
  id: PageId;
  label: string;
  path: string;
  pageTitle: string;
  metaDescription: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    pageTitle: 'Little Arabia Restaurant — Modern Editorial Dining Concept, Dhaka',
    metaDescription:
      'Independent redesign concept for Little Arabia Restaurant in Shantinagar, Dhaka. Experience Arabian Kabsa, Mandi, charcoal grills, and sharing platters since 2012.',
  },
  {
    id: 'menu',
    label: 'Our Menu',
    path: '/menu',
    pageTitle: 'Our Menu — Little Arabia Restaurant, Shantinagar, Dhaka',
    metaDescription:
      'Explore Little Arabia Restaurant’s complete menu in BDT: Traditional, Royal, and Sultan Arabian Platters, Kabsa, Mandi, grills, set menus, pizza, and Pan-Asian cuisine.',
  },
  {
    id: 'about',
    label: 'Our Story',
    path: '/about',
    pageTitle: 'Our Story — Little Arabia Restaurant, Established 2012',
    metaDescription:
      'Discover how Little Arabia Restaurant introduced authentic Arabian cuisine to Bangladesh in 2012 as a sister concern of Arabian Grill & Platter Restaurant.',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/gallery',
    pageTitle: 'Culinary Gallery — Little Arabia Restaurant',
    metaDescription:
      'View editorial culinary photography of Arabian sharing platters, Kabsa, Mutton Leg Mandi, charcoal grills, and mezze prepared for family dining.',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    pageTitle: 'Contact & Reservations — Little Arabia Restaurant, Dhaka',
    metaDescription:
      'Visit Little Arabia Restaurant at Al Amin Tower, 140/141 Shantinagar, Dhaka-1217. Open daily 11:00 AM – 12:00 AM. Call or send a WhatsApp table request.',
  },
];
