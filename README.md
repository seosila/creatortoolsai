<p align="center">
  <a href="https://creatortoolsai.com/"><img src="public/favicon.svg" width="92" alt="CreatorToolsAI logo"></a>
</p>

<h1 align="center">CreatorToolsAI</h1>
<p align="center"><strong>Everyday creative tools, without the complexity.</strong></p>
<p align="center">
  <a href="https://creatortoolsai.com/">Español</a> ·
  <a href="https://creatortoolsai.com/de/">Deutsch</a> ·
  <a href="https://creatortoolsai.com/sobre-nosotros/">About</a>
</p>

## About

CreatorToolsAI is a free bilingual toolkit for content creators, designers, social media users, online shops and anyone who needs quick image, text or colour utilities. The 20 tools run in the browser, without an account or media-file uploads to a server.

The Spanish version is the default website; the German version shares the same functionality and design under `/de/`.

## Tools

| Category | Available tools |
| --- | --- |
| Text and typography | [Invisible text](https://creatortoolsai.com/texto-invisible/), [Instagram fonts](https://creatortoolsai.com/letras-para-instagram/) |
| Image editing | [Compress](https://creatortoolsai.com/comprimir-imagen/), [Resize](https://creatortoolsai.com/redimensionar-imagen/), [Crop](https://creatortoolsai.com/recortar-imagen/), [Split](https://creatortoolsai.com/dividir-imagen/), [Pixelate](https://creatortoolsai.com/pixelar-imagen/), [Circle crop](https://creatortoolsai.com/recortar-imagen-en-circulo/) |
| Animated GIFs | [Create GIF](https://creatortoolsai.com/crear-gif/), [Compress GIF](https://creatortoolsai.com/comprimir-gif/) |
| File conversion | [WebP to JPG](https://creatortoolsai.com/webp-a-jpg/), [HEIC to JPG](https://creatortoolsai.com/heic-a-jpg/), [WebP to PNG](https://creatortoolsai.com/webp-a-png/) |
| Colour utilities | [RGB to HEX](https://creatortoolsai.com/rgb-a-hex/), [Mix colours](https://creatortoolsai.com/mezclar-colores/) |

New: Word & Character Counter, PNG to JPG, JPG to PNG, Image to PDF, SVG to PNG (compatible static SVGs). All five execute locally.

## Highlights

- 20 free tools in Spanish and German, across four site categories.
- Original before/after photographic examples, responsive layouts and practical instructions.
- Browser-side image editing, GIF encoding and colour calculations.
- GIF compression requires compatible browser decoding; HEIC conversion uses the local `heic-to` decoder.
- Localized canonical URLs, hreflang, structured data, social metadata, image alt text, XML sitemaps and [llms.txt](https://creatortoolsai.com/llms.txt).

## Technology

Vanilla JavaScript, HTML, CSS and a Node.js static build script. The HEIC decoder is pinned in the lockfile. Production is hosted on Cloudflare Pages via direct upload.

## Getting started

Requirements: Node.js 22+ and npm.

```sh
npm ci
npm run build
npm test
npx --yes serve dist
```

The build produces 60 bilingual pages in `dist/`. Use the address printed by the local static server to preview. A network connection is required to install dependencies; tool media processing itself is local.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/build.mjs` | Static HTML generation and localization |
| `src/catalog.mjs`, `src/content.mjs` | Catalogue and localized tool instructions |
| `src/seo.mjs`, `src/info.mjs` | Metadata and informational pages |
| `src/showcase.mjs`, `src/photos.json` | Visual catalogue and embedded assets |
| `public/` | Browser-side tools, styles, logo and hosting headers |
| `test/` | Automated site, GIF and SEO checks |

## Deployment and privacy

Upload the generated `dist/` folder to the CreatorToolsAI Cloudflare Pages project after testing. No API credentials, private contact recipients or user-uploaded media belong in the repository.

Contact delivery uses a dedicated Formspree endpoint; `CREATORTOOLSAI_FORMSPREE_ID` optionally overrides its public form identifier. An explicitly empty value disables the form. Review provider/controller disclosures before changing the legal pages.

HEIC conversion uses [heic-to v1.6.7](https://github.com/hoppergee/heic-to/tree/v1.6.7), licensed by its upstream authors under LGPL-3.0. Third-party dependencies retain their respective licenses.

## Links

- [Spanish sitemap](https://creatortoolsai.com/sitemap-es.xml)
- [German sitemap](https://creatortoolsai.com/sitemap-de.xml)
- [Contact](https://creatortoolsai.com/contacto/)

Public repository visibility does not grant an open-source license for the project's own code or assets.
