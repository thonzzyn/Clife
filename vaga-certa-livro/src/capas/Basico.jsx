/* Capa do Plano Básico: quadro claro, uma pessoa só e três passos para começar. */
import { COR } from '../caneta/cores.js';
import { Apagador, Camisa, Folhinha, Marcador, Microfone, Pessoa } from '../caneta/figuras.jsx';
import { Alfinete, Certo, Fita, Linha, MarcaTexto, Numero, Papel, Sublinha, Traco, Tracejada } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { ROTULO_EDICAO } from '../config.js';
import { CORES, DentroDaLei, Mapa, SeloGarantia } from './comum.jsx';

const PASSOS = [
  { cor: COR.vermelho, tarefa: 'Arrume o currículo', texto: 'Corte os 5 erros, tire CPF e foto e monte o resumo.', ref: 'Pranchas 2, 3 e 4', fig: <Folhinha x={172} y={20} e={1.2} giro={6} marca="ok" />, giro: -1.1 },
  { cor: COR.azul, tarefa: 'Treine em voz alta', texto: 'São 15 perguntas com roteiro. Ponha os seus exemplos.', ref: 'Pranchas 5, 6 e 7', fig: <Microfone x={172} y={12} e={0.88} />, giro: 0.8 },
  { cor: COR.verde, tarefa: 'Separe na véspera', texto: 'Roupa, rota, documentos e perguntas: tudo no checklist.', ref: 'Fim da prancha 7', fig: <Camisa x={162} y={12} e={0.76} />, giro: -0.6 },
];

export default function CapaBasico({ tem, total, plano }) {
  return (
    <>
      <Fita x={30} y={31} w={332} h={30} giro={-1.2} cor="#BFDBFE" />
      <Txt x={48} y={52} t={16} p={700}>Emprego Certo • Janela Janeiro 2027</Txt>
      <Txt x={758} y={52} t={15} p={700} a="end" cor={COR.azul}>{plano}</Txt>

      <MarcaTexto x={34} y={146} w={404} h={42} cor="#FDE047" op={0.55} />
      <Txt x={30} y={184} t={150} p={800} livre>VAGA</Txt>
      <Txt x={30} y={314} t={150} p={800} livre>CERTA</Txt>
      <Sublinha x={38} y={338} w={470} tipo="dupla" cor={COR.azul} esp={6} />
      <Certo x={466} y={112} t={60} w={13} />

      <Pessoa x={560} y={86} e={1.86} quem="camila" humor="bom" />
      <Linha x1={552} y1={296} x2={760} y2={294} w={5} />
      <Traco pts={[[588, 102], [576, 80]]} cor={COR.ambar} w={4} />
      <Traco pts={[[736, 104], [750, 84]]} cor={COR.ambar} w={4} />
      <Traco pts={[[754, 134], [772, 120]]} cor={COR.ambar} w={4} />
      <Txt x={656} y={320} t={18} p={700} a="middle" w={214} e={21}>Currículo pronto, resposta na ponta da língua</Txt>
      <Txt x={38} y={378} t={20} p={700} max={490}>{`${ROTULO_EDICAO} em ${total} pranchas ilustradas`}</Txt>

      <Mapa tem={tem} />

      <Numero x={52} y={704} n="B" tipo="quadro" r={13} />
      <Txt x={74} y={711} t={21} p={800}>Por onde começar</Txt>
      <Tracejada pts={[[282, 706], [420, 698], [600, 704], [748, 700]]} cor={COR.neblina} w={3} />
      {PASSOS.map((p, i) => (
        <Papel key={p.tarefa} x={36 + i * 244} y={740} w={232} h={166} giro={p.giro}>
          <Fita x={i === 1 ? 92 : 20} y={-9} w={56} giro={i === 1 ? 3 : -5} cor={['#FECACA', '#BFDBFE', '#A7F3D0'][i]} />
          <Numero x={36} y={42} n={i + 1} r={20} t={24} cor={p.cor} />
          {p.fig}
          <Txt x={16} y={90} t={18.5} p={800} max={202} cor={p.cor === COR.verde ? COR.verdeTexto : p.cor}>{p.tarefa}</Txt>
          <Txt x={16} y={110} w={204} t={14.2} e={17.5}>{p.texto}</Txt>
          <Txt x={16} y={150} t={14} p={700} cor={COR.azul}>{p.ref}</Txt>
        </Papel>
      ))}

      <Papel x={36} y={944} w={336} h={122} giro={-0.6}>
        <Txt x={16} y={25} t={16} p={800}>Como ler as pranchas</Txt>
        {CORES.map(([c, nome, texto], i) => (
          <g key={c}>
            <Linha x1={17} y1={43 + i * 21} x2={41} y2={42 + i * 21} cor={c} w={7} />
            <Txt x={52} y={47.5 + i * 21} t={14}>{`${nome}: ${texto}`}</Txt>
          </g>
        ))}
        <Alfinete x={204} y={6} />
      </Papel>
      <Marcador x={262} y={958} giro={4} cor={COR.azul} e={0.6} />
      <Apagador x={318} y={1036} e={0.6} giro={-7} />
      <DentroDaLei x={394} y={946} />
      <SeloGarantia x={672} y={1006} />
    </>
  );
}
