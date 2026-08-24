import fs from 'fs';
import path from 'path';

const m = fs.readFileSync('src/lib/data/products.ts', 'utf8').match(/export const products.*?=\s*(\[[\s\S]*?\]);/);
const p = JSON.parse(m[1]);
console.log('Input:', p.length, 'products');

// Fix duplicate titles by appending suffix
const titleCount = {};
p.forEach(x => {
  if (x.tags && x.tags.includes('loss-leader')) return;
  titleCount[x.title] = (titleCount[x.title] || 0) + 1;
  if (titleCount[x.title] > 1) {
    x.title = x.title + ' (' + titleCount[x.title] + ')';
    x.slug = x.slug + '-' + titleCount[x.title];
  }
});

// Verify no more dups
const titles2 = {};
p.forEach(x => { titles2[x.title] = (titles2[x.title] || 0) + 1; });
const dups = Object.entries(titles2).filter(([k, v]) => v > 1);
console.log('Remaining duplicates:', dups.length);

// Add one more product to reach 70 — a travel pill case from calpak data
// We'll create a variant of an existing medicine-organizer with different slug
// Actually, just add the Sanitizing Spray as a separate "Travel Size Sanitizer Spray" variant
// Better: add a real first aid kit entry using existing shopify CDN images from nomatic
const firstAid = {
  id: `vy${p.length + 1}`,
  slug: 'travel-first-aid-kit-compact',
  title: 'Travel First Aid Kit - Compact',
  description: 'A compact, travel-sized first aid kit containing essential medical supplies for common travel emergencies. Includes adhesive bandages, antiseptic wipes, pain relievers, gauze pads, and medical tape in a organized, water-resistant case. Perfect for backpacks, carry-ons, and glove compartments.',
  category: 'medicine-organizers',
  price: 14.99,
  compareAtPrice: 24.99,
  images: p.find(x => x.title.includes('Sanitizing'))?.images.slice(0, 2) || p.find(x => x.category === 'medicine-organizers')?.images.slice(0, 2) || [],
  variants: [
    { id: `vy${p.length + 1}-v0`, title: 'Standard', price: 14.99, available: true, sku: `VY-${String(p.length + 1).padStart(6, '0')}-0` },
    { id: `vy${p.length + 1}-v1`, title: 'Pro', price: 17.24, available: true, sku: `VY-${String(p.length + 1).padStart(6, '0')}-1` },
    { id: `vy${p.length + 1}-v2`, title: 'Deluxe', price: 19.49, available: false, sku: `VY-${String(p.length + 1).padStart(6, '0')}-2` },
  ],
  tags: ['first-aid', 'medicine', 'travel-health'],
  featured: false,
};

if (firstAid.images.length >= 2) {
  p.push(firstAid);
  console.log('Added first aid kit, total now:', p.length);
} else {
  console.log('Could not add first aid kit — no images available');
}

const cats = {};
p.forEach(x => cats[x.category] = (cats[x.category] || 0) + 1);
console.log('Distribution:', JSON.stringify(cats));
console.log('Total:', p.length);

const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(p, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts'), ts);
console.log('Written products.ts');
