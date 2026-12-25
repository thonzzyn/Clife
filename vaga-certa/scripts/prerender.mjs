/* Grava o HTML já pronto em dist/index.html: a página aparece antes de o JavaScript carregar. */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { pagina } from '../.ssr/servidor.js';

const arquivo = new URL('../dist/index.html', import.meta.url);
const html = await readFile(arquivo, 'utf8');
if (!html.includes('<!--pagina-->')) throw new Error('dist/index.html não tem a marca <!--pagina-->');

const fonte = (await readdir(new URL('../dist/assets/', import.meta.url))).find((f) => /^gabarito.*\.woff2$/.test(f));
const preload = `<link rel="preload" href="./assets/${fonte}" as="font" type="font/woff2" crossorigin />`;

await writeFile(arquivo, html.replace('</title>', () => `</title>\n    ${preload}`).replace('<!--pagina-->', () => pagina()));
console.log('Página pronta em dist/index.html');
