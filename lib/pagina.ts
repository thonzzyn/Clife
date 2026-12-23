import type { Kit, Respostas } from './kit';
import type { TemaId } from './db';
import { reais } from './preco';

const esc = (s: string | null | undefined) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/** Parágrafos a partir de quebras de linha. */
const paras = (s: string) =>
  esc(s)
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`)
    .join('');

/** Link de compra seguro: https ou número de WhatsApp. */
export function linkDeCompra(link: string, produto: string): { href: string; whatsapp: boolean } | null {
  const t = link.trim();
  if (/^https:\/\/[^\s"'<>]+$/i.test(t)) {
    try {
      const u = new URL(t);
      return { href: u.toString(), whatsapp: /(^|\.)wa\.me$|whatsapp\.com$/i.test(u.hostname) };
    } catch {
      return null;
    }
  }
  const digitos = t.replace(/\D/g, '');
  if (digitos.length >= 10 && digitos.length <= 13) {
    const numero = digitos.length <= 11 ? `55${digitos}` : digitos;
    const msg = encodeURIComponent(`Oi! Vi a página do ${produto} e quero comprar.`);
    return { href: `https://wa.me/${numero}?text=${msg}`, whatsapp: true };
  }
  return null;
}

type Tema = { fonte: string; fonteUrl: string; css: string };

