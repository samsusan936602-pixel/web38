import https from 'https';
import fs from 'fs';
import path from 'path';

// Stores likely to have shoe bags, laundry bags, medicine organizers, luggage dividers
const stores = [
  'https://www.bagail.com',
  'https://www.truffle.com',
  'https://www.dagnedover.com',
  'https://www.cuyana.com',
  'https://www.shophopare.com',
  'https://www.vincero.com',
  'https://www.packtlife.com',
  'https://www.travelsmith.com',
  'https://www.magellans.com',
  'https://www.containerstore.com',
  'https://www.simpletwin.com',
  'https://www.mec.ca',
  'https://www.gonoxgear.com',
  'https://www.loandsoleather.com',
  'https://www.peakpackers.com',
  'https://www.steripen.com',
  'https://shop.therow.com',
  'https://www.heathceramics.com',
  'https://www.misfitwearables.com',
  'https://www.apple.com',
];

// Focus on underrepresented categories
const targetKeywords = {
  'shoe-bags': ['shoe bag', 'shoe cover', 'shoe pouch', 'shoe carrier', 'boot bag', 'sneaker bag', 'shoe sleeve', 'shoe clip', 'shoe pack', 'shoe tote', 'shoe drawstring'],
  'laundry-bags': ['laundry bag', 'dirty clothes', 'wet bag', 'laundry pouch', 'soiled clothes', 'compression laundry', 'dirty clothes bag', 'laundry sack', 'wash bag', 'dirty bag'],
  'medicine-organizers': ['pill organizer', 'pill box', 'medicine organizer', 'pill case', 'medication organizer', 'travel pill', 'pill dispenser', 'first aid', 'medicine bag', 'pill pouch', 'pill container', 'medication case'],
  'luggage-dividers': ['luggage divider', 'suitcase divider', 'packing panel', 'luggage organizer panel', 'shelf divider', 'travel shelf', 'packing shelf', 'luggage strap', 'packing strap', 'packing folder'],
  'packing-cubes': ['packing cube', 'packing cell', 'compression bag', 'packing organizer', 'packing folder', 'cube set', 'compression cube', 'travel cube', 'packing system', 'pack-it', 'packing cube set'],
  'toiletry-organizers': ['toiletry', 'wash bag', 'washbag', 'grooming', 'shave bag', 'dopp kit', 'cosmetic bag', 'toilet bag', 'bathroom bag', 'amenity kit', 'shaving kit', 'toiletry bag', 'toiletry kit', 'toiletry case'],
  'document-holders': ['passport', 'document holder', 'ticket holder', 'travel wallet', 'passport holder', 'passport cover', 'travel document', 'boarding pass', 'id holder', 'card holder', 'money belt', 'neck pouch', 'luggage tag', 'passport case'],
  'business-travel': ['laptop sleeve', 'laptop bag', 'briefcase', 'document folio', 'commuter bag', 'messenger bag', 'business bag', 'tech organizer', 'cable organizer', 'laptop case', 'folio', 'tech pouch', 'cord organizer', 'electronics organizer', 'laptop backpack', 'commuter backpack'],
};

function fetchUrl(url, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' } }, (res) => {
      if ([301, 302, 307, 308].includes(res.statusCode)) {
        const loc = res.headers.location;
        if (loc) {
          const fullUrl = loc.startsWith('http') ? loc : new URL(loc, url).href;
          res.resume();
          return resolve(fetchUrl(fullUrl, timeoutMs));
        }
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error(`${res.statusCode}`));
      }
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.setTimeout(timeoutMs, () => { req.destroy(); reject(new Error('timeout')); });
  });
}

function stripHtml(html) {
  if (!html) return '';
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ').trim();
}

