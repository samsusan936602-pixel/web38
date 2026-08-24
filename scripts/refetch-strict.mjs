import https from 'https';
import fs from 'fs';
import path from 'path';

const stores = [
  'https://www.nomatic.com',
  'https://www.calpaktravel.com',
  'https://www.tomtoc.com',
  'https://www.wandrd.com',
  'https://www.tombihn.com',
  'https://www.dagnedover.com',
  'https://www.tortugabackpacks.com',
  'https://www.herschel.com',
  'https://www.maxpedition.com',
  'https://www.redoxx.com',
  'https://www.scottevest.com',
  'https://www.fjallraven.com',
  'https://shop.eaglecreek.com',
  'https://www.ricksteves.com',
  'https://www.travelonbags.com',
  'https://www.bellroy.com',
  'https://www.baggu.com',
  'https://www.oberon-design.com',
  'https://www.saddlebackleather.com',
  'https://www.waterfielddesigns.com',
];

// Strict title-based keywords — title MUST contain at least one keyword
const catKw = {
  'packing-cubes': ['packing cube','packing cell','compression cube','travel cube','cube set','packing folder','camera cube','compression bag','vacuum bag'],
  'shoe-bags': ['shoe bag','shoe cube','shoe pouch','shoe carrier','boot bag','sneaker bag','shoe sleeve','shoe storage','shoe clip'],
  'toiletry-organizers': ['toiletry','dopp kit','cosmetic bag','wash bag','shave bag','grooming','shaving kit','toilet bag','amenity kit','toiletry bag'],
  'document-holders': ['passport','document holder','ticket holder','travel wallet','passport holder','passport cover','passport wallet','boarding pass','luggage tag','id holder','money belt','neck pouch','passport case'],
  'luggage-dividers': ['luggage divider','suitcase divider','packing panel','packing shelf','travel shelf','luggage strap','packing strap','luggage organizer','travel storage'],
  'laundry-bags': ['laundry bag','dirty clothes','wet bag','laundry pouch','laundry sack','compression laundry','dirty bag','stuff sack'],
  'medicine-organizers': ['pill organizer','pill box','medicine organizer','pill case','medication organizer','pill pouch','pill container','first aid','medicine bag'],
  'business-travel': ['laptop sleeve','laptop bag','briefcase','document folio','commuter bag','messenger bag','tech organizer','cable organizer','laptop case','tech pouch','cord organizer','electronics organizer','laptop backpack','commuter backpack','laptop tote','tech case','camera pack','camera messenger','daypack'],
};

