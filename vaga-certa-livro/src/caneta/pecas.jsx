/* Peças de caneta e de papel usadas nas pranchas. */
import { COR } from './cores.js';
import { contorno, curva, giro, mancha, reta, sorteio, traco, treme } from './tinta.js';
import { largura, quebra, Txt } from './texto.jsx';

export const Traco = ({ pts, w = 2.6, cor = COR.preto, s = 1, forca, afina, passo }) => (
  <path d={traco(pts, { w, semente: s, forca, afina, passo })} fill={cor} />
);

export const Linha = ({ x1, y1, x2, y2, w = 2.4, cor = COR.preto, s, arco }) => (
  <path d={reta(x1, y1, x2, y2, { w, semente: s ?? x1 + y1 * 1.7, arco })} fill={cor} />
);

export function Tracejada({ pts, w = 2.4, cor = COR.preto, cheio = 10, vao = 8, s = 1, reto }) {
  const l = treme(reto ? pts : curva(pts, 2), 0.25, sorteio(s));
  const partes = [];
  const passo = cheio + vao;
  let soma = 0;
  let atual = [];
  for (let i = 0; i < l.length; i++) {
    if (i) soma += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]);
    if (soma % passo < cheio) atual.push(l[i]);
    else if (atual.length) { partes.push(atual); atual = []; }
  }
  if (atual.length > 1) partes.push(atual);
  return <path d={partes.filter((p) => p.length > 1).map((p, i) => contorno(p.filter((_, k) => k % 2 === 0 || k === p.length - 1), { w, semente: s + i, afina: 0.8 })).join('')} fill={cor} />;
}

/* Caixa em estilos diferentes, para cada prancha ter a sua mão.
   solta: quatro riscos que passam do canto | curva: um risco só com canto redondo
   dupla: passada duas vezes | canto: só os cantos | tracejada */
export function Caixa({ x, y, w, h, tipo = 'solta', cor = COR.preto, esp = 2.6, fundo, s, r = 12, sombra }) {
  const sem = s ?? x * 1.3 + y;
  const rnd = sorteio(sem);
  const j = (f = 5) => (rnd() - 0.5) * f;
  const pecas = [];
  if (sombra) pecas.push(<path key="so" d={mancha(x + 5, y + 6, w, h, sem + 3, 2)} fill={sombra} />);
  if (fundo) pecas.push(<path key="f" d={mancha(x, y, w, h, sem, 2)} fill={fundo} />);
  const quatro = (o) => {
    const p = () => 2 + rnd() * 5;
    return [
      reta(x - p() + o, y + j(3) + o, x + w + p(), y + j(3) + o, { w: esp, semente: sem + 1 + o }),
      reta(x + w + j(3) - o, y - p() + o, x + w + j(3) - o, y + h + p(), { w: esp, semente: sem + 2 + o }),
      reta(x + w + p() - o, y + h + j(3) - o, x - p(), y + h + j(3) - o, { w: esp, semente: sem + 3 + o }),
      reta(x + j(3) + o, y + h + p() - o, x + j(3) + o, y - p(), { w: esp, semente: sem + 4 + o }),
    ].join('');
  };
  if (tipo === 'solta') pecas.push(<path key="c" d={quatro(0)} fill={cor} />);
  if (tipo === 'dupla') pecas.push(<path key="c" d={quatro(0) + quatro(3.2)} fill={cor} />);
  if (tipo === 'tracejada') {
    const k = Math.min(r, w / 2, h / 2);
    const pts = [];
    const lado = (a, b) => { const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let i = 0; i < n; i++) pts.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]); };
    const quina = (cx, cy, i) => { for (let g = 0; g <= 4; g++) { const an = i + (g / 4) * (Math.PI / 2); pts.push([cx + Math.cos(an) * k, cy + Math.sin(an) * k]); } };
    lado([x + k, y], [x + w - k, y]); quina(x + w - k, y + k, -Math.PI / 2);
    lado([x + w, y + k], [x + w, y + h - k]); quina(x + w - k, y + h - k, 0);
    lado([x + w - k, y + h], [x + k, y + h]); quina(x + k, y + h - k, Math.PI / 2);
    lado([x, y + h - k], [x, y + k]); quina(x + k, y + k, Math.PI);
    pecas.push(<Tracejada key="c" pts={pts} w={esp} cor={cor} s={sem} reto />);
  }
  if (tipo === 'curva') {
    const k = Math.min(r, w / 2, h / 2);
    const q = k * 0.3;
    const pts = [
      [x + k + 14, y - 1], [x + w - k, y + j(2)], [x + w - q, y + q], [x + w + j(2), y + k], [x + w + j(2), y + h - k], [x + w - q, y + h - q],
      [x + w - k, y + h + j(2)], [x + k, y + h + j(2)], [x + q, y + h - q], [x + j(2), y + h - k], [x + j(2), y + k], [x + q, y + q], [x + k, y + j(2)], [x + k + 26, y + 2],
    ];
    pecas.push(<Traco key="c" pts={pts} w={esp} cor={cor} s={sem} forca={0.8} passo={9} />);
  }
  if (tipo === 'canto') {
    const c = Math.min(26, w / 4, h / 3);
    pecas.push(<path key="c" fill={cor} d={[
      traco([[x, y + c], [x + 1, y + 1], [x + c, y]], { w: esp, semente: sem }), traco([[x + w - c, y], [x + w - 1, y + 1], [x + w, y + c]], { w: esp, semente: sem + 1 }),
      traco([[x + w, y + h - c], [x + w - 1, y + h - 1], [x + w - c, y + h]], { w: esp, semente: sem + 2 }), traco([[x + c, y + h], [x + 1, y + h - 1], [x, y + h - c]], { w: esp, semente: sem + 3 }),
    ].join('')} />);
  }
  return <g>{pecas}<rect data-caixa="" x={x} y={y} width={w} height={h} fill="none" /></g>;
}

