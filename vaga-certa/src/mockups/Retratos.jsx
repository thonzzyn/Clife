/* Retratos 3x4 desenhados em 200 x 248. A luz vem sempre da esquerda. */

const PELE = {
  clara: ['#F0C8A6', '#D9A47D', '#A9694A'],
  media: ['#D8A077', '#BC7F56', '#8A5233'],
  morena: ['#B87B51', '#97603B', '#653A20'],
  escura: ['#8C5838', '#6E4227', '#41230F'],
};

const PESSOAS = {
  juliana: { pele: 'media', cabelo: '#2B1C15', corte: 'liso', roupa: 'blusa', tom: '#7A8AA3', humor: 'feliz' },
  renata: { pele: 'clara', cabelo: '#4A2E20', corte: 'chanel', roupa: 'blazer', tom: '#1B2536', oculos: true, humor: 'neutro' },
  camila: { pele: 'morena', cabelo: '#231712', corte: 'cachos', roupa: 'polo', tom: '#10B981', humor: 'feliz' },
  rafael: { pele: 'media', cabelo: '#1D1512', corte: 'curto', roupa: 'jaqueta', tom: '#1B2536', barba: true, humor: 'feliz' },
  bia: { pele: 'escura', cabelo: '#17100E', corte: 'coque', roupa: 'camiseta', tom: '#F8FAFC', humor: 'feliz' },
  sandra: { pele: 'clara', cabelo: '#5B3B2A', corte: 'ondas', roupa: 'camisa', tom: '#CBD5E1', humor: 'feliz', brinco: true },
};

const CABELO = {
  liso: {
    tras: 'M100 38C50 38 46 84 47 122c1 34-5 58 0 78 10 8 24 6 32 0l3-74h36l3 74c8 6 22 8 32 0 5-20-1-44 0-78 1-38-3-84-53-84Z',
    frente: 'M100 50c-20 4-33 24-36 58-10-24-8-58 36-68 44 10 46 44 36 68-3-34-16-54-36-58Z',
    brilho: 'M58 92c1-18 8-32 20-39M142 92c-1-16-6-28-15-35',
  },
  chanel: {
    tras: 'M101 34C52 32 41 78 43 114c1 24 4 38 12 44 9 5 20 1 22-12l1-40h46l1 40c2 13 13 17 22 12 8-6 11-20 12-44 2-36-9-79-58-80Z',
    frente: 'M62 106C57 70 74 48 104 48c28 0 40 26 35 58-3-12-8-21-16-28-14 9-34 12-50 6-5 6-9 13-11 22Z',
    brilho: 'M54 92c2-20 12-36 30-44M147 120c1-14 0-26-3-36',
  },
  curto: {
    tras: '',
    frente: 'M62 104C54 64 74 42 106 42c30 0 42 26 32 62-1-12-4-21-9-28-14 5-40 6-56-2-6 8-10 18-11 30Z',
    brilho: 'M74 62c8-8 20-12 34-11',
  },
  coque: {
    tras: 'M100 8c15 0 25 10 25 23s-10 22-25 22-25-9-25-22S85 8 100 8Z',
    frente: 'M62 106C54 66 72 44 100 44s46 22 38 62c-3-24-16-38-38-38s-35 14-38 38Z',
    brilho: 'M86 22c4-5 10-7 16-7M74 68c6-9 15-14 26-14',
  },
  ondas: {
    tras: 'M98 34C48 36 38 82 43 116c2 18-8 30-4 46 4 14 20 20 32 12 8-6 8-18 9-32V106h40v36c1 14 1 26 9 32 12 8 28 2 32-12 4-16-6-28-4-46 5-34-7-82-59-82Z',
    frente: 'M62 110C56 78 70 54 92 48c-2 14 10 24 28 28 12 3 18 16 18 34 10-30 4-68-38-70-44 0-50 38-38 70Z',
    brilho: 'M52 116c-2-26 4-48 22-62M150 128c2-14 1-30-3-42',
  },
};

const CACHOS = [
  [100, 40, 24], [72, 46, 22], [128, 46, 22], [52, 68, 21], [148, 68, 21], [44, 94, 20], [156, 94, 20], [46, 120, 18], [154, 120, 18],
  [54, 140, 14], [146, 140, 14], [100, 58, 20], [78, 62, 15], [122, 62, 15],
];
const FRANJA = [[70, 74, 11], [84, 66, 11], [100, 63, 11], [116, 66, 11], [130, 74, 11]];

const ROSTOS = {
  feliz: { sob: ['M75 97q9-6 18-2', 'M107 95q9-4 18 2'], boca: 'M86 133q14 14 28 0q-14 5-28 0Z', cheia: true },
  neutro: { sob: ['M75 98q9-5 18-2', 'M107 96q9-3 18 2'], boca: 'M88 137q12 4 24 0' },
  duvida: { sob: ['M75 101q9-2 18 1', 'M106 91q10-7 19 0'], boca: 'M90 139q11-5 21 1' },
};

