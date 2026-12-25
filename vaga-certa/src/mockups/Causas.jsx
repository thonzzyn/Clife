import { Arte, Caneta, COR, Papel, T } from './base.jsx';
import { Balao } from './Cena.jsx';
import { CurriculoAprovado } from './Curriculos.jsx';

/* Cada desenho tem dois estados: o problema e o conserto.
   A letra é grande de propósito: no celular o quadro ocupa meia tela. */
const Estado = ({ se, children }) => <g className={se ? 'estado aceso' : 'estado'}>{children}</g>;

const VB = '0 0 320 330';
const encaixe = { preserveAspectRatio: 'xMidYMin slice', className: 'absolute inset-0 h-full' };

function Busca({ ok }) {
  return (
    <Arte vb={VB} {...encaixe}>
      <g transform="translate(18 6)">
        <rect width="284" height="60" rx="11" fill="#fff" />
        <circle cx="30" cy="27" r="10" fill="none" stroke={COR.marinho} strokeWidth="4" />
        <path d="M38 35l8 8" stroke={COR.marinho} strokeWidth="4.4" strokeLinecap="round" />
        {[['atendente', 60, 118], ['caixa', 188, 78]].map(([palavra, x, w]) => (
          <g key={palavra}>
            <rect x={x} y="12" width={w} height="36" rx="8" fill={ok ? COR.folha : COR.claro} className="muda" />
            <T x={x + w / 2} y="37" t="21" p={600} a="middle">{palavra}</T>
          </g>
        ))}
      </g>
      <Estado se={!ok}>
        <T x="160" y="102" t="22" p={600} a="middle" cor="#C6D0DD">0 resultados</T>
        <g transform="translate(66 128) rotate(-4)" fill="none" stroke="#8595AD" strokeWidth="3.2" strokeDasharray="9 9" strokeLinecap="round">
          <rect width="190" height="262" rx="3" />
          <path d="M22 38h96M22 62h64M22 98h148M22 118h128" />
        </g>
      </Estado>
      <Estado se={ok}>
        <T x="160" y="102" t="22" p={600} a="middle" cor={COR.menta}>1 resultado: você</T>
        <Papel x={62} y={124} escala={0.58} giro={-3} sombra={0.4}><CurriculoAprovado nome="Camila Reis" cargo="Atendente de Loja" /></Papel>
      </Estado>
    </Arte>
  );
}

const Pauzinhos = ({ x, y, n = 5 }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={COR.carmim} strokeWidth="4.8" strokeLinecap="round">
    {[0, 1, 2, 3].slice(0, n).map((i) => <path key={i} d={`M${i * 13} ${i % 2} l${i % 2 ? 2 : -1} 40`} />)}
    {n > 4 && <path d="M-9 32L49 6" />}
  </g>
);

function Bloco({ ok }) {
  return (
    <Arte vb={VB} {...encaixe}>
      <g transform="translate(22 14) rotate(2)">
        <path d="M9 12h280v330H9z" fill="#000" opacity=".16" />
        <rect width="280" height="330" rx="4" fill="#fff" />
        <path d="M0 0h280v28H0z" fill={COR.marinho} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}><circle cx={20 + i * 30} cy="15" r="4.6" fill="#C9D3DF" /><path d={`M${20 + i * 30} 15V-8`} stroke="#8593A8" strokeWidth="4.6" strokeLinecap="round" /></g>
        ))}
        {[78, 118, 158, 198, 238, 278].map((y) => <path key={y} d={`M0 ${y}h280`} stroke="#D3DEEA" strokeWidth="1.6" />)}
        <path d="M24 28v302" stroke="#F3B4B4" strokeWidth="1.6" />
      </g>
      <Estado se={!ok}>
        <g transform="translate(22 14) rotate(2)">
          <T x="34" y="72" t="33" caneta cor={COR.rubro}>“sou</T>
          <T x="34" y="110" t="33" caneta cor={COR.rubro}>perfeccionista”</T>
          <Pauzinhos x={46} y={134} /><Pauzinhos x={124} y={134} /><Pauzinhos x={202} y={134} n={4} />
        </g>
      </Estado>
      <Estado se={ok}>
        <g transform="translate(22 14) rotate(2)">
          <T x="34" y="72" t="30" caneta cor={COR.mata}>“demorava para</T>
          <T x="34" y="110" t="30" caneta cor={COR.mata}>pedir ajuda.</T>
          <T x="34" y="150" t="30" caneta cor={COR.mata}>hoje pergunto.”</T>
          <T x="34" y="190" t="30" caneta cor={COR.mata}>chamar!</T>
          <Caneta tipo="visto" x={148} y={154} sx={0.78} cor={COR.verde} w={5} />
        </g>
      </Estado>
    </Arte>
  );
}

