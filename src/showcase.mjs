const photo=(name,kind='')=>`<span class="photo-frame ${kind}"><img src="/photos/${name}.webp" alt="" width="480" height="360" loading="lazy" decoding="async"></span>`;
const text=(s)=>`<span class="demo-text">${s}</span>`;
const file=(s)=>`<span class="demo-file">${s}</span>`;
const colors=(a,b)=>`<span class="demo-colors"><i style="background:${a}"></i><i style="background:${b}"></i></span>`;
const textPanel=(html)=>`<span class="text-example"><span class="editor-top"><i></i><i></i><i></i></span><span class="editor-content">${html}</span></span>`;
const bio=(lines,after=false)=>textPanel(lines.map((line,i)=>`<span class="bio-line">${line}</span>${after&&i===0?'<span class="blank-line">&#12644;</span>':''}`).join(''));
const fontDemo=(after,l)=>textPanel(after?(l==='de'?'<strong>𝓗𝓪𝓵𝓵𝓸</strong><span>𝗠𝗲𝗶𝗻 𝗦𝘁𝗶𝗹</span>':'<strong>𝓗𝓸𝓵𝓪</strong><span>𝗠𝗶 𝗲𝘀𝘁𝗶𝗹𝗼</span>'):(l==='de'?'<strong>Hallo</strong><span>Mein Stil</span>':'<strong>Hola</strong><span>Mi estilo</span>'));
const rgbDemo=(after)=>`<span class="palette-card"><span class="palette-sample violet"></span>${after?'<b>#7654EB</b>':'<span class="rgb-bars"><i>R 118</i><i>G 84</i><i>B 235</i></span>'}</span>`;
const mixDemo=(after)=>`<span class="palette-card ${after?'mixed':'mix-input'}">${after?'<span class="paint-result"></span><b>#B14EBF</b>':'<span class="paint-pair"><i></i><i></i><b>+</b></span><small>50% + 50%</small>'}</span>`;
const asset=(name,kind='')=>`<span class="photo-frame ${kind}"><img src="/photos/${name}" alt="" width="480" height="360" loading="lazy" decoding="async"></span>`;
const sizeLabel=(n)=>`<span class="size-label">${n} KB</span>`;
const demos={
 counter:l=>[textPanel(l==='es'?'Hola mundo.':'Hallo Welt.'),textPanel('<span class="counter-stat"><b>2</b> '+(l==='es'?'palabras':'Wörter')+'</span><span class="counter-stat"><b>11</b> '+(l==='es'?'caracteres':'Zeichen')+'</span>')],
 pngjpg:()=>[asset('example-png-source.webp','transparent-example')+file('PNG'),asset('example-png-jpg.webp')+file('JPG')],
 jpgpng:()=>[asset('example-jpg-source.webp')+file('JPG'),asset('example-jpg-png.webp')+file('PNG')],
 imagepdf:()=>['<span class="frame-stack pdf-input-stack">'+asset('example-pdf-one.webp')+asset('example-pdf-two.webp')+'</span>'+file('JPG + JPG'),asset('example-pdf-pages.webp','pdf-pages')+file('PDF · 2')],
 svgpng:()=>[asset('example-vector.svg','transparent-example vector-example')+file('SVG'),asset('example-vector.webp','transparent-example vector-example')+file('PNG')],
 invisible:()=>[bio(['Viajes','Fotos','Mi mundo']),bio(['Viajes','Fotos','Mi mundo'],true)],
 fonts:()=>[fontDemo(false,'es'),fontDemo(true,'es')],
 compress:()=>[asset('beach-original.jpg')+sizeLabel(86),asset('beach-compressed.jpg')+sizeLabel(21)],
 resize:()=>[photo('dog')+text('1920 × 1080'),photo('dog','smaller')+text('960 × 540')],
 crop:()=>[photo('beach','crop-guide'),photo('beach','cropped')],
 split:()=>[photo('beach'),photo('beach','split-photo')],
 pixel:()=>[photo('portrait'),photo('portrait-pixel')],
 circle:()=>[photo('portrait'),photo('portrait','round-photo')],
 rgb:()=>[rgbDemo(false),rgbDemo(true)],
 mix:()=>[mixDemo(false),mixDemo(true)],
 webpj:()=>[photo('dog')+file('WEBP'),photo('dog')+file('JPG')],
 webpp:()=>[photo('studio')+file('WEBP'),photo('studio')+file('PNG')],
 heic:()=>[photo('beach')+file('HEIC'),photo('beach')+file('JPG')],
 gifmake:()=>['<span class="frame-stack">'+photo('dog-frame1')+photo('dog-frame2')+photo('dog-frame3')+'</span>'+file('1 · 2 · 3'),asset('dog-motion.gif','animated-example')+file('GIF ▶')],
 gifcompress:()=>[photo('dog')+file('GIF 800px'),photo('dog','smaller')+file('GIF 400px')]
};
const altDescriptions={
 pngjpg:[['Retrato circular PNG con fondo transparente','El mismo retrato convertido a JPG con fondo blanco'],['Rundes PNG-Porträt mit transparentem Hintergrund','Dasselbe Porträt als JPG mit weißem Hintergrund']],
 jpgpng:[['Fotografía de tazas de colores en formato JPG','La misma fotografía convertida a PNG'],['Foto bunter Tassen im JPG-Format','Dasselbe Foto als PNG']],
 imagepdf:[[['Foto de un perro para la primera página del PDF','Foto de una playa para la segunda página del PDF'],'Vista previa de las dos páginas del PDF generado'],[['Hundefoto für die erste PDF-Seite','Strandfoto für die zweite PDF-Seite'],'Vorschau der beiden Seiten der erstellten PDF-Datei']],
 svgpng:[['Ilustración vectorial SVG de un paisaje geométrico','El mismo paisaje convertido en una imagen PNG de píxeles'],['SVG-Vektorillustration einer geometrischen Landschaft','Dieselbe Landschaft als gerastertes PNG-Bild']],

 compress:[['Foto de una playa antes de comprimir: 86 KB','Foto de la misma playa comprimida a 21 KB'],['Strandfoto vor der Komprimierung: 86 KB','Dasselbe Strandfoto komprimiert auf 21 KB']],
 resize:[['Foto de un perro, ejemplo de tamaño original','Foto de un perro con dimensiones reducidas'],['Hundefoto in der beispielhaften Originalgröße','Hundefoto mit verkleinerten Abmessungen']],
 crop:[['Foto de una playa con el área de recorte marcada','Foto de la playa con el encuadre recortado'],['Strandfoto mit markiertem Zuschneidebereich','Strandfoto mit zugeschnittenem Bildausschnitt']],
 split:[['Foto de una playa antes de dividirla','Foto de la playa dividida en una cuadrícula de seis partes'],['Strandfoto vor dem Teilen','Strandfoto mit einem Raster aus sechs Teilen']],
 pixel:[['Retrato de una mujer sin pixelar','Retrato de una mujer con efecto mosaico pixelado'],['Porträt einer Frau ohne Verpixelung','Porträt einer Frau mit Pixelmosaik']],
 circle:[['Retrato rectangular de una mujer','Retrato de la mujer con recorte circular'],['Rechteckiges Frauenporträt','Rund zugeschnittenes Frauenporträt']],
 webpj:[['Foto de un perro, ejemplo de imagen WebP','Foto de un perro, ejemplo de salida JPG'],['Hundefoto als Beispiel für WebP','Hundefoto als Beispiel für die JPG-Ausgabe']],
 webpp:[['Tazas de colores, ejemplo de imagen WebP','Tazas de colores, ejemplo de salida PNG'],['Bunte Tassen als WebP-Beispiel','Bunte Tassen als Beispiel für PNG']],
 heic:[['Foto de una playa, ejemplo ilustrativo de HEIC','Foto de una playa, ejemplo ilustrativo de JPG'],['Strandfoto als anschauliches HEIC-Beispiel','Strandfoto als anschauliches JPG-Beispiel']],
 gifmake:[['Fotograma de un perro para la animación','Animación GIF de un perro con efecto de zoom'],['Einzelbild eines Hundes für die Animation','GIF-Animation eines Hundes mit Zoom-Effekt']],
 gifcompress:[['GIF de un perro antes de reducir las dimensiones','Ejemplo de un GIF de perro con dimensiones reducidas'],['Hunde-GIF vor dem Verkleinern der Abmessungen','Beispiel eines Hunde-GIFs mit kleineren Abmessungen']]
};
const withAlt=(html,id,l,side)=>{const a=altDescriptions[id]?.[l==='es'?0:1][side];let i=0;return a?html.replace(/alt=""/g,()=>`alt="${Array.isArray(a)?a[i++]:a}${id==='gifmake'&&side===0?' '+(++i):''}"`):html};
export function preview(id,l,decorative=true){let [a,b]=demos[id](l);if(l==='de'&&id==='fonts'){a=fontDemo(false,l);b=fontDemo(true,l)}if(l==='de'&&id==='invisible'){a=bio(['Reisen','Fotos','Meine Welt']);b=bio(['Reisen','Fotos','Meine Welt'],true)}return `<div class="preview preview-${id}" ${decorative?'aria-hidden="true"':''}><div class="demo-side">${withAlt(a,id,l,0)}<small>${l==='es'?'Antes':'Vorher'}</small></div><span class="demo-arrow">→</span><div class="demo-side">${withAlt(b,id,l,1)}<small>${l==='es'?'Después':'Nachher'}</small></div></div>`;}
export const uses={
 counter:['Revisa la extensión de un texto para publicaciones y documentos.','Prüfe die Länge von Beiträgen und Dokumenten.'],
 pngjpg:['Prepara fotos para servicios que requieren JPG.','Bereite Fotos für Dienste mit JPG-Anforderung vor.'],
 jpgpng:['Guarda una imagen compatible con programas de diseño.','Speichere ein Bild für Grafikprogramme.'],
 imagepdf:['Reúne fotos y documentos escaneados en un archivo.','Fasse Fotos und gescannte Dokumente in einer Datei zusammen.'],
 svgpng:['Prepara logotipos y gráficos para aplicaciones que necesitan PNG.','Bereite Logos und Grafiken für Anwendungen mit PNG-Anforderung vor.'],
 invisible:['Separar líneas en biografías y textos cortos sin añadir símbolos visibles.','Zeilen in Biografien und kurzen Texten ohne sichtbare Symbole trennen.'],
 fonts:['Personaliza nombres, títulos y biografías de Instagram; conserva texto normal para facilitar la accesibilidad.','Gestalte Namen, Überschriften und Instagram-Biografien; nutze für barrierefreie Inhalte weiterhin normalen Text.'],
 compress:['Prepara fotos para blogs, tiendas y formularios con límites de tamaño.','Bereite Fotos für Blogs, Shops und Formulare mit Dateigrößenlimits vor.'],
 resize:['Adapta imágenes para miniaturas, fichas de productos y publicaciones sociales.','Passe Bilder für Vorschaubilder, Produktseiten und Social-Media-Beiträge an.'],
 crop:['Elimina bordes y centra el motivo antes de publicar una foto.','Entferne Ränder und zentriere das Motiv vor dem Veröffentlichen.'],
 split:['Prepara mosaicos, collages y piezas de una imagen para carruseles.','Bereite Bildraster, Collagen und Teile eines Bildes für Karussells vor.'],
 pixel:['Crea efectos retro o mosaicos decorativos en tus imágenes.','Erzeuge Retro-Effekte oder dekorative Mosaike in deinen Bildern.'],
 circle:['Crea avatares, fotos de perfil y elementos redondos para diseños.','Erstelle Avatare, Profilbilder und runde Gestaltungselemente.'],
 rgb:['Utiliza códigos de colores en CSS, diseños y guías de marca.','Nutze Farbcodes in CSS, Designs und Markenrichtlinien.'],
 mix:['Explora tonos intermedios para paletas, fondos y composiciones.','Entdecke Zwischentöne für Paletten, Hintergründe und Kompositionen.'],
 webpj:['Exporta fotos para aplicaciones que necesitan archivos JPG.','Exportiere Fotos für Anwendungen, die JPG-Dateien benötigen.'],
 webpp:['Prepara gráficos con transparencia para editores y presentaciones.','Bereite transparente Grafiken für Editoren und Präsentationen vor.'],
 heic:['Comparte fotos del iPhone con usuarios y programas que necesitan JPG.','Teile iPhone-Fotos mit Menschen und Programmen, die JPG benötigen.'],
 gifmake:['Crea animaciones cortas para tutoriales, mensajes y ejemplos de productos.','Erstelle kurze Animationen für Anleitungen, Nachrichten und Produktbeispiele.'],
 gifcompress:['Reduce las dimensiones de animaciones para páginas web y mensajería.','Verkleinere Animationen für Webseiten und Nachrichten.']
};
const logos={
 Instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none"/></svg>',
 TikTok:'<svg viewBox="0 0 24 24" fill="white"><path d="M14 2h3c.4 3 2 4.7 5 5v3c-2 0-3.5-.6-5-1.6V16a6 6 0 1 1-6-6h1v3h-1a3 3 0 1 0 3 3z"/></svg>',
 YouTube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="white"/><path d="M10 8.5 16 12l-6 3.5z" fill="#ff0033"/></svg>',
 Pinterest:'<svg viewBox="0 0 24 24" fill="white"><path d="M12 2a10 10 0 0 0-4 19c-.1-1.2 0-2.5.3-3.6l1.3-5.3s-.3-.8-.3-1.5c0-1.5.8-2.6 1.9-2.6.9 0 1.3.7 1.3 1.4 0 .9-.6 2.3-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2-1.4-3.6-4-3.6-3 0-4.8 2.2-4.8 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.5-.6-2.2-2.2-2.2-3.9C5 7.2 7.8 4.5 12.5 4.5c3.9 0 6.5 2.8 6.5 5.7 0 3.9-2.2 6.8-5.4 6.8-1 0-2-.5-2.3-1.2l-.7 2.6c-.3 1-.8 2-1.4 2.9A10 10 0 1 0 12 2z"/></svg>',
 Facebook:'<svg viewBox="0 0 24 24" fill="white"><path d="M14 22V13h3l.5-3H14V8c0-1 .4-1.5 1.6-1.5H18V3.8c-.7-.2-1.8-.3-3-.3-3 0-4.8 1.8-4.8 5V10H7v3h3.2v9z"/></svg>'
};
export function platformSection(l,links){const es=l==='es';return `<section class="editorial"><span class="eyebrow">${es?'CREA PARA CUALQUIER CANAL':'GESTALTE FÜR JEDEN KANAL'}</span><h2>${es?'Tu contenido, listo para compartir':'Deine Inhalte, bereit zum Teilen'}</h2><p>${es?'Prepara imágenes, texto y animaciones para tus publicaciones, perfiles y proyectos digitales. Elige la herramienta adecuada antes de exportar.':'Bereite Bilder, Texte und Animationen für Beiträge, Profile und digitale Projekte vor. Wähle vor dem Export das passende Werkzeug.'}</p><div class="platforms">${[['Instagram','IG','#c52b70'],['TikTok','♪','#151515'],['YouTube','▶','#ff0033'],['Pinterest','P','#e60023'],['Facebook','f','#1877f2']].map(([n,s,c])=>`<div><span style="--accent:${c}">${logos[n]}</span><strong>${n}</strong></div>`).join('')}</div><p>${links}</p></section><section class="editorial"><h2>${es?'Herramientas para tu día a día creativo':'Werkzeuge für deinen kreativen Alltag'}</h2><div class="audience"><article><h3>${es?'Creadores de contenido':'Content Creator'}</h3><p>${es?'Ajusta fotos, crea GIF y da estilo a textos antes de publicarlos.':'Bearbeite Fotos, erstelle GIFs und gestalte Texte vor der Veröffentlichung.'}</p></article><article><h3>${es?'Marketing y tiendas online':'Marketing und Online-Shops'}</h3><p>${es?'Prepara imágenes de productos y convierte archivos para tus campañas.':'Bereite Produktbilder vor und konvertiere Dateien für Kampagnen.'}</p></article><article><h3>${es?'Diseño y proyectos personales':'Design und private Projekte'}</h3><p>${es?'Experimenta con colores, recortes y formatos sin instalar programas.':'Experimentiere mit Farben, Zuschnitten und Formaten ohne Installation.'}</p></article></div></section><section class="editorial faq"><h2>${es?'Preguntas frecuentes':'Häufige Fragen'}</h2>${faq(l)}</section>`;}
export function faq(l){return (l==='es'?[['¿Son gratuitas las herramientas?','Sí, las herramientas actuales se pueden usar gratis y sin crear una cuenta.'],['¿Tengo que instalar un programa?','No. Abre la herramienta en un navegador compatible.'],['¿Se suben mis archivos?','Los archivos que editas se procesan en tu dispositivo; el formulario de contacto es independiente.']]:[['Sind die Werkzeuge kostenlos?','Ja, die aktuellen Werkzeuge sind kostenlos und ohne Benutzerkonto nutzbar.'],['Muss ich Software installieren?','Nein. Öffne das Werkzeug in einem kompatiblen Browser.'],['Werden meine Dateien hochgeladen?','Die bearbeiteten Dateien werden auf deinem Gerät verarbeitet; das Kontaktformular ist davon getrennt.']]).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');}