function Roupa({ tipo, tom }) {
  const corpo = 'M10 248c2-40 24-56 66-66l8-6h32l8 6c42 10 64 26 66 66Z';
  const lado = 'M124 182c42 10 64 26 66 66h-46c2-26-6-50-20-66Z';
  const sombra = <path d={lado} fill="#000" opacity=".16" />;
  if (tipo === 'blazer')
    return (
      <>
        <path d="M78 180h44l-6 68H84Z" fill="#F8FAFC" />
        <path d="M10 248c2-40 24-56 66-66l24 66ZM190 248c-2-40-24-56-66-66l-24 66Z" fill={tom} />
        <path d="M76 182l-16 26 14 6-6 10 32 24-24-66ZM124 182l16 26-14 6 6 10-32 24 24-66Z" fill="#2B384D" />
        {sombra}
      </>
    );
  if (tipo === 'polo')
    return (
      <>
        <path d={corpo} fill={tom} />
        {sombra}
        <path d="M78 178l22 30 22-30 12 8-20 34-14-12-14 12-20-34Z" fill="#fff" opacity=".88" />
        <path d="M100 208v40" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
      </>
    );
  if (tipo === 'jaqueta')
    return (
      <>
        <path d={corpo} fill={tom} />
        <path d="M82 178h36l-8 70H90Z" fill="#E2E8F0" />
        {sombra}
        <path d="M80 176l-14 14 18 58M120 176l14 14-18 58" fill="none" stroke="#3B4A62" strokeWidth="7" />
        <path d="M14 226l46-14M186 226l-46-14" stroke="#34D399" strokeWidth="7" />
      </>
    );
  if (tipo === 'camisa')
    return (
      <>
        <path d={corpo} fill={tom} />
        {sombra}
        <path d="M80 176l20 26 20-26 10 10-22 30-8-10-8 10-22-30Z" fill="#fff" />
        <path d="M100 206v42" stroke="#94A3B8" strokeWidth="1.6" />
        <circle cx="105" cy="226" r="2" fill="#64748B" />
      </>
    );
  return (
    <>
      <path d={corpo} fill={tom} />
      {sombra}
      <path d="M80 178c4 20 36 20 40 0" fill="none" stroke="#94A3B8" strokeWidth="4" />
    </>
  );
}

export function Retrato({ quem, fundo = '#DBE2EB', humor }) {
  const p = PESSOAS[quem];
  const [luz, sombra, traco] = PELE[p.pele];
  const cabelo = CABELO[p.corte];
  const rosto = ROSTOS[humor ?? p.humor];
  return (
    <>
      <rect width="200" height="248" fill={fundo} />
      {p.corte === 'cachos'
        ? CACHOS.map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={p.cabelo} />)
        : cabelo.tras && <path d={cabelo.tras} fill={p.cabelo} />}
      <Roupa tipo={p.roupa} tom={p.tom} />
      <path d="M84 142v36c6 12 26 12 32 0v-36Z" fill={luz} />
      <path d="M84 148c8 12 24 14 32 0v16c-10 10-22 10-32 2Z" fill={sombra} />
      <ellipse cx="63" cy="110" rx="7" ry="11" fill={luz} />
      <ellipse cx="137" cy="110" rx="7" ry="11" fill={sombra} />
      <path d="M64 92c0-34 72-34 72 0l-1 24c-1 22-19 38-35 38s-34-16-35-38Z" fill={luz} />
      <path d="M116 68c13 4 20 12 20 24l-1 24c-1 22-19 38-35 38 18-8 26-26 25-48-1-16-4-28-9-38Z" fill={sombra} opacity=".75" />
      {p.barba && (
        <path
          d="M65 108c0 32 19 50 35 50s35-18 35-50c-4 12-9 18-18 19-9-4-25-4-34 0-9-1-14-7-18-19Zm21 24c8-4 20-4 28 0-2 9-26 9-28 0Z"
          fill={p.cabelo}
          fillRule="evenodd"
        />
      )}
      {p.corte === 'cachos' ? (
        FRANJA.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} fill={p.cabelo} />)
      ) : (
        <path d={cabelo.frente} fill={p.cabelo} />
      )}
      {cabelo && <path d={cabelo.brilho} fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="4" strokeLinecap="round" />}
      {p.corte === 'ondas' && <path d="M92 50c-14 6-24 18-28 36" fill="none" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />}
      <g fill="none" stroke={p.cabelo} strokeWidth="3.6" strokeLinecap="round">
        {rosto.sob.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill="#1B1411">
        <ellipse cx="85" cy="108" rx="3.5" ry="4.3" />
        <ellipse cx="115" cy="108" rx="3.5" ry="4.3" />
      </g>
      <g fill="#fff"><circle cx="83.7" cy="106.4" r="1.2" /><circle cx="113.7" cy="106.4" r="1.2" /></g>
      <path d="M100 108l-3 15c3 3 6 3 8 1" fill="none" stroke={traco} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={rosto.boca} fill={rosto.cheia ? '#fff' : 'none'} stroke={traco} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {p.oculos && (
        <g fill="#fff" fillOpacity=".18" stroke="#111827" strokeWidth="3">
          <rect x="71" y="98" width="26" height="21" rx="9" />
          <rect x="103" y="98" width="26" height="21" rx="9" />
          <path d="M97 106q3-3 6 0M71 105l-7-2M129 105l7-2" fill="none" />
        </g>
      )}
      {p.brinco && <g fill="#34D399"><circle cx="61" cy="124" r="3.4" /><circle cx="139" cy="124" r="3.4" /></g>}
    </>
  );
}
