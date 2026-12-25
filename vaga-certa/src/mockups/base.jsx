/* Peças de desenho usadas em todas as ilustrações da página. */
import { largura } from './medida.js';

export const COR = {
  obsidiana: '#090D16',
  marinho: '#111827',
  ardosia: '#1B2536',
  risca: '#2B384D',
  aco: '#64748B',
  cinza: '#94A3B8',
  linha: '#DBE2EB',
  claro: '#EEF2F7',
  gelo: '#F8FAFC',
  verde: '#10B981',
  menta: '#34D399',
  mata: '#047857',
  folha: '#D1FAE5',
  ambar: '#F59E0B',
  carmim: '#EF4444',
  rubro: '#B91C1C',
  rosado: '#FEE2E2',
};

/* Moldura de toda ilustração: escala sozinha e descreve a cena para leitores de tela. */
export function Arte({ vb, titulo, className = '', children, ...resto }) {
  return (
    <svg
      viewBox={vb}
      className={`block h-auto w-full ${className}`}
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
      {...resto}
    >
      {children}
    </svg>
  );
}

export function T({ x, y, t = 11, p = 400, cor = COR.marinho, a = 'start', caneta, esp, children, ...resto }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={t}
      fontWeight={p}
      fill={cor}
      textAnchor={a}
      letterSpacing={esp}
      fontFamily={caneta ? 'var(--font-caneta)' : undefined}
      {...resto}
    >
      {children}
    </text>
  );
}

/* Linha de texto com marca-texto: o que vem entre colchetes sai grifado.
   <Grifo x={28} y={40}>Fecho de [caixa] e [estoque]</Grifo> */
export function Grifo({ x, y, t = 10, p = 400, cor = COR.marinho, marca = '#A7F3D0', aceso = true, children }) {
  let cursor = +x;
  const faixas = [];
  for (const parte of children.split(/(\[[^\]]+\])/).filter(Boolean)) {
    const grifada = parte.startsWith('[');
    const l = largura(grifada ? parte.slice(1, -1) : parte, t, p);
    if (grifada) faixas.push([cursor, l]);
    cursor += l;
  }
  const alto = t * 1.24;
  return (
    <>
      {aceso &&
        faixas.map(([fx, l]) => (
          <path
            key={fx}
            className="grifo"
            d={`M${(fx - 2).toFixed(1)} ${(y - t * 0.93).toFixed(1)}l${(l + 4.6).toFixed(1)} -.7l-.9 ${alto.toFixed(1)}l${(-l - 4.4).toFixed(1)} .6z`}
            fill={marca}
            stroke={marca}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        ))}
      <T x={x} y={y} t={t} p={p} cor={cor}>{children.replace(/[[\]]/g, '')}</T>
    </>
  );
}

