import { Arte, Caneta, COR, T } from './base.jsx';
import { largura } from './medida.js';
import { Retrato } from './Retratos.jsx';

const PAREDE = '#2C3B54';

/* Chamada de vídeo com a recrutadora e o bloco que ela não mostra a ninguém. */
export function Entrevista({ pergunta, resposta, boa }) {
  const cor = boa ? COR.mata : COR.rubro;
  const w = Math.max(...pergunta.map((l) => largura(l, 29, 700))) + 48;
  return (
    <Arte
      vb="0 0 640 520"
      titulo={`Entrevista por vídeo. A recrutadora pergunta: ${pergunta.join(' ')} No bloco dela: ${resposta.anotacao.join(', ')}. Interesse: ${resposta.interesse}%.`}
    >
      <rect x="8" y="10" width="632" height="430" rx="20" fill="#000" opacity=".16" />
      <rect width="632" height="430" rx="20" fill={COR.obsidiana} />
      <svg x="10" y="52" width="612" height="368" viewBox="0 0 612 368">
        <clipPath id="camera"><rect width="612" height="368" rx="12" /></clipPath>
        <g clipPath="url(#camera)">
          <rect width="612" height="368" fill={PAREDE} />
          <path d="M0 0h180v368H0z" fill="#26344B" />
          <path d="M452 34h150v8H452zM470 34V-6h16v40zM492 34V4h12v30zM508 34V-10h18v44zM540 34V10h34v24z" fill="#40526F" />
          <g transform="translate(288 14) scale(1.44)"><Retrato quem="renata" fundo="none" humor={boa ? 'feliz' : 'duvida'} /></g>
        </g>
      </svg>
      <circle cx="28" cy="27" r="7" fill={COR.carmim} />
      <T x="44" y="33" t="18" p={600} cor="#fff">Entrevista por vídeo</T>
      <T x="608" y="33" t="17" a="end" cor={COR.cinza}>12:04</T>
      <rect x="472" y="374" width="136" height="34" rx="8" fill={COR.obsidiana} opacity=".88" />
      <T x="540" y="397" t="18" p={600} a="middle" cor="#fff">Renata, RH</T>

      <path d={`M26 88c0-9 7-16 16-16h${w - 32}c9 0 16 7 16 16v18l26 12-26 8v28c0 9-7 16-16 16H42c-9 0-16-7-16-16Z`} fill="#fff" />
      {pergunta.map((linha, i) => <T key={linha} x="50" y={113 + i * 35} t="29" p={700}>{linha}</T>)}

      <g transform="translate(26 236) rotate(-2.500)">
        <path d="M9 11h344v266H9z" fill="#000" opacity=".26" />
        <rect width="344" height="266" rx="4" fill="#fff" />
        <path d="M0 0h344v24H0z" fill={COR.marinho} />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${22 + i * 30} 13V-9`} stroke="#93A1B5" strokeWidth="5" strokeLinecap="round" />)}
        <T x="22" y="54" t="18" p={600} cor={COR.aco}>Anotação da Renata</T>
        <path d="M0 70h344M0 112h344M0 154h344" stroke="#D3DEEA" strokeWidth="1.6" />
        <g key={resposta.fala}>
          {resposta.anotacao.map((linha, i) => (
            <T key={linha} x="22" y={103 + i * 42} t="31" caneta cor={cor} className="escrito" style={{ '--ordem': i }}>{linha}</T>
          ))}
        </g>
        <T x="22" y="194" t="20" p={600}>Interesse</T>
        <T x="322" y="196" t="29" p={900} a="end" cor={cor}>{resposta.interesse}%</T>
        <rect x="22" y="212" width="300" height="24" rx="12" fill={COR.claro} />
        <rect x="22" y="212" width="300" height="24" rx="12" fill={boa ? COR.verde : COR.carmim} className="barra" style={{ transform: `scaleX(${resposta.interesse / 100})` }} />
      </g>
      <g key={boa ? 'sim' : 'nao'} className="anotado aceso entra">
        <Caneta tipo={boa ? 'visto' : 'xis'} x={318} y={262} sx={0.8} cor={boa ? COR.verde : COR.carmim} w={7} ordem={1} />
      </g>
    </Arte>
  );
}
