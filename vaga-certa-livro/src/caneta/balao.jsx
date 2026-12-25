/* Balões de conversa. A altura sai do próprio texto, então nada fica cortado. */
import { COR } from './cores.js';
import { alturaTexto, Txt } from './texto.jsx';

const FOLGA = 24;
export const alturaBalao = (texto, w, t = 14.5, e = t * 1.24) => alturaTexto(texto, { w: w - 26, t, e }) + FOLGA;

export function Balao({ x, y, w, t = 14.5, e = t * 1.24, de = 'eu', hora, children }) {
  const texto = Array.isArray(children) ? children.join('') : children;
  const h = alturaBalao(texto, w, t, e);
  const est = { eu: ['#EFF6FF', COR.azul], rh: ['#fff', COR.preto], ruim: ['#FFF5F5', COR.vermelho] }[de];
  const r = 13;
  const d = de === 'rh'
    ? `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + 20}L${x - 10} ${y + 5}L${x + 7} ${y + 5}Z`
    : `M${x + r} ${y}H${x + w - 7}L${x + w + 10} ${y + 5}L${x + w} ${y + 20}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
  return (
    <g>
      <path d={d} fill={est[0]} stroke={est[1]} strokeWidth="2.2" strokeLinejoin="round" />
      <rect data-caixa="" x={x} y={y} width={w} height={h} fill="none" />
      <Txt x={x + 13} y={y + 11 + t * 0.82} w={w - 26} t={t} e={e} cor={de === 'ruim' ? COR.vermelho : COR.preto}>{texto}</Txt>
      {hora && <Txt x={x + w - 10} y={y + h + 14} t={12} a="end" cor={COR.cinza}>{hora}</Txt>}
    </g>
  );
}
