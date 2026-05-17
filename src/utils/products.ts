export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  comparePrice?: number;
  category: string;
  images: string[];
  ingredients: string[];
  benefits: string[];
  skinType: string[];
  rating: number;
  reviewCount: number;
  badge?: string;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Silver Veil Serum',
    slug: 'silver-veil-serum',
    tagline: 'Molecular Renewal Complex',
    description: 'An advanced biotech serum infused with nano-silver particles and hyaluronic acid microspheres. Penetrates 10 layers deep to rebuild cellular architecture from within.',
    price: 285,
    comparePrice: 340,
    category: 'serums',
    images: ['/products/serum-1.jpg', '/products/serum-2.jpg', '/products/serum-3.jpg'],
    ingredients: ['Nano-Silver Complex', 'Hyaluronic Acid 4D', 'Peptide Matrix', 'Vitamin C Derivative', 'Squalane'],
    benefits: ['Deep hydration', 'Anti-aging', 'Brightening', 'Skin barrier repair'],
    skinType: ['All skin types', 'Mature skin', 'Dry skin'],
    rating: 4.9,
    reviewCount: 2847,
    badge: 'Bestseller',
    inStock: true,
  },
  {
    id: '2',
    name: 'Lunar Glow Moisturizer',
    slug: 'lunar-glow-moisturizer',
    tagline: 'Bio-Adaptive Hydration Shield',
    description: 'A revolutionary moisturizer that adapts to your skin\'s microbiome in real-time. Encapsulated silver ions create an invisible shield while delivering 72-hour hydration.',
    price: 195,
    category: 'moisturizers',
    images: ['/products/moisturizer-1.jpg', '/products/moisturizer-2.jpg'],
    ingredients: ['Bio-Adaptive Complex', 'Ceramide NP', 'Silver Ions', 'Niacinamide', 'Shea Butter'],
    benefits: ['72-hour hydration', 'Barrier protection', 'Anti-pollution', 'Radiance boost'],
    skinType: ['All skin types', 'Dehydrated skin'],
    rating: 4.8,
    reviewCount: 1923,
    badge: 'New',
    inStock: true,
  },
  {
    id: '3',
    name: 'Chrome Essence Toner',
    slug: 'chrome-essence-toner',
    tagline: 'Liquid Silver Preparation',
    description: 'A featherlight essence-toner hybrid that primes skin at the molecular level. Colloidal silver particles balance pH while fermented extracts boost absorption of subsequent products.',
    price: 145,
    category: 'toners',
    images: ['/products/toner-1.jpg', '/products/toner-2.jpg'],
    ingredients: ['Colloidal Silver', 'Fermented Rice Extract', 'Beta-Glucan', 'Centella Asiatica', 'Green Tea'],
    benefits: ['pH balancing', 'Pore refinement', 'Absorption boost', 'Soothing'],
    skinType: ['All skin types', 'Sensitive skin', 'Oily skin'],
    rating: 4.7,
    reviewCount: 1456,
    inStock: true,
  },
  {
    id: '4',
    name: 'Molecular Eye Complex',
    slug: 'molecular-eye-complex',
    tagline: 'Quantum Repair Eye Therapy',
    description: 'Precision-targeted eye treatment using biomimetic peptides and retinal microspheres. Addresses dark circles, fine lines, and puffiness through advanced molecular delivery.',
    price: 225,
    category: 'eye-care',
    images: ['/products/eye-1.jpg', '/products/eye-2.jpg'],
    ingredients: ['Biomimetic Peptides', 'Retinal Microspheres', 'Caffeine Complex', 'Vitamin K', 'Marine Collagen'],
    benefits: ['Dark circle reduction', 'Anti-wrinkle', 'De-puffing', 'Firming'],
    skinType: ['All skin types', 'Mature skin'],
    rating: 4.9,
    reviewCount: 987,
    badge: 'Award Winner',
    inStock: true,
  },
  {
    id: '5',
    name: 'Platinum Cleansing Balm',
    slug: 'platinum-cleansing-balm',
    tagline: 'Biotech Dissolution System',
    description: 'A transformative cleansing experience that melts makeup, SPF, and impurities using platinum-infused microemulsion technology. Leaves skin perfectly clean yet deeply nourished.',
    price: 125,
    category: 'cleansers',
    images: ['/products/cleanser-1.jpg', '/products/cleanser-2.jpg'],
    ingredients: ['Platinum Microemulsion', 'Moringa Oil', 'Rose Hip Extract', 'Vitamin E', 'Kaolin Clay'],
    benefits: ['Deep cleansing', 'Makeup removal', 'Nourishing', 'Non-stripping'],
    skinType: ['All skin types'],
    rating: 4.8,
    reviewCount: 2103,
    inStock: true,
  },
  {
    id: '6',
    name: 'Neural Night Mask',
    slug: 'neural-night-mask',
    tagline: 'Overnight Cellular Reset',
    description: 'A luxurious overnight treatment mask that works with your skin\'s circadian rhythm. Bio-intelligent capsules release active ingredients in sync with your sleep cycle.',
    price: 265,
    comparePrice: 310,
    category: 'masks',
    images: ['/products/mask-1.jpg', '/products/mask-2.jpg'],
    ingredients: ['Circadian Complex', 'Bakuchiol', 'Melatonin', 'Silk Amino Acids', 'Probiotics'],
    benefits: ['Overnight renewal', 'Deep repair', 'Anti-aging', 'Glow enhancement'],
    skinType: ['All skin types', 'Mature skin', 'Dull skin'],
    rating: 4.9,
    reviewCount: 756,
    badge: 'Limited Edition',
    inStock: true,
  },
  {
    id: '7',
    name: 'Helix SPF Shield',
    slug: 'helix-spf-shield',
    tagline: 'DNA-Guard Sun Defense',
    description: 'Next-generation sun protection with DNA repair enzymes. Invisible, weightless formula with SPF 50+ PA++++ that actually improves skin while protecting from UV and blue light.',
    price: 95,
    category: 'suncare',
    images: ['/products/spf-1.jpg', '/products/spf-2.jpg'],
    ingredients: ['DNA Repair Enzymes', 'Zinc Oxide', 'Astaxanthin', 'Vitamin C', 'Aloe Vera'],
    benefits: ['SPF 50+ PA++++', 'Blue light protection', 'DNA repair', 'Anti-aging'],
    skinType: ['All skin types'],
    rating: 4.8,
    reviewCount: 3201,
    badge: 'Bestseller',
    inStock: true,
  },
  {
    id: '8',
    name: 'Quantum Retinal Elixir',
    slug: 'quantum-retinal-elixir',
    tagline: 'Time-Release Renewal System',
    description: 'The most advanced retinal formulation available. Encapsulated retinaldehyde in a time-release matrix delivers powerful anti-aging without irritation.',
    price: 345,
    category: 'serums',
    images: ['/products/retinal-1.jpg', '/products/retinal-2.jpg'],
    ingredients: ['Encapsulated Retinaldehyde', 'Bakuchiol', 'Squalane', 'Centella', 'Madecassoside'],
    benefits: ['Anti-wrinkle', 'Cell turnover', 'Texture refinement', 'Collagen boost'],
    skinType: ['Mature skin', 'Normal skin', 'Combination skin'],
    rating: 4.9,
    reviewCount: 645,
    badge: 'Premium',
    inStock: true,
  },
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'serums', name: 'Serums', count: products.filter(p => p.category === 'serums').length },
  { id: 'moisturizers', name: 'Moisturizers', count: products.filter(p => p.category === 'moisturizers').length },
  { id: 'cleansers', name: 'Cleansers', count: products.filter(p => p.category === 'cleansers').length },
  { id: 'toners', name: 'Toners', count: products.filter(p => p.category === 'toners').length },
  { id: 'eye-care', name: 'Eye Care', count: products.filter(p => p.category === 'eye-care').length },
  { id: 'masks', name: 'Masks', count: products.filter(p => p.category === 'masks').length },
  { id: 'suncare', name: 'Sun Care', count: products.filter(p => p.category === 'suncare').length },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}
