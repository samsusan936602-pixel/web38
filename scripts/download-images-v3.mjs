import https from 'https';
import fs from 'fs';
import path from 'path';
import { createWriteStream } from 'fs';

const outDir = path.join(process.cwd(), 'public', 'images', 'products');
const mapPath = path.join(outDir, '_map.json');
fs.mkdirSync(outDir, { recursive: true });

// Read current products - but FIRST check if we already have a map from partial run
let urlMap = new Map();
if (fs.existsSync(mapPath)) {
  const oldMap = JSON.parse(fs.readFileSync(mapPath, 'utf-8'));
  for (const [url, local] of Object.entries(oldMap)) {
    if (fs.existsSync(path.join(process.cwd(), 'public', local))) {
      urlMap.set(url, local);
    }
  }
  console.log(`Resumed with ${urlMap.size} existing downloads`);
}

// Re-read original products from git or backup - but products.ts may already be partially modified
// So let's collect ALL urls from current products.ts, treating both http and /images/ paths
const m = fs.readFileSync('src/lib/data/products.ts', 'utf-8').match(/export const products.*?=\s*(\[[\s\S]*?\]);/);
const products = JSON.parse(m[1]);

// Collect all remote URLs that still need downloading
const allUrls = new Set();
for (const p of products) {
  for (const img of p.images) {
    if (img.startsWith('http')) allUrls.add(img);
  }
}
const urls = [...allUrls];
console.log(`URLs still remote: ${urls.length}, already local: ${urlMap.size}`);

function download(url, dest, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if ([301,302,307,308].includes(res.statusCode)) {
        const loc = res.headers.location;
        res.resume();
        if (loc) return resolve(download(loc.startsWith('http') ? loc : new URL(loc, url).href, dest, timeoutMs));
        return reject(new Error('redirect'));
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error(`${res.statusCode}`)); }
      const file = createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
      file.on('error', (e) => { try{fs.unlinkSync(dest)}catch{}; reject(e); });
    });
    req.on('error', reject);
    req.setTimeout(timeoutMs, () => { req.destroy(); reject(new Error('timeout')); });
  });
}

async function downloadWithRetry(url, dest) {
  const variants = [
    url,
    url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, '_800x.$1'),
    url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, ''),
    url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, '_600x.$1'),
  ];
  for (const u of variants) {
    try { await download(u, dest, 5000); return true; } catch (e) {}
  }
  return false;
}

async function main() {
  let idx = urlMap.size;
  let success = 0, fail = 0;
  const batchSize = 20;

  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize).filter(u => !urlMap.has(u));
    if (batch.length === 0) continue;

    const results = await Promise.allSettled(batch.map(async (url) => {
      const ext = url.match(/\.(jpg|jpeg|png|webp)/i)?.[1]?.toLowerCase() || 'jpg';
      const filename = `p${idx.toString().padStart(4, '0')}.${ext}`;
      idx++;
      const dest = path.join(outDir, filename);
      const ok = await downloadWithRetry(url, dest);
      if (ok) {
        urlMap.set(url, `/images/products/${filename}`);
        return true;
      } else {
        idx--;
        return false;
      }
    }));

    const ok = results.filter(r => r.status === 'fulfilled' && r.value).length;
    success += ok;
    fail += batch.length - ok;

    // Save map incrementally after each batch
    const mapObj = {};
    for (const [url, local] of urlMap) mapObj[url] = local;
    fs.writeFileSync(mapPath, JSON.stringify(mapObj, null, 2));

    process.stdout.write(`Batch ${Math.floor(i/batchSize)+1}/${Math.ceil(urls.length/batchSize)}: +${ok} ok (total: ${success} ok, ${fail} fail, ${urlMap.size} mapped)\n`);
  }

  console.log(`\nDone: ${success} downloaded, ${fail} failed, ${urlMap.size} total mapped`);

  // Now update products.ts with local paths
  for (const p of products) {
    p.images = p.images.map(url => {
      if (url.startsWith('http')) return urlMap.get(url) || url;
      return url; // already local
    });
  }

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  fs.writeFileSync('src/lib/data/products.ts', ts);
  console.log('Updated products.ts');

  // Also download homepage unsplash images
  const unsplashUrls = [
    'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
  ];
  for (const url of unsplashUrls) {
    if (urlMap.has(url)) continue;
    const ext = 'jpg';
    const filename = `p${idx.toString().padStart(4, '0')}.${ext}`;
    idx++;
    const dest = path.join(outDir, filename);
    const ok = await downloadWithRetry(url, dest);
    if (ok) {
      urlMap.set(url, `/images/products/${filename}`);
      console.log(`Downloaded unsplash: ${filename}`);
    }
  }

  // Save final map
  const mapObj2 = {};
  for (const [url, local] of urlMap) mapObj2[url] = local;
  fs.writeFileSync(mapPath, JSON.stringify(mapObj2, null, 2));

  // Update page.tsx unsplash references
  let pageContent = fs.readFileSync('src/app/page.tsx', 'utf-8');
  for (const [url, local] of urlMap) {
    pageContent = pageContent.replaceAll(url, local);
  }
  fs.writeFileSync('src/app/page.tsx', pageContent);
  console.log('Updated page.tsx');

  // Update about page
  let aboutContent = fs.readFileSync('src/app/about/page.tsx', 'utf-8');
  for (const [url, local] of urlMap) {
    aboutContent = aboutContent.replaceAll(url, local);
  }
  fs.writeFileSync('src/app/about/page.tsx', aboutContent);
  console.log('Updated about/page.tsx');

  // Verify
  const remaining = products.flatMap(p => p.images).filter(i => i.startsWith('http'));
  console.log(`\nVerification: ${remaining.length} images still remote`);
}

main().catch(console.error);