export const Circulo = ({ cx, cy, rx, ry = rx, w = 2.8, cor = COR.vermelho, voltas = 1.12, s, solto, inicio, fundo }) => (
  <>
    {fundo && <ellipse cx={cx} cy={cy} rx={rx * 0.97} ry={ry * 0.97} fill={fundo} />}
    <path d={contorno(giro(cx, cy, rx, ry, { voltas, semente: s ?? cx + cy, solto, inicio }), { w, semente: s ?? cx })} fill={cor} />
  </>
);

export function Sublinha({ x, y, w, tipo = 'reta', cor = COR.vermelho, esp = 3, s }) {
  const sem = s ?? x + y * 3;
  if (tipo === 'dupla') return <path fill={cor} d={reta(x, y, x + w, y - 2, { w: esp, semente: sem }) + reta(x + w * 0.06, y + 6, x + w * 0.9, y + 4, { w: esp * 0.8, semente: sem + 1 })} />;
  if (tipo === 'volta') return <Traco pts={[[x, y], [x + w * 0.5, y - 3], [x + w, y - 1], [x + w * 0.96, y + 4], [x + w * 0.4, y + 5], [x + w * 0.12, y + 8], [x + w * 0.62, y + 9]]} w={esp} cor={cor} s={sem} />;
  if (tipo === 'onda') {
    const n = Math.max(4, Math.round(w / 13));
    return <Traco pts={Array.from({ length: n + 1 }, (_, i) => [x + (w * i) / n, y + (i % 2 ? 3.2 : -3.2)])} w={esp} cor={cor} s={sem} passo={4} forca={0.5} />;
  }
  if (tipo === 'zig') {
    const n = Math.max(3, Math.round(w / 34));
    return <path fill={cor} d={contorno(Array.from({ length: n * 2 + 1 }, (_, i) => [x + (w * i) / (n * 2) + (i % 2 ? 8 : 0), y + (i % 2 ? 7 : 0)]), { w: esp, semente: sem })} />;
  }
  return <path fill={cor} d={reta(x, y, x + w, y - 1.5, { w: esp, semente: sem })} />;
}

