import fs from 'fs';
import path from 'path';

const catKw = {
  'packing-cubes': ['packing cube','packing cell','compression cube','travel cube','cube set','packing folder','camera cube','shoe cube','compression bag','vacuum bag','pack-it'],
  'shoe-bags': ['shoe bag','shoe cube','shoe pouch','shoe carrier','boot bag','sneaker bag','shoe sleeve','shoe storage','shoe clip'],
  'toiletry-organizers': ['toiletry','dopp kit','cosmetic bag','wash bag','shave bag','grooming','shaving kit','toilet bag','amenity kit','toiletry bag','toiletry kit'],
  'document-holders': ['passport','document holder','ticket holder','travel wallet','passport holder','passport cover','passport wallet','boarding pass','luggage tag','id holder','money belt','neck pouch','passport case'],
  'luggage-dividers': ['luggage divider','suitcase divider','packing panel','packing shelf','travel shelf','luggage strap','packing strap','luggage organizer','travel storage','packing system'],
  'laundry-bags': ['laundry bag','dirty clothes','wet bag','laundry pouch','laundry sack','compression laundry','dirty bag','stuff sack'],
  'medicine-organizers': ['pill organizer','pill box','medicine organizer','pill case','medication organizer','pill pouch','pill container','first aid','medicine bag','first / second aid'],
  'business-travel': ['laptop sleeve','laptop bag','briefcase','document folio','commuter bag','messenger bag','tech organizer','cable organizer','laptop case','tech pouch','cord organizer','electronics organizer','laptop backpack','commuter backpack','laptop tote','tech case','memory card','filter case','accessory case','camera pack','camera messenger','backpack','daypack','laptop carrying','laptop briefcase','carry-on','carry on','travel backpack','sling'],
};

function scoreCategory(title, tags, description, category) {
  const t = (title || '').toLowerCase();
  const tagStr = (tags || []).join(' ').toLowerCase();
  const d = (description || '').toLowerCase().slice(0, 400);
  const kws = catKw[category] || [];
  let score = 0;
  for (const kw of kws) {
    if (t.includes(kw)) score += 3;
    if (tagStr.includes(kw)) score += 2;
    if (d.includes(kw)) score += 1;
  }
  return score;
}

function bestCategory(title, tags, description) {
  let best = null, bestScore = 0;
  for (const cat of Object.keys(catKw)) {
    const s = scoreCategory(title, tags, description, cat);
    if (s > bestScore) { bestScore = s; best = cat; }
  }
  // Require at least score 3 (one title match or tag+desc match)
  return bestScore >= 3 ? best : null;
}

function main() {
  const existingPath = path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts');
  let raw = fs.readFileSync(existingPath, 'utf8');
  const match = raw.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
  if (!match) { console.log('Could not parse'); return; }
  const products = JSON.parse(match[1]);
  console.log(`Input: ${products.length} products`);

  const fixed = [];
  const removed = [];

  for (const p of products) {
    // Keep loss leader as-is
    if (p.tags && p.tags.includes('loss-leader')) {
      fixed.push(p);
      continue;
    }

    const newCat = bestCategory(p.title, p.tags, p.description);
    if (newCat) {
      if (newCat !== p.category) {
        console.log(`RECAT: ${p.title} | ${p.category} -> ${newCat}`);
      }
      fixed.push({ ...p, category: newCat });
    } else {
      removed.push(p);
      console.log(`REMOVE: ${p.title} (was: ${p.category})`);
    }
  }

  // Fix loss leader images — use real images from a luggage tag product
  const ll = fixed.find(p => p.tags && p.tags.includes('loss-leader'));
  if (ll) {
    const tagProduct = fixed.find(p => p.title.toLowerCase().includes('luggage tag') && !p.tags.includes('loss-leader'));
    if (tagProduct && tagProduct.images.length >= 2) {
      ll.images = tagProduct.images.slice(0, 2);
      console.log(`\nFixed loss leader images -> using: ${tagProduct.title}`);
      ll.images.forEach(img => console.log(`  ${img}`));
    } else {
      // Use any document-holders product images
      const docProd = fixed.find(p => p.category === 'document-holders' && p.images.length >= 2 && !p.tags.includes('loss-leader'));
      if (docProd) {
        ll.images = docProd.images.slice(0, 2);
        console.log(`\nFixed loss leader images -> using: ${docProd.title}`);
      }
    }
  }

  // Deduplicate slugs
  const slugSet = new Set();
  for (const p of fixed) {
    let slug = p.slug, i = 2;
    while (slugSet.has(slug)) slug = `${p.slug}-${i++}`;
    p.slug = slug;
    slugSet.add(slug);
  }

  // Re-number IDs
  fixed.forEach((p, i) => { p.id = `vy${i + 1}`; });

  // Stats
  const cats = {};
  fixed.forEach(p => cats[p.category] = (cats[p.category] || 0) + 1);
  console.log('\nFinal distribution:');
  console.log(JSON.stringify(cats, null, 2));
  console.log(`Total: ${fixed.length} (removed ${removed.length})`);

  // Verify no mismatches
  const mismatches = fixed.filter(p => {
    if (p.tags?.includes('loss-leader')) return false;
    return scoreCategory(p.title, p.tags, p.description, p.category) < 3;
  });
  console.log(`Remaining mismatches: ${mismatches.length}`);
  mismatches.forEach(p => console.log(`  ${p.category} | ${p.title}`));

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(fixed, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  fs.writeFileSync(existingPath, ts);
  console.log(`\nWritten ${fixed.length} products to ${existingPath}`);
}

main();
