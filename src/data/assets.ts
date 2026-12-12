export interface EditorialAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectRatio: '16:9' | '4:3';
  category: string;
  isConceptPlaceholder: boolean;
}

/**
 * Centralized asset configuration.
 * All paths reference locally generated high-resolution culinary photography
 * representing Little Arabia's signature Arabian dishes and platters.
 * Replace any `src` URL here when migrating to original restaurant photography.
 */
export const EDITORIAL_ASSETS: Record<string, EditorialAsset> = {
  heroPlatter: {
    id: 'hero-platter',
    src: '/src/assets/images/hero_arabian_feast_clean_1797050320962.jpg',
    alt: 'Authentic Arabian grilled sharing platter with Chicken Al-Faham, Chicken Sistowk skewers, grilled lamb chops, clean saffron basmati rice, hummus, and warm flatbread on hammered copper',
    caption: 'Arabian Sharing Platter — Charcoal grills, clean saffron rice, hummus, and warm flatbread',
    aspectRatio: '16:9',
    category: 'Sharing Platters',
    isConceptPlaceholder: true,
  },
  signatureKabsa: {
    id: 'signature-kabsa',
    src: '/src/assets/images/signature_kabsa_1797048599996.jpg',
    alt: 'Traditional Arabian Chicken Kabsa served with aromatic spiced long-grain rice, blistered tomatoes, and whole spices',
    caption: 'Arabian Kabsa — Whole-spice infused basmati rice and slow-roasted chicken',
    aspectRatio: '4:3',
    category: 'Kabsa & Rice',
    isConceptPlaceholder: true,
  },
  charcoalGrills: {
    id: 'charcoal-grills',
    src: '/src/assets/images/charcoal_grills_1797048599279.jpg',
    alt: 'Charcoal-grilled Arabian platter with Chicken Al-Faham, Chicken Sistowk skewers, and Lahem Meshwi lamb chops with garlic dip and flatbread',
    caption: 'Charcoal Grills — Chicken Al-Faham, Chicken Sistowk, and Lahem Meshwi',
    aspectRatio: '4:3',
    category: 'Charcoal Grills',
    isConceptPlaceholder: true,
  },
  muttonMandi: {
    id: 'mutton-mandi',
    src: '/src/assets/images/mutton_mandi_feast_1797048599607.jpg',
    alt: 'Slow-cooked Mutton Leg Mandi over smoked saffron rice garnished with cashews and raisins, served with spiced salsa and raita',
    caption: 'Mutton Leg Mandi — Tender slow-roasted lamb leg on smoked saffron rice',
    aspectRatio: '4:3',
    category: 'Mandi',
    isConceptPlaceholder: true,
  },
  hummusMezze: {
    id: 'hummus-mezze',
    src: '/src/assets/images/hummus_mezze_1797048600343.jpg',
    alt: 'Classic Hummus and Hummus Bil Laham topped with spiced minced lamb, pine nuts, olive oil, sumac, and warm flatbread',
    caption: 'Mezze Table — Velvet Hummus and Hummus Bil Laham with warm flatbread',
    aspectRatio: '4:3',
    category: 'Appetizers & Mezze',
    isConceptPlaceholder: true,
  },
  kingPrawn: {
    id: 'king-prawn',
    src: '/src/assets/images/grilled_king_prawn_1797048601611.jpg',
    alt: 'Charcoal-grilled Arabian spiced King Prawns plated with herb-infused olive oil, charred lemon, and sea salt',
    caption: 'Grilled King Prawn — Fire-charred prawns finished with herb oil and lemon',
    aspectRatio: '4:3',
    category: 'Seafood',
    isConceptPlaceholder: true,
  },
};

export const GALLERY_ITEMS: EditorialAsset[] = [
  EDITORIAL_ASSETS.heroPlatter,
  EDITORIAL_ASSETS.signatureKabsa,
  EDITORIAL_ASSETS.charcoalGrills,
  EDITORIAL_ASSETS.muttonMandi,
  EDITORIAL_ASSETS.hummusMezze,
  EDITORIAL_ASSETS.kingPrawn,
];
