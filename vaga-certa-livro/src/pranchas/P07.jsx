import { COR } from '../caneta/cores.js';
import { Camisa, Lampada, Pasta, Pino } from '../caneta/figuras.jsx';
import { Caixa, Errado, Fita, Hachura, Linha, Numero, Papel, Pilha, SetaBloco, Sublinha } from '../caneta/pecas.jsx';
import { Aba, Pensa } from '../caneta/respostas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { RESPOSTAS } from '../conteudo.js';

export const titulo = 'Perguntas 11 a 15 e checklist da entrevista';
export const fundo = 'grade';

export default function P07() {
  const star = [
    { l: 'S', nome: 'Situação', dica: 'onde e o que deu errado', fala: '“Sexta à noite, [[o sistema do caixa caiu]] com a loja cheia.”', cor: COR.preto, x: 36 },
    { l: 'A', nome: 'Ação', dica: 'o que VOCÊ fez, em ordem', fala: '“[[Avisei a fila, chamei a gerente]] e anotei as vendas à mão, com nome e valor.”', cor: COR.azul, x: 288 },
    { l: 'R', nome: 'Resultado', dica: 'como terminou, com número', fala: '“[[Ninguém largou a compra]] e, no fechamento, todas as notas bateram.”', cor: COR.verde, x: 540 },
  ];
  const dias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const r12 = RESPOSTAS[12];
  const checa = [
    { nome: 'Roupa', fig: <Camisa x={42} y={894} e={0.56} />, itens: ['Limpa e passada na véspera', 'Sapato fechado', 'Sem estampa grande'] },
    { nome: 'Rota', fig: <Pino x={246} y={934} e={0.92} />, itens: ['Caminho visto no mapa', 'Chegar 15 min antes', 'Telefone do RH salvo'] },
    { nome: 'Documentos', fig: <Pasta x={414} y={904} e={0.52} />, itens: ['Documento com foto', '2 currículos impressos', 'Carteira digital no celular'] },
    { nome: 'Perguntas', fig: <Lampada x={604} y={898} e={0.72} />, itens: ['15 respostas relidas', '2 perguntas anotadas', 'Celular no silencioso'] },
  ];
  return (
    <>
      <Txt x={36} y={68} t={42} p={800} max={440}>Conte um caso real</Txt>
      <Sublinha x={38} y={80} w={410} tipo="volta" cor={COR.verde} esp={3.4} />
      <Txt x={758} y={50} t={18} p={700} a="end">Perguntas 11 a 15 de 15</Txt>
      <Txt x={758} y={74} t={15} a="end" cor={COR.cinza}>E o que levar no dia da entrevista.</Txt>

      <Numero x={54} y={122} n={11} r={18} t={17} />
      <Txt x={82} y={121} t={21} p={800}>{`“${RESPOSTAS[11].pergunta}”`}</Txt>
      <Pensa x={83} y={141}>{RESPOSTAS[11].pensa}</Pensa>
      {star.map((s, i) => (
        <g key={s.l}>
          <Caixa x={s.x} y={156} w={218} h={134} tipo={['solta', 'curva', 'dupla'][i]} cor={s.cor} fundo="#fff" />
          <Txt x={s.x + 14} y={198} t={48} p={800} cor={s.cor === COR.verde ? COR.verdeTexto : s.cor}>{s.l}</Txt>
          <Txt x={s.x + 58} y={182} t={18} p={800} cor={s.cor === COR.verde ? COR.verdeTexto : s.cor}>{s.nome}</Txt>
          <Txt x={s.x + 58} y={200} t={13} cor={COR.cinza} max={152}>{s.dica}</Txt>
          <Txt x={s.x + 14} y={226} w={194} t={14.5} e={18}>{s.fala}</Txt>
          {i < 2 && <SetaBloco x={s.x + 222} y={206} w={27} h={26} fundo="#FDE68A" cor={COR.preto} s={i + 4} />}
        </g>
      ))}
      <Errado x={40} y={302} t={14} />
      <Txt x={62} y={314} t={15} p={700} cor={COR.vermelho}>“Nunca tive problema.”</Txt>
      <Txt x={248} y={314} t={14.5}>Todo mundo já teve. Conte em 1 minuto e termine no R: é o que fica anotado.</Txt>

      <Papel x={36} y={334} w={722} h={218} giro={0} cor="#fff">
        <Numero x={26} y={28} n={12} r={18} t={17} />
        <Txt x={54} y={27} t={20.5} p={800}>{`“${r12.pergunta}”`}</Txt>
        <Pensa x={55} y={46}>{r12.pensa}</Pensa>
        <Errado x={16} y={66} t={13} />
        <Txt x={36} y={77} t={14.5} p={700} cor={COR.vermelho}>{r12.nunca.join('  ')}</Txt>
        <Txt x={36} y={95} t={13.5}>{r12.porque}</Txt>
        <Aba x={14} y={117}>Roteiro pronto</Aba>
        <Txt x={16} y={145} w={360} t={14.8} e={19}>{r12.roteiro}</Txt>
        {dias.map((d, i) => (
          <g key={d}>
            <Caixa x={404 + i * 43} y={63} w={38} h={47} tipo="solta" cor={i > 4 ? COR.verde : COR.preto} fundo={i > 4 ? COR.verdeClaro : '#fff'} esp={1.8} s={i + 5} />
            <Txt x={423 + i * 43} y={79} t={13} p={800} a="middle">{d}</Txt>
            {i > 4 ? <Txt x={423 + i * 43} y={101} t={12.5} p={700} a="middle" cor={COR.verdeTexto}>folga</Txt> : <Hachura x={410 + i * 43} y={86} w={26} h={18} cor={COR.azul} passo={6} op={0.75} />}
          </g>
        ))}
        <Txt x={404} y={54} t={14.5} p={800} cor={COR.verdeTexto}>Regra nova: 5 dias e 2 folgas</Txt>
        <Txt x={404} y={131} w={306} t={13} e={15.6}>Desde **16/12/2026**: até 42 horas e 2 folgas por semana, uma de preferência no domingo. Em **16/12/2027**, 40 horas. O salário não pode cair por isso. Convenção coletiva pode compensar folgas no mês, com ao menos 1 por semana. {'{c:EC nº 141/2026.}'}</Txt>
        <Fita x={330} y={-9} w={64} giro={-2} />
      </Papel>

      {[13, 14, 15].map((n, i) => {
        const r = RESPOSTAS[n];
        const x = 36 + i * 245;
        const p = new Pilha(x + 14, 640, 206);
        p.txt(`**O RH pensa:** “${r.pensa}”`, { t: 13.5, cor: COR.azul, e: 16.5 }).vao(7);
        const yn = p.y;
        p.txt(r.nunca[0], { t: 14.5, p: 700, cor: COR.vermelho, dx: 20 }).vao(8);
        const ye = p.y;
        p.txt(r.passos.join(' + '), { t: 14, p: 700, cor: COR.azul, e: 17 }).vao(9);
        p.txt(r.roteiro, { t: 14.2, e: 17.6 });
        return (
          <g key={n}>
            <Caixa x={x} y={572} w={232} h={278} tipo={['curva', 'solta', 'canto'][i]} fundo={i === 2 ? '#FFFBEB' : '#fff'} cor={i === 2 ? COR.ambar : COR.preto} />
            <Numero x={x + 24} y={598} n={n} r={16} t={15.5} tipo="aro" cor={i === 2 ? COR.ambarTexto : COR.preto} />
            <Txt x={x + 46} y={594} w={180} t={16.5} p={800} e={18.5}>{`“${r.pergunta}”`}</Txt>
            <Errado x={x + 15} y={yn + 2} t={11} />
            <path d={`M${x + 12} ${ye - 3}H${x + 220}`} stroke={COR.neblina} strokeWidth="1.2" strokeDasharray="4 5" />
            {p.els}
          </g>
        );
      })}
      <Aba x={612} y={849} cor={COR.ambarTexto}>Pergunta matadora</Aba>

      <Linha x1={36} y1={868} x2={758} y2={866} w={3} />
      {checa.map((c, i) => {
        const x = [36, 220, 402, 590][i];
        return (
          <g key={c.nome}>
            {c.fig}
            <Txt x={x + 60} y={920} t={18} p={800} max={112}>{c.nome}</Txt>
            {new Pilha(x + 2, 948, 172).itens(c.itens, { marca: 'caixa', t: 14, vao: 9, e: 17 }).els}
          </g>
        );
      })}
      <Txt x={397} y={1070} t={16} p={800} a="middle" cor={COR.azul}>Checklist do dia: marque na véspera, antes de dormir.</Txt>
    </>
  );
}
