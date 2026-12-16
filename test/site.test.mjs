import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {encodeGif} from '../public/gif.js';
execFileSync(process.execPath,['src/build.mjs']);
const pages=readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('index.html'));
test('all pages have unique canonical links and existing internal destinations',()=>{const urls=new Set();for(const p of pages){const s=readFileSync('dist/'+p,'utf8');const url=s.match(/rel="canonical" href="([^"]+)"/)[1];assert(!urls.has(url));urls.add(url);for(const [,link] of s.matchAll(/href="(\/[^"]*)"/g))assert(existsSync('dist'+link.split('#')[0]),link);assert.match(s,/hreflang="es"/);assert.match(s,/hreflang="de"/)}assert.equal(pages.length,60)});
test('GIF encoder produces GIF89a and rejects invalid frames',()=>{const data=encodeGif(2,2,[new Uint8Array(16).fill(255)]);assert.equal(Buffer.from(data.slice(0,6)).toString(),'GIF89a');assert.equal(data.at(-1),59);assert.throws(()=>encodeGif(2,2,[new Uint8Array(1)]))});
test('all 60 pages have reciprocal hreflang, correct canonical and sitemap coverage',()=>{
 const map=new Map(pages.map(p=>{const s=readFileSync('dist/'+p,'utf8');return [s.match(/rel="canonical" href="([^"]+)"/)[1],s]}));
 for(const [url,s] of map){
  const lang=s.match(/<html lang="(es|de)"/)[1];
  const alts=Object.fromEntries([...s.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(m=>[m[1],m[2]]));
  assert.equal(alts[lang],url);assert.equal(alts['x-default'],alts.es);
  for(const other of [alts.es,alts.de]){assert(map.has(other),other);assert(map.get(other).includes('hreflang="'+lang+'" href="'+url+'"'))}
  assert(readFileSync('dist/sitemap-'+lang+'.xml','utf8').includes('<loc>'+url+'</loc>'));
 }
 for(const [l,p] of [['es','dist/index.html'],['de','dist/de/index.html']]){
 const s=readFileSync(p,'utf8');assert.equal((s.match(/class="toolcard"/g)||[]).length,20);assert.equal((s.match(/class="free-badge"/g)||[]).length,20);assert.match(s,/class="platforms"/);
 }
});
test('SEO metadata, localized image descriptions, social preview and schemas on all indexable pages',()=>{
 const titles=new Set(),descriptions=new Set();
 for(const p of pages){
  const s=readFileSync('dist/'+p,'utf8'),title=s.match(/<title>(.*?)<\/title>/)[1],description=s.match(/name="description" content="([^"]+)"/)[1];
  assert(!titles.has(title),title);assert(!descriptions.has(description),description);titles.add(title);descriptions.add(description);
  assert.equal((s.match(/<h1(?:\s|>)/g)||[]).length,1,p);
  for(const img of s.matchAll(/<img\b[^>]*>/g)){assert.match(img[0],/alt="[^"]+"/,p);const src=img[0].match(/src="([^"]+)"/)[1];assert(existsSync('dist'+src),src);}
  assert.match(s,/name="twitter:card" content="summary_large_image"/);
  assert.match(s,/property="og:image" content="https:\/\/creatortoolsai.com\/photos\/social-preview.jpg"/);
  const schema=JSON.parse(s.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  const nodes=schema['@graph'];assert(nodes.some(n=>n['@type']==='WebSite'));
  if(s.includes('data-tool=')){assert(nodes.some(n=>n['@type']==='WebApplication'&&n.offers.price===0));assert(nodes.some(n=>n['@type']==='BreadcrumbList'));}
  if(p==='index.html'||p==='de/index.html'){assert(nodes.some(n=>n['@type']==='ItemList'&&n.numberOfItems===20));}
 }
 assert(existsSync('dist/photos/social-preview.jpg'));
 for(const path of ['dist/404.html','dist/de/404.html']){assert.match(readFileSync(path,'utf8'),/name="robots" content="noindex"/);}
});

test('versioned application scripts exist and use versioned imports',()=>{const html=readFileSync('dist/index.html','utf8');const path=html.match(/<script type="module" src="(\/app-[a-f0-9]{12}\.js)"/)[1];const js=readFileSync('dist'+path,'utf8');for(const m of js.matchAll(/['"]\.(\/(?:phase1|gif)-[a-f0-9]{12}\.js)['"]/g))assert(existsSync('dist'+m[1]));assert.match(js,/phase1-[a-f0-9]{12}\.js/);assert.match(js,/gif-[a-f0-9]{12}\.js/)});

test('search and accessible new visual demonstrations in both languages',()=>{
 for(const root of ['dist/','dist/de/']){
  const home=readFileSync(root+'index.html','utf8');
  assert.match(home,/id="tool-search"/);assert.match(home,/id="search-feedback"/);assert.match(home,/id="tool-results"/);
  for(const id of ['pngjpg','jpgpng','imagepdf','svgpng']){
   const demo=home.match(new RegExp('class="preview preview-'+id+'"[^>]*>(.*?)</a>'))[1];
   assert((demo.match(/<img /g)||[]).length>=2,id);
   assert.match(demo,/alt="[^"]+"/);
  }
  assert.match(home,/class="counter-stat"/);
 }
});
