import https from 'https';
import fs from 'fs';
import path from 'path';
import { createWriteStream } from 'fs';

const m = fs.readFileSync('src/lib/data/products.ts', 'utf8').match(/export const products.*?=\s*(\[[\s\S]*?\]);/);
const products = JSON.parse(m[1]);

const outDir = path.join(process.cwd(), 'public', 'images', 'products');
fs.mkdirSync(outDir, { recursive: true });

function download(url, dest, timeoutMs = 8000) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      if ([301,302,307,308].includes(res.statusCode)) {
        const loc = res.headers.location;
        res.resume();
        if (loc) return resolve(download(loc.startsWith('http') ? loc : new URL(loc, url).href, dest, timeoutMs));
        return reject(new Error('redirect without location'));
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
  for (const attempt of [url, url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, '_800x.$1'), url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, '')]) {
    try {
      await download(attempt, dest, 6000);
      return true;
    } catch (e) { /* try next */ }
  }
  return false;
}

async function main() {
  // Collect all unique URLs
  const allUrls = new Set();
  for (const p of products) {
    for (const img of p.images) {
      if (img.startsWith('http')) allUrls.add(img);
    }
  }
  const urls = [...allUrls];
  console.log(`Total unique URLs to download: ${urls.length}`);

  // Check which files already exist
  const existing = new Set();
  if (fs.existsSync(path.join(outDir, '_map.json'))) {
    const oldMap = JSON.parse(fs.readFileSync(path.join(outDir, '_map.json'), 'utf-8'));
    for (const [url, local] of Object.entries(oldMap)) {
      if (fs.existsSync(path.join(process.cwd(), 'public', local))) {
        existing.add(url);
      }
    }
  }
  console.log(`Already downloaded: ${existing.size}`);

  const urlMap = new Map();
  // Load existing mappings
  if (fs.existsSync(path.join(outDir, '_map.json'))) {
    const oldMap = JSON.parse(fs.readFileSync(path.join(outDir, '_map.json'), 'utf-8'));
    for (const [url, local] of Object.entries(oldMap)) {
      if (fs.existsSync(path.join(process.cwd(), 'public', local))) {
        urlMap.set(url, local);
      }
    }
  }

  let idx = urlMap.size;
  let success = 0, fail = 0;

  // Download in parallel batches of 10
  const batchSize = 10;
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
        return { url, ok: true };
      } else {
        idx--; // reuse index
        return { url, ok: false };
      }
    }));

    for (const r of results) {
      if (r.status === 'fulfilled' && r.value.ok) success++;
      else fail++;
    }
    process.stdout.write(`Batch ${Math.floor(i/batchSize)+1}/${Math.ceil(urls.length/batchSize)}: +${results.filter(r=>r.status==='fulfilled'&&r.value.ok).length} ok, ${results.filter(r=>r.status!=='fulfilled'||!r.value.ok).length} fail (total: ${success} ok, ${fail} fail)\r`);
  }

  console.log(`\nDownloaded: ${success}, Failed: ${fail}, Total mapped: ${urlMap.size}`);

  // Save URL map
  const mapObj = {};
  for (const [url, local] of urlMap) mapObj[url] = local;
  fs.writeFileSync(path.join(outDir, '_map.json'), JSON.stringify(mapObj, null, 2));

  // Update products with local paths
  for (const p of products) {
    p.images = p.images.map(url => urlMap.get(url) || url);
  }

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  fs.writeFileSync('src/lib/data/products.ts', ts);
  console.log('Updated products.ts with local image paths');
}

main().catch(console.error);
