# CreatorToolsAI
Spanish default and German /de/ shared static site. Node 22+, HEIC decoder dependency pinned in package-lock.json.
npm ci && npm run build generates dist/ for Cloudflare Pages.
15 tools, 4 categories. GIF creation and resizing use local processing; animated GIF decoding requires browser ImageDecoder support. HEIC conversion uses heic-to locally (LGPL-3.0; upstream source: https://github.com/hoppergee/heic-to/tree/v1.6.7). No analytics, uploads or API calls in tools. Production legal/contact pages and browser verification remain before launch.

Contact: dedicated CreatorToolsAI Formspree form xjyryaoz (recipient configured privately in Formspree). The public form ID is the default; optionally override CREATORTOOLSAI_FORMSPREE_ID in Cloudflare Pages build variables. An explicitly empty value disables the form. Do not reuse another site's form without verifying routing. Complete controller/provider details and privacy disclosures before public launch; current legal pages are drafts.
