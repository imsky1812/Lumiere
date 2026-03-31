export const products = [
  {
    id: 'p1',
    name: 'Obsidian Runner',
    price: 450,
    category: 'Shoes',
    sizes: ['8', '9', '10', '11'],
    colors: ['#0e0e13', '#48474d'],
    image: 'https://picsum.photos/seed/shoes1/800/1000',
    badges: ['New'],
    rating: 4.8,
    reviews: 124,
    description: 'A structural take on the athletic silhouette. Engineered for the urban landscape with high-traction soles and technical mesh.',
    inStock: true
  },
  {
    id: 'p2',
    name: 'Structural Blazer',
    price: 890,
    category: 'Outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#0e0e13', '#19191f'],
    image: 'https://picsum.photos/seed/jacket1/800/1000',
    badges: ['Atelier'],
    rating: 4.9,
    reviews: 42,
    description: 'Precision-cut for a redefine silhouette. This blazer bridges the gap between formal structure and technical utility.',
    inStock: true
  },
  {
    id: 'p3',
    name: 'Monolith Tote',
    price: 1200,
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['#0e0e13'],
    image: 'https://picsum.photos/seed/bag1/800/1000',
    badges: ['Limited'],
    rating: 5.0,
    reviews: 18,
    description: 'A seamless vessel crafted from a single sheet of reinforced technical fabric. Zero lines, absolute volume.',
    inStock: true
  },
  {
    id: 'p4',
    name: 'Eclipse Visor',
    price: 320,
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['#0e0e13'],
    image: 'https://picsum.photos/seed/acc1/800/1000',
    badges: ['New'],
    rating: 4.4,
    reviews: 56,
    description: 'Angular titanium frames housing polarized lenses. Full UV400 protection with an anti-reflective inner coating.',
    inStock: true
  },
  {
    id: 'p5',
    name: 'Atelier Noir Shell',
    price: 1450,
    category: 'Outerwear',
    sizes: ['M', 'L', 'XL'],
    colors: ['#0e0e13'],
    image: 'https://picsum.photos/seed/noir-shell/800/1000',
    badges: ['Signature'],
    rating: 4.9,
    reviews: 89,
    description: 'The pinnacle of the Noir collection. A 3-layer waterproof membrane designed with intentional asymmetry.',
    inStock: true
  }
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
};
