import https from 'https';
import fs from 'fs';
import path from 'path';

// Only stores that responded well before
const stores = [
  'https://www.nomatic.com',
  'https://www.calpaktravel.com',
  'https://www.tomtoc.com',
  'https://www.dagnedover.com',
  'https://www.wandrd.com',
  'https://www.tombihn.com',
  'https://www.herschel.com',
];

// Broadened keywords — title gets 3pts, tags 2pts, desc 1pt, need ≥3
const catKw = {
  'packing-cubes': ['packing cube','packing cell','compression cube','travel cube','cube set','packing folder','camera cube','compression bag','vacuum bag','shoe cube','packing system','pack-it'],
  'shoe-bags': ['shoe bag','shoe cube','shoe pouch','shoe carrier','boot bag','sneaker bag','shoe sleeve','shoe storage','shoe clip'],
  'toiletry-organizers': ['toiletry','dopp kit','cosmetic bag','wash bag','shave bag','grooming','shaving kit','toilet bag','amenity kit','toiletry bag','toiletry kit','toiletry case'],
  'document-holders': ['passport','document holder','ticket holder','travel wallet','passport holder','passport cover','passport wallet','boarding pass','luggage tag','id holder','money belt','neck pouch','passport case'],
  'luggage-dividers': ['luggage divider','suitcase divider','packing panel','packing shelf','travel shelf','luggage strap','packing strap','luggage organizer','travel storage','packing system','travel organizer'],
  'laundry-bags': ['laundry bag','dirty clothes','wet bag','laundry pouch','laundry sack','compression laundry','dirty bag','stuff sack'],
  'medicine-organizers': ['pill organizer','pill box','medicine organizer','pill case','medication organizer','pill pouch','pill container','first aid','medicine bag','sanitizing spray'],
  'business-travel': ['laptop sleeve','laptop bag','briefcase','document folio','commuter bag','messenger bag','tech organizer','cable organizer','laptop case','tech pouch','cord organizer','electronics organizer','laptop backpack','commuter backpack','laptop tote','tech case','camera pack','camera messenger','daypack','carry-on','carry on','travel backpack','backpack','sling','duffel','tote'],
};

