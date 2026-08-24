import fs from 'fs';
import path from 'path';

const toolOutputDir = 'C:\\Users\\app\\.local\\share\\opencode\\tool-output';
const files = {
  nomatic: path.join(toolOutputDir, 'tool_fd6ea6829001o5zYQ7QpFPuPcD'),
  calpak: path.join(toolOutputDir, 'tool_fd6ea68d5001rR0Ys8rOcxAhmF'),
  tomtoc: path.join(toolOutputDir, 'tool_fd6ea688d001FfH45PzapY607g'),
  dagnedover: path.join(toolOutputDir, 'tool_fd6ec29d4001K616T9ECNYehjE'),
  wandrd: path.join(toolOutputDir, 'tool_fd6ec29f4001zfADovBFmIagJP'),
  tombihn: path.join(toolOutputDir, 'tool_fd6ec5421001CaR6KDLDbHHymT'),
  herschel: path.join(toolOutputDir, 'tool_fd6ec2b07001zpE5rFfwvVgb1M'),
};

const catKw = {
  'packing-cubes': ['packing cube','packing cell','compression cube','travel cube','cube set','packing folder','camera cube','compression bag','vacuum bag','shoe cube','apparel sleeve','cube pack'],
  'shoe-bags': ['shoe bag','shoe cube','shoe pouch','shoe carrier','boot bag','sneaker bag','shoe sleeve','shoe storage','shoe clip'],
  'toiletry-organizers': ['toiletry','dopp kit','cosmetic bag','wash bag','shave bag','grooming','shaving kit','toilet bag','amenity kit','toiletry bag','toiletry kit','toiletry case','toiletry organizer'],
  'document-holders': ['passport','document holder','ticket holder','travel wallet','passport holder','passport cover','passport wallet','boarding pass','luggage tag','id holder','money belt','neck pouch','passport case','passport bag','passport pouch'],
  'luggage-dividers': ['luggage divider','suitcase divider','packing panel','packing shelf','travel shelf','luggage strap','packing strap','travel storage','travel organizer','packing system','compression panel'],
  'laundry-bags': ['laundry bag','dirty clothes','wet bag','laundry pouch','laundry sack','stuff sack','dirty bag','laundry stuff'],
  'medicine-organizers': ['pill organizer','pill box','medicine organizer','pill case','medication organizer','pill pouch','first aid','medicine bag','sanitizing spray','medicine kit'],
  'business-travel': ['laptop sleeve','laptop bag','briefcase','document folio','commuter bag','messenger bag','tech organizer','cable organizer','laptop case','tech pouch','cord organizer','electronics organizer','laptop backpack','commuter backpack','laptop tote','tech case','camera pack','camera messenger','daypack','carry-on','check-in','travel backpack','backpack','duffel','tote','sling','camera bag','laptop carrying','laptop briefcase'],
};