function Conversa({ ok }) {
  return (
    <Arte vb={VB} {...encaixe}>
      <g transform="translate(18 6)">
        <path d="M8 10h284v330H8z" fill="#000" opacity=".25" />
        <rect width="284" height="360" rx="18" fill="#E9EEF4" />
        <path d="M0 18C0 8 8 0 18 0h248c10 0 18 8 18 18v52H0Z" fill="#fff" />
        <rect x="14" y="13" width="44" height="44" rx="22" fill={COR.verde} />
        <g transform="translate(14 13) scale(1.3)"><Balao /></g>
        <T x="68" y="32" t="20" p={700}>RH Loja Central</T>
        <T x="68" y="54" t="16.5" cor={ok ? COR.mata : COR.aco}>{ok ? 'online agora' : 'visto há 12 dias'}</T>
      </g>
      <Estado se={!ok}>
        <g transform="translate(18 6)">
          <rect x="52" y="92" width="180" height="36" rx="10" fill="#fff" />
          <T x="142" y="116" t="17" a="middle" cor={COR.aco}>Nenhuma mensagem</T>
          <rect x="14" y="152" width="210" height="76" rx="18" fill="#fff" stroke={COR.carmim} strokeWidth="3" strokeDasharray="8 7" />
          <T x="31" y="184" t="19" cor={COR.aco}>Oi, mandei meu</T>
          <T x="31" y="209" t="19" cor={COR.aco}>currículo e…</T>
          <rect x="133" y="193" width="2.8" height="21" fill={COR.carmim} className="cursor" />
          <circle cx="253" cy="190" r="23" fill="#B6C1CF" />
          <path d="M244 180l22 10-22 10 4-10Z" fill="#fff" />
        </g>
      </Estado>
      <Estado se={ok}>
        <g transform="translate(18 6)">
          <path d="M36 84h216c10 0 18 8 18 18v60c0 10-8 18-18 18H54c-10 0-18-8-18-18Z" fill="#B9F3D6" />
          <T x="54" y="113" t="19">Oi, Renata! Vi a vaga</T>
          <T x="54" y="138" t="19">de atendente. Posso</T>
          <T x="54" y="163" t="19">passar aí?</T>
          <path d="M224 160l6 6 11-12M235 165l1 1 11-12" fill="none" stroke="#0E7DB8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 194h222c10 0 18 8 18 18v20c0 10-8 18-18 18H32c-10 0-18-8-18-18Z" fill="#fff" />
          <T x="31" y="229" t="19" p={600}>Pode vir quinta, às 10h?</T>
        </g>
      </Estado>
    </Arte>
  );
}

const ONDA = [10, 22, 34, 18, 28, 44, 30, 52, 38, 60, 44, 32, 56, 40, 24, 48, 62, 36, 50, 28, 42, 20, 34, 16];

function Silencio({ ok }) {
  return (
    <Arte vb={VB} {...encaixe}>
      <g transform="translate(18 6)">
        <path d="M0 16C0 7 7 0 16 0h232c9 0 16 7 16 16v28c0 9-7 16-16 16H44l-18 17 2-17H16C7 60 0 53 0 44Z" fill="#fff" />
        <T x="20" y="38" t="21" p={600}>Fale um pouco de você.</T>
      </g>
      <g transform="translate(208 198) scale(.93)">
        <rect x="-14" y="-124" width="28" height="22" rx="4" fill={COR.obsidiana} />
        <rect x="-24" y="-133" width="48" height="14" rx="5" fill={COR.obsidiana} />
        <path d="M66 -84l14 -14" stroke={COR.obsidiana} strokeWidth="14" strokeLinecap="round" />
        <circle r="100" fill={COR.obsidiana} />
        <circle r="85" fill="#fff" />
        <path d="M0 0V-85A85 85 0 0 1 68.800 -50Z" fill={COR.carmim} opacity={ok ? 0 : 0.9} className="muda" />
        <path d="M0 0V-85A85 85 0 0 1 8.900 -84.500Z" fill={COR.verde} opacity={ok ? 1 : 0} className="muda" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -79v13" stroke={COR.marinho} strokeWidth={i % 3 ? 3 : 5.400} transform={`rotate(${i * 30})`} />)}
        <g className="ponteiro" style={{ transform: `rotate(${ok ? 6 : 54}deg)` }}><path d="M0 16V-68" stroke={COR.obsidiana} strokeWidth="6" strokeLinecap="round" /></g>
        <circle r="9" fill={COR.obsidiana} />
        <T x="-39" y="-12" t="38" p={900} a="middle">{ok ? '1 s' : '9 s'}</T>
      </g>
      <g transform="translate(20 150)" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <Estado se={!ok}>
          {ONDA.slice(0, 3).map((h, i) => <path key={i} d={`M${i * 10} ${-h / 4}V${h / 4}`} />)}
          <path d="M32 0h50" strokeDasharray=".1 11" />
        </Estado>
        <Estado se={ok}>{ONDA.slice(3, 12).map((h, i) => <path key={i} d={`M${i * 10} ${-h / 2.200}V${h / 2.200}`} />)}</Estado>
      </g>
      <Estado se={!ok}><T x="16" y="206" t="28" caneta cor="#fff" transform="rotate(-6 16 206)">silêncio…</T></Estado>
      <Estado se={ok}><T x="14" y="216" t="28" caneta cor="#fff" transform="rotate(-6 14 216)">saiu fácil!</T></Estado>
    </Arte>
  );
}

export const ARTE_DA_CAUSA = { curriculo: Busca, resposta: Bloco, abordagem: Conversa, pressao: Silencio };
