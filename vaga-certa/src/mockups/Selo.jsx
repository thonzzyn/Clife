import { Arte, COR, T } from './base.jsx';

const PONTAS = Array.from({ length: 48 }, (_, i) => {
  const r = i % 2 ? 132 : 146;
  const a = (i * Math.PI) / 24;
  return `${(150 + r * Math.sin(a)).toFixed(1)} ${(150 - r * Math.cos(a)).toFixed(1)}`;
}).join('L');

/* Selo recortado, com o texto correndo pela borda. */
export const Selo = () => (
  <Arte vb="0 0 300 300" titulo="Selo: Garantia Incondicional de 7 Dias.">
    <path d={`M${PONTAS}Z`} fill="#000" opacity=".2" transform="translate(7 9)" />
    <path d={`M${PONTAS}Z`} fill={COR.obsidiana} />
    <circle cx="150" cy="150" r="118" fill="none" stroke={COR.menta} strokeWidth="2.5" />
    <circle cx="150" cy="150" r="80" fill="#fff" />
    <defs>
      <path id="arco-cima" d="M60.5 150a89.5 89.5 0 0 1 179 0" />
      <path id="arco-baixo" d="M46 150a104 104 0 0 0 208 0" />
    </defs>
    <text fill="#fff" fontSize="22.5" fontWeight="800" letterSpacing=".06em" textAnchor="middle"><textPath href="#arco-cima" startOffset="50%">INCONDICIONAL</textPath></text>
    <text fill={COR.menta} fontSize="22.5" fontWeight="800" letterSpacing=".06em" textAnchor="middle"><textPath href="#arco-baixo" startOffset="50%">DINHEIRO DE VOLTA</textPath></text>
    <T x="150" y="176" t="124" p={900} a="middle" esp="-.04em">7</T>
    <T x="150" y="206" t="29" p={900} a="middle" cor={COR.mata}>DIAS</T>
  </Arte>
);
