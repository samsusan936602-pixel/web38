import https from 'https';
import fs from 'fs';
import path from 'path';
import { createWriteStream } from 'fs';

const m = fs.readFileSync('src/lib/data/products.ts', 'utf8').match(/export const products.*?=\s*(\[[\s\S]*?\]);/);
const products = JSON.parse(m[1]);

const outDir = path.join(process.cwd(), 'public', 'images', 'products');
fs.mkdirSync(outDir, { recursive: true });

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if ([301,302,307,308].includes(res.statusCode)) {
        file.close();
        fs.unlinkSync(dest);
        return resolve(download(res.headers.location, dest));
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        return reject(new Error(`${res.statusCode}`));
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', (e) => { file.close(); try{fs.unlinkSync(dest)}catch{}; reject(e); });
  });
}

async function main() {
  const urlMap = new Map(); // url -> localPath
  let idx = 0;

  for (const p of products) {
    for (let i = 0; i < p.images.length; i++) {
      const url = p.images[i];
      if (urlMap.has(url)) continue;

      const ext = url.match(/\.(jpg|jpeg|png|webp)/i)?.[1]?.toLowerCase() || 'jpg';
      const filename = `p${idx.toString().padStart(4,'0')}.${ext}`;
      const dest = path.join(outDir, filename);

      try {
        process.stdout.write(`Downloading ${idx}: ${url.slice(0,80)}... `);
        await download(url, dest);
        urlMap.set(url, `/images/products/${filename}`);
        console.log('OK');
        idx++;
      } catch (e) {
        console.log(`FAIL: ${e.message}`);
        // Try with _800x suffix
        try {
          const fallbackUrl = url.replace(/_1000x\.(jpg|jpeg|png|webp)/i, '_800x.$1');
          if (fallbackUrl !== url) {
            process.stdout.write(`  Retry 800x... `);
            await download(fallbackUrl, dest);
            urlMap.set(url, `/images/products/${filename}`);
            console.log('OK');
            idx++;
          }
        } catch (e2) {
          console.log(`  FAIL2: ${e2.message}`);
        }
      }
    }
  }

  console.log(`\nDownloaded ${urlMap.size} images`);

  // Update products with local paths
  for (const p of products) {
    p.images = p.images.map(url => urlMap.get(url) || url);
  }

  // Also update homepage images
  let pageContent = fs.readFileSync('src/app/page.tsx', 'utf8');
  pageContent = pageContent.replace(/https:\/\/images\.unsplash\.com\/[^"'\s]+/g, (match) => {
    // Download unsplash images too
    return match; // We'll handle these separately
  });

  const ts = `import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;

  fs.writeFileSync('src/lib/data/products.ts', ts);
  console.log('Updated products.ts with local image paths');
}

main().catch(console.error);
