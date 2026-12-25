import { COR } from '../caneta/cores.js';
import { Alvo, Balanca, Escada, Medidor, Mochila } from '../caneta/figuras.jsx';
import { Caixa, Errado, MarcaTexto, Numero, Seta } from '../caneta/pecas.jsx';
import { Aba, Fluxo, Pensa } from '../caneta/respostas.jsx';
import { quebra, Txt } from '../caneta/texto.jsx';
import { RESPOSTAS } from '../conteudo.js';

export const titulo = 'Perguntas 6 a 10: valor, futuro e salário';
export const fundo = 'miudo';

export default function P06() {
  const lado = [
    { fig: <Alvo x={44} y={128} e={1.36} />, nota: 'mire na vaga', ny: 240, de: 254, ate: 286 },
    { fig: <Escada x={634} y={322} e={1.12} />, nota: 'um degrau por vez', ny: 440, de: 466, ate: 484 },
    { fig: <Mochila x={52} y={510} e={1.18} />, nota: 'o que você já carrega', ny: 630, de: 656, ate: 677 },
    { fig: <Balanca x={632} y={702} e={1.04} />, nota: 'salário + benefícios', ny: 822, de: 850, ate: 871 },
    { fig: <Medidor x={38} y={922} e={1.02} ang={24} />, nota: 'calmo e no controle', ny: 1012 },
  ];
  return (
    <>
      <MarcaTexto x={34} y={44} w={452} h={30} cor="#BFDBFE" op={0.9} />
      <Txt x={38} y={70} t={41} p={800} max={436}>Por que eu, por quanto</Txt>
      <Txt x={758} y={50} t={18} p={700} a="end">Perguntas 6 a 10 de 15</Txt>
      <Txt x={758} y={74} t={15} a="end" cor={COR.cinza}>Leia em voz alta, com os seus dados.</Txt>
      {[6, 7, 8, 9, 10].map((n, i) => {
        const r = RESPOSTAS[n];
        const y = 102 + i * 194;
        const x = i % 2 ? 36 : 178;
        return (
          <g key={n}>
            <Caixa x={x} y={y} w={580} h={180} tipo={['curva', 'solta', 'dupla', 'curva', 'solta'][i]} fundo="#fff" esp={2.6} sombra="rgba(15,23,42,.06)" />
            <Numero x={x + 30} y={y + 27} n={n} r={18} t={n > 9 ? 17 : 21} cor={COR.preto} />
            <Txt x={x + 56} y={y + 27} t={20.5} p={800}>{`“${r.pergunta}”`}</Txt>
            <Pensa x={x + 57} y={y + 46}>{r.pensa}</Pensa>
            <Errado x={x + 16} y={y + 63} t={13} />
            <Txt x={x + 36} y={y + 74} t={14.5} p={700} cor={COR.vermelho} w={176} e={17}>{r.nunca.join(' ')}</Txt>
            <Txt x={x + 36} y={y + 75 + quebra(r.nunca.join(' '), { w: 176, t: 14.5, p: 700 }).length * 17} t={13.5} max={178}>{r.porque}</Txt>
            <Fluxo x={x + 222} y={y + 62} w={346} passos={r.passos} t={13.5} />
            <Aba x={x + 14} y={y + 123}>Roteiro pronto</Aba>
            <Txt x={x + 16} y={y + 149} w={550} t={14.4} e={17}>{r.roteiro}</Txt>
          </g>
        );
      })}
      {lado.map((l, i) => (
        <g key={l.nota}>
          {l.fig}
          {l.de && <Seta pts={[[i % 2 ? 690 : 98, l.de], [i % 2 ? 694 : 94, (l.de + l.ate) / 2], [i % 2 ? 690 : 98, l.ate]]} cor={COR.vermelho} w={3} t={10} s={i + 1} />}
          <Txt x={i % 2 ? 690 : 98} y={l.ny} t={15} p={700} a="middle" w={128} e={18}>{l.nota}</Txt>
        </g>
      ))}
    </>
  );
}
