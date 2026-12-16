import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat,mkdir} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {tools} from './src/catalog.mjs';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp','.gif':'image/gif'};
const root=resolve('dist');
const server=createServer(async(req,res)=>{try{let p=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(!p.startsWith(root))throw Error();if((await stat(p)).isDirectory())p+='/index.html';const b=await readFile(p);res.setHeader('content-type',types[extname(p)]||'application/octet-stream');res.end(b)}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox']});
await mkdir('qa-downloads',{recursive:true});let checked=0;const failures=[];
try{for(const lang of ['es','de']){
 const context=await browser.newContext({viewport:process.env.QA_DESKTOP?{width:1440,height:960}:{width:390,height:844},acceptDownloads:true});const page=await context.newPage();page.on('pageerror',e=>{failures.push(e.message);console.log('pageerror',e.message)});
 const prefix=lang==='es'?'/':'/de/';
 await page.goto(base+prefix);assert.equal(await page.locator('.toolcard').count(),20);await page.locator('#search').fill('PNG');assert((await page.locator('.toolcard:visible').count())>0);await page.locator('#search').fill('zzzzzz');assert.equal(await page.locator('.toolcard:visible').count(),0);
 await page.locator('#search').fill('');assert.equal(await page.locator('.toolcard:visible').count(),20);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'home overflow');
 for(const t of tools){console.log('checking',lang,t[0]);await page.goto(base+prefix+t[lang==='es'?2:4]+'/');await page.locator('#workspace button').first().waitFor();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t[0]);checked++}
 const navigate=async id=>{let t=tools.find(x=>x[0]===id);await page.goto(base+prefix+t[lang==='es'?2:4]+'/');await page.locator('#workspace button').first().waitFor()};
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50"><rect x="10" y="10" width="40" height="30" fill="#ff0000"/></svg>';
 const png=await page.evaluate(()=>{let c=document.createElement('canvas');c.width=30;c.height=20;c.getContext('2d').fillRect(5,5,10,10);return c.toDataURL('image/png').split(',')[1]});const buffer=Buffer.from(png,'base64');
 await navigate('counter');await page.locator('#workspace textarea').fill('Hola Welt 👨‍👩‍👧‍👦');assert.equal(await page.locator('.count-grid strong').first().innerText(),'2');
 for(const [id,payload,ext] of [
 ['pngjpg',{name:'test.png',mimeType:'image/png',buffer},'jpg'],
 ['jpgpng',{name:'test.jpg',mimeType:'image/jpeg',buffer:await readFile('dist/photos/beach-compressed.jpg')},'png'],
 ['svgpng',{name:'test.svg',mimeType:'image/svg+xml',buffer:Buffer.from(svg)},'png'],
 ['imagepdf',[{name:'a.png',mimeType:'image/png',buffer},{name:'b.jpg',mimeType:'image/jpeg',buffer:await readFile('dist/photos/beach-compressed.jpg')}],'pdf']]){
 await navigate(id);await page.locator('#workspace input[type=file]').setInputFiles(payload);
 if(id==='svgpng')await page.waitForFunction(()=>document.querySelector('#workspace input[type=number]').value==='100');
 const dl=page.waitForEvent('download',{timeout:15000});await page.locator('#workspace button').last().click();const d=await dl;const path='qa-downloads/'+lang+'-'+id+'.'+ext;await d.saveAs(path);const b=await readFile(path);assert(ext==='pdf'?b.subarray(0,5).toString()==='%PDF-':ext==='png'?b.subarray(0,4).toString('hex')==='89504e47':b.subarray(0,2).toString('hex')==='ffd8');console.log(lang,id,b.length);
 }
 await navigate('svgpng');await page.locator('#workspace input[type=file]').setInputFiles({name:'bad.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')});await page.locator('#workspace button').last().click();await page.waitForFunction(()=>document.querySelector('#workspace [role=status]').textContent.includes('Unsupported SVG element'));
 await context.close();
 }}finally{await browser.close();server.close()}
assert.deepEqual(failures,[]);console.log('PASS',checked,'localized tools; 8 downloads; searches; viewport overflow; malicious SVG rejected');
