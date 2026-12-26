// Runs after `vite build`: puts the rendered page and its structured data into dist/index.html, so crawlers and AI assistants that
// don't run JavaScript can read it. The browser then hydrates the same HTML (src/main.jsx).
import { readFile, rm, writeFile } from 'node:fs/promises'
import { html, structuredData } from './dist-ssr/entry-server.js'

const file = 'dist/index.html'
const page = await readFile(file, 'utf8')
const data = JSON.stringify(structuredData()).replace(/</g, '\\u003c')
const out = page
  .replace('<div id="root"></div>', () => `<div id="root">${html()}</div>`)
  .replace('</head>', () => `  <script type="application/ld+json">${data}</script>\n  </head>`)
if (!out.includes('<h1') || !out.includes('ld+json')) throw new Error('prerender: dist/index.html did not get the page')
await writeFile(file, out)
await rm('dist-ssr', { recursive: true })
