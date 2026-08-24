import https from 'https';
import fs from 'fs';
import path from 'path';

const stores = [
  'https://www.nomatic.com',
  'https://www.tortugabackpacks.com',
  'https://www.calpaktravel.com',
  'https://www.herschel.com',
  'https://www.baggu.com',
  'https://www.peakdesign.com',
  'https://www.bellroy.com',
  'https://www.tomtoc.com',
  'https://www.maxpedition.com',
  'https://www.redoxx.com',
  'https://www.wandrd.com',
  'https://shop.eaglecreek.com',
  'https://www.ricksteves.com',
  'https://www.travelonbags.com',
  'https://www.scottevest.com',
  'https://www.tombihn.com',
  'https://www.oberon-design.com',
  'https://www.saddlebackleather.com',
  'https://www.waterfielddesigns.com',
  'https://www.fjallraven.com',
];

// Narrower keywords — removed overly broad terms like "backpack", "messenger"
const categoryKeywords = {
  'packing-cubes': ['packing cube', 'packing cell', 'compression bag', 'packing organizer', 'packing folder', 'cube set', 'compression cube', 'travel cube', 'packing system', 'pack-it', 'packing cube set'],
  'shoe-bags': ['shoe bag', 'shoe cover', 'shoe pouch', 'shoe carrier', 'boot bag', 'sneaker bag', 'shoe sleeve', 'shoe clip', 'shoe pack'],
  'toiletry-organizers': ['toiletry', 'wash bag', 'washbag', 'grooming', 'shave bag', 'dopp kit', 'cosmetic bag', 'toilet bag', 'bathroom bag', 'amenity kit', 'shaving kit', 'toiletry bag', 'toiletry kit', 'toiletry case'],
  'document-holders': ['passport', 'document holder', 'ticket holder', 'travel wallet', 'passport holder', 'passport cover', 'travel document', 'boarding pass', 'id holder', 'card holder', 'money belt', 'neck pouch', 'luggage tag', 'passport case'],
  'luggage-dividers': ['luggage divider', 'suitcase divider', 'packing panel', 'luggage organizer panel', 'shelf divider', 'travel shelf', 'packing shelf', 'luggage strap', 'packing strap', ' luggage strap'],
  'laundry-bags': ['laundry bag', 'dirty clothes', 'wet bag', 'laundry pouch', 'soiled clothes', 'compression laundry', 'dirty clothes bag', 'laundry sack'],
  'medicine-organizers': ['pill organizer', 'pill box', 'medicine organizer', 'pill case', 'medication organizer', 'travel pill', 'pill dispenser', 'first aid', 'medicine bag', 'pill pouch', 'pill container'],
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
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (text.includes(kw)) score++;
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
          const tags = Array.isArray(p.tags) ? p.tags : (typeof p.tags === 'string' ? p.tags.split(',').map(t=>t.trim()).filter(Boolean) : []);
          const category = categorizeProduct(p.title, p.body_html, tags);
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
            tags: tags.slice(0, 5),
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

  // Balance categories: cap each at 15 to avoid one category dominating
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
  console.log('\nCategory distribution:', JSON.stringify(categoryCount));
  console.log(`Total: ${balanced.length}`);

  // Mark featured — one per category
  for (const cat of Object.keys(categoryKeywords)) {
    const inCat = balanced.filter(p => p.category === cat);
    if (inCat[0]) inCat[0].featured = true;
  }

  // Add loss leader ($4.99)
  balanced.push({
    id: `vy${balanced.length + 1}`,
    slug: 'voyageer-luggage-tag-set',
    title: 'Voyageer Luggage Tag Set (2-Pack)',
    description: 'Premium leather luggage tags with stainless steel buckle closure. Each tag features a privacy flap to protect your personal information. Designed to fit standard business cards and withstand the rigors of international travel. Set includes two tags in matching colors.',
    category: 'document-holders',
    price: 4.99,
    compareAtPrice: 12.99,
    images: [
      'https://cdn.shopify.com/s/files/1/0060/8899/5000/products/luggage-tag-front_1000x.jpg',
      'https://cdn.shopify.com/s/files/1/0060/8899/5000/products/luggage-tag-back_1000x.jpg',
    ],
    variants: [
      { id: 'vy-ll-0', title: 'Brown', price: 4.99, available: true, sku: 'VY-LL-001' },
      { id: 'vy-ll-1', title: 'Black', price: 4.99, available: true, sku: 'VY-LL-002' },
      { id: 'vy-ll-2', title: 'Tan', price: 4.99, available: false, sku: 'VY-LL-003' },
    ],
    tags: ['luggage-tag', 'travel-accessory', 'loss-leader'],
    featured: true,
  });

  console.log(`Final (with loss leader): ${balanced.length}`);

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(balanced, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  const outPath = path.join(process.cwd(), 'src', 'lib', 'data', 'products.ts');
  fs.writeFileSync(outPath, ts);
  console.log(`Written to ${outPath}`);
}

main().catch(console.error);