/* Seta por pontos. cabeca: 'aberta' | 'cheia' */
export function Seta({ pts, w = 2.8, cor = COR.preto, t = 12, cabeca = 'aberta', s = 1, tracejada }) {
  const fim = pts[pts.length - 1];
  const c = curva(pts, 6);
  const atras = c[Math.max(0, c.length - 4)];
  const ang = Math.atan2(fim[1] - atras[1], fim[0] - atras[0]);
  const asa = (d) => [fim[0] - Math.cos(ang + d) * t, fim[1] - Math.sin(ang + d) * t];
  const [a, b] = [asa(0.48), asa(-0.5)];
  return (
    <g>
      {tracejada ? <Tracejada pts={pts} w={w} cor={cor} s={s} /> : <Traco pts={pts} w={w} cor={cor} s={s} afina={0.9} />}
      {cabeca === 'cheia'
        ? <path d={`M${fim[0] + Math.cos(ang) * 3} ${fim[1] + Math.sin(ang) * 3}L${a[0]} ${a[1]}L${b[0]} ${b[1]}Z`} fill={cor} stroke={cor} strokeWidth="1.6" strokeLinejoin="round" />
        : <path fill={cor} d={reta(a[0], a[1], fim[0], fim[1], { w, semente: s + 5 }) + reta(b[0], b[1], fim[0], fim[1], { w, semente: s + 6 })} />}
    </g>
  );
}

/* Seta larga de bloco, para a direita. */
export function SetaBloco({ x, y, w, h, cor = COR.azul, fundo, s = 1, giro: g }) {
  const m = h * 0.26;
  const c = Math.min(h * 0.7, w * 0.45);
  const p = [[x, y + m], [x + w - c, y + m], [x + w - c, y], [x + w, y + h / 2], [x + w - c, y + h], [x + w - c, y + h - m], [x, y + h - m], [x, y + m]];
  return (
    <g transform={g ? `rotate(${g} ${x + w / 2} ${y + h / 2})` : undefined}>
      {fundo && <path d={`M${p.map((q) => q.join(' ')).join('L')}Z`} fill={fundo} />}
      <path fill={cor} d={p.slice(1).map((q, i) => reta(p[i][0], p[i][1], q[0], q[1], { w: 2.4, semente: s + i })).join('')} />
    </g>
  );
}

export const Certo = ({ x, y, t = 14, cor = COR.verde, w = 3, s }) => (
  <Traco pts={[[x, y + t * 0.5], [x + t * 0.36, y + t * 0.95], [x + t * 1.15, y - t * 0.12]]} w={w} cor={cor} s={s ?? x + y} passo={4} forca={0.5} />
);

export const Errado = ({ x, y, t = 13, cor = COR.vermelho, w = 3, s }) => {
  const k = s ?? x + y;
  const v = (k % 3) * 0.7;
  return <path fill={cor} d={traco([[x - v, y], [x + t * 0.52, y + t * 0.46], [x + t + v, y + t]], { w, semente: k, passo: 4 }) + traco([[x + t, y - v], [x + t * 0.46, y + t * 0.54], [x - v * 0.5, y + t + v * 0.6]], { w, semente: k + 1, passo: 4 })} />;
};

export function Quadradinho({ x, y, t = 13, cor = COR.preto, marcado, s }) {
  const k = s ?? x + y;
  return (
    <g>
      <path fill={cor} d={reta(x, y, x + t, y + 0.5, { w: 1.9, semente: k }) + reta(x + t, y - 1, x + t - 0.5, y + t, { w: 1.9, semente: k + 1 }) + reta(x + t, y + t, x - 0.5, y + t, { w: 1.9, semente: k + 2 }) + reta(x, y + t + 1, x, y - 1, { w: 1.9, semente: k + 3 })} />
      {marcado && <Certo x={x + 2} y={y - 1} t={t} s={k} />}
    </g>
  );
}

export function Hachura({ x, y, w, h, passo = 8, cor = COR.azul, esp = 1.3, op = 0.5, s = 1, lado = 1 }) {
  const rnd = sorteio(s + x);
  const d = [];
  for (let k = passo * 0.6; k < w + h; k += passo * (0.85 + rnd() * 0.3)) {
    let a = k <= h ? [x, y + k] : [x + k - h, y + h];
    let b = k <= w ? [x + k, y] : [x + w, y + k - w];
    if (lado < 0) { a = [2 * x + w - a[0], a[1]]; b = [2 * x + w - b[0], b[1]]; }
    d.push(reta(a[0], a[1], b[0], b[1], { w: esp, semente: k + s, arco: 0.6 }));
  }
  return <path d={d.join('')} fill={cor} opacity={op} />;
}

export const MarcaTexto = ({ x, y, w, h = 16, cor = '#FDE047', op = 0.6, s }) => (
  <path d={mancha(x, y, w, h, s ?? x + y, 4)} fill={cor} opacity={op} />
);

