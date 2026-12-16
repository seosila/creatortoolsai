export function countText(text,lang='es'){
 const segments=(s,granularity)=>globalThis.Intl?.Segmenter?Array.from(new Intl.Segmenter(lang,{granularity}).segment(s)):null;
 const words=segments(text,'word')?.filter(x=>x.isWordLike).length??(text.match(/[\p{L}\p{N}]+/gu)||[]).length;
 const chars=s=>segments(s,'grapheme')?.length??Array.from(s).length;
 return {words,characters:chars(text),withoutSpaces:chars(text.replace(/\s/gu,'')),sentences:segments(text,'sentence')?.filter(x=>x.segment.trim()).length??(text.match(/[^.!?]+[.!?]*/g)||[]).filter(x=>x.trim()).length,lines:text?text.split(/\r\n|\r|\n/).length:0,minutes:words/200};
}
export function makePdf(pages){
 if(!pages.length)throw Error('No pages');
 const enc=new TextEncoder(),parts=[],offsets=[0];let length=0;
 const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);length+=b.length};
 const obj=(n,body,bytes)=>{offsets[n]=length;push(n+' 0 obj\n'+body);if(bytes){push('\nstream\n');push(bytes);push('\nendstream')}push('\nendobj\n')};
 push('%PDF-1.4\n%');push(new Uint8Array([0xe2,0xe3,0xcf,0xd3,10]));
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');
 for(const [i,p] of pages.entries()){
 const n=3+i*3, f=x=>Number(x.toFixed(3)); const scale=Math.min((p.pageW-2*p.margin)/p.width,(p.pageH-2*p.margin)/p.height);
 if(!(scale>0))throw Error('Invalid page size');
 const w=f(p.width*scale),h=f(p.height*scale),x=f((p.pageW-w)/2),y=f((p.pageH-h)/2);
 const data=enc.encode('q '+w+' 0 0 '+h+' '+x+' '+y+' cm /Im0 Do Q\n');
 obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+f(p.pageW)+' '+f(p.pageH)+'] /Resources << /XObject << /Im0 '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');
 obj(n+1,'<< /Type /XObject /Subtype /Image /Width '+p.width+' /Height '+p.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpeg.length+' >>',p.jpeg);
 obj(n+2,'<< /Length '+data.length+' >>',data);
 }
 const start=length;push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');for(let i=1;i<offsets.length;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
 push('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}
const svgNS='http://www.w3.org/2000/svg';
const elements=new Set('svg g defs path rect circle ellipse line polyline polygon text tspan title desc linearGradient radialGradient stop clipPath mask pattern use symbol'.split(' '));
const attrs=new Set('id x y x1 y1 x2 y2 cx cy r rx ry fx fy fr width height viewBox preserveAspectRatio d points transform fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-miterlimit opacity color font-family font-size font-weight font-style text-anchor dominant-baseline dx dy gradientUnits gradientTransform spreadMethod offset stop-color stop-opacity clip-path clip-rule clipPathUnits mask maskUnits maskContentUnits patternUnits patternContentUnits patternTransform href'.split(' '));
export function safeSvg(source){
 if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(source))throw Error('Unsupported SVG declaration');
 const doc=new DOMParser().parseFromString(source,'image/svg+xml'),root=doc.documentElement;
 if(doc.querySelector('parsererror')||root.localName!=='svg'||root.namespaceURI!==svgNS)throw Error('Invalid SVG');
 const all=[root,...root.querySelectorAll('*')];if(all.length>10000)throw Error('SVG too complex');
 for(const node of all){
  if(node.namespaceURI!==svgNS||!elements.has(node.localName))throw Error('Unsupported SVG element: '+node.localName);
  for(const a of [...node.attributes]){
   if(a.namespaceURI==='http://www.w3.org/2000/xmlns/')continue;
   if(!attrs.has(a.localName)|| (a.namespaceURI&&a.namespaceURI!=='http://www.w3.org/1999/xlink'))throw Error('Unsupported SVG attribute: '+a.name);
   if(a.localName==='href'&&!/^#[\w.-]+$/.test(a.value))throw Error('External SVG reference');
   if(/url\s*\(/i.test(a.value)&&!/^url\(\s*#[\w.-]+\s*\)$/.test(a.value))throw Error('External SVG resource');
   if(/[\\;]/.test(a.value)||/javascript:|https?:|data:/i.test(a.value))throw Error('Unsupported SVG value');
  }
 }
 return root;
}
export function mountPhase1(w,t,tr,el,field,btn,msg,number,copy){
 const label=(e,s)=>{e.setAttribute('aria-label',s);return e};
 const dl=(blob,name)=>{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000)};
 const canvas=()=>document.createElement('canvas'), toBlob=(c,type,quality)=>new Promise((resolve,reject)=>c.toBlob(b=>b&&b.type===type?resolve(b):reject(Error(tr('No se pudo exportar','Export fehlgeschlagen'))),type,quality));
 const cap=(width,height)=>{if(!Number.isFinite(width)||!Number.isFinite(height)||width<1||height<1||width*height>16000000||width>8192||height>8192)throw Error(tr('Dimensiones no admitidas (máx. 16 MP, 8192 px)','Nicht unterstützte Abmessungen (max. 16 MP, 8192 px)'))};
 const read=async f=>{if(f.size>20*1024*1024)throw Error(tr('Máximo 20 MB por archivo','Maximal 20 MB pro Datei'));const b=await createImageBitmap(f);try{cap(b.width,b.height);return b}catch(e){b.close();throw e}};
 const busy=async(button,fn)=>{button.disabled=true;try{await fn()}finally{button.disabled=false}};
 if(t==='counter'){
  const input=label(el('textarea',{placeholder:tr('Escribe o pega tu texto','Text eingeben oder einfügen'),maxLength:200000}),tr('Texto','Text'));const results=el('div',{className:'count-grid'});
  const metrics=[['words',tr('Palabras','Wörter')],['characters',tr('Caracteres','Zeichen')],['withoutSpaces',tr('Sin espacios','Ohne Leerzeichen')],['sentences',tr('Frases','Sätze')],['lines',tr('Líneas','Zeilen')],['minutes',tr('Min. de lectura','Leseminuten')]];
  const vals=metrics.map(([k,label])=>{const item=el('div',{},results);el('span',{textContent:label},item);return el('strong',{},item)});
  const render=()=>{const r=countText(input.value,document.documentElement.lang);metrics.forEach(([k],i)=>vals[i].textContent=k==='minutes'?r[k].toFixed(1):r[k])};
  input.addEventListener('input',render);btn(tr('Copiar texto','Text kopieren'),()=>copy(input.value));btn(tr('Borrar','Leeren'),()=>{input.value='';render();input.focus()});render();return;
 }
 if(t==='imagepdf'){
  const file=field(tr('Selecciona JPG o PNG (hasta 20)','JPG oder PNG auswählen (bis zu 20)'),{type:'file',multiple:true,accept:'image/jpeg,image/png'});
  const list=el('ol',{className:'file-list'});let files=[], previews=new Map();
  function render(){list.replaceChildren();files.forEach((f,i)=>{const li=el('li',{},list);if(previews.has(f))el('img',{src:previews.get(f),alt:tr('Vista previa de ','Vorschau von ')+f.name,loading:'lazy',className:'pdf-thumb'},li);el('span',{textContent:f.name},li);for(const [d,s] of [[-1,'↑'],[1,'↓']]){const b=btn(s,()=>{[files[i],files[i+d]]=[files[i+d],files[i]];render()},li);b.disabled=i+d<0||i+d>=files.length;b.setAttribute('aria-label',tr('Mover archivo ','Datei verschieben ')+s)}})}
  file.addEventListener('change',()=>{for(const u of previews.values())URL.revokeObjectURL(u);previews.clear();files=[...file.files];for(const f of files.slice(0,20))if(['image/jpeg','image/png'].includes(f.type)&&f.size<=20*1024*1024)previews.set(f,URL.createObjectURL(f));render()});
  const select=(title,opts)=>{const l=el('label',{textContent:title});const s=el('select',{},l);for(const [value,textContent] of opts)el('option',{value,textContent},s);return s};
  const paper=select(tr('Formato','Format'),[['a4','A4'],['letter','Letter'],['original',tr('Tamaño de imagen','Bildgröße')]]),orientation=select(tr('Orientación','Ausrichtung'),[['auto',tr('Automática','Automatisch')],['portrait',tr('Vertical','Hochformat')],['landscape',tr('Horizontal','Querformat')]]),margin=number(tr('Margen (mm)','Rand (mm)'),10,0,30);
  const run=btn(tr('Crear y descargar PDF','PDF erstellen und herunterladen'),()=>busy(run,async()=>{
   if(!files.length||files.length>20)throw Error(tr('Selecciona de 1 a 20 imágenes','Wähle 1 bis 20 Bilder'));if(files.reduce((a,f)=>a+f.size,0)>60*1024*1024)throw Error('60 MB max');
   const pages=[];let total=0;for(const f of files){if(!['image/jpeg','image/png'].includes(f.type))throw Error(tr('Solo JPG y PNG','Nur JPG und PNG'));const b=await read(f);try{total+=b.width*b.height;if(total>64000000)throw Error('64 MP max');const c=canvas();c.width=b.width;c.height=b.height;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(b,0,0);const jpeg=new Uint8Array(await (await toBlob(c,'image/jpeg',0.92)).arrayBuffer());const m=Math.max(0,Math.min(30,Number(margin.value)||0))*72/25.4;let [pw,ph]=paper.value==='a4'?[595.28,841.89]:paper.value==='letter'?[612,792]:[c.width*0.75+2*m,c.height*0.75+2*m];if(paper.value!=='original'&&(orientation.value==='landscape'||(orientation.value==='auto'&&c.width>c.height))) [pw,ph]=[ph,pw];pages.push({width:c.width,height:c.height,pageW:pw,pageH:ph,margin:m,jpeg});c.width=c.height=1}finally{b.close()}}
   const result=makePdf(pages);dl(result,'creatortools.pdf');msg(pages.length+' '+tr('páginas','Seiten')+' · '+Math.round(result.size/1024)+' KB');
  }));return;
 }
 const svg=t==='svgpng',jpg=t==='pngjpg',file=field(tr('Selecciona un archivo','Datei auswählen'),{type:'file',accept:svg?'.svg,image/svg+xml':jpg?'image/png':'image/jpeg'});
 const controls=el('div',{className:'controls'}),width=svg?number(tr('Ancho (px)','Breite (px)'),1024,1,8192,controls):null,height=svg?number(tr('Alto (px)','Höhe (px)'),1024,1,8192,controls):null;
 const quality=jpg?field(tr('Calidad %','Qualität %'),{type:'range',min:10,max:100,value:90},controls):null,bg=jpg?field(tr('Fondo','Hintergrund'),{type:'color',value:'#ffffff'},controls):null;
 const out=el('canvas',{hidden:true});out.setAttribute('aria-label',tr('Vista previa','Vorschau'));
 const run=btn(tr('Convertir y descargar','Konvertieren und herunterladen'),()=>busy(run,async()=>{
  const f=file.files[0];if(!f)throw Error(tr('Selecciona un archivo','Wähle eine Datei'));let b,objectURL;
  try{
   if(svg){if(f.size>1024*1024)throw Error('1 MB max');const root=safeSvg(await f.text());const W=Number(width.value),H=Number(height.value);cap(W,H);const intrinsicW=Number.parseFloat(root.getAttribute('width'))||W,intrinsicH=Number.parseFloat(root.getAttribute('height'))||H;root.setAttribute('width',String(W));root.setAttribute('height',String(H));if(!root.hasAttribute('viewBox'))root.setAttribute('viewBox','0 0 '+intrinsicW+' '+intrinsicH);objectURL=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(root)],{type:'image/svg+xml'}));b=new Image();b.src=objectURL;await b.decode();out.width=W;out.height=H}
   else{if(f.type!==(jpg?'image/png':'image/jpeg'))throw Error(tr('Formato de entrada incorrecto','Falsches Eingabeformat'));b=await read(f);out.width=b.width;out.height=b.height}
   const ctx=out.getContext('2d');if(jpg){ctx.fillStyle=bg.value;ctx.fillRect(0,0,out.width,out.height)}ctx.drawImage(b,0,0,out.width,out.height);out.hidden=false;const result=await toBlob(out,jpg?'image/jpeg':'image/png',jpg?Number(quality.value)/100:undefined);dl(result,f.name.replace(/\.[^.]+$/,'')+(jpg?'.jpg':'.png'));msg(Math.round(f.size/1024)+' KB → '+Math.round(result.size/1024)+' KB')
  }finally{if(b?.close)b.close();if(objectURL)URL.revokeObjectURL(objectURL)}
 }));
 if(svg)file.addEventListener('change',async()=>{try{const f=file.files[0];if(!f)return;if(f.size>1024*1024)throw Error('1 MB max');const root=safeSvg(await f.text()),vb=root.getAttribute('viewBox')?.trim().split(/[ ,]+/).map(Number);const originalW=Number.parseFloat(root.getAttribute('width'))||vb?.[2]||1024,originalH=Number.parseFloat(root.getAttribute('height'))||vb?.[3]||1024;const s=Math.min(1,2048/Math.max(originalW,originalH));width.value=Math.max(1,Math.round(originalW*s));height.value=Math.max(1,Math.round(originalH*s));msg('')}catch(e){msg(e.message)}});
}
