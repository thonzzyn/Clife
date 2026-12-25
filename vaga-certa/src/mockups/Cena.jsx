import { Arte, Caneta, Carimbo, Certo, COR, Errado, Papel, T } from './base.jsx';
import { CurriculoAprovado } from './Curriculos.jsx';

/* ------------------------------------------------------------ notebook do RH */

const RECEBIDOS = [
  { arquivo: 'curriculo_novo(2).pdf', nota: 14 },
  { arquivo: 'camila_atendente.pdf', nota: 94 },
  { arquivo: 'CV final FINAL.docx', nota: 22 },
  { arquivo: 'foto do curriculo.jpg', nota: 0 },
];

const Linha = ({ y, arquivo, nota }) => {
  const passou = nota > 50;
  return (
    <g transform={`translate(12 ${y})`}>
      <rect width="308" height="68" rx="9" fill="#fff" stroke={passou ? COR.verde : COR.linha} strokeWidth={passou ? 3.5 : 1.2} />
      <path d="M15 18h16l8 8v25H15Z" fill={passou ? COR.folha : COR.claro} stroke={passou ? COR.verde : COR.cinza} strokeWidth="1.8" strokeLinejoin="round" />
      <T x="51" y="30" t="18.6" p={600}>{arquivo}</T>
      <T x="51" y="51" t="16.4" p={600} cor={passou ? COR.mata : COR.rubro}>
        {passou ? 'Lido por completo' : nota ? 'Caiu no filtro' : 'Não abriu'}
      </T>
      {passou ? <Certo x={281} y={34} r={14} /> : <Errado x={281} y={34} r={14} />}
    </g>
  );
};

export function Notebook() {
  return (
    <Arte vb="0 0 760 500" titulo="Tela do RH com quatro currículos recebidos: três caíram no filtro e um passou, com o carimbo Filtro vencido.">
      <ellipse cx="380" cy="474" rx="352" ry="17" fill="#000" opacity=".45" />
      <rect x="66" y="6" width="628" height="436" rx="20" fill="#39465B" />
      <rect x="68" y="8" width="624" height="434" rx="18" fill="#0A0E16" />
      <circle cx="380" cy="19" r="2.6" fill="#39465B" />
      <svg x="80" y="30" width="600" height="392" viewBox="0 0 600 392">
        <rect width="600" height="392" fill="#EDF1F6" />
        <rect width="600" height="54" fill="#fff" />
        <path d="M0 54h600" stroke={COR.linha} />
        <rect x="14" y="13" width="28" height="28" rx="6" fill={COR.marinho} />
        <path d="M21 22h14M21 27h14M21 32h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <T x="53" y="34.5" t="21" p={700}>Triagem de currículos</T>
        <T x="586" y="34" t="16.5" cor={COR.aco} a="end">Vaga: Atendente de loja</T>
        {RECEBIDOS.map((r, i) => <Linha key={r.arquivo} y={66 + i * 77} {...r} />)}
        <Papel x={336} y={70} escala={0.7} sombra={0.12}>
          <CurriculoAprovado nome="Camila Reis" cargo="Atendente de Loja" />
        </Papel>
        <Carimbo x={424} y={168} w={178} h={82} t={28} giro={-8} linhas={['FILTRO', 'VENCIDO']} />
      </svg>
      <path d="M80 30h600v392H80Z" fill="url(#vidro)" />
      <path d="M8 442h744l-10 17c-3 6-9 9-16 9H34c-7 0-13-3-16-9Z" fill="url(#metal)" />
      <path d="M8 442h744" stroke="#F1F5F9" strokeOpacity=".7" strokeWidth="1.6" />
      <path d="M318 442h124c0 6-4 9-10 9H328c-6 0-10-3-10-9Z" fill="#7B8AA0" />
    </Arte>
  );
}

/* ------------------------------------------------------------- telefone */

export function Telefone({ children, titulo, fundo = COR.claro }) {
  return (
    <Arte vb="0 0 270 560" titulo={titulo}>
      <rect x="1" y="1" width="268" height="558" rx="46" fill="#4A596F" />
      <rect x="3.5" y="3.5" width="263" height="553" rx="44" fill="#080B12" />
      <svg x="12" y="12" width="246" height="536" viewBox="0 0 246 536">
        <clipPath id="tela-telefone"><rect width="246" height="536" rx="36" /></clipPath>
        <g clipPath="url(#tela-telefone)">
          <rect width="246" height="536" fill={fundo} />
          {children}
        </g>
      </svg>
      <rect x="99" y="22" width="72" height="20" rx="10" fill="#080B12" />
      <path d="M50 12h90L62 548H48c-20 0-36-16-36-36V48c0-20 16-36 38-36Z" fill="url(#vidro)" />
    </Arte>
  );
}

export const BarraDeStatus = ({ cor = COR.marinho, hora = '09:12' }) => (
  <g>
    <T x="26" y="26" t="12.5" p={700} cor={cor}>{hora}</T>
    <g fill={cor}>
      <path d="M174 26v-4h3v4zM179 26v-6h3v6zM184 26v-8h3v8zM189 26V16h3v10z" />
      <rect x="199" y="17" width="20" height="9.5" rx="2.6" fill="none" stroke={cor} strokeWidth="1.3" />
      <rect x="201" y="19" width="13" height="5.5" rx="1" />
      <rect x="220.4" y="20" width="1.8" height="3.6" rx=".9" />
    </g>
  </g>
);

export const Balao = ({ cor = '#fff' }) => (
  <path d="M17 7C10.900 7 6 11 6 16c0 2.700 1.500 5.200 3.900 6.800L9 27l4.600-2.300c1.100.2 2.200.3 3.400.3 6.100 0 11-4 11-9s-4.900-9-11-9Z" fill={cor} />
);

