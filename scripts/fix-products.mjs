import https from 'https';
import fs from 'fs';
import path from 'path';

// Stores to fetch from - focus on travel organization products
const stores = [
  'https://www.nomatic.com',
  'https://www.tortugabackpacks.com',
  'https://www.calpaktravel.com',
  'https://www.herschel.com',
  'https://www.tomtoc.com',
  'https://www.wandrd.com',
  'https://www.tombihn.com',
  'https://www.dagnedover.com',
  'https://www.baggu.com',
  'https://www.bellroy.com',
  'https://www.maxpedition.com',
  'https://www.fjallraven.com',
  'https://www.redoxx.com',
  'https://www.scottevest.com',
  'https://www.ricksteves.com',
  'https://shop.eaglecreek.com',
  'https://www.travelonbags.com',
  'https://www.oberon-design.com',
  'https://www.saddlebackleather.com',
  'https://www.waterfielddesigns.com',
];

// Strict category keywords - title MUST match
const categoryKeywords = {
  'packing-cubes': ['packing cube', 'packing cell', 'compression cube', 'travel cube', 'packing system', 'cube set', 'packing folder', 'camera cube'],
  'shoe-bags': ['shoe bag', 'shoe cube', 'shoe pouch', 'shoe carrier', 'boot bag', 'sneaker bag', 'shoe sleeve', 'shoe storage'],
  'toiletry-organizers': ['toiletry', 'dopp kit', 'cosmetic bag', 'wash bag', 'shave bag', 'grooming', 'shaving kit', 'toilet bag', 'amenity kit'],
  'document-holders': ['passport', 'document holder', 'ticket holder', 'travel wallet', 'passport holder', 'passport cover', 'passport wallet', 'boarding pass', 'luggage tag', 'id holder', 'money belt', 'neck pouch'],
  'luggage-dividers': ['luggage divider', 'suitcase divider', 'packing panel', 'packing shelf', 'travel shelf', 'luggage strap', 'packing strap', 'packing folder', 'luggage organizer'],
  'laundry-bags': ['laundry bag', 'dirty clothes bag', 'wet bag', 'laundry pouch', 'laundry sack', 'compression laundry'],
  'medicine-organizers': ['pill organizer', 'pill box', 'medicine organizer', 'pill case', 'medication organizer', 'pill pouch', 'pill container', 'first aid', 'medicine bag'],
  'business-travel': ['laptop sleeve', 'laptop bag', 'briefcase', 'document folio', 'commuter bag', 'messenger bag', 'tech organizer', 'cable organizer', 'laptop case', 'tech pouch', 'cord organizer', 'electronics organizer', 'laptop backpack', 'commuter backpack', 'laptop tote'],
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

// STRICT matching: title must contain keyword
function categorizeByTitle(title) {
  const t = title.toLowerCase();
  let bestCat = null, bestScore = 0;
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (t.includes(kw)) score++;
    }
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
  const allProducts = [];
  const seenIds = new Set();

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
          // STRICT: categorize by TITLE ONLY
          const category = categorizeByTitle(p.title);
          if (!category) continue;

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

  // Cap per category at 15 for balance
  const categoryCap = 15;
  const balanced = [];
  const catCount = {};
  for (const p of allProducts) {
    catCount[p.category] = (catCount[p.category] || 0) + 1;
    if (catCount[p.category] <= categoryCap) {
      balanced.push(p);
    }
  }

  // Deduplicate slugs
  const slugSet = new Set();
  for (const p of balanced) {
    let slug = p.slug, i = 2;
    while (slugSet.has(slug)) slug = `${p.slug}-${i++}`;
    p.slug = slug;
    slugSet.add(slug);
  }

  // Re-number IDs
  balanced.forEach((p, i) => { p.id = `vy${i + 1}`; });

  const categoryCount = {};
  for (const p of balanced) categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
  console.log('\nStrict matching distribution:', JSON.stringify(categoryCount));
  console.log(`Total: ${balanced.length}`);

  // Mark featured — one per category
  for (const cat of Object.keys(categoryKeywords)) {
    const inCat = balanced.filter(p => p.category === cat);
    if (inCat[0]) inCat[0].featured = true;
  }

  // Add loss leader with REAL Shopify CDN image from an actual product
  // Find a real luggage tag product to use its images
  const realTag = balanced.find(p => p.title.toLowerCase().includes('luggage tag') && p.images.length >= 2);
  const lossLeaderImages = realTag ? realTag.images.slice(0, 2) : balanced.find(p => p.category === 'document-holders')?.images.slice(0, 2) || [];

  if (lossLeaderImages.length >= 2) {
    balanced.push({
      id: `vy${balanced.length + 1}`,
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
  }

  console.log(`Final (with loss leader): ${balanced.length}`);

  // Verify: all products have title matching their category
  const mismatches = balanced.filter(p => {
    const t = p.title.toLowerCase();
    const kws = categoryKeywords[p.category];
    return !kws.some(kw => t.includes(kw));
  });
  // Exclude loss leader from mismatch check
  const realMismatches = mismatches.filter(p => !p.tags?.includes('loss-leader'));
  console.log(`Title-category mismatches (excluding loss leader): ${realMismatches.length}`);
  realMismatches.forEach(p => console.log(`  MISMATCH: ${p.category} | ${p.title}`));

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(balanced, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  const outPath = path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts');
  fs.writeFileSync(outPath, ts);
  console.log(`\nWritten to ${outPath}`);
}

main().catch(console.error);
