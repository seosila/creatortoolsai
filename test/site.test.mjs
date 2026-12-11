import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {encodeGif} from '../public/gif.js';
execFileSync(process.execPath,['src/build.mjs']);
const pages=readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('index.html'));
test('all pages have unique canonical links and existing internal destinations',()=>{const urls=new Set();for(const p of pages){const s=readFileSync('dist/'+p,'utf8');const url=s.match(/rel="canonical" href="([^"]+)"/)[1];assert(!urls.has(url));urls.add(url);for(const [,link] of s.matchAll(/href="(\/[^"]*)"/g))assert(existsSync('dist'+link),link);assert.match(s,/hreflang="es"/);assert.match(s,/hreflang="de"/)}assert.equal(pages.length,42)});
test('GIF encoder produces GIF89a and rejects invalid frames',()=>{const data=encodeGif(2,2,[new Uint8Array(16).fill(255)]);assert.equal(Buffer.from(data.slice(0,6)).toString(),'GIF89a');assert.equal(data.at(-1),59);assert.throws(()=>encodeGif(2,2,[new Uint8Array(1)]))});