/* Etiqueta com ícone que se ajusta ao texto. "ancora" diz de que ponto ela cresce. */
export function Etiqueta({ x, y, t = 13, p = 700, h = t * 2.15, fundo = '#fff', cor = COR.marinho, icone, ancora = 'start', giro = 0, sombra, children }) {
  const folga = h * 0.34;
  const li = icone ? t * 1.25 + t * 0.45 : 0;
  const w = largura(children, t, p) + li + folga * 2;
  const dx = ancora === 'middle' ? -w / 2 : ancora === 'end' ? -w : 0;
  const Icone = { certo: Certo, errado: Errado }[icone];
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) translate(${dx} 0)`}>
      {sombra && <rect x="4" y="5" width={w} height={h} rx={h * 0.24} fill="#000" opacity=".22" />}
      <rect width={w} height={h} rx={h * 0.24} fill={fundo} />
      {Icone && <Icone x={folga + t * 0.62} y={h / 2} r={t * 0.66} />}
      <T x={folga + li} y={h / 2 + t * 0.35} t={t} p={p} cor={cor}>{children}</T>
    </g>
  );
}

export function Papel({ x = 0, y = 0, w = 360, h = 510, giro = 0, escala = 1, cor = '#fff', sombra = 0.26, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
      {sombra > 0 && <path d={`M10 12h${w}v${h}H10z`} fill="#000" opacity={sombra} />}
      <rect width={w} height={h} rx="2" fill={cor} />
      {children}
      <path d={`M0 .5h${w}`} stroke="#fff" strokeOpacity=".8" />
    </g>
  );
}

export const Certo = ({ x, y, r = 8, cor = COR.verde, traco = '#fff' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={cor} />
    <path d={`M${-r * 0.42} ${r * 0.05}l${r * 0.3} ${r * 0.32} ${r * 0.56} ${-r * 0.66}`} fill="none" stroke={traco} strokeWidth={r * 0.27} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Errado = ({ x, y, r = 8, cor = COR.carmim, traco = '#fff' }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={cor} />
    <path d={`M${-r * 0.36} ${-r * 0.36}L${r * 0.36} ${r * 0.36}M${r * 0.36} ${-r * 0.36}L${-r * 0.36} ${r * 0.36}`} stroke={traco} strokeWidth={r * 0.27} strokeLinecap="round" />
  </g>
);

/* Traços de caneta. "pathLength" deixa todos com o mesmo tempo de desenho. */
const TRACOS = {
  volta: 'M8 34C2 14 40 3 92 4c58 1 100 12 98 32-2 19-46 30-100 29C38 64-2 54 6 30 11 16 40 8 74 6',
  sublinha: 'M2 9c40-7 88-8 130-5 22 1 44 1 62-2',
  risco: 'M2 14C50 6 120 16 196 4',
  onda: 'M2 8c8-8 14-8 20 0s13 8 20 0 13-8 20 0 13 8 20 0 13-8 20 0 13 8 20 0 13-8 20 0',
  xis: 'M6 4c14 16 28 32 46 48M54 2C38 20 20 36 4 54',
  visto: 'M4 30c8 6 12 14 18 24C32 34 46 16 66 4',
  seta: 'M4 6c30 0 58 14 72 44M60 40c6 4 11 8 16 12 2-7 4-14 8-20',
  chave: 'M4 4c12 0 12 8 12 22s0 20 12 22c-12 2-12 10-12 24s0 20-12 22',
};

export function Caneta({ tipo, x, y, sx = 1, sy = sx, giro = 0, cor = COR.carmim, w = 3.4, ordem = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${sx} ${sy})`}>
      <path
        className="risca"
        style={{ '--ordem': ordem }}
        d={TRACOS[tipo]}
        pathLength="1"
        fill="none"
        stroke={cor}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

export function Carimbo({ x, y, w = 200, h = 78, giro = -9, cor = '#059669', linhas, t = 27 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro})`} mask="url(#tinta)">
      <g className="carimbo">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="9" fill="#fff" fillOpacity=".86" stroke={cor} strokeWidth="5" />
      <rect x={-w / 2 + 7} y={-h / 2 + 7} width={w - 14} height={h - 14} rx="4" fill="none" stroke={cor} strokeWidth="1.6" />
      {linhas.map((linha, i) => (
        <T key={linha} x="0" y={(i - (linhas.length - 1) / 2) * t * 0.98 + t * 0.35} t={t} p={900} a="middle" cor={cor} esp=".04em">
          {linha}
        </T>
      ))}
      </g>
    </g>
  );
}

/* Falhas de tinta do carimbo e gradientes de material, desenhados uma vez só. */
export function Defs() {
  const falhas = [
    [-88, -26, 2.2], [-61, 8, 1.6], [-40, -33, 1.8], [-18, 22, 2.4], [6, -12, 1.4], [23, 30, 2], [41, -24, 2.6],
    [58, 4, 1.5], [77, -34, 2], [84, 19, 2.8], [-72, 31, 2.6], [-96, 6, 1.7], [12, 6, 1.9], [36, 12, 1.2], [-30, -2, 1.3],
    [66, 28, 1.6], [-52, -14, 1.2], [95, -6, 1.8], [-8, -30, 1.6], [50, -36, 1.3],
  ];
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <mask id="tinta" maskUnits="userSpaceOnUse" x="-140" y="-80" width="280" height="160">
          <rect x="-140" y="-80" width="280" height="160" fill="#fff" opacity=".93" />
          {falhas.map(([cx, cy, r], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={r * 1.7} ry={r * 0.8} transform={`rotate(${i * 37} ${cx} ${cy})`} />
          ))}
        </mask>
        <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2E8F0" />
          <stop offset=".35" stopColor="#A9B5C5" />
          <stop offset="1" stopColor="#5B6A80" />
        </linearGradient>
        <linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".42" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lombada" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