function fetchUrl(url, timeoutMs = 7000) {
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

// Categorize by title ONLY — strict matching
function categorizeByTitle(title) {
  const t = (title || '').toLowerCase();
  let bestCat = null, bestScore = 0;
  for (const [cat, kws] of Object.entries(catKw)) {
    let score = 0;
    for (const kw of kws) {
      if (t.includes(kw)) score++;
    }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestScore > 0 ? bestCat : null;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function generateVariants(productId, basePrice) {
  const sets = [
    ['Standard','Pro','Deluxe'],
    ['Small','Medium','Large'],
    ['Single','2-Pack','3-Pack'],
    ['Onyx','Sage','Sand'],
    ['Black','Navy','Gray'],
    ['Classic','Premium','Elite'],
  ];
  const set = sets[productId.length % sets.length];
  return set.map((title, i) => ({
    id: `${productId}-v${i}`,
    title,
    price: Math.round((basePrice + i * basePrice * 0.15) * 100) / 100,
    available: i < 2,
    sku: `VY-${productId.slice(-6)}-${i}`,
  }));
}

async function main() {
  const allProducts = [];
  const seenIds = new Set();
  const perCatTarget = 12;

  for (const store of stores) {
    // Check if we have enough products in all categories
    const counts = {};
    allProducts.forEach(p => counts[p.category] = (counts[p.category]||0)+1);
    const allFull = Object.keys(catKw).every(c => (counts[c]||0) >= perCatTarget);
    if (allFull) { console.log('All categories full, stopping'); break; }

    const url = `${store}/products.json?limit=250`;
    process.stdout.write(`${store}... `);
    try {
      const raw = await fetchUrl(url, 7000);
      const data = JSON.parse(raw);
      const prods = data.products || [];
      let matched = 0;

      for (const p of prods) {
        if (seenIds.has(p.id)) continue;
        try {
          const category = categorizeByTitle(p.title);
          if (!category) continue;

          // Skip if category is full
          const catCount = allProducts.filter(x => x.category === category).length;
          if (catCount >= perCatTarget) continue;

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
          allProducts.push({
            id: productId,
            slug: slugify(p.title),
            title: p.title.replace(/\s+/g, ' ').trim().slice(0, 120),
            description: description.length > 600 ? description.slice(0, 580).replace(/\s+\S*$/, '') + '.' : description,
            category,
            price,
            compareAtPrice: parseFloat(variants[0]?.compare_at_price || '0') || undefined,
            images: images.slice(0, 6),
            variants: generateVariants(productId, price),
            tags: (Array.isArray(p.tags) ? p.tags : (typeof p.tags === 'string' ? p.tags.split(',').map(t=>t.trim()).filter(Boolean) : [])).slice(0, 5),
            featured: false,
          });
          matched++;
        } catch (e) { /* skip */ }
      }
      console.log(`${prods.length} products, ${matched} matched`);
    } catch (e) {
      console.log(`skip: ${e.message}`);
    }
  }

  // Deduplicate slugs
  const slugSet = new Set();
  for (const p of allProducts) {
    let slug = p.slug, i = 2;
    while (slugSet.has(slug)) slug = `${p.slug}-${i++}`;
    p.slug = slug;
    slugSet.add(slug);
  }

  // Re-number IDs
  allProducts.forEach((p, i) => { p.id = `vy${i + 1}`; });

  // Mark featured — one per category
  for (const cat of Object.keys(catKw)) {
    const inCat = allProducts.filter(p => p.category === cat);
    if (inCat[0]) inCat[0].featured = true;
  }

  // Add loss leader — use real images from a luggage tag product
  const tagProduct = allProducts.find(p => p.title.toLowerCase().includes('luggage tag'));
  const lossLeaderImages = tagProduct ? tagProduct.images.slice(0, 2) : allProducts.find(p => p.category === 'document-holders')?.images.slice(0, 2) || [];

  allProducts.push({
    id: `vy${allProducts.length + 1}`,
    slug: 'voyageer-luggage-tag-set',
    title: 'Voyageer Luggage Tag Set (2-Pack)',
    description: 'Premium leather luggage tags with stainless steel buckle closure. Each tag features a privacy flap to protect your personal information. Designed to fit standard business cards and withstand the rigors of international travel. Set includes two tags in matching colors.',
    category: 'document-holders',
    price: 4.99,
    compareAtPrice: 12.99,
    images: lossLeaderImages,
    variants: [
      { id: 'vy-ll-0', title: 'Brown', price: 4.99, available: true, sku: 'VY-LL-001' },
      { id: 'vy-ll-1', title: 'Black', price: 4.99, available: true, sku: 'VY-LL-002' },
      { id: 'vy-ll-2', title: 'Tan', price: 4.99, available: false, sku: 'VY-LL-003' },
    ],
    tags: ['luggage-tag', 'travel-accessory', 'loss-leader'],
    featured: true,
  });

  // Stats
  const cats = {};
  allProducts.forEach(p => cats[p.category] = (cats[p.category]||0)+1);
  console.log('\nFinal distribution:');
  console.log(JSON.stringify(cats, null, 2));
  console.log(`Total: ${allProducts.length}`);

  // Verify: all products (except loss leader) have title matching category
  const mismatches = allProducts.filter(p => {
    if (p.tags?.includes('loss-leader')) return false;
    return !categorizeByTitle(p.title);
  });
  console.log(`Title mismatches: ${mismatches.length}`);

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(allProducts, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  const outPath = path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts');
  fs.writeFileSync(outPath, ts);
  console.log(`Written ${allProducts.length} products to ${outPath}`);
}

main().catch(console.error);
