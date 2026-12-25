import { COR } from '../caneta/cores.js';
import { Cracha, Escudo, R } from '../caneta/figuras.jsx';
import { Caixa, Fita, Linha, Numero, Papel, Pilha, Sublinha } from '../caneta/pecas.jsx';
import { curva } from '../caneta/tinta.js';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Plano de 90 dias e contracapa';
export const fundo = 'larga';

const ESTRADA = curva([[52, 214], [200, 206], [420, 222], [640, 200], [724, 262], [640, 330], [420, 318], [190, 336], [82, 396], [190, 458], [420, 446], [600, 456], [690, 452]], 10);

export default function P12() {
  const caminho = `M${ESTRADA.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')}`;
  const marcos = [
    { x: 92, y: 212, d: '1', t: 'Semana 1', f: 'Decore nomes, horário e sistema. Anote tudo.', tx: 44, ty: 132, w: 196 },
    { x: 340, y: 217, d: '15', t: 'Dia 15', f: 'Faça a tarefa principal sem ajuda.', tx: 292, ty: 132, w: 186 },
    { x: 590, y: 203, d: '30', t: 'Dia 30', f: 'Peça a primeira conversa (prancha 11).', tx: 542, ty: 120, w: 200 },
    { x: 540, y: 324, d: '45', t: 'Dia 45', f: 'Contrato de 45 + 45? Confira se prorrogou.', tx: 492, ty: 248, w: 196 },
    { x: 280, y: 326, d: '60', t: 'Dia 60', f: 'Resolva um problema que ninguém pegava.', tx: 232, ty: 248, w: 200 },
    { x: 200, y: 458, d: '80', t: 'Dia 80', f: 'Leve o caderno e diga que quer ficar.', tx: 152, ty: 376, w: 196 },
  ];
  const linhas = [
    ['12/01', 'Conferi a validade do corredor 3', '14 itens separados antes de vencer', 'Renata'],
    ['20/01', 'Abri o caixa 2 na fila do sábado', 'espera caiu de 15 para 6 minutos', 'Marcos'],
    ['03/02', 'Ensinei o Pix para a colega nova', 'ela fechou sozinha no 2º dia', 'Renata'],
  ];
  return (
    <>
      <Txt x={36} y={66} t={39} p={800} max={420}>90 dias para ficar</Txt>
      <Sublinha x={38} y={79} w={392} tipo="volta" cor={COR.verde} esp={3.6} />
      <Txt x={758} y={48} t={16.5} p={700} a="end">Entrar é metade do caminho.</Txt>
      <Txt x={758} y={71} t={15} a="end" cor={COR.cinza}>A outra metade é a experiência.</Txt>

      {/* estrada */}
      <path d={caminho} fill="none" stroke={COR.preto} strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" />
      <path d={caminho} fill="none" stroke="#475569" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
      <path d={caminho} fill="none" stroke="#FDE68A" strokeWidth="2.6" strokeDasharray="13 11" />
      {marcos.map((m, i) => (
        <g key={m.d}>
          <Numero x={m.x} y={m.y} n={m.d} r={18} t={17} cor={[COR.azul, COR.azul, COR.ambar, COR.vermelho, COR.azul, COR.verde][i]} />
          <Txt x={m.tx} y={m.ty + 16} t={17} p={800}>{m.t}</Txt>
          <Txt x={m.tx} y={m.ty + 35} w={m.w} t={14} e={17}>{m.f}</Txt>
        </g>
      ))}
      <Cracha x={690} y={378} e={0.72} />
      <Txt x={540} y={398} t={17} p={800} cor={COR.verdeTexto}>Dia 90: efetivado</Txt>
      <Txt x={540} y={417} w={146} t={14} e={17}>O contrato segue sem data para acabar.</Txt>

      {/* caderno */}
      <Papel x={36} y={506} w={500} h={344} cor="#FFFEF7">
        {Array.from({ length: 15 }, (_, i) => <g key={i}><circle cx="14" cy={20 + i * 22} r="4.6" fill="#E2E8F0" stroke={COR.cinza} strokeWidth="1" /></g>)}
        <Txt x={34} y={30} t={19} p={800}>Caderno de entregas</Txt>
        <Txt x={486} y={30} t={14} a="end" cor={COR.cinza}>uma linha por semana já basta</Txt>
        {[['Data', 34], ['O que eu fiz', 84], ['Resultado, com número', 246], ['Quem viu', 422]].map(([c, x]) => <Txt key={c} x={x} y={56} t={14} p={800} cor={COR.azul}>{c}</Txt>)}
        <Linha x1={32} y1={63} x2={488} y2={62} w={2.2} cor={COR.azul} />
        {linhas.map((l, i) => l.map((c, k) => <Txt key={`${i}${k}`} x={[34, 84, 246, 422][k]} y={81 + i * 40} w={[46, 154, 168, 70][k]} t={13.8} e={16.5} p={k === 2 ? 700 : 500}>{c}</Txt>))}
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M32 ${105 + i * 40 - (i > 2 ? (i - 2) * 9 : 0)}H488`} stroke="#CBD5E1" strokeWidth="1.2" />)}
        {[80, 242, 418].map((x) => <path key={x} d={`M${x} 46V336`} stroke="#E2E8F0" strokeWidth="1.4" />)}
        <Txt x={34} y={206} t={13} cor={COR.cinza} livre>agora é a sua vez:</Txt>
        <Fita x={220} y={-9} w={70} giro={1} />
      </Papel>

      <Caixa x={556} y={506} w={202} h={164} tipo="canto" cor={COR.vermelho} fundo="#fff" />
      <Txt x={570} y={532} t={17} p={800} cor={COR.vermelho}>O que derruba</Txt>
      {new Pilha(570, 542, 178).itens(['Atraso sem avisar', 'Celular na frente do cliente', 'Sumir na hora do aperto', 'Falar mal do emprego antigo'], { marca: 'errado', t: 14, vao: 4, e: 16.5 }).els}
      <Caixa x={556} y={686} w={202} h={164} tipo="curva" cor={COR.azul} fundo="#F5F9FF" />
      <Txt x={570} y={712} t={17} p={800} cor={COR.azul}>Avise assim</Txt>
      <Txt x={570} y={734} w={178} t={14.2} e={17.4}>“[[Renata]], meu ônibus quebrou. Chego [[às 8h20]] e compenso [[no fim do turno]]. Quer que eu avise mais alguém?”</Txt>

      {/* contracapa */}
      <R d="M36 878Q220 872 400 877T758 875V1068Q560 1073 380 1069T36 1070Z" f={COR.preto} w={2} />
      <Escudo x={54} y={892} e={1.02} cor="#1D4ED8" />
      <Txt x={156} y={914} t={26} p={800} cor="#fff">Garantia de 7 dias</Txt>
      <Txt x={156} y={936} w={322} t={14.4} e={18} cor="#E2E8F0">Compra pela internet dá direito de arrependimento em 7 dias (Código de Defesa do Consumidor, art. 49). Não gostou? Peça pelo mesmo canal da compra e receba 100% do valor de volta.</Txt>
      <path d="M494 896V1050" stroke="#475569" strokeWidth="1.6" strokeDasharray="5 6" />
      <Txt x={512} y={912} t={15.5} p={800} cor="#6EE7B7">O que este livro entrega</Txt>
      <Txt x={512} y={931} w={232} t={14} e={17} cor="#E2E8F0">Currículo que o sistema lê, 15 respostas treinadas e um plano com data.</Txt>
      <Txt x={512} y={992} t={15.5} max={232} p={800} cor="#FCA5A5">O que ninguém pode prometer</Txt>
      <Txt x={512} y={1011} w={232} t={14} e={17} cor="#E2E8F0">A vaga. Quem contrata é a empresa. Você chega pronto para a conversa.</Txt>
      <Txt x={56} y={1051} t={24} p={800} cor="#fff">VAGA CERTA</Txt>
      <Txt x={222} y={1050} t={13.5} cor="#CBD5E1">Emprego Certo • Janela Janeiro 2027</Txt>
    </>
  );
}
