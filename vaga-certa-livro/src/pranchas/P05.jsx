import { COR } from '../caneta/cores.js';
import { Cracha, Curativo, Estrela, Microfone, PonteBuraco, Porta } from '../caneta/figuras.jsx';
import { Numero, Sublinha, Traco } from '../caneta/pecas.jsx';
import { Estrutura, Nunca, Pensa, Roteiro } from '../caneta/respostas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { RESPOSTAS } from '../conteudo.js';

export const titulo = 'Perguntas 1 a 5: identidade, saída e buracos';
export const fundo = 'pontos';

const TIPOS = [['solta', 'curva', 'solta'], ['canto', 'solta', 'curva'], ['curva', 'canto', 'dupla'], ['solta', 'curva', 'canto'], ['curva', 'solta', 'solta']];

export default function P05() {
  const figuras = [
    <Cracha key="a" x={704} y={108} e={0.44} />,
    <Porta key="b" x={690} y={302} e={0.56} />,
    <PonteBuraco key="c" x={642} y={490} e={0.76} />,
    <Curativo key="d" x={682} y={716} e={0.66} giro={-16} />,
    <g key="e"><Estrela x={672} y={878} e={0.72} giro={-8} /><Estrela x={712} y={870} e={0.95} giro={7} /></g>,
  ];
  return (
    <>
      <Microfone x={40} y={26} e={1.1} />
      <Txt x={92} y={68} t={42} p={800} max={440}>Quem é você?</Txt>
      <Sublinha x={94} y={80} w={296} tipo="dupla" cor={COR.preto} esp={3.4} />
      <Txt x={758} y={50} t={18} p={700} a="end">Perguntas 1 a 5 de 15</Txt>
      <Txt x={758} y={74} t={15} a="end" cor={COR.cinza}>O que está [[azul e sublinhado]] você troca pelo seu.</Txt>
      {[1, 2, 3, 4, 5].map((n, i) => {
        const r = RESPOSTAS[n];
        const y = 104 + i * 194;
        const [a, b, c] = TIPOS[i];
        return (
          <g key={n}>
            {i > 0 && <Traco pts={[[36, y + 1], [200 + i * 60, y + (i % 2 ? 4 : -2)], [612, y + 1]]} w={1.6} cor={COR.neblina} s={n} />}
            <Numero x={53} y={y + 28} n={n} r={17} tipo={i % 2 ? 'quadro' : 'aro'} cor={COR.preto} />
            <Txt x={82} y={y + 28} t={21} p={800}>{`“${r.pergunta}”`}</Txt>
            <Pensa x={83} y={y + 47}>{r.pensa}</Pensa>
            {figuras[i]}
            <Nunca x={36} y={y + 66} w={190} h={116} r={r} tipo={a} />
            <Estrutura x={239} y={y + 66} w={188} h={116} r={r} tipo={b} />
            <Roteiro x={440} y={y + 66} w={318} h={116} r={r} tipo={c} t={14.2} e={17.4} />
          </g>
        );
      })}
    </>
  );
}
