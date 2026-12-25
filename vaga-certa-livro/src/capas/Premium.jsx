/* Capa do Plano Premium: topo escuro (faz par com a contracapa), a turma toda e o plano de 72 horas. */
import { COR } from '../caneta/cores.js';
import { Pessoa } from '../caneta/figuras.jsx';
import { Alfinete, Caixa, Certo, Fita, Linha, Numero, Papel, Pilha, Seta, Sublinha, Traco } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { mancha } from '../caneta/tinta.js';
import { PAGINAS_PREMIUM, ROTULO_EDICAO } from '../config.js';
import { CORES, DentroDaLei, Mapa, SeloGarantia } from './comum.jsx';

const SO_AQUI = { 8: 'Canais e rota a pé', 9: 'Scripts para o RH', 10: 'Palavras por área', 11: 'Proposta e salário', 12: 'Plano de 90 dias' };
const DIAS = [
  { h: '24h', nome: 'Hoje', tarefa: 'Arrume o currículo', itens: ['Tire CPF, RG e foto (3)', 'Monte o resumo (4)', 'Use as palavras da sua área, na prancha 10'], cor: COR.vermelho },
  { h: '48h', nome: 'Amanhã', tarefa: 'Treine em voz alta', itens: ['Leia as 15 respostas', 'Ponha os seus exemplos', 'Grave três no celular e escute de volta'], cor: COR.azul },
  { h: '72h', nome: 'Depois', tarefa: 'Apareça para as vagas', itens: ['Escolha 3 canais (8)', 'Mande a mensagem (9)', 'Visite a pé 5 empresas do seu bairro'], cor: COR.verde },
];
const GIZ = Array.from({ length: 17 }, (_, l) => Array.from({ length: 36 }, (_, c) => `M${11 + c * 22} ${11 + l * 22}h0`).join('')).join('');

export default function CapaPremium({ tem, total, plano }) {
  return (
    <>
      <path d={mancha(-12, -12, 818, 394, 7, 5)} fill={COR.preto} />
      <Traco pts={[[-10, 384], [260, 380], [560, 387], [806, 381]]} w={20} s={4} forca={2} afina={1} />
      <path d={GIZ} stroke="#334155" strokeWidth="1.8" strokeLinecap="round" fill="none" />

      <Fita x={30} y={31} w={332} h={30} giro={-1.2} cor="#FDE047" op={1} />
      <Txt x={48} y={52} t={16} p={700}>Emprego Certo • Janela Janeiro 2027</Txt>
      <Txt x={758} y={53} t={19} p={800} a="end" cor="#FDE047">{plano}</Txt>
      <Txt x={30} y={184} t={150} p={800} cor="#fff" livre>VAGA</Txt>
      <Txt x={30} y={314} t={150} p={800} cor="#fff" livre>CERTA</Txt>
      <Sublinha x={38} y={338} w={470} tipo="dupla" cor="#FDE047" esp={6} />
      <Certo x={464} y={118} t={52} w={12} cor="#34D399" />
      <Txt x={38} y={373} t={20} p={700} max={480} cor="#fff">{`${ROTULO_EDICAO} em ${total} pranchas ilustradas`}</Txt>

      <Papel x={539} y={78} w={226} h={268} giro={2.2} borda="#fff">
        <clipPath id="foto-da-turma"><rect x="12" y="14" width="202" height="192" rx="3" /></clipPath>
        <g clipPath="url(#foto-da-turma)">
          <rect x="12" y="14" width="202" height="192" fill="#BFDBFE" />
          <circle cx="113" cy="112" r="92" fill="#DBEAFE" />
          <Pessoa x={8} y={34} e={0.92} quem="rafael" />
          <Pessoa x={67} y={18} e={0.92} quem="sandra" />
          <Pessoa x={126} y={34} e={0.92} quem="lucas" />
          <Pessoa x={14} y={91} e={1.05} quem="camila" humor="fala" />
          <Pessoa x={108} y={91} e={1.05} quem="bia" />
        </g>
        <Txt x={113} y={226} w={204} t={14} p={700} a="middle" e={17}>{'Loja, entregas, escritório,\n1º emprego e recolocação'}</Txt>
        <Fita x={80} y={-10} w={66} h={20} giro={-3} cor="#FDE68A" op={0.95} />
      </Papel>

      <Mapa tem={tem} dy={14} />

      <Numero x={52} y={710} n="B" tipo="quadro" r={13} />
      <Txt x={74} y={717} t={21} p={800}>Seu plano de 72 horas</Txt>
      <Linha x1={40} y1={749} x2={738} y2={747} w={6} />
      <Seta pts={[[720, 747.5], [756, 747]]} w={6} t={18} />
      {DIAS.map((d, i) => {
        const x = 36 + i * 243;
        const p = new Pilha(x + 16, 808, 206);
        p.itens(d.itens, { marca: 'caixa', t: 15, vao: 6, e: 18.5 });
        return (
          <g key={d.h}>
            <Caixa x={x} y={772} w={228} h={142} tipo={['curva', 'solta', 'curva'][i]} cor={d.cor} fundo="#fff" />
            <Numero x={x + 28} y={748} n={d.h} r={23} t={16} cor={d.cor} />
            <Txt x={x + 58} y={737} t={15.5} p={700} cor={COR.cinza}>{d.nome}</Txt>
            <Txt x={x + 16} y={797} t={18} p={800} max={200} cor={d.cor === COR.verde ? COR.verdeTexto : d.cor}>{d.tarefa}</Txt>
            {p.els}
          </g>
        );
      })}

      {CORES.map(([c, nome, , curto], i) => (
        <g key={c}>
          <Linha x1={[38, 226, 384, 570][i]} y1={935} x2={[60, 248, 406, 592][i]} y2={934} cor={c} w={7} />
          <Txt x={[68, 256, 414, 600][i]} y={939} t={14}>{`${nome}: ${curto}`}</Txt>
        </g>
      ))}

      <Papel x={36} y={960} w={358} h={112} giro={-0.6} cor="#FEF9C3" borda="#FDE047">
        <Txt x={16} y={26} t={17} p={800}>Só no Premium</Txt>
        {PAGINAS_PREMIUM.map((n, i) => (
          <g key={n}>
            <Numero x={[27, 197][i % 2]} y={47 + Math.floor(i / 2) * 25} n={n} r={10} t={12} cor={COR.azul} />
            <Txt x={[43, 213][i % 2]} y={52 + Math.floor(i / 2) * 25} t={14} p={700} max={134}>{SO_AQUI[n]}</Txt>
          </g>
        ))}
        <Alfinete x={334} y={8} />
      </Papel>
      <DentroDaLei x={414} y={960} w={168} h={114} />
      <SeloGarantia x={682} y={1012} e={0.9} />
    </>
  );
}
