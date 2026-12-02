import { readFile, writeFile } from 'node:fs/promises';

const dist = new URL('./dist/', import.meta.url);
const template = await readFile(new URL('index.html', dist), 'utf8');
const scriptTag = template.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
const styleTag = template.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/);

if (!scriptTag || !styleTag) {
  throw new Error('Expected bundled JavaScript and CSS in Vite output.');
}

const readAsset = (path) => readFile(new URL(path.replace(/^\//, ''), dist), 'utf8');
const script = (await readAsset(scriptTag[1])).replace(/<\/script/gi, '<\\/script');
const style = (await readAsset(styleTag[1])).replace(/<\/style/gi, '<\\/style');
const html = template
  .replace(scriptTag[0], () => `<script type="module">${script}</script>`)
  .replace(styleTag[0], () => `<style>${style}</style>`);

await writeFile(new URL('./compliance-checklist.html', import.meta.url), html);
console.log('Created compliance-checklist.html');