function fetchUrl(url, timeoutMs = 6000) {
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
      if (res.statusCode !== 200) { res.resume(); return reject(new Error(`${res.statusCode}`)); }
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
  return html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<script[^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<')
    .replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
}

function scoreCat(title, tags, desc, cat) {
  const t=(title||'').toLowerCase(), tg=(tags||[]).join(' ').toLowerCase(), d=(desc||'').toLowerCase().slice(0,500);
  let s=0;
  for (const kw of catKw[cat]) { if(t.includes(kw))s+=3; if(tg.includes(kw))s+=2; if(d.includes(kw))s+=1; }
  return s;
}

function bestCat(title, tags, desc) {
  let best=null, bestScore=0;
  for (const cat of Object.keys(catKw)) {
    const s=scoreCat(title,tags,desc,cat);
    if(s>bestScore){bestScore=s;best=cat;}
  }
  return bestScore>=3 ? best : null;
}

function slugify(text) { return text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }

function genVariants(pid, price) {
  const sets=[['Standard','Pro','Deluxe'],['Small','Medium','Large'],['Single','2-Pack','3-Pack'],['Onyx','Sage','Sand'],['Black','Navy','Gray'],['Classic','Premium','Elite']];
  const set=sets[pid.length%sets.length];
  return set.map((t,i)=>({id:`${pid}-v${i}`,title:t,price:Math.round((price+i*price*0.15)*100)/100,available:i<2,sku:`VY-${pid.slice(-6)}-${i}`}));
}

async function main() {
  const all=[];
  const seen=new Set();
  const cap=15;

  for (const store of stores) {
    const counts={}; all.forEach(p=>counts[p.category]=(counts[p.category]||0)+1);
    if(Object.keys(catKw).every(c=>(counts[c]||0)>=cap)){console.log('All full');break;}

    const url=`${store}/products.json?limit=250`;
    process.stdout.write(`${store}... `);
    try {
      const raw=await fetchUrl(url,6000);
      const data=JSON.parse(raw);
      const prods=data.products||[];
      let matched=0;
      for(const p of prods){
        if(seen.has(p.id))continue;
        try{
          const tags=Array.isArray(p.tags)?p.tags:(typeof p.tags==='string'?p.tags.split(',').map(t=>t.trim()).filter(Boolean):[]);
          const cat=bestCat(p.title,tags,stripHtml(p.body_html));
          if(!cat)continue;
          const catCount=all.filter(x=>x.category===cat).length;
          if(catCount>=cap)continue;

          const imgs=(p.images||[]).filter(i=>i&&i.src&&i.src.includes('cdn.shopify.com'))
            .map(i=>i.src.replace(/_\d+x\d*\.(jpg|jpeg|png|webp)/i,'_1000x.$1').replace(/\?\w+$/,''))
            .filter((v,i,a)=>a.indexOf(v)===i);
          if(imgs.length<2)continue;

          const variants=p.variants||[];
          const price=parseFloat(variants[0]?.price||'0');
          if(price<5)continue;
          const desc=stripHtml(p.body_html);
          if(desc.length<50)continue;

          seen.add(p.id);
          const pid=`vy${all.length+1}`;
          all.push({
            id:pid,slug:slugify(p.title),title:p.title.replace(/\s+/g,' ').trim().slice(0,120),
            description:desc.length>600?desc.slice(0,580).replace(/\s+\S*$/,'')+'.':desc,
            category:cat,price,compareAtPrice:parseFloat(variants[0]?.compare_at_price||'0')||undefined,
            images:imgs.slice(0,6),variants:genVariants(pid,price),tags:tags.slice(0,5),featured:false,
          });
          matched++;
        }catch(e){}
      }
      console.log(`${prods.length} prods, ${matched} matched`);
    }catch(e){console.log(`skip: ${e.message}`);}
  }

  // Dedup slugs
  const ss=new Set();
  for(const p of all){let s=p.slug,i=2;while(ss.has(s))s=`${p.slug}-${i++}`;p.slug=s;ss.add(s);}
  all.forEach((p,i)=>{p.id=`vy${i+1}`;});

  // Featured — one per cat
  for(const cat of Object.keys(catKw)){const c=all.filter(p=>p.category===cat);if(c[0])c[0].featured=true;}

  // Loss leader — real images
  const tagProd=all.find(p=>p.title.toLowerCase().includes('luggage tag'));
  const llImgs = tagProd ? tagProd.images.slice(0, 2) : (all.find(p => p.category === 'document-holders')?.images.slice(0, 2) || []);
  all.push({
    id:`vy${all.length+1}`,slug:'voyageer-luggage-tag-set',title:'Voyageer Luggage Tag Set (2-Pack)',
    description:'Premium leather luggage tags with stainless steel buckle closure. Each tag features a privacy flap to protect your personal information. Designed to fit standard business cards and withstand the rigors of international travel. Set includes two tags in matching colors.',
    category:'document-holders',price:4.99,compareAtPrice:12.99,images:llImgs,
    variants:[{id:'vy-ll-0',title:'Brown',price:4.99,available:true,sku:'VY-LL-001'},{id:'vy-ll-1',title:'Black',price:4.99,available:true,sku:'VY-LL-002'},{id:'vy-ll-2',title:'Tan',price:4.99,available:false,sku:'VY-LL-003'}],
    tags:['luggage-tag','travel-accessory','loss-leader'],featured:true,
  });

  const cats={};all.forEach(p=>cats[p.category]=(cats[p.category]||0)+1);
  console.log('\nDistribution:',JSON.stringify(cats));
  console.log('Total:',all.length);

  // Verify mismatches
  const mm=all.filter(p=>{if(p.tags?.includes('loss-leader'))return false;return!bestCat(p.title,p.tags,p.description);});
  console.log('Mismatches:',mm.length);

  const ts=`import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(all,null,2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;
  fs.writeFileSync(path.join(process.cwd(),'src','lib','data','products.ts'),ts);
  console.log('Written products.ts');
}
main().catch(console.error);