function categorizeProduct(title, bodyHtml, tags) {
  const tagStr = Array.isArray(tags) ? tags.join(' ') : (typeof tags === 'string' ? tags : '');
  const text = (title + ' ' + tagStr + ' ' + stripHtml(bodyHtml)).toLowerCase();
  let bestCat = null, bestScore = 0;
  for (const [cat, keywords] of Object.entries(targetKeywords)) {
    let score = 0;
    for (const kw of keywords) { if (text.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestCat;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function generateVariants(productId, basePrice) {
  const variantSets = [
    ['Standard', 'Pro', 'Deluxe'],
    ['Small', 'Medium', 'Large'],
    ['Single', '2-Pack', '3-Pack'],
    ['Onyx', 'Sage', 'Sand'],
    ['Black', 'Navy', 'Gray'],
    ['Classic', 'Premium', 'Elite'],
  ];
  const set = variantSets[productId.length % variantSets.length];
  return set.map((title, i) => ({
    id: `${productId}-v${i}`,
    title,
    price: Math.round((basePrice + i * basePrice * 0.15) * 100) / 100,
    available: i < 2,
    sku: `VY-${productId.slice(-6)}-${i}`,
  }));
}

async function main() {
  // Read existing products
  const existingPath = path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts');
  let existingRaw = fs.readFileSync(existingPath, 'utf-8');
  // Extract the array from "export const products: Product[] = [...];"
  const match = existingRaw.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
  if (!match) { console.log('Could not parse existing products'); return; }
  const existing = JSON.parse(match[1]);
  console.log(`Existing products: ${existing.length}`);

  const existingCats = {};
  existing.forEach(p => existingCats[p.category] = (existingCats[p.category] || 0) + 1);
  console.log('Existing cats:', JSON.stringify(existingCats));

  // Categories that need more
  const needMore = ['shoe-bags', 'laundry-bags', 'medicine-organizers', 'luggage-dividers'];
  const maxPerCat = 12;
  const allProducts = [...existing];
  const seenIds = new Set(existing.map(p => p.id));
  const seenSlugs = new Set(existing.map(p => p.slug));

  for (const store of stores) {
    const url = `${store}/products.json?limit=250`;
    process.stdout.write(`${store}... `);
    try {
      const raw = await fetchUrl(url, 8000);
      const data = JSON.parse(raw);
      const prods = data.products || [];
      let matched = 0;

      for (const p of prods) {
        if (seenIds.has(p.id)) continue;
        try {
          const tags = Array.isArray(p.tags) ? p.tags : (typeof p.tags === 'string' ? p.tags.split(',').map(t=>t.trim()).filter(Boolean) : []);
          const category = categorizeProduct(p.title, p.body_html, tags);
          if (!category) continue;

          // Only add if this category needs more
          const currentCount = allProducts.filter(x => x.category === category).length;
          if (!needMore.includes(category) || currentCount >= maxPerCat) continue;

          const imgs = p.images || [];
          const images = imgs
            .filter(img => img && img.src && img.src.includes('cdn.shopify.com'))
            .map(img => img.src.replace(/_\d+x\d*\.(jpg|jpeg|png|webp)/i, '_1000x.$1').replace(/\?\w+$/, ''))
            .filter((v, i, a) => a.indexOf(v) === i);

          if (images.length < 2) continue;

          const variants = p.variants || [];
          const price = parseFloat(variants[0]?.price || '0');
          if (price < 5) continue;

          const description = stripHtml(p.body_html);
          if (description.length < 50) continue;

          seenIds.add(p.id);
          const productId = `vy${allProducts.length + 1}`;
          let slug = slugify(p.title);
          let si = 2;
          while (seenSlugs.has(slug)) slug = `${slug}-${si++}`;
          seenSlugs.add(slug);

          allProducts.push({
            id: productId,
            slug,
            title: p.title.replace(/\s+/g, ' ').trim().slice(0, 120),
            description: description.length > 600 ? description.slice(0, 580).replace(/\s+\S*$/, '') + '.' : description,
            category,
            price,
            compareAtPrice: parseFloat(variants[0]?.compare_at_price || '0') || undefined,
            images: images.slice(0, 6),
            variants: generateVariants(productId, price),
            tags: tags.slice(0, 5),
            featured: false,
          });
          matched++;
        } catch (e) { /* skip */ }
      }
      console.log(`${prods.length} products, ${matched} added`);
    } catch (e) {
      console.log(`skip: ${e.message}`);
    }
  }

  const categoryCount = {};
  for (const p of allProducts) categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
  console.log('\nFinal distribution:', JSON.stringify(categoryCount));
  console.log(`Total: ${allProducts.length}`);

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  fs.writeFileSync(existingPath, ts);
  console.log('Updated products.ts');
}

main().catch(console.error);
