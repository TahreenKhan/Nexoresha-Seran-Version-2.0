export interface Perfume {
  id: string;
  name: string;
  category: 'Men' | 'Women' | 'Unisex' | 'Oud' | 'Luxury';
  description: string;
  longDescription: string;
  price: number; // base price for 30ml
  sizes: number[]; // e.g. [30, 50, 100]
  notes: ('Woody' | 'Floral' | 'Fresh' | 'Oriental' | 'Citrus')[];
  image: string;
  topNotes: string;
  heartNotes: string;
  baseNotes: string;
  isFeatured: boolean;
  isLatest: boolean;
  rating: number;
  bestSeller: boolean;
}

export const PERFUMES: Perfume[] = [
  {
    id: '1',
    name: 'Oud Imperiale',
    category: 'Oud',
    description: 'A majestic scent of rare Cambodian oud, wrapped in rich leather and saffron.',
    longDescription: 'Oud Imperiale is a bold, majestic scent that represents the pinnacle of luxury perfumery. Crafted with rare Cambodian oud and paired with spicy saffron, leather, and warm amber, it delivers a commanding presence and an unforgettable trail.',
    price: 12500,
    sizes: [30, 50, 100],
    notes: ['Oud', 'Oriental', 'Woody'] as any[],
    image: '/oud_perfume.png',
    topNotes: 'Saffron, Nutmeg, Lavender',
    heartNotes: 'Cambodian Oud, Leather, Warm Asphalt',
    baseNotes: 'Patchouli, Amber, Sandalwood',
    isFeatured: true,
    isLatest: false,
    rating: 4.9,
    bestSeller: true
  },
  {
    id: '2',
    name: 'Seran Mystique',
    category: 'Luxury',
    description: 'The signature identity of Seran. A mysterious blend of fresh citrus and warm sandalwood.',
    longDescription: 'Seran Mystique is the signature creation of Nexoresha Seran. A mysterious, complex, and sophisticated perfume that masterfully blends vibrant Italian bergamot with rare Mysore sandalwood, exotic cardamom, and dry vetiver.',
    price: 14000,
    sizes: [30, 50, 100],
    notes: ['Citrus', 'Woody', 'Fresh'] as any[],
    image: '/signature_perfume.png',
    topNotes: 'Bergamot, Grapefruit, Cardamom',
    heartNotes: 'Black Pepper, Vetiver, Cedarwood',
    baseNotes: 'Mysore Sandalwood, Musk, Ambergris',
    isFeatured: true,
    isLatest: true,
    rating: 5.0,
    bestSeller: true
  },
  {
    id: '3',
    name: 'Nuit Blanche',
    category: 'Women',
    description: 'An intoxicating floral bouquet capturing the sensuality of Parisian nights.',
    longDescription: 'Nuit Blanche captures the sparkling energy and velvety depth of a midnight stroll in Paris. Built around a core of precious tuberose and jasmine grandiflorum, it settles into a highly sensual trail of white musk and dark patchouli.',
    price: 9800,
    sizes: [30, 50, 100],
    notes: ['Floral', 'Fresh'] as any[],
    image: '/women_perfume.png',
    topNotes: 'Pear, Neroli, Bergamot',
    heartNotes: 'Tuberose, Orange Blossom, Jasmine',
    baseNotes: 'White Musk, Vanilla, Patchouli',
    isFeatured: true,
    isLatest: false,
    rating: 4.8,
    bestSeller: false
  },
  {
    id: '4',
    name: 'L\'Homme Sauvage',
    category: 'Men',
    description: 'Bold, rugged elegance. Fresh vetiver and citrus anchored by deep cedarwood.',
    longDescription: 'Designed for the modern gentleman, L\'Homme Sauvage combines raw masculine power with refined sophistication. Crisp notes of grapefruit and pepper lead into earthy vetiver and are anchored by deep cedarwood and warm benzoin.',
    price: 10500,
    sizes: [30, 50, 100],
    notes: ['Fresh', 'Woody', 'Citrus'] as any[],
    image: '/men_perfume.png',
    topNotes: 'Sichuan Pepper, Bergamot, Grapefruit',
    heartNotes: 'Lavender, Vetiver, Geranium',
    baseNotes: 'Cedarwood, Patchouli, Benzoin',
    isFeatured: false,
    isLatest: true,
    rating: 4.7,
    bestSeller: true
  },
  {
    id: '5',
    name: 'Aura d\'Or',
    category: 'Luxury',
    description: 'A warm golden aura of amber and Madagascar vanilla, kissed by damask rose.',
    longDescription: 'Aura d\'Or envelopes the wearer in a glowing, golden scent cloud. It opens with sweet cinnamon and Damascus rose, melts into rich amber and benzoin, and finishes with a velvety Madagascar vanilla that lingers for over 12 hours.',
    price: 16500,
    sizes: [50, 100], // Premium sizes only
    notes: ['Oriental', 'Floral'] as any[],
    image: '/signature_perfume.png',
    topNotes: 'Cinnamon, Rose Water, Plum',
    heartNotes: 'Damask Rose, Amber, Honey',
    baseNotes: 'Madagascar Vanilla, Benzoin, Tonka Bean',
    isFeatured: true,
    isLatest: true,
    rating: 4.9,
    bestSeller: false
  },
  {
    id: '6',
    name: 'Esprit de Fleur',
    category: 'Unisex',
    description: 'A refreshing, sun-drenched breeze of Mediterranean orange blossom and sea salt.',
    longDescription: 'Esprit de Fleur captures the light, airy spirit of the Amalfi Coast. Sun-drenched orange blossoms and Sicilian citrus are salted by marine sea breezes, creating a refreshing yet sophisticated unisex fragrance for warm summer afternoons.',
    price: 8900,
    sizes: [30, 50, 100],
    notes: ['Floral', 'Citrus', 'Fresh'] as any[],
    image: '/women_perfume.png',
    topNotes: 'Amalfi Lemon, Neroli, Sea Salt',
    heartNotes: 'Orange Blossom, Jasmine Sambac, Rosemary',
    baseNotes: 'White Musk, Driftwood, Amber',
    isFeatured: false,
    isLatest: true,
    rating: 4.6,
    bestSeller: false
  },
  {
    id: '7',
    name: 'Santal de l\'Est',
    category: 'Oud',
    description: 'An exotic journey through silent spice markets, powered by creamy sandalwood and oud.',
    longDescription: 'Santal de l\'Est takes inspiration from eastern trading routes. An extremely warm, creamy sandalwood profile is elevated by dark oud wood, cardamom spices, and papyrus, creating a dry, sophisticated, and intellectual scent.',
    price: 13200,
    sizes: [30, 50, 100],
    notes: ['Woody', 'Oriental'] as any[],
    image: '/oud_perfume.png',
    topNotes: 'Cardamom, Cinnamon, Coriander',
    heartNotes: 'Papyrus, Cedarwood, Iris',
    baseNotes: 'Sandalwood, Oud, Leather, Amber',
    isFeatured: false,
    isLatest: false,
    rating: 4.8,
    bestSeller: false
  },
  {
    id: '8',
    name: 'Jardin Rose',
    category: 'Women',
    description: 'A morning stroll in a blooming rose garden, fresh, modern, and vibrant.',
    longDescription: 'Jardin Rose redefines the classic rose fragrance. It presents a modern, fresh rose petal profile, sweetened with juicy lychee, brightened with bergamot, and resting on a clean bed of white musk and cedarwood.',
    price: 11200,
    sizes: [30, 50, 100],
    notes: ['Floral', 'Citrus'] as any[],
    image: '/women_perfume.png',
    topNotes: 'Bergamot, Lychee, Rhubarb',
    heartNotes: 'Damask Rose, Peony, Petalia',
    baseNotes: 'Musk, Cashmeran, Cedarwood',
    isFeatured: false,
    isLatest: true,
    rating: 4.7,
    bestSeller: false
  }
];
