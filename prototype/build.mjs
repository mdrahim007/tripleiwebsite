// Bundles the prototype into one self-contained HTML file (CSS + JS inlined).
// Usage: node build.mjs   ->  dist/triple-i-website.html
// Fonts (Google Fonts) and GSAP (cdnjs) still load from their CDNs, so the file needs internet for full fidelity.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const read = p => readFileSync(join(here, p), 'utf8');
let html = read('index.html');

const css = read('css/styles.css');
const local = [...html.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map(m => m[1]);
const js = local.map(read).join('\n;\n');
for (const [name, text] of [['css', css], ['js', js]]) {
  if (/<\/(script|style)/i.test(text)) throw new Error(`${name} contains a closing tag that would break inlining`);
}

html = html.replace('<link rel="stylesheet" href="css/styles.css">', () => `<style>\n${css}\n</style>`);
local.forEach((src, i) => {
  html = html.replace(`<script src="${src}"></script>`, () => (i === 0 ? `<script>\n${js}\n</script>` : ''));
});
html = html.replace(/\n{2,}/g, '\n');

mkdirSync(join(here, 'dist'), { recursive: true });
writeFileSync(join(here, 'dist', 'triple-i-website.html'), html);
console.log('dist/triple-i-website.html', (html.length / 1024).toFixed(1) + ' KB');
