/* Geometria do traço de caneta: sorteio com semente, curvas e contorno com largura que varia.
   Mesma semente = mesmo desenho, então a tela e o PDF saem sempre iguais. */

export function sorteio(semente = 1) {
  let a = (Math.floor(semente * 7919) ^ 0x9e3779b9) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n1 = (v) => Math.round(v * 10) / 10;
export const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/* Curva suave que passa por todos os pontos (Catmull-Rom). */
export function curva(pts, passo = 7) {
  if (pts.length < 3) {
    const [a, b] = pts;
    const n = Math.max(3, Math.round(dist(a, b) / (passo * 2.2)));
    return Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
  }
  const saida = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const n = Math.max(2, Math.round(dist(p1, p2) / passo));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      const t2 = t * t;
      const t3 = t2 * t;
      saida.push([0, 1].map((e) =>
        0.5 * (2 * p1[e] + (p2[e] - p0[e]) * t + (2 * p0[e] - 5 * p1[e] + 4 * p2[e] - p3[e]) * t2 + (3 * p1[e] - p0[e] - 3 * p2[e] + p3[e]) * t3)));
    }
  }
  saida.push(pts[pts.length - 1]);
  return saida;
}

/* Treme de leve os pontos do meio, como a mão faz. */
export function treme(pts, forca, rnd) {
  let dx = 0;
  let dy = 0;
  return pts.map((p, i) => {
    dx = dx * 0.7 + (rnd() - 0.5) * forca;
    dy = dy * 0.7 + (rnd() - 0.5) * forca;
    return i === 0 || i === pts.length - 1 ? p : [p[0] + dx, p[1] + dy];
  });
}

/* Contorno fechado de um traço com largura irregular e ponta arredondada. */
export function contorno(pts, { w = 2.6, semente = 1, afina = 0.62 } = {}) {
  const rnd = sorteio(semente + 0.37);
  const N = pts.length;
  if (N < 2) return '';
  const esq = [];
  const dir = [];
  let largura = 1;
  for (let i = 0; i < N; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(N - 1, i + 1)];
    const d = dist(a, b) || 1;
    const nx = -(b[1] - a[1]) / d;
    const ny = (b[0] - a[0]) / d;
    largura = largura * 0.75 + (0.84 + rnd() * 0.3) * 0.25;
    const f = i / (N - 1);
    const ponta = f > 0.86 ? 1 - (1 - afina) * ((f - 0.86) / 0.14) : f < 0.06 ? 0.86 + (f / 0.06) * 0.14 : 1;
    const m = (w / 2) * largura * ponta;
    esq.push([pts[i][0] + nx * m, pts[i][1] + ny * m]);
    dir.push([pts[i][0] - nx * m, pts[i][1] - ny * m]);
  }
  const linha = (l) => {
    let s = '';
    for (let i = 1; i < l.length - 1; i++) {
      s += `Q${n1(l[i][0])} ${n1(l[i][1])} ${n1((l[i][0] + l[i + 1][0]) / 2)} ${n1((l[i][1] + l[i + 1][1]) / 2)}`;
    }
    const u = l[l.length - 1];
    return `${s}L${n1(u[0])} ${n1(u[1])}`;
  };
  dir.reverse();
  const r1 = n1(dist(esq[N - 1], dir[0]) / 2);
  const r2 = n1(dist(dir[N - 1], esq[0]) / 2);
  return `M${n1(esq[0][0])} ${n1(esq[0][1])}${linha(esq)}A${r1} ${r1} 0 0 1 ${n1(dir[0][0])} ${n1(dir[0][1])}${linha(dir)}A${r2} ${r2} 0 0 1 ${n1(esq[0][0])} ${n1(esq[0][1])}Z`;
}

export function traco(pts, { w = 2.6, semente = 1, forca = 0.9, passo = 7, afina } = {}) {
  return contorno(treme(curva(pts, passo), forca, sorteio(semente)), { w, semente, afina });
}

/* Reta desenhada à mão: arqueia um pouco no meio. */
export function reta(x1, y1, x2, y2, { w = 2.6, semente = 1, arco = 1 } = {}) {
  const rnd = sorteio(semente);
  const d = Math.hypot(x2 - x1, y2 - y1) || 1;
  const b = (rnd() - 0.5) * Math.min(5, d * 0.018) * arco;
  const nx = -(y2 - y1) / d;
  const ny = (x2 - x1) / d;
  const meio = [(x1 + x2) / 2 + nx * b, (y1 + y2) / 2 + ny * b];
  return traco([[x1, y1], meio, [x2, y2]], { w, semente, forca: 0.7, passo: Math.max(8, d / 26) });
}

/* Pontos de uma elipse que passa do ponto de partida, como quem circula uma palavra. */
export function giro(cx, cy, rx, ry, { voltas = 1.12, semente = 1, inicio = -2.4, solto = 0.07 } = {}) {
  const rnd = sorteio(semente);
  const n = Math.max(14, Math.round((rx + ry) / 7)) * Math.ceil(voltas);
  const f1 = (rnd() - 0.5) * solto;
  const f2 = (rnd() - 0.5) * solto;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const ang = inicio + t * voltas * Math.PI * 2;
    const k = 1 + (t - 0.5) * (solto * 1.4 + f1) + Math.sin(ang * 2 + f2 * 9) * solto * 0.25;
    return [cx + Math.cos(ang) * rx * k, cy + Math.sin(ang) * ry * k];
  });
}

/* Polígono de borda irregular, para manchas de marca-texto e papéis. */
export function mancha(x, y, w, h, semente = 1, forca = 2) {
  const r = sorteio(semente);
  const j = () => (r() - 0.5) * forca;
  const p = [];
  const n = Math.max(2, Math.round(w / 46));
  for (let i = 0; i <= n; i++) p.push([x + (w * i) / n, y + j()]);
  p.push([x + w + forca * 0.8 + j(), y + h * 0.5]);
  for (let i = n; i >= 0; i--) p.push([x + (w * i) / n, y + h + j()]);
  p.push([x - forca * 0.8 + j(), y + h * 0.5]);
  return `M${p.map((q) => `${n1(q[0])} ${n1(q[1])}`).join('L')}Z`;
}
