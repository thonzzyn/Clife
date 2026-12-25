/* Gera os dois PDFs prontos para vender, a partir de dist/vaga-certa-livro.html.
   Precisa do Playwright com Chromium. Sem ele, use o botão "Exportar / Imprimir PDF (A4)" da página. */
import { mkdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { PLANOS } from '../src/config.js';

const achar = () => import('playwright').catch(() => createRequire('/')('playwright'));
const { chromium } = await achar();
const pagina = new URL('../dist/vaga-certa-livro.html', import.meta.url);
const pasta = new URL('../pdf/', import.meta.url);
await mkdir(pasta, { recursive: true });

const navegador = await chromium.launch();
await Promise.all(Object.entries(PLANOS).map(async ([plano, { arquivo, nome }]) => {
  const aba = await navegador.newPage();
  await aba.goto(`${pagina.href}#${plano}-01`);
  await aba.waitForFunction(() => {
    const quadros = document.querySelectorAll('.quadro');
    return quadros.length > 1 && quadros.length === document.querySelectorAll('.quadro svg.prancha').length;
  });
  await aba.evaluate((t) => { document.title = t; }, `Vaga Certa: ${nome}`);
  const saida = fileURLToPath(new URL(`${arquivo}.pdf`, pasta));
  await aba.pdf({ path: saida, preferCSSPageSize: true, printBackground: true });
  console.log(`${saida} (${Math.round((await stat(saida)).size / 1024)} KB)`);
}));
await navegador.close();
