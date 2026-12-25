/* Texto escrito no quadro: quebra linha sozinho e aceita marcações curtas.
   **negrito**   [[troque isto]] (azul, com risco embaixo)   {r:vermelho} {a:azul} {v:verde} {l:âmbar} {p:preto} */
import { COR } from './cores.js';
import { mancha, reta } from './tinta.js';

const FAMILIA = { caneta: "'Caneta', 'Comic Sans MS', cursive", impresso: "'Impresso', Arial, sans-serif" };
const TOM = { r: COR.vermelho, a: COR.azul, v: COR.verdeTexto, l: COR.ambarTexto, p: COR.preto, c: COR.cinza };

const tela = document.createElement('canvas').getContext('2d');
const memoria = new Map();
export function largura(texto, t = 14, p = 500, fam = 'caneta') {
  const chave = `${fam}${p}|${texto}`;
  let v = memoria.get(chave);
  if (v === undefined) {
    tela.font = `${p} 100px ${FAMILIA[fam]}`;
    v = tela.measureText(texto).width / 100;
    memoria.set(chave, v);
  }
  return v * t;
}

function pedacos(texto, p, cor) {
  const saida = [];
  const forte = p >= 700 ? 800 : 700;
  for (const parte of texto.split(/(\*\*.+?\*\*|\[\[.+?\]\]|\{\w:.+?\})/)) {
    if (!parte) continue;
    if (parte.startsWith('**')) saida.push({ s: parte.slice(2, -2), p: forte, cor });
    else if (parte.startsWith('[[')) saida.push({ s: parte.slice(2, -2), p, cor: COR.azul, risca: true });
    else if (parte.startsWith('{')) saida.push({ s: parte.slice(3, -1), p: forte, cor: TOM[parte[1]] || cor });
    else saida.push({ s: parte, p, cor });
  }
  return saida;
}

/* Devolve as linhas prontas: cada uma com seus trechos e a largura medida. */
export function quebra(texto, { w = 9999, t = 14, p = 500, cor = COR.preto, fam = 'caneta' } = {}) {
  const linhas = [];
  for (const paragrafo of String(texto).split('\n')) {
    let atual = [];
    let soma = 0;
    const fecha = () => {
      linhas.push({ trechos: atual, w: soma });
      atual = [];
      soma = 0;
    };
    const palavras = [];
    for (const { s, ...estilo } of pedacos(paragrafo, p, cor)) {
      s.split(/( )/).forEach((parte) => {
        if (parte === '') return;
        if (parte === ' ') palavras.push({ espaco: true, estilo });
        else {
          const ultima = palavras[palavras.length - 1];
          if (ultima && !ultima.espaco) ultima.partes.push({ s: parte, estilo });
          else palavras.push({ partes: [{ s: parte, estilo }] });
        }
      });
    }
    let espaco = null;
    for (const palavra of palavras) {
      if (palavra.espaco) { espaco = palavra; continue; }
      const lp = palavra.partes.reduce((a, q) => a + largura(q.s, t, q.estilo.p, fam), 0);
      const le = espaco && atual.length ? largura(' ', t, p, fam) : 0;
      if (atual.length && soma + le + lp > w) fecha();
      else if (le) { atual.push({ s: ' ', estilo: atual[atual.length - 1].estilo.risca && !palavra.partes[0].estilo.risca ? palavra.partes[0].estilo : espaco.estilo, w: le }); soma += le; }
      for (const q of palavra.partes) {
        const lq = largura(q.s, t, q.estilo.p, fam);
        atual.push({ s: q.s, estilo: q.estilo, w: lq });
        soma += lq;
      }
      espaco = null;
    }
    fecha();
  }
  return linhas;
}

export const alturaTexto = (texto, o = {}) => quebra(texto, o).length * (o.e || (o.t || 14) * 1.28);

/* y é a linha de base da primeira linha. */
export function Txt({ x, y, w, t: tam = 14, p = 500, cor = COR.preto, a = 'start', e, giro, fam = 'caneta', max, marca, corta, livre, children }) {
  const texto = Array.isArray(children) ? children.join('') : String(children);
  let t = tam;
  if (max) t = Math.min(tam, (tam * max) / Math.max(...quebra(texto, { t: tam, p, fam }).map((l) => l.w)));
  const linhas = quebra(texto, { w, t, p, cor, fam });
  const passo = e || t * 1.28;
  const riscos = [];
  const cortes = [];
  const conteudo = linhas.map((l, i) => {
    const x0 = a === 'middle' ? x - l.w / 2 : a === 'end' ? x - l.w : x;
    const yl = y + i * passo;
    let xc = x0;
    let ini = null;
    if (marca) riscos.push(<path key={`m${i}`} d={mancha(x0 - 5, yl - t * 0.78, l.w + 10, t * 1.02, x0 + yl, 3.5)} fill={marca} opacity=".75" />);
    if (corta) cortes.push(<path key={`c${i}`} d={reta(x0 - 5, yl - t * 0.26, x0 + l.w + 5, yl - t * 0.38, { w: Math.max(1.8, t * 0.14), semente: x0 + yl })} fill={COR.vermelho} />);
    l.trechos.forEach((q, k) => {
      if (q.estilo.risca && ini === null) ini = xc;
      xc += q.w;
      const prox = l.trechos[k + 1];
      if (ini !== null && !(prox && prox.estilo.risca)) {
        riscos.push(<path key={`${i}-${k}`} d={reta(ini, yl + t * 0.2, xc, yl + t * 0.2, { w: 1.3, semente: xc + yl })} fill={COR.azul} />);
        ini = null;
      }
    });
    /* junta trechos vizinhos de mesmo estilo para o PDF copiar a frase inteira */
    const juntos = [];
    for (const q of l.trechos) {
      const u = juntos[juntos.length - 1];
      if (u && u.p === q.estilo.p && u.cor === q.estilo.cor) u.s += q.s;
      else juntos.push({ s: q.s, p: q.estilo.p, cor: q.estilo.cor });
    }
    return (
      <text key={i} x={x0} y={yl} fontSize={t} fontFamily={FAMILIA[fam]} xmlSpace="preserve" data-t={livre ? 'livre' : ''}>
        {juntos.map((q, k) => <tspan key={k} fontWeight={q.p} fill={q.cor}>{q.s}</tspan>)}
      </text>
    );
  });
  const miolo = <>{riscos}{conteudo}{cortes}</>;
  return giro ? <g transform={`rotate(${giro} ${x} ${y})`}>{miolo}</g> : miolo;
}
