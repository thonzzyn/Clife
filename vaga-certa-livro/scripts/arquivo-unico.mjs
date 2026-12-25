/* Junta estilo, código e fontes num HTML só: dist/vaga-certa-livro.html abre com dois cliques. */
import { readFile, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const ler = (caminho, formato) => readFile(new URL(caminho, dist), formato);
let html = await ler('index.html', 'utf8');

const [linkCss, css] = html.match(/<link rel="stylesheet"[^>]*href="\.\/([^"]+)"[^>]*>/);
const [tagJs, js] = html.match(/<script type="module"[^>]*src="\.\/([^"]+)"[^>]*><\/script>/);

let estilo = await ler(css, 'utf8');
for (const [trecho, fonte] of estilo.matchAll(/url\(\.?\/?([\w-]+\.woff2)\)/g)) {
  const dados = await ler(`assets/${fonte}`, 'base64');
  estilo = estilo.replace(trecho, () => `url(data:font/woff2;base64,${dados})`);
}
const codigo = (await ler(js, 'utf8')).replaceAll('</script', '<\\/script');

html = html
  .replace(/\s*<link rel="(?:module)?preload"[^>]*>/g, '')
  .replace(linkCss, () => `<style>${estilo}</style>`)
  .replace(tagJs, '')
  .replace('</body>', () => `<script type="module">${codigo}</script>\n  </body>`);

if (/(?:src|href)="\.\//.test(html)) throw new Error('Sobrou arquivo externo no HTML único');
await writeFile(new URL('vaga-certa-livro.html', dist), html);
console.log(`Arquivo único em dist/vaga-certa-livro.html (${Math.round(html.length / 1024)} KB)`);