function stripHtml(h) { return h ? h.replace(/<style[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<script[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim() : ''; }

function scoreCat(title, tags, desc, cat) {
  const t=(title||'').toLowerCase(), tg=(tags||[]).join(' ').toLowerCase(), d=(desc||'').toLowerCase().slice(0,500);
  let s=0;
  for (const kw of catKw[cat]) { if(t.includes(kw))s+=3; if(tg.includes(kw))s+=2; if(d.includes(kw))s+=1; }
  return s;
}

function bestCat(title, tags, desc) {
  let best=null, bs=0;
  for (const cat of Object.keys(catKw)) { const s=scoreCat(title,tags,desc,cat); if(s>bs){bs=s;best=cat;} }
  return bs>=3 ? best : null;
}

function slugify(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''); }

function genV(pid, price) {
  const sets=[['Standard','Pro','Deluxe'],['Small','Medium','Large'],['Single','2-Pack','3-Pack'],['Onyx','Sage','Sand'],['Black','Navy','Gray'],['Classic','Premium','Elite']];
  const set=sets[pid.length%sets.length];
  return set.map((t,i)=>({id:`${pid}-v${i}`,title:t,price:Math.round((price+i*price*0.15)*100)/100,available:i<2,sku:`VY-${pid.slice(-6)}-${i}`}));
}

function main() {
  const all=[]; const seen=new Set(); const cap=15;

  for (const [storeName, filePath] of Object.entries(files)) {
    process.stdout.write(`Processing ${storeName}... `);
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(raw);
      const prods = data.products || [];
      let m=0;
      for(const p of prods){
        if(seen.has(p.id))continue;
        try{
          const tags=Array.isArray(p.tags)?p.tags:(typeof p.tags==='string'?p.tags.split(',').map(t=>t.trim()).filter(Boolean):[]);
          const desc=stripHtml(p.body_html);
          const cat=bestCat(p.title,tags,desc);
          if(!cat)continue;
          if(all.filter(x=>x.category===cat).length>=cap)continue;
          const imgs=(p.images||[]).filter(i=>i&&i.src&&i.src.includes('cdn.shopify.com')).map(i=>i.src.replace(/_\d+x\d*\.(jpg|jpeg|png|webp)/i,'_1000x.$1').replace(/\?\w+$/,'')).filter((v,i,a)=>a.indexOf(v)===i);
          if(imgs.length<2)continue;
          const variants=p.variants||[];
          const price=parseFloat(variants[0]?.price||'0');
          if(price<5)continue;
          if(desc.length<50)continue;
          seen.add(p.id);
          const pid=`vy${all.length+1}`;
          all.push({id:pid,slug:slugify(p.title),title:p.title.replace(/\s+/g,' ').trim().slice(0,120),description:desc.length>600?desc.slice(0,580).replace(/\s+\S*$/,'')+'.':desc,category:cat,price,compareAtPrice:parseFloat(variants[0]?.compare_at_price||'0')||undefined,images:imgs.slice(0,6),variants:genV(pid,price),tags:tags.slice(0,5),featured:false});
          m++;
        }catch(e){}
      }
      console.log(`${prods.length} prods, ${m} matched`);
    }catch(e){console.log(`error: ${e.message}`);}
  }

  const ss=new Set();
  for(const p of all){let s=p.slug,i=2;while(ss.has(s))s=`${p.slug}-${i++}`;p.slug=s;ss.add(s);}
  all.forEach((p,i)=>{p.id=`vy${i+1}`;});
  for(const cat of Object.keys(catKw)){const c=all.filter(p=>p.category===cat);if(c[0])c[0].featured=true;}

  const tagProd=all.find(p=>p.title.toLowerCase().includes('luggage tag'));
  const llImgs = tagProd ? tagProd.images.slice(0,2) : (all.find(p=>p.category==='document-holders')?.images.slice(0,2) || []);
  all.push({id:`vy${all.length+1}`,slug:'voyageer-luggage-tag-set',title:'Voyageer Luggage Tag Set (2-Pack)',description:'Premium leather luggage tags with stainless steel buckle closure. Each tag features a privacy flap to protect your personal information. Designed to fit standard business cards and withstand the rigors of international travel. Set includes two tags in matching colors.',category:'document-holders',price:4.99,compareAtPrice:12.99,images:llImgs,variants:[{id:'vy-ll-0',title:'Brown',price:4.99,available:true,sku:'VY-LL-001'},{id:'vy-ll-1',title:'Black',price:4.99,available:true,sku:'VY-LL-002'},{id:'vy-ll-2',title:'Tan',price:4.99,available:false,sku:'VY-LL-003'}],tags:['luggage-tag','travel-accessory','loss-leader'],featured:true});

  const cats={};all.forEach(p=>cats[p.category]=(cats[p.category]||0)+1);
  console.log('\n=== Final Distribution ===');
  console.log(JSON.stringify(cats,null,2));
  console.log('Total:',all.length);
  const mm=all.filter(p=>{if(p.tags?.includes('loss-leader'))return false;return!bestCat(p.title,p.tags,p.description);});
  console.log('Mismatches:',mm.length);
  mm.forEach(p=>console.log('  MISMATCH:',p.category,'|',p.title));

  const byCat={};
  all.forEach(p=>{if(!byCat[p.category])byCat[p.category]=[];byCat[p.category].push(p.title);});
  for(const [cat,titles] of Object.entries(byCat)){console.log(`\n--- ${cat} (${titles.length}) ---`);titles.forEach(t=>console.log(' ',t));}

  // Check all images are Shopify CDN
  const nonShopify = all.flatMap(p => p.images).filter(u => !u.includes('cdn.shopify.com'));
  console.log('\nNon-Shopify images:', nonShopify.length);

  // Check all products have >=2 images
  const lowImg = all.filter(p => p.images.length < 2);
  console.log('Products with <2 images:', lowImg.length);

  // Check all have 3 variants
  const lowVar = all.filter(p => p.variants.length < 3);
  console.log('Products with <3 variants:', lowVar.length);

  const ts=`import type { Product, Category } from "@/lib/types";\nimport { categories as categoryData } from "@/config/site";\n\nexport const productCategories: Category[] = categoryData;\n\nexport const products: Product[] = ${JSON.stringify(all,null,2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return products.find((p) => p.slug === slug);\n}\n\nexport function getProductsByCategory(category: string): Product[] {\n  return products.filter((p) => p.category === category);\n}\n\nexport function getFeaturedProducts(count: number = 8): Product[] {\n  const featured = products.filter((p) => p.featured);\n  return featured.slice(0, count);\n}\n\nexport function getRelatedProducts(slug: string, count: number = 4): Product[] {\n  const product = getProductBySlug(slug);\n  if (!product) return [];\n  return products\n    .filter((p) => p.category === product.category && p.slug !== slug)\n    .slice(0, count);\n}\n\nexport function getAllProductSlugs(): string[] {\n  return products.map((p) => p.slug);\n}\n`;
  fs.writeFileSync(path.join(process.cwd(),'src','lib','data','products.ts'),ts);
  console.log('\nWritten products.ts');
}
main();
