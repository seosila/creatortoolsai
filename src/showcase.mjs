const photo=(name,kind='')=>`<span class="photo-frame ${kind}"><img src="/photos/${name}.webp" alt="" width="480" height="360" loading="lazy" decoding="async"></span>`;
const text=(s)=>`<span class="demo-text">${s}</span>`;
const file=(s)=>`<span class="demo-file">${s}</span>`;
const colors=(a,b)=>`<span class="demo-colors"><i style="background:${a}"></i><i style="background:${b}"></i></span>`;
const demos={
 invisible:()=>[photo('portrait')+text('A · B'),photo('portrait')+text('A　 B')],
 fonts:()=>[photo('portrait')+text('Hola!'),photo('portrait')+text('𝓗𝓸𝓵𝓪!')],
 compress:()=>[photo('beach')+text('5 MB'),photo('beach')+text('500 KB')],
 resize:()=>[photo('dog')+text('1920 × 1080'),photo('dog','smaller')+text('960 × 540')],
 crop:()=>[photo('beach','crop-guide'),photo('beach','cropped')],
 split:()=>[photo('beach'),photo('beach','split-photo')],
 pixel:()=>[photo('portrait'),photo('portrait-pixel')],
 circle:()=>[photo('portrait'),photo('portrait','round-photo')],
 rgb:()=>[photo('studio')+text('RGB 118, 84, 235'),photo('studio')+text('#7654EB')],
 mix:()=>[photo('studio')+colors('#7654eb','#ec4899'),photo('studio')+'<span class="demo-swatch" style="background:#b14ebf"></span>'],
 webpj:()=>[photo('dog')+file('WEBP'),photo('dog')+file('JPG')],
 webpp:()=>[photo('studio')+file('WEBP'),photo('studio')+file('PNG')],
 heic:()=>[photo('beach')+file('HEIC'),photo('beach')+file('JPG')],
 gifmake:()=>[photo('dog')+file('1 · 2 · 3'),photo('dog')+file('GIF ▶')],
 gifcompress:()=>[photo('dog')+file('GIF 800px'),photo('dog','smaller')+file('GIF 400px')]
};
export function preview(id,l){let [a,b]=demos[id]();if(id==='fonts'&&l==='de'){a=photo('portrait')+text('Hallo!');b=photo('portrait')+text('𝓗𝓪𝓵𝓵𝓸!')}return `<div class="preview" aria-hidden="true"><div class="demo-side">${a}<small>${l==='es'?'Antes':'Vorher'}</small></div><span class="demo-arrow">→</span><div class="demo-side">${b}<small>${l==='es'?'Después':'Nachher'}</small></div></div>`;}
export const uses={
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
export function platformSection(l,links){const es=l==='es';return `<section class="editorial"><span class="eyebrow">${es?'CREA PARA CUALQUIER CANAL':'GESTALTE FÜR JEDEN KANAL'}</span><h2>${es?'Tu contenido, listo para compartir':'Deine Inhalte, bereit zum Teilen'}</h2><p>${es?'Prepara imágenes, texto y animaciones para tus publicaciones, perfiles y proyectos digitales. Elige la herramienta adecuada antes de exportar.':'Bereite Bilder, Texte und Animationen für Beiträge, Profile und digitale Projekte vor. Wähle vor dem Export das passende Werkzeug.'}</p><div class="platforms">${[['Instagram','IG','#c52b70'],['TikTok','♪','#087e72'],['YouTube','▶','#d52b42'],['Pinterest','P','#b91c1c'],['Facebook','f','#2469c8']].map(([n,s,c])=>`<div><span style="--accent:${c}">${s}</span><strong>${n}</strong></div>`).join('')}</div><p>${links}</p></section><section class="editorial"><h2>${es?'Herramientas para tu día a día creativo':'Werkzeuge für deinen kreativen Alltag'}</h2><div class="audience"><article><h3>${es?'Creadores de contenido':'Content Creator'}</h3><p>${es?'Ajusta fotos, crea GIF y da estilo a textos antes de publicarlos.':'Bearbeite Fotos, erstelle GIFs und gestalte Texte vor der Veröffentlichung.'}</p></article><article><h3>${es?'Marketing y tiendas online':'Marketing und Online-Shops'}</h3><p>${es?'Prepara imágenes de productos y convierte archivos para tus campañas.':'Bereite Produktbilder vor und konvertiere Dateien für Kampagnen.'}</p></article><article><h3>${es?'Diseño y proyectos personales':'Design und private Projekte'}</h3><p>${es?'Experimenta con colores, recortes y formatos sin instalar programas.':'Experimentiere mit Farben, Zuschnitten und Formaten ohne Installation.'}</p></article></div></section><section class="editorial faq"><h2>${es?'Preguntas frecuentes':'Häufige Fragen'}</h2>${faq(l)}</section>`;}
export function faq(l){return (l==='es'?[['¿Son gratuitas las herramientas?','Sí, las herramientas actuales se pueden usar gratis y sin crear una cuenta.'],['¿Tengo que instalar un programa?','No. Abre la herramienta en un navegador compatible.'],['¿Se suben mis archivos?','Los archivos que editas se procesan en tu dispositivo; el formulario de contacto es independiente.']]:[['Sind die Werkzeuge kostenlos?','Ja, die aktuellen Werkzeuge sind kostenlos und ohne Benutzerkonto nutzbar.'],['Muss ich Software installieren?','Nein. Öffne das Werkzeug in einem kompatiblen Browser.'],['Werden meine Dateien hochgeladen?','Die bearbeiteten Dateien werden auf deinem Gerät verarbeitet; das Kontaktformular ist davon getrennt.']]).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');}
