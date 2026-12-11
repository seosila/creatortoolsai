import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {encodeGif} from '../public/gif.js';
execFileSync(process.execPath,['src/build.mjs']);
const pages=readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('index.html'));
test('all pages have unique canonical links and existing internal destinations',()=>{const urls=new Set();for(const p of pages){const s=readFileSync('dist/'+p,'utf8');const url=s.match(/rel="canonical" href="([^"]+)"/)[1];assert(!urls.has(url));urls.add(url);for(const [,link] of s.matchAll(/href="(\/[^"]*)"/g))assert(existsSync('dist'+link),link);assert.match(s,/hreflang="es"/);assert.match(s,/hreflang="de"/)}assert.equal(pages.length,50)});
test('GIF encoder produces GIF89a and rejects invalid frames',()=>{const data=encodeGif(2,2,[new Uint8Array(16).fill(255)]);assert.equal(Buffer.from(data.slice(0,6)).toString(),'GIF89a');assert.equal(data.at(-1),59);assert.throws(()=>encodeGif(2,2,[new Uint8Array(1)]))});
test('all 50 pages have reciprocal hreflang, correct canonical and sitemap coverage',()=>{
 const map=new Map(pages.map(p=>{const s=readFileSync('dist/'+p,'utf8');return [s.match(/rel="canonical" href="([^"]+)"/)[1],s]}));
 for(const [url,s] of map){
  const lang=s.match(/<html lang="(es|de)"/)[1];
  const alts=Object.fromEntries([...s.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(m=>[m[1],m[2]]));
  assert.equal(alts[lang],url);assert.equal(alts['x-default'],alts.es);
  for(const other of [alts.es,alts.de]){assert(map.has(other),other);assert(map.get(other).includes('hreflang="'+lang+'" href="'+url+'"'))}
  assert(readFileSync('dist/sitemap-'+lang+'.xml','utf8').includes('<loc>'+url+'</loc>'));
 }
 for(const [l,p] of [['es','dist/index.html'],['de','dist/de/index.html']]){
 const s=readFileSync(p,'utf8');assert.equal((s.match(/class="toolcard"/g)||[]).length,15);assert.equal((s.match(/class="free-badge"/g)||[]).length,15);assert.match(s,/class="platforms"/);
 }
});