export function TelefoneEditor() {
  return (
    <Telefone titulo="Celular com o modelo de currículo aberto e uma mensagem do RH chamando para entrevista.">
      <BarraDeStatus />
      <T x="123" y="164" t="18" p={700} a="middle">Modelo Varejo</T>
      <path d="M27 151l-7 7 7 7" fill="none" stroke={COR.marinho} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M219 149v12m-6-5l6 6 6-6M211 168h16" fill="none" stroke={COR.mata} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <Papel x={20} y={181} escala={0.572} sombra={0.1}>
        <CurriculoAprovado nome="Camila Reis" cargo="Atendente de Loja" grifado={false} />
      </Papel>
      <g fill="none" stroke={COR.verde} strokeWidth="2.4">
        <path d="M31 190h98v23H31z" />
        <g fill="#fff">
          <circle cx="31" cy="190" r="4" /><circle cx="129" cy="190" r="4" /><circle cx="31" cy="213" r="4" /><circle cx="129" cy="213" r="4" />
        </g>
      </g>

      <g className="aviso">
        <rect x="8" y="48" width="230" height="86" rx="20" fill="#000" opacity=".1" />
        <rect x="8" y="44" width="230" height="86" rx="20" fill="#fff" />
        <rect x="18" y="55" width="38" height="38" rx="10" fill={COR.verde} />
        <g transform="translate(18 55) scale(1.12)"><Balao /></g>
        <T x="65" y="70" t="15.6" p={700}>RH Loja Central</T>
        <T x="227" y="70" t="12.4" cor={COR.aco} a="end">agora</T>
        <T x="65" y="91" t="15.4">Oi, Camila! Consegue</T>
        <T x="65" y="111" t="15.4">vir quinta, às 10h?</T>
      </g>

      <path d="M0 444h246v92H0z" fill={COR.marinho} />
      <circle cx="42" cy="489" r="20" fill="none" stroke={COR.risca} strokeWidth="6" />
      <circle cx="42" cy="489" r="20" fill="none" stroke={COR.menta} strokeWidth="6" strokeLinecap="round" pathLength="1" className="anel" transform="rotate(-90 42 489)" />
      <path d="M42 478v11l8 5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <T x="74" y="487" t="21.4" p={800} cor="#fff">Pronto em 5 min</T>
      <T x="74" y="508" t="15" cor="#C6D0DD">Baixe em PDF na hora</T>
    </Telefone>
  );
}

/* --------------------------------------------------------- objetos da mesa */

export function Livreto() {
  return (
    <Arte vb="0 0 190 250" titulo="Livreto verde: 15 respostas prontas para o RH.">
      <path d="M16 14h170v232H16z" fill="#000" opacity=".3" />
      <path d="M170 24h14v26h-14zM170 58h14v26h-14zM170 92h14v26h-14zM170 126h14v26h-14z" fill={COR.folha} />
      <path d="M170 24h14v26h-14zM170 92h14v26h-14z" fill="#fff" />
      <rect x="10" y="8" width="164" height="230" rx="3" fill="#fff" />
      <path d="M12 236h160M12 233h160" stroke={COR.linha} />
      <rect x="6" y="4" width="166" height="228" rx="3" fill={COR.verde} />
      <path d="M6 4h24v228H6z" fill="url(#lombada)" />
      <path d="M31 4v228" stroke="#0B8F64" strokeWidth="1.4" />
      <T x="42" y="112" t="108" p={900} cor={COR.obsidiana} esp="-.05em">15</T>
      <T x="44" y="146" t="25" p={800} cor={COR.obsidiana}>respostas</T>
      <T x="44" y="171" t="25" p={800} cor={COR.obsidiana}>prontas</T>
      <path d="M44 190h50" stroke={COR.obsidiana} strokeWidth="3" />
      <T x="44" y="212" t="14" p={600} cor={COR.obsidiana}>para a entrevista</T>
    </Arte>
  );
}

const DIAS = Array.from({ length: 31 }, (_, i) => i + 1);

/* 1º de janeiro de 2027 cai numa sexta-feira. */
export function Calendario() {
  return (
    <Arte vb="0 0 176 168" titulo="Calendário de mesa aberto em janeiro de 2027.">
      <path d="M22 156h146l6 9H28z" fill="#000" opacity=".35" />
      <path d="M14 20h148l12 136H26z" fill="#93A1B5" />
      <path d="M8 20h148v136H8z" fill="#fff" />
      <path d="M8 20h148v34H8z" fill={COR.ambar} />
      <T x="82" y="43" t="17" p={800} a="middle" cor={COR.obsidiana}>Janeiro 2027</T>
      {[28, 55, 82, 109, 136].map((x) => (
        <g key={x}><circle cx={x} cy="24" r="3" fill={COR.obsidiana} /><path d={`M${x} 24V13c0-4 5-4 5 0`} fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" /></g>
      ))}
      {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
        <T key={i} x={22 + i * 20} y="69" t="10" p={700} a="middle" cor={COR.aco}>{d}</T>
      ))}
      {DIAS.map((dia) => {
        const casa = dia + 4; // sexta-feira é a sexta coluna
        const x = 22 + (casa % 7) * 20;
        const y = 84 + Math.floor(casa / 7) * 13.4;
        return <T key={dia} x={x} y={y} t="10.4" p={500} a="middle" cor={casa % 7 === 0 ? COR.cinza : COR.marinho}>{dia}</T>;
      })}
      <Caneta tipo="volta" x={28} y={86} sx={0.62} sy={0.27} cor={COR.mata} w={2.4} ordem={3} />
    </Arte>
  );
}
