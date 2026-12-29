// Writes the rendered page into index.html, so search engines and link
// previews see real content before any JavaScript runs.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render } from '../.ssr/entry-server.js'

const file = `${process.argv[2]}/index.html`
const html = readFileSync(file, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('No <!--app--> marker in index.html')
writeFileSync(file, html.replace('<!--app-->', () => render().replaceAll('src="/assets/', 'src="./assets/')))
rmSync('.ssr', { recursive: true, force: true })
console.log(`Prerendered ${file}`)
