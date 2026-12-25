/* Desenhos de caneta: traço preto com mancha de cor fora do registro, como marcador de quadro. */
import { COR } from './cores.js';

const P = COR.preto;
export const R = ({ d, w = 2.4, cor = P, f = 'none', op }) => <path d={d} fill={f} stroke={cor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />;
export const M = ({ d, cor, dx = 3, dy = 3, op }) => <path d={d} fill={cor} transform={`translate(${dx} ${dy})`} opacity={op} />;
export const Fig = ({ x, y, e = 1, giro = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${e})`}>{children}</g>;

/* ---------- pessoas (100 x 112) ---------- */
const GENTE = {
  camila: { pele: '#B97A4E', roupa: '#059669', cabelo: 'cacheado', corCabelo: '#2B1B14' },
  rafael: { pele: '#7C4F33', roupa: '#1D4ED8', cabelo: 'bone', corCabelo: '#16110E', barba: true },
  bia: { pele: '#F0C4A0', roupa: '#D97706', cabelo: 'liso', corCabelo: '#5B2F1C' },
  sandra: { pele: '#DDA77F', roupa: '#475569', cabelo: 'chanel', corCabelo: '#8C94A3', oculos: true },
  lucas: { pele: '#C98F63', roupa: '#FFFFFF', cabelo: 'curto', corCabelo: '#1F1713', gravata: true },
  renata: { pele: '#EDBE97', roupa: '#0F172A', cabelo: 'coque', corCabelo: '#7A2E1D', blazer: true },
};
const BOCA = {
  bom: 'M42 53 Q50 60 58 53',
  neutro: 'M43 55 H57',
  mal: 'M43 57 Q50 51 57 57',
  fala: 'M44 52 Q50 50 56 52 Q55 60 50 60 Q45 60 44 52Z',
};
export function Pessoa({ x, y, e = 1, quem = 'camila', humor = 'bom', vira }) {
  const g = GENTE[quem];
  const triste = humor === 'mal';
  return (
    <g transform={`translate(${x} ${y}) scale(${vira ? -e : e} ${e})${vira ? ' translate(-100 0)' : ''}`}>
      {g.cabelo === 'cacheado' && <R d="M30 60C17 60 14 48 20 42C12 34 18 22 27 22C28 10 42 6 50 10C60 4 74 10 74 21C84 23 88 34 81 42C87 49 82 60 71 60Z" f={g.corCabelo} />}
      {g.cabelo === 'liso' && <R d="M29 78C24 60 24 34 30 24C38 10 62 9 70 23C77 35 76 60 72 78C66 82 60 80 58 74H42C40 81 34 82 29 78Z" f={g.corCabelo} />}
      {g.cabelo === 'chanel' && <R d="M29 60C24 48 24 32 32 22C41 12 60 12 69 22C76 32 76 48 71 60C66 63 62 61 61 57H39C38 61 34 63 29 60Z" f={g.corCabelo} />}
      {g.cabelo === 'coque' && <><circle cx="50" cy="11" r="9" fill={g.corCabelo} stroke={P} strokeWidth="2.4" /><R d="M31 46C27 28 36 16 50 16C64 16 73 28 69 46Z" f={g.corCabelo} /></>}
      <M d="M10 112C10 90 26 82 42 76L50 84L58 76C74 82 90 90 90 112Z" cor={g.roupa === '#FFFFFF' ? '#BFDBFE' : g.roupa} dx={0} dy={0} />
      <path d="M42 62V77Q50 86 58 77V62Z" fill={g.pele} />
      <path d="M42 65Q50 73 58 65V68Q50 77 42 69Z" fill="#0F172A" opacity=".18" />
      <R d="M42 66V76M58 66V76" />
      <ellipse cx="50" cy="42" rx="18.5" ry="22.5" fill={g.pele} stroke={P} strokeWidth="2.4" />
      <R d="M31.5 41C27.5 38 26.5 47 32 49M68.5 41C72.5 38 73.5 47 68 49" f={g.pele} w={2} />
      {g.cabelo === 'cacheado' && <R d="M32 36C34 26 42 24 47 27C54 22 66 26 68 37C74 24 62 13 50 14C38 13 27 24 32 36Z" f={g.corCabelo} w={2} />}
      {g.cabelo === 'liso' && <R d="M31.5 42C32 30 40 27 52 22C58 28 67 30 68.5 42C74 26 64 15 50 15C36 15 26 26 31.5 42Z" f={g.corCabelo} w={2} />}
      {g.cabelo === 'chanel' && <R d="M31.5 40C36 32 54 34 60 23C64 28 68 34 68.5 41C73 24 62 15 50 15C38 15 27 24 31.5 40Z" f={g.corCabelo} w={2} />}
      {g.cabelo === 'coque' && <R d="M31.5 40C34 28 44 25 50 25C56 25 66 28 68.5 40C72 26 64 16 50 16C36 16 28 26 31.5 40Z" f={g.corCabelo} w={2} />}
      {g.cabelo === 'curto' && <R d="M31.5 38C32 31 36 28 41 29C50 31 60 28 64 27C67 30 68.5 34 68.5 39C73 24 62 13 49 14C35 14 28 25 31.5 38Z" f={g.corCabelo} w={2} />}
      {g.cabelo === 'bone' && <><R d="M31 34C31 18 42 12 51 12C62 12 69 20 69 33Z" f={g.roupa} /><R d="M30 34C40 28 62 28 71 33C80 33 84 37 84 39C74 38 48 36 30 34Z" f="#1E3A8A" w={2} /><R d="M51 12V16" /></>}
      {g.barba && <path d="M32.5 48C35 62 44 65 50 65C56 65 65 62 67.5 48C62 54 58 50 50 50C42 50 38 54 32.5 48Z" fill={g.corCabelo} opacity=".82" />}
      <R d={triste ? 'M38 36L45 34M62 36L55 34' : 'M38 34.500Q41.5 32 45 34M55 34Q58.5 32 62 34.5'} w={2} />
      <circle cx="42" cy="41" r="2.1" fill={P} /><circle cx="58" cy="41" r="2.1" fill={P} />
      <R d="M50 42Q47.5 48 51 48.5" w={1.8} />
      <R d={BOCA[humor]} w={2.2} f={humor === 'fala' ? '#fff' : 'none'} />
      {g.oculos && <R d="M35.5 41a6.5 6 0 1 0 13 0a6.5 6 0 1 0 -13 0M51.5 41a6.5 6 0 1 0 13 0a6.5 6 0 1 0 -13 0M48.5 40.500H51.5" w={2} />}
      <R d="M10 112C10 90 26 82 42 76M58 76C74 82 90 90 90 112" w={2.6} />
      {g.gravata && <><R d="M42 76L50 85L58 76M50 85L46 90L50 111L54 90Z" f={COR.azul} w={2} /></>}
      {g.blazer && <><path d="M42 76L50 102L58 76L50 84Z" fill="#fff" /><R d="M41 76L50 104L59 76" cor="#fff" w={1.6} /></>}
      {quem === 'camila' && <R d="M30 82V112M70 82V112M30 97H70" cor="#fff" w={2} />}
      {(quem === 'rafael' || quem === 'bia' || quem === 'sandra') && <R d="M42 76Q50 90 58 76" cor="#fff" w={2} />}
    </g>
  );
}

/* ---------- objetos ---------- */
export const Folhinha = ({ x, y, e = 1, giro = 0, cor = '#fff', risco = COR.neblina, marca }) => (
  <Fig x={x} y={y} e={e} giro={giro}>
    <R d="M0 0H30V38H0Z" f={cor} w={2} />
    <R d="M6 9H20M6 16H24M6 23H24M6 30H16" cor={risco} w={2} />
    {marca === 'x' && <R d="M5 6L25 32M25 6L5 32" cor={COR.vermelho} w={3} />}
    {marca === 'ok' && <R d="M8 20L14 27L26 10" cor={COR.verde} w={3.4} />}
  </Fig>
);

export const Funil = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M6 34H104L68 74V104L44 94V74Z" cor="#BFDBFE" />
    <Folhinha x={16} y={0} e={0.72} giro={-14} />
    <Folhinha x={43} y={-9} e={0.74} giro={6} />
    <Folhinha x={72} y={-1} e={0.72} giro={18} />
    <R d="M4 34Q55 44 106 34Q55 25 4 34Z" f="#fff" />
    <R d="M4 35L43 74V95L68 105V74L106 35" />
    <R d="M22 45L50 74M88 46L64 70" cor={COR.azul} w={1.8} />
  </Fig>
);

export const Lupa = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <R d="M8 2H66V88H8Z" f="#fff" />
    <R d="M18 15H46" w={4} /><R d="M18 27H56M18 36H50M18 58H56M18 67H46M18 76H52" cor={COR.neblina} />
    <circle cx="60" cy="50" r="25" fill="#DBEAFE" opacity=".86" /><circle cx="60" cy="50" r="25" fill="none" stroke={P} strokeWidth="3.4" />
    <R d="M46 46H72M46 55H66" cor={COR.azul} w={4} /><R d="M44 36Q50 30 58 30" cor="#fff" w={3} />
    <R d="M78 69L99 92" w={8} /><R d="M80 71L97 90" cor={COR.vermelho} w={3.4} />
  </Fig>
);

export const Cracha = ({ x, y, e = 1, quem = 'camila' }) => (
  <Fig x={x} y={y} e={e}>
    <R d="M22 0L42 26M66 0L46 26" cor={COR.azul} w={6} /><R d="M22 0L42 26M66 0L46 26" cor="#fff" w={1.4} />
    <M d="M8 28H80V108H8Z" cor="#A7F3D0" dx={4} dy={4} />
    <R d="M10 26H78Q82 26 82 30V104Q82 108 78 108H10Q6 108 6 104V30Q6 26 10 26Z" f="#fff" w={2.8} />
    <R d="M36 33H52" w={4} />
    <Pessoa x={22} y={38} e={0.44} quem={quem} />
    <R d="M18 88H22M18 97H50" cor={COR.neblina} w={3} /><R d="M22 88H66" w={4} /><R d="M54 96L60 102L73 88" cor={COR.verde} w={4} />
  </Fig>
);

export const Mesa = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <Pessoa x={-2} y={6} e={0.62} quem="camila" humor="fala" />
    <Pessoa x={72} y={6} e={0.62} quem="renata" humor="bom" vira />
    <M d="M-4 74H138V84H-4Z" cor="#FDE68A" dy={2} dx={0} /><R d="M-6 74H140V83H-6Z" /><R d="M8 84V104M126 84V104" w={3} />
    <Folhinha x={84} y={64} e={0.4} giro={0} /><R d="M46 66q0 8 6 8h4q6 0 6 -8z" f="#fff" w={2} />
  </Fig>
);

export const Escudo = ({ x, y, e = 1, cor = '#BFDBFE' }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M40 2L76 14V42C76 66 58 80 40 90C22 80 4 66 4 42V14Z" cor={cor} />
    <R d="M40 2C52 10 64 13 76 14V42C76 66 58 80 40 90C22 80 4 66 4 42V14C16 13 28 10 40 2Z" w={3} />
    <R d="M27 42H53V62H27ZM31 42V35Q31 26 40 26Q49 26 49 35V42" f="#fff" w={2.8} /><circle cx="40" cy="50" r="3" fill={P} /><R d="M40 51V56" />
  </Fig>
);

export const Anzol = ({ x, y, e = 1, linha = 60 }) => (
  <Fig x={x} y={y} e={e}>
    <R d={`M30 ${-linha}Q34 ${-linha / 2} 30 0`} w={1.6} />
    <circle cx="30" cy="4" r="5" fill="#fff" stroke={P} strokeWidth="2.6" />
    <R d="M30 9V48C30 70 0 70 0 48V40M0 40L-6 50M0 40L8 48" cor={COR.vermelho} w={5} />
    <R d="M30 9V48C30 70 0 70 0 48V40" cor="#fff" w={1} op={0.6} />
  </Fig>
);

export const Celular = ({ x, y, w = 150, h = 280, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="6" y="8" width={w} height={h} rx="20" fill={P} opacity=".12" />
    <rect width={w} height={h} rx="20" fill="#fff" stroke={P} strokeWidth="3.4" />
    <R d={`M${w / 2 - 16} 10H${w / 2 + 16}`} w={4} />
    {children}
  </g>
);

export const Balanca = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M4 44H44Q40 62 24 62Q8 62 4 44ZM76 34H116Q112 52 96 52Q80 52 76 34Z" cor="#A7F3D0" />
    <R d="M60 8V88M42 90H78" w={3} /><R d="M22 20L98 10" w={3} /><circle cx="60" cy="14" r="4" fill="#fff" stroke={P} strokeWidth="2.4" />
    <R d="M22 20L6 44M22 20L42 44M98 10L78 34M98 10L114 34" w={1.8} />
    <R d="M4 44H44Q40 62 24 62Q8 62 4 44ZM76 34H116Q112 52 96 52Q80 52 76 34Z" />
  </Fig>
);

export const Medidor = ({ x, y, e = 1, ang = 40 }) => (
  <Fig x={x} y={y} e={e}>
    <path d="M10 60A46 46 0 0 1 32 20L42 38A26 26 0 0 0 30 60Z" fill="#A7F3D0" /><path d="M32 20A46 46 0 0 1 80 20L70 38A26 26 0 0 0 42 38Z" fill="#FDE68A" /><path d="M80 20A46 46 0 0 1 102 60H82A26 26 0 0 0 70 38Z" fill="#FECACA" />
    <R d="M8 62A48 48 0 0 1 104 62Z" w={3} /><R d="M32 20L38 30M80 20L74 30M56 14V24" w={2} />
    <g transform={`rotate(${ang} 56 60)`}><R d="M56 60V24" cor={COR.vermelho} w={3.6} /></g><circle cx="56" cy="60" r="5" fill={P} />
  </Fig>
);

export const Escada = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M0 80V62H26V44H52V26H78V8H104V80Z" cor="#BFDBFE" />
    <R d="M0 80V62H26V44H52V26H78V8H106V80Z" w={2.8} />
    <R d="M92 8V-22L110 -14L92 -7" cor={COR.vermelho} f="#FECACA" w={2.4} />
  </Fig>
);

export const Porta = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <R d="M4 80V2H52V80" f="#fff" w={2.8} /><M d="M12 10L40 16V88L12 80Z" cor="#FDE68A" dx={0} dy={0} /><R d="M12 8L40 15V89L12 80Z" w={2.6} /><circle cx="34" cy="52" r="2.6" fill={P} /><R d="M-6 80H12M40 80H70" w={2.8} />
    <R d="M50 44H78M69 36L79 44L69 52" cor={COR.verde} w={3.4} />
  </Fig>
);

export const PonteBuraco = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M0 38H44L52 78H0ZM150 38H104L98 78H150Z" cor="#E2E8F0" dx={0} dy={0} />
    <R d="M0 38H42Q50 40 48 52Q56 60 52 78M150 38H106Q98 42 102 54Q94 62 98 78" w={2.8} />
    <M d="M36 28H114V38H36Z" cor="#FDBA74" dx={0} dy={0} /><R d="M34 28H116V38H34ZM54 28V38M75 28V38M96 28V38" w={2.4} />
    <R d="M4 58H20M10 68H34M122 58H142M116 68H134" cor={COR.neblina} w={2} />
  </Fig>
);

export const Curativo = ({ x, y, e = 1, giro = -28 }) => (
  <Fig x={x} y={y} e={e} giro={giro}>
    <M d="M12 0H78Q90 0 90 14Q90 28 78 28H12Q0 28 0 14Q0 0 12 0Z" cor="#FBCFA4" />
    <R d="M12 0H78Q90 0 90 14Q90 28 78 28H12Q0 28 0 14Q0 0 12 0ZM30 0V28M60 0V28" w={2.6} />
    {[[37, 8], [45, 8], [53, 8], [37, 20], [45, 20], [53, 20], [45, 14]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="1.7" fill={P} />)}
  </Fig>
);

export const Estrela = ({ x, y, e = 1, giro = 0, cor = '#FDE047' }) => (
  <Fig x={x} y={y} e={e} giro={giro}>
    <M d="M20 0L26 14L41 15L29 25L33 40L20 32L7 40L11 25L-1 15L14 14Z" cor={cor} dx={2} dy={2} /><R d="M20 0L26 14L41 15L29 25L33 40L20 32L7 40L11 25L-1 15L14 14Z" />
  </Fig>
);

export const Moto = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M4 2H36V32H4Z" cor="#FCA5A5" /><R d="M4 2H36V32H4ZM4 12H36" w={2.8} /><R d="M14 20H26" cor={COR.vermelho} w={3} />
    <circle cx="20" cy="58" r="13" fill="#fff" stroke={P} strokeWidth="4" /><circle cx="86" cy="58" r="13" fill="#fff" stroke={P} strokeWidth="4" /><circle cx="20" cy="58" r="3" fill={P} /><circle cx="86" cy="58" r="3" fill={P} />
    <R d="M6 38H46L56 50H64L74 22H66M74 22L86 58M20 58L34 40M56 50H38" w={3.2} /><R d="M62 22H76L82 27" w={3} />
  </Fig>
);

export const Loja = ({ x, y, e = 1, cor = '#FCA5A5' }) => (
  <Fig x={x} y={y} e={e}>
    <R d="M8 28H92V80H8Z" f="#fff" w={2.8} />
    <M d="M4 8H96L100 28H0Z" cor={cor} dx={0} dy={0} /><R d="M4 8H96L100 28Q92 37 83 28Q75 37 66 28Q58 37 50 28Q42 37 33 28Q25 37 17 28Q8 37 0 28ZM24 8L17 28M43 8L33 28M58 8L66 28M77 8L83 28" w={2.2} />
    <R d="M18 80V46H40V80" f="#BFDBFE" /><circle cx="35" cy="64" r="1.8" fill={P} /><R d="M50 46H82V66H50ZM66 46V66" f="#FEF3C7" /><R d="M0 80H100" w={3} />
  </Fig>
);

export const Predio = ({ x, y, e = 1, cor = '#BFDBFE' }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M4 4H56V88H4Z" cor={cor} /><R d="M4 4H56V88H4Z" w={2.8} /><R d="M14 16H22M14 30H22M14 44H22M14 58H22M36 16H44M36 30H44M36 44H44M36 58H44" w={5} cor="#fff" /><R d="M14 16H22M14 30H22M14 44H22M14 58H22M36 16H44M36 30H44M36 44H44M36 58H44" w={2.4} /><R d="M24 88V70H36V88" f="#fff" /><R d="M-4 88H64" w={3} />
  </Fig>
);

export const Casa = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M8 34H62V74H8Z" cor="#A7F3D0" /><R d="M8 34V74H62V34" f="none" w={2.8} /><R d="M0 38L35 4L70 38" w={3.4} /><R d="M27 74V52H43V74" f="#fff" /><R d="M50 18V6H57V25" />
  </Fig>
);

export const Arvore = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M18 0C30 0 36 10 32 18C38 28 28 36 18 34C8 36 -2 28 4 18C0 10 6 0 18 0Z" cor="#A7F3D0" /><R d="M18 0C30 0 36 10 32 18C38 28 28 36 18 34C8 36 -2 28 4 18C0 10 6 0 18 0ZM18 52V22M18 32L25 25" w={2.2} /></Fig>
);

export const Computador = ({ x, y, e = 1, children }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M4 2H92V60H4Z" cor="#BFDBFE" /><R d="M4 2H92V60H4Z" f="none" w={3} /><R d="M12 10H84V52H12Z" f="#fff" w={2} /><R d="M40 60L36 74H60L56 60M28 75H68" />
    {children || <R d="M20 20H40M20 28H54M20 36H46M62 42V30M69 42V22M76 42V26" cor={COR.azul} w={3} />}
  </Fig>
);

export const Mochila = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}>
    <M d="M8 26Q8 6 34 6Q60 6 60 26V78H8Z" cor="#FDE68A" /><R d="M8 28Q8 6 34 6Q60 6 60 28V78H8Z" w={2.8} /><R d="M24 7Q24 -3 34 -3Q44 -3 44 7M16 48H52V70H16ZM16 56H52M34 56V61M8 40H2V68H8M60 40H66V68H60" /><R d="M22 28H46" cor={COR.ambar} w={3} />
  </Fig>
);

export const Pacote = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M0 16L34 4L68 16V56L34 70L0 56Z" cor="#FDBA74" dx={2} dy={2} /><R d="M0 16L34 4L68 16V56L34 70L0 56ZM0 16L34 30L68 16M34 30V70M17 10L51 23V36" w={2.6} /></Fig>
);

export const Relogio = ({ x, y, e = 1, h = [0, 34] }) => (
  <Fig x={x} y={y} e={e}><circle cx="27" cy="27" r="24" fill="#FEF3C7" /><circle cx="24" cy="24" r="24" fill="none" stroke={P} strokeWidth="3" /><R d="M24 5V9M24 39V43M5 24H9M39 24H43" w={2} /><R d={`M24 24L${24 + Math.sin((h[0] * Math.PI) / 6) * 11} ${24 - Math.cos((h[0] * Math.PI) / 6) * 11}`} w={3.4} /><R d={`M24 24L${24 + Math.sin((h[1] * Math.PI) / 30) * 16} ${24 - Math.cos((h[1] * Math.PI) / 30) * 16}`} cor={COR.vermelho} w={2.6} /></Fig>
);

export const Lampada = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M22 4C36 4 42 16 38 27C35 34 31 36 31 44H13C13 36 9 34 6 27C2 16 8 4 22 4Z" cor="#FDE047" dx={2} dy={2} /><R d="M22 4C36 4 42 16 38 27C35 34 31 36 31 44H13C13 36 9 34 6 27C2 16 8 4 22 4ZM14 50H30M17 56H27M17 28L22 34L27 28M22 34V44" /><R d="M22 -10V-4M-6 6L-1 9M50 6L45 9M-10 24H-4M54 24H48" cor={COR.ambar} /></Fig>
);

export const Envelope = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M0 0H72V48H0Z" cor="#BFDBFE" /><R d="M0 0H72V48H0ZM0 1L36 28L72 1M0 48L26 21M72 48L46 21" w={2.6} /></Fig>
);

export const Camisa = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M18 2L34 12L50 2L68 14L58 30L52 26V70H16V26L10 30L0 14Z" cor="#BFDBFE" dx={2} dy={2} /><R d="M18 2L34 14L50 2L68 14L58 30L52 26V70H16V26L10 30L0 14ZM34 14V70M18 2L26 18L34 14L42 18L50 2" /><circle cx="38" cy="30" r="1.6" fill={P} /><circle cx="38" cy="44" r="1.6" fill={P} /><circle cx="38" cy="58" r="1.6" fill={P} /></Fig>
);

export const Pasta = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><Folhinha x={20} y={-10} e={0.9} giro={6} /><M d="M0 10H24L30 18H70V60H0Z" cor="#FDE68A" /><R d="M0 10H24L30 18H70V60H0ZM0 26H70" f="none" w={2.6} /></Fig>
);

export const Pino = ({ x, y, e = 1, cor = COR.vermelho }) => (
  <Fig x={x} y={y} e={e}><ellipse cx="0" cy="1" rx="8" ry="3" fill={P} opacity=".2" /><R d="M0 0C-4 -12 -14 -18 -14 -29A14 14 0 0 1 14 -29C14 -18 4 -12 0 0Z" f={cor} w={2.4} /><circle cx="0" cy="-29" r="5" fill="#fff" stroke={P} strokeWidth="2" /></Fig>
);

export const Alvo = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><circle cx="34" cy="34" r="32" fill="#FEE2E2" stroke={P} strokeWidth="3" /><circle cx="34" cy="34" r="20" fill="#fff" stroke={COR.vermelho} strokeWidth="4" /><circle cx="34" cy="34" r="8" fill={COR.vermelho} /><R d="M34 34L70 4M62 2L70 4L70 13" cor={COR.azul} w={3.4} /></Fig>
);

export const Microfone = ({ x, y, e = 1 }) => (
  <Fig x={x} y={y} e={e}><M d="M14 0H26Q34 0 34 10V26Q34 36 24 36H16Q6 36 6 26V10Q6 0 14 0Z" cor="#FECACA" /><R d="M14 0H26Q34 0 34 10V26Q34 36 24 36H16Q6 36 6 26V10Q6 0 14 0ZM0 22Q0 46 20 46Q40 46 40 22M20 46V58M8 58H32M12 10H28M12 18H28" w={2.6} /></Fig>
);

export const Marcador = ({ x, y, giro = 0, cor = COR.azul, e = 1 }) => (
  <Fig x={x} y={y} e={e} giro={giro}>
    <rect x="0" y="3" width="104" height="17" rx="4" fill={P} opacity=".12" /><rect width="104" height="16" rx="4" fill="#fff" stroke={P} strokeWidth="2" />
    <path d="M70 0H100Q104 0 104 4V12Q104 16 100 16H70Z" fill={cor} stroke={P} strokeWidth="2" /><rect x="8" y="5" width="44" height="6" rx="3" fill={cor} opacity=".85" /><R d="M0 4L-9 6V10L0 12" f={cor} w={2} />
  </Fig>
);

export const Apagador = ({ x, y, giro = 0, e = 1 }) => (
  <Fig x={x} y={y} e={e} giro={giro}><rect x="3" y="6" width="84" height="32" rx="5" fill={P} opacity=".12" /><path d="M2 14H82V32Q82 34 80 34H4Q2 34 2 32Z" fill="#475569" stroke={P} strokeWidth="2.2" /><path d="M2 14V6Q2 0 8 0H76Q82 0 82 6V14Z" fill="#E2E8F0" stroke={P} strokeWidth="2.2" /><path d="M14 7H50" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></Fig>
);