export const Alfinete = ({ x, y, cor = COR.ambar, e = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <path d="M1 4 L6 19" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="2.5" cy="5.5" rx="7.5" ry="3" fill="#0F172A" opacity=".18" />
    <path d="M-5 1 Q0 5 5 0 L3.4 -7 L-5 -5.6Z" fill={cor} />
    <ellipse cx="-1.2" cy="-7.5" rx="6.6" ry="3.8" fill={cor} transform="rotate(-10 -1.2 -7.5)" />
    <ellipse cx="-2.6" cy="-8.4" rx="2.6" ry="1.1" fill="#fff" opacity=".55" transform="rotate(-10 -2.6 -8.4)" />
  </g>
);

export const Ima = ({ x, y, r = 9, cor = COR.vermelho }) => (
  <g>
    <circle cx={x + 1.5} cy={y + 2.5} r={r} fill="#0F172A" opacity=".2" />
    <circle cx={x} cy={y} r={r} fill={cor} />
    <circle cx={x} cy={y} r={r * 0.68} fill="#fff" opacity=".14" />
    <path d={`M${x - r * 0.55} ${y - r * 0.1}A${r * 0.58} ${r * 0.58} 0 0 1 ${x} ${y - r * 0.6}`} stroke="#fff" strokeWidth="1.8" fill="none" opacity=".75" strokeLinecap="round" />
  </g>
);

export const Fita = ({ x, y, w = 58, h = 17, giro: g = -4, cor = '#FDE68A', op = 0.82 }) => (
  <g transform={`rotate(${g} ${x + w / 2} ${y + h / 2})`}>
    <path d={`M${x} ${y}h${w}l-2.5 ${h * 0.25} 2.5 ${h * 0.25} -2.5 ${h * 0.25} 2.5 ${h * 0.25}h-${w}l2.5 -${h * 0.25} -2.5 -${h * 0.25} 2.5 -${h * 0.25}z`} fill={cor} opacity={op} />
    <path d={`M${x + 5} ${y + h * 0.3}h${w - 10}`} stroke="#fff" strokeWidth="1.2" opacity=".5" />
  </g>
);

/* Papel colado no quadro. Os filhos usam coordenadas a partir do canto dele. */
export function Papel({ x, y, w, h, giro: g = 0, cor = '#fff', borda = '#CBD5E1', dobra, sombra = true, children }) {
  const d = dobra ? `M0 0H${w}V${h - dobra}L${w - dobra} ${h}H0Z` : `M0 0H${w}V${h}H0Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${g} ${w / 2} ${h / 2})`}>
      {sombra && <><path d={d} transform="translate(5 7)" fill="#0F172A" opacity=".07" /><path d={d} transform="translate(2.5 3.5)" fill="#0F172A" opacity=".1" /></>}
      <path d={d} fill={cor} stroke={borda} strokeWidth="1" /><rect data-caixa="" width={w} height={h} fill="none" />
      {dobra && <path d={`M${w} ${h - dobra}L${w - dobra} ${h}L${w - dobra * 0.86} ${h - dobra * 0.86}Z`} fill="#0F172A" opacity=".16" />}
      {children}
    </g>
  );
}

export function PostIt({ x, y, w, h, giro: g = 0, cor = COR.amareloClaro, prende = 'fita', corIma, children }) {
  return (
    <Papel x={x} y={y} w={w} h={h} giro={g} cor={cor} borda="none" dobra={Math.min(18, h * 0.2)}>
      <path d={`M0 0H${w}V7H0Z`} fill="#0F172A" opacity=".04" />
      {children}
      {prende === 'fita' && <Fita x={w / 2 - 26} y={-9} w={52} cor="#E2E8F0" />}
      {prende === 'ima' && <Ima x={w / 2} y={3} cor={corIma || COR.vermelho} />}
      {prende === 'pino' && <Alfinete x={w / 2} y={3} cor={corIma || COR.ambar} />}
    </Papel>
  );
}

