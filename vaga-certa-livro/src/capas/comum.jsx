/* O que as duas capas dividem: o mapa do jogo, o recado da lei e o selo da garantia. */
import { COR } from '../caneta/cores.js';
import { Cracha, Funil, Lupa, Mesa } from '../caneta/figuras.jsx';
import { Circulo, Numero, PostIt, Seta } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { GARANTIA_DIAS } from '../config.js';

export function Mapa({ tem, dy = 0 }) {
  const etapas = [
    { nome: 'Filtro', x: 36, fig: <Funil x={74} y={442} e={0.86} />, texto: 'O sistema compara seu currículo com a vaga e põe todos em fila.', ref: tem(10) ? 'Pranchas 2 e 10' : 'Pranchas 2 e 4', cor: COR.vermelho },
    { nome: 'Triagem', x: 222, fig: <Lupa x={262} y={446} e={0.92} />, texto: 'O RH passa o olho nos primeiros e escolhe quem vai chamar.', ref: tem(9) ? 'Pranchas 4 e 9' : 'Pranchas 3 e 4', cor: COR.preto },
    { nome: 'Entrevista', x: 408, fig: <Mesa x={414} y={440} e={0.98} />, texto: 'Você mostra, com exemplo, que dá conta do serviço.', ref: 'Pranchas 5, 6 e 7', cor: COR.azul },
    { nome: 'Contratação', x: 594, fig: <Cracha x={640} y={434} e={0.86} />, texto: 'Proposta por escrito, carteira assinada e experiência.', ref: tem(11) ? 'Pranchas 11 e 12' : 'Prancha 3', cor: COR.verdeTexto },
  ];
  return (
    <g transform={`translate(0 ${dy})`}>
      <Numero x={52} y={414} n="A" tipo="quadro" r={13} />
      <Txt x={74} y={421} t={21} p={800}>O mapa do jogo</Txt>
      {etapas.map((e, i) => (
        <g key={e.nome}>
          {e.fig}
          {i < 3 && <Seta pts={[[e.x + 142, 500], [e.x + 164, 486], [e.x + 188, 498]]} w={4} t={15} s={i + 3} cor={COR.preto} />}
          <Txt x={e.x + 82} y={568} t={21} p={800} a="middle" cor={e.cor}>{e.nome}</Txt>
          <Txt x={e.x + 82} y={589} w={166} t={14} a="middle" e={17.5}>{e.texto}</Txt>
          <Txt x={e.x + 82} y={650} t={15} p={700} a="middle" cor={COR.azul}>{e.ref}</Txt>
        </g>
      ))}
      <Circulo cx={118} cy={490} rx={74} ry={57} w={3.2} voltas={1.06} s={8} />
      <Txt x={262} y={421} t={15} p={700} cor={COR.vermelho}>muita gente boa para aqui e nem fica sabendo</Txt>
      <Seta pts={[[258, 419], [222, 428], [186, 450]]} cor={COR.vermelho} w={2.4} t={9} />
    </g>
  );
}

export const DentroDaLei = ({ x, y, w = 176, h = 128 }) => (
  <PostIt x={x} y={y} w={w} h={h} giro={1.4} cor={COR.verdeClaro} prende="ima" corIma={COR.verde}>
    <Txt x={w / 2} y={33} t={16} p={800} a="middle" cor={COR.verdeTexto}>Dentro da lei</Txt>
    <Txt x={w / 2} y={52} w={w - 20} t={13.5} a="middle" e={16.5}>Ninguém pode garantir emprego. Aqui você se prepara, com as leis citadas.</Txt>
  </PostIt>
);

export const SeloGarantia = ({ x, y, e = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(-3) scale(${e})`}>
    <Circulo cx={0} cy={0} rx={76} ry={64} cor={COR.azul} w={3.6} fundo="#fff" voltas={1.05} s={12} />
    <Circulo cx={0} cy={0} rx={67} ry={55.5} cor={COR.azul} w={1.6} voltas={1.02} s={5} />
    <Txt x={0} y={0} t={38} p={800} a="middle" cor={COR.azul}>{`${GARANTIA_DIAS} dias`}</Txt>
    <Txt x={0} y={-34} t={14.5} p={700} a="middle">garantia de</Txt>
    <Txt x={0} y={19} t={13} p={700} a="middle" e={15}>{'não gostou, 100%\ndo dinheiro volta'}</Txt>
  </g>
);

export const CORES = [
  [COR.vermelho, '{r:Vermelho}', 'erro que derruba. Não faça.', 'não faça'],
  [COR.azul, '{a:Azul}', 'fórmula e palavra que funciona.', 'fórmula'],
  [COR.preto, '**Preto**', 'texto pronto. É só trocar o seu.', 'texto pronto'],
  [COR.ambar, '{l:Âmbar}', 'atenção antes de seguir.', 'atenção'],
];