const BASE = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;font:17px/1.6 var(--corpo);color:var(--texto);background:var(--fundo);text-rendering:optimizeLegibility}
img{max-width:100%;height:auto}
main{max-width:680px;margin:0 auto;padding:0 20px 120px}
h1,h2,h3{font-family:var(--titulo);color:var(--titulo-cor);line-height:1.12;margin:0 0 .5em;text-wrap:balance}
h1{font-size:clamp(2rem,7vw,3.1rem);letter-spacing:-.01em}
h2{font-size:clamp(1.45rem,5vw,2rem);margin-top:0}
h3{font-size:1.1rem;margin-bottom:.25em}
p{margin:0 0 1em}
section{padding:44px 0;border-top:1px solid var(--linha)}
.topo{padding:40px 0 36px;border-top:0}
.marca{font-weight:600;font-size:.95rem;color:var(--suave);margin:0 0 18px}
.sub{font-size:1.15rem;color:var(--suave);max-width:36em}
.preco{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:26px 0 14px}
.preco strong{font-family:var(--titulo);font-size:2.4rem;color:var(--titulo-cor);line-height:1}
.preco span{color:var(--suave);font-size:.95rem}
.botao{display:inline-block;background:var(--botao);color:var(--botao-texto);text-decoration:none;font-weight:700;font-size:1.1rem;padding:16px 28px;border-radius:var(--raio);text-align:center;min-width:min(100%,320px)}
.botao:hover{filter:brightness(1.06)}
.botao:focus-visible{outline:3px solid var(--foco);outline-offset:3px}
.botao[aria-disabled=true]{opacity:.55;pointer-events:none}
.miuda{font-size:.9rem;color:var(--suave);margin-top:12px}
.dores{list-style:none;padding:0;margin:0}
.dores li{padding:14px 0 14px 18px;border-left:3px solid var(--destaque);margin-bottom:10px;background:var(--bloco);padding-right:14px}
.ganhos{display:grid;gap:22px}
.ganhos h3{color:var(--titulo-cor)}
.nota{background:var(--bloco);padding:22px 20px;border-radius:var(--raio)}
.nota ul{list-style:none;padding:0;margin:0}
.nota li{display:grid;grid-template-columns:1fr;gap:2px;padding:12px 0;border-bottom:1px dashed var(--linha)}
.nota li:last-child{border-bottom:0}
.nota b{color:var(--titulo-cor)}
.nota small{color:var(--suave);font-size:.95rem}
.lados{display:grid;gap:22px}
@media(min-width:640px){.lados{grid-template-columns:1fr 1fr}}
.lados ul{padding-left:1.1em;margin:0}
.lados li{margin-bottom:6px}
.caixa{background:var(--caixa);color:var(--caixa-texto);padding:30px 24px;border-radius:var(--raio);text-align:center}
.caixa h2{color:var(--caixa-titulo)}
.caixa .preco{justify-content:center}
.caixa .preco strong{color:var(--caixa-titulo)}
.caixa .preco span,.caixa .miuda{color:var(--caixa-suave)}
.bonus{margin:18px 0 0;padding:0;list-style:none;text-align:left}
.bonus li{padding:10px 0;border-top:1px solid var(--caixa-linha)}
details{border-bottom:1px solid var(--linha);padding:14px 0}
summary{cursor:pointer;font-weight:700;color:var(--titulo-cor);list-style:none}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";float:right;font-weight:400}
details[open] summary::after{content:"–"}
details p{margin:10px 0 0}
footer{max-width:680px;margin:0 auto;padding:24px 20px 110px;font-size:.85rem;color:var(--suave)}
.selo{display:inline-block;margin-top:8px;color:var(--suave)}
.barra{position:fixed;left:0;right:0;bottom:0;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--barra);border-top:1px solid var(--linha);display:flex;gap:12px;align-items:center;justify-content:center}
.barra .botao{padding:12px 20px;font-size:1rem;min-width:0;flex:1;max-width:360px}
.barra span{font-weight:700;color:var(--titulo-cor);white-space:nowrap}
@media(min-width:900px){.barra{display:none}main{padding-bottom:40px}footer{padding-bottom:40px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

const TEMAS: Record<TemaId, Tema> = {
  caderno: {
    fonte: 'Bitter',
    fonteUrl: 'https://fonts.googleapis.com/css2?family=Bitter:wght@600;800&display=swap',
    css: `:root{--fundo:#fff;--texto:#262a3b;--suave:#5b6075;--titulo:'Bitter',Georgia,serif;--corpo:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--titulo-cor:#1b2a8c;--destaque:#ffd84a;--bloco:#f5f6fb;--linha:#e3e5ef;--botao:#1b2a8c;--botao-texto:#fff;--foco:#ffd84a;--raio:10px;--caixa:#1b2a8c;--caixa-texto:#e9ecff;--caixa-titulo:#fff;--caixa-suave:#c6cbf0;--caixa-linha:rgba(255,255,255,.18);--barra:#fff}
h1{background:linear-gradient(transparent 62%,#ffe873 62%,#ffe873 92%,transparent 92%);display:inline;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.caixa .botao{background:#ffd84a;color:#1b2a8c}`,
  },
  noite: {
    fonte: 'Archivo',
    fonteUrl: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75,700;75,800&display=swap',
    css: `:root{--fundo:#101733;--texto:#dfe3f2;--suave:#a3abc9;--titulo:'Archivo',Impact,sans-serif;--corpo:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;--titulo-cor:#fff;--destaque:#ffc83d;--bloco:#182145;--linha:#26305a;--botao:#ffc83d;--botao-texto:#101733;--foco:#fff;--raio:6px;--caixa:#ffc83d;--caixa-texto:#2a2410;--caixa-titulo:#101733;--caixa-suave:#5a4c1c;--caixa-linha:rgba(16,23,51,.18);--barra:#101733}
h1,h2{font-stretch:75%;font-weight:800;text-transform:none}
.caixa .botao{background:#101733;color:#ffc83d}`,
  },
  feira: {
    fonte: 'Archivo',
    fonteUrl: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62,800;100,500&display=swap',
    css: `:root{--fundo:#fff;--texto:#1d2150;--suave:#4c5180;--titulo:'Archivo',Impact,sans-serif;--corpo:'Archivo',system-ui,sans-serif;--titulo-cor:#111a57;--destaque:#e1251b;--bloco:#fff4c2;--linha:#f0d34a;--botao:#e1251b;--botao-texto:#fff;--foco:#111a57;--raio:4px;--caixa:#ffd200;--caixa-texto:#111a57;--caixa-titulo:#111a57;--caixa-suave:#3b3f6e;--caixa-linha:rgba(17,26,87,.2);--barra:#fffbe6}
h1,h2,.preco strong{font-stretch:62%;font-weight:800}
.topo{background:#ffd200;margin:0 -20px;padding:40px 20px 36px}
.topo .sub,.topo .marca,.topo .miuda{color:#2b2f63}
.preco strong{color:#e1251b}`,
  },
};

export type DadosPagina = {
  kit: Kit;
  respostas: Respostas;
  tema: TemaId;
  selo: boolean;
  urlBase: string; // https://lanca-ja.vercel.app
  urlPagina?: string;
};

export function renderizarPagina({ kit, respostas, tema, selo, urlBase, urlPagina }: DadosPagina): string {
  const t = TEMAS[tema] ?? TEMAS.caderno;
  const o = kit.oferta;
  const p = kit.pagina;
  const compra = linkDeCompra(respostas.link || '', o.nome);
  const precoTxt = o.preco ? reais(o.preco) : '';
  const botao = (texto: string) =>
    compra
      ? `<a class="botao" href="${esc(compra.href)}" rel="noopener" ${compra.whatsapp ? 'target="_blank"' : ''}>${esc(texto)}</a>`
      : `<a class="botao" aria-disabled="true">${esc(texto)}</a>`;
  const blocoPreco = precoTxt
    ? `<div class="preco"><strong>${esc(precoTxt)}</strong><span>${respostas.tipo === 'fisico' ? 'pagamento na compra' : 'pagamento único'}</span></div>`
    : '';

  const secoes: string[] = [];
  secoes.push(`<header class="topo">
<p class="marca">${esc(o.nome)}</p>
<h1>${esc(o.promessa)}</h1>
<p class="sub">${esc(o.subtitulo)}</p>
${blocoPreco}
${botao(p.cta)}
<p class="miuda">${esc(o.garantia)}</p>
</header>`);

  if (p.dores.length)
    secoes.push(`<section><h2>Se isso parece com o seu dia</h2><ul class="dores">${p.dores.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></section>`);

  secoes.push(`<section><h2>${esc(p.virada.titulo)}</h2>${paras(p.virada.texto)}</section>`);

  if (p.beneficios.length)
    secoes.push(`<section><h2>O que muda pra você</h2><div class="ganhos">${p.beneficios
      .map((b) => `<div><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></div>`)
      .join('')}</div></section>`);

  if (p.oQueVem.length)
    secoes.push(`<section><h2>${respostas.tipo === 'fisico' ? 'O que vem na caixa' : 'O que você recebe'}</h2><div class="nota"><ul>${p.oQueVem
      .map((i) => `<li><b>${esc(i.item)}</b><small>${esc(i.detalhe)}</small></li>`)
      .join('')}</ul></div></section>`);

  secoes.push(`<section><div class="lados"><div><h2>É pra você se</h2><ul>${p.praQuemE
    .map((x) => `<li>${esc(x)}</li>`)
    .join('')}</ul></div><div><h2>Não é pra você se</h2><ul>${p.praQuemNaoE.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div></section>`);

  if (p.sobre) secoes.push(`<section><h2>${esc(p.sobre.titulo)}</h2>${paras(p.sobre.texto)}</section>`);

  secoes.push(`<section id="comprar"><div class="caixa">
<h2>${esc(o.nome)}</h2>
${blocoPreco}
${o.bonus.length ? `<ul class="bonus">${o.bonus.map((b) => `<li><b>${esc(b.nome)}</b>: ${esc(b.descricao)}</li>`).join('')}</ul>` : ''}
<p style="margin-top:22px">${botao(p.cta)}</p>
<p class="miuda">${esc(o.garantia)}${o.urgencia ? ` ${esc(o.urgencia)}` : ''}</p>
</div></section>`);

  if (p.faq.length)
    secoes.push(`<section><h2>Perguntas que sempre chegam</h2>${p.faq
      .map((f) => `<details><summary>${esc(f.pergunta)}</summary><p>${esc(f.resposta)}</p></details>`)
      .join('')}</section>`);

  secoes.push(`<section><h2>${esc(p.fechamento.titulo)}</h2>${paras(p.fechamento.texto)}${botao(p.cta)}</section>`);

  const descricao = o.subtitulo.slice(0, 155);
  const canonical = urlPagina ? `<link rel="canonical" href="${esc(urlPagina)}">` : '';
  const rodapeSelo = selo
    ? `<a class="selo" href="${esc(urlBase)}/?ref=selo">Feito com Lança Já</a>`
    : '';
  const barra = precoTxt || compra ? `<div class="barra">${precoTxt ? `<span>${esc(precoTxt)}</span>` : ''}${botao(p.cta)}</div>` : '';

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.nome)}: ${esc(o.promessa)}</title>
<meta name="description" content="${esc(descricao)}">
<meta property="og:title" content="${esc(o.promessa)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:type" content="website">
${urlPagina ? `<meta property="og:url" content="${esc(urlPagina)}">` : ''}
${canonical}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${t.fonteUrl}">
<style>${t.css}${BASE}</style>
</head>
<body>
<main>
${secoes.join('\n')}
</main>
<footer>
<p>${esc(o.nome)}. Compra segura pela plataforma do vendedor. Dúvidas? Fale com quem vende pelo mesmo canal da compra.</p>
${rodapeSelo}
</footer>
${barra}
</body>
</html>`;
}