/* Etiqueta com contorno à mão, do tamanho do texto. Devolve a largura em etiquetaW. */
export const etiquetaW = (texto, t = 13, p = 700) => largura(texto, t, p) + t * 1.35;
export function Etiqueta({ x, y, t = 13, cor = COR.azul, cheia, fundo = '#fff', riscada, s, children }) {
  const w = etiquetaW(children, t);
  const h = t * 1.72;
  const k = s ?? x + y * 2;
  return (
    <g>
      <path d={mancha(x, y, w, h, k, 2.6)} fill={cheia ? cor : fundo} stroke={cor} strokeWidth={cheia ? 0 : 1.7} strokeLinejoin="round" />
      <Txt x={x + w / 2} y={y + h * 0.7} t={t} p={700} a="middle" cor={cheia ? '#fff' : cor}>{children}</Txt>
      {riscada && <path d={reta(x + 4, y + h * 0.56, x + w - 4, y + h * 0.44, { w: 2, semente: k })} fill={cor} opacity=".85" />}
    </g>
  );
}

/* Distribui etiquetas em linhas dentro de uma largura. */
export function arrumaEtiquetas(lista, { x, y, w, t = 13, vx = 7, vy = 8 }) {
  let cx = x;
  let cy = y;
  const h = t * 1.72;
  const itens = lista.map((texto) => {
    const lw = etiquetaW(texto, t);
    if (cx > x && cx + lw > x + w) { cx = x; cy += h + vy; }
    const pos = { texto, x: cx, y: cy };
    cx += lw + vx;
    return pos;
  });
  return { itens, fim: cy + h };
}

export function Numero({ x, y, n, r = 15, cor = COR.preto, tipo = 'cheio', s, t = r * 1.18 }) {
  const k = s ?? x + y;
  return (
    <g>
      {tipo === 'cheio' && <><circle cx={x} cy={y} r={r * 0.6} fill={cor} /><path d={contorno(giro(x, y, r * 0.5, r * 0.5, { voltas: 1.3, semente: k }), { w: r * 1.15, semente: k, afina: 1 })} fill={cor} /></>}
      {tipo === 'aro' && <Circulo cx={x} cy={y} rx={r} cor={cor} w={2.6} s={k} />}
      {tipo === 'quadro' && <Caixa x={x - r} y={y - r} w={r * 2} h={r * 2} cor={cor} s={k} esp={2.4} fundo="#fff" />}
      <Txt x={x} y={y + t * 0.355} t={t} p={800} a="middle" cor={tipo === 'cheio' ? '#fff' : cor}>{n}</Txt>
    </g>
  );
}

/* Empilha textos e itens de cima para baixo e guarda onde parou. */
export class Pilha {
  constructor(x, y, w) { Object.assign(this, { x, y, w, els: [] }); }
  txt(texto, { t = 14, e = t * 1.28, dx = 0, w = this.w, ...o } = {}) {
    const n = quebraN(texto, { w: w - dx, t, ...o });
    this.els.push(<Txt key={this.els.length} x={this.x + dx} y={this.y + t * 0.82} w={w - dx} t={t} e={e} {...o}>{texto}</Txt>);
    this.y += n * e;
    return this;
  }
  vao(v) { this.y += v; return this; }
  itens(lista, { marca = 'certo', t = 14, vao = 5, recuo = t * 1.65, corMarca, ...o } = {}) {
    lista.forEach((texto) => {
      const y = this.y + t * 0.02;
      const k = this.els.length;
      const m = {
        certo: () => <Certo key={`m${k}`} x={this.x} y={y} t={t * 0.85} cor={corMarca || COR.verde} />,
        errado: () => <Errado key={`m${k}`} x={this.x + 1} y={y + 1} t={t * 0.74} cor={corMarca || COR.vermelho} w={2.7} />,
        caixa: () => <Quadradinho key={`m${k}`} x={this.x} y={y} t={t * 0.86} cor={corMarca || COR.preto} />,
        ponto: () => <circle key={`m${k}`} cx={this.x + t * 0.35} cy={y + t * 0.52} r={t * 0.17} fill={corMarca || COR.preto} />,
        seta: () => <Seta key={`m${k}`} pts={[[this.x, y + t * 0.52], [this.x + t * 1.05, y + t * 0.5]]} t={t * 0.45} w={2.2} cor={corMarca || COR.azul} s={k + y} />,
      }[marca];
      if (m) this.els.push(m());
      this.txt(texto, { t, dx: recuo, ...o }).vao(vao);
    });
    return this;
  }
  el(no, altura = 0) { this.els.push(<g key={this.els.length}>{no}</g>); this.y += altura; return this; }
}
const quebraN = (texto, o) => quebra(texto, o).length;
