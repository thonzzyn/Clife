/* Folha A4 em pixels de tela (210 x 297 mm a 96 dpi) com o fundo de quadro branco e o rodapé. */
import { COR } from './cores.js';
import { reta, sorteio, traco } from './tinta.js';
import { Txt } from './texto.jsx';
import { Circulo } from './pecas.jsx';
import { GARANTIA_DIAS, ROTULO_EDICAO } from '../config.js';

export const L = 794;
export const A = 1123;

const pontos = (passo) => {
  let d = '';
  for (let y = passo / 2; y < A; y += passo) for (let x = passo / 2; x < L; x += passo) d += `M${x} ${y}h0`;
  return d;
};
const grade = (passo) => {
  let d = '';
  for (let x = passo; x < L; x += passo) d += `M${x} 0V${A}`;
  for (let y = passo; y < A; y += passo) d += `M0 ${y}H${L}`;
  return d;
};
const FUNDOS = {
  pontos: { d: pontos(22), w: 1.9, op: 0.85 },
  miudo: { d: pontos(15), w: 1.4, op: 0.8 },
  grade: { d: grade(26), w: 0.7, op: 0.62 },
  larga: { d: grade(44), w: 0.8, op: 0.62 },
};

/* Marca de apagador: passadas claras que dão cara de quadro usado. */
function Restos({ s }) {
  const r = sorteio(s + 40);
  return (
    <g opacity=".34">
      {Array.from({ length: 3 }, (_, i) => {
        const x = 40 + r() * 460;
        const y = 90 + i * 330 + r() * 240;
        const g = -8 + r() * 16;
        return (
          <g key={i} transform={`rotate(${g} ${x} ${y})`}>
            {[0, 1, 2].map((k) => <path key={k} d={traco([[x + k * 14, y + k * 15], [x + 110, y + k * 15 - 4], [x + 200 - k * 22, y + k * 15 + 2]], { w: 19, semente: s + i * 3 + k, forca: 2 })} fill={['#E2E8F0', '#DDE7F8', '#F3E3E5'][(i + s) % 3]} />)}
          </g>
        );
      })}
    </g>
  );
}

export function Prancha({ n, total, titulo, fundo = 'pontos', plano, children }) {
  const f = FUNDOS[fundo];
  const nn = String(n).padStart(2, '0');
  return (
    <svg className="prancha" preserveAspectRatio="xMidYMid slice" viewBox={`0 0 ${L} ${A}`} role="group" aria-label={`Prancha ${nn}: ${titulo}`} data-prancha={n}>
      <rect width={L} height={A} fill={n % 2 ? COR.quadro : COR.quadro2} />
      <path d={f.d} stroke={COR.pauta} strokeWidth={f.w} opacity={f.op} strokeLinecap="round" fill="none" />
      <Restos s={n} />
      {children}
      <path d={reta(36, 1088, 758, 1087, { w: 1.6, semente: n })} fill={COR.preto} />
      <Txt x={36} y={1107} t={13} p={800}>VAGA CERTA</Txt>
      <Txt x={130} y={1107} t={11.5} fam="impresso" cor={COR.cinza} p={400}>{ROTULO_EDICAO}</Txt>
      <Txt x={440} y={1107} t={11.5} fam="impresso" cor={COR.cinza} p={400} a="middle">{`Compra digital: até ${GARANTIA_DIAS} dias para pedir 100% do dinheiro de volta.`}</Txt>
      <Txt x={694} y={1107} t={11.5} fam="impresso" cor={COR.cinza} p={400} a="end">{plano}</Txt>
      <Circulo cx={718} cy={1103} rx={15} ry={12} w={1.8} cor={COR.vermelho} s={n * 3} />
      <Txt x={718} y={1107.5} t={13} p={800} a="middle">{nn}</Txt>
      <Txt x={737} y={1107} t={11.5} fam="impresso" cor={COR.cinza} p={400}>{`de ${String(total).padStart(2, '0')}`}</Txt>
    </svg>
  );
}
