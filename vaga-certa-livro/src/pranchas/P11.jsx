import { COR } from '../caneta/cores.js';
import { Medidor, Pessoa, R } from '../caneta/figuras.jsx';
import { Balao } from '../caneta/balao.jsx';
import { Caixa, Errado, Linha, MarcaTexto, Numero, Quadradinho, Seta, Sublinha } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Negociação, proposta e contrato';
export const fundo = 'grade';

export default function P11() {
  const itens = [
    ['Cargo e tarefas', 'É o mesmo do anúncio?'],
    ['Salário', 'O valor é bruto ou líquido?'],
    ['Horário e escala', 'Quais são as duas folgas?'],
    ['Vale-transporte', 'Pode descontar até 6% do salário básico.'],
    ['VR ou VA', 'Vem do contrato ou da convenção, não da lei.'],
    ['Outros descontos', 'INSS, plano de saúde. Peça a conta do líquido.'],
    ['Tipo de contrato', 'Experiência, temporário ou sem prazo?'],
    ['Exame e início', 'O exame de admissão é a empresa que paga.'],
  ];
  const col = [468, 566, 664];
  const linhas = [
    ['Quem assina', ['empresa', 'empresa', 'agência']],
    ['Prazo', ['sem data para acabar', 'até 90 dias, 1 prorrogação', 'até 180 dias, mais 90']],
    ['13º e férias', ['sim', 'proporcionais', 'proporcionais']],
    ['FGTS', ['sim', 'sim', 'sim']],
    ['Aviso prévio e multa de 40%', ['sim, se a empresa dispensar', 'no fim do prazo, não', 'no fim do prazo, não']],
  ];
  const alt = [30, 52, 32, 32, 52];
  let yl = 156;
  return (
    <>
      <MarcaTexto x={34} y={42} w={424} h={32} cor="#FDE68A" op={0.95} />
      <Txt x={38} y={69} t={39} p={800} max={410}>Proposta na mesa</Txt>
      <Txt x={758} y={48} t={17} p={700} a="end">Leia tudo antes do “sim”.</Txt>
      <Txt x={758} y={71} t={15} a="end" cor={COR.cinza}>Só vale o que estiver por escrito.</Txt>

      {/* prancheta */}
      <R d="M44 112H352Q360 112 360 120V496Q360 504 352 504H44Q36 504 36 496V120Q36 112 44 112Z" f="#D9A066" w={2.8} />
      <R d="M48 126H348V492H48Z" f="#fff" cor="#CBD5E1" w={1.4} />
      <R d="M150 104H246V126H150Z" f="#94A3B8" w={2.6} /><R d="M184 92H212V106H184Z" f="#CBD5E1" w={2.4} />
      <Txt x={62} y={153} t={18} p={800}>Confira 8 itens</Txt>
      {itens.map(([a, b], i) => (
        <g key={a}>
          <Quadradinho x={62} y={168 + i * 40} t={15} />
          <Txt x={88} y={180 + i * 40} t={15.5} p={800}>{a}</Txt>
          <Txt x={88} y={197 + i * 40} t={13.5} max={252} cor={i > 2 && i < 6 ? COR.azul : COR.preto}>{b}</Txt>
        </g>
      ))}

      {/* tabela */}
      <Txt x={380} y={118} t={18.5} p={800}>Três contratos, três regras</Txt>
      {[['Sem prazo', COR.verde], ['Experiência', COR.azul], ['Temporário', COR.ambar]].map(([n, c], i) => (
        <g key={n}><path d={`M${col[i]} 130H${col[i] + 94}V154H${col[i]}Z`} fill={c === COR.ambar ? COR.ambarTexto : c === COR.verde ? COR.verdeTexto : c} /><Txt x={col[i] + 47} y={147} t={14} p={800} a="middle" cor="#fff" max={86}>{n}</Txt></g>
      ))}
      {linhas.map(([n, cs], i) => {
        const y = yl;
        yl += alt[i];
        return (
          <g key={n}>
            <Txt x={380} y={y + (alt[i] > 40 && n.length > 14 ? 14 : alt[i] / 2 + 5)} w={86} t={13.2} p={700} e={15}>{n}</Txt>
            {cs.map((c, k) => <Txt key={k} x={col[k] + 47} y={y + alt[i] / 2 + (c.length > 14 ? (c.length > 24 ? -10 : -3) : 5)} w={92} t={13} a="middle" e={15}>{c}</Txt>)}
            <Linha x1={378} y1={y + alt[i]} x2={758} y2={y + alt[i] - 1} w={1.3} cor={COR.neblina} />
          </g>
        );
      })}
      {col.map((c) => <Linha key={c} x1={c - 2} y1={128} x2={c - 2} y2={yl} w={1.6} />)}
      <Caixa x={380} y={yl + 14} w={378} h={504 - yl - 14} tipo="solta" cor={COR.ambar} fundo="#FFFBEB" />
      <Txt x={394} y={yl + 36} t={15.5} p={800}>Experiência que acaba antes da hora</Txt>
      <Txt x={394} y={yl + 56} w={354} t={14} e={17.2}>A empresa dispensou sem justa causa? Em regra, ela paga **metade dos dias que faltavam** (CLT, art. 479). Você pediu para sair? Pode haver desconto (art. 480). Leia se o contrato fala em aviso prévio: aí a conta muda (art. 481).</Txt>

      {/* negociação */}
      <Txt x={36} y={542} t={20} p={800}>Como pedir mais sem perder a vaga</Txt>
      <Sublinha x={36} y={550} w={360} tipo="zig" cor={COR.azul} esp={2.6} />
      <Pessoa x={42} y={572} e={0.8} quem="lucas" humor="fala" />
      <Linha x1={36} y1={662} x2={134} y2={661} w={2.6} />
      <Medidor x={36} y={694} e={0.84} ang={18} />
      <Txt x={86} y={774} t={13.5} p={700} a="middle" livre>tom calmo</Txt>
      {[
        ['O salário veio baixo', '“Gostei da proposta. Aqui na região a faixa que encontrei é [[R$ 2.100]]. Vocês conseguem chegar mais perto?”', 158, 584],
        ['Eles não podem subir', '“Entendo. Dá para rever [[no fim da experiência]] e deixar isso por escrito?”', 158, 690],
        ['Preciso de um dia', '“Obrigado! Posso confirmar até [[amanhã, às 12h]]? Quero ler com calma.”', 466, 584],
        ['Fechou', '“Fechado. Você me manda por escrito [[cargo, salário, horário e data de início]]?”', 466, 690],
      ].map(([a, b, x, y]) => (
        <g key={a}>
          <Txt x={x + 4} y={y - 5} t={14.5} p={800} cor={COR.azul}>{a}</Txt>
          <Balao x={x} y={y + 3} w={282} t={14.2} de="rh">{b}</Balao>
        </g>
      ))}
      <Errado x={158} y={771} t={13} />
      <Txt x={180} y={783} t={14.5} max={576}>{'{r:Nunca} diga “aceito qualquer coisa” nem largue o emprego atual antes da proposta por escrito.'}</Txt>

      {/* 30 / 60 / 90 */}
      <Linha x1={36} y1={806} x2={758} y2={804} w={2.2} />
      <Txt x={36} y={836} t={20} p={800}>Peça retorno antes que decidam por você</Txt>
      <Linha x1={46} y1={872} x2={736} y2={870} w={5.5} />
      <Seta pts={[[716, 870.5], [752, 870]]} w={5.5} t={16} />
      {[
        ['30', 'Mostre interesse', '“[[Renata]], completei um mês. O que está bom e o que eu preciso ajustar até o mês que vem?”', COR.azul, 'curva'],
        ['60', 'Mostre que ajustou', '“Você pediu mais atenção [[na validade]]. Desde então, [[nenhum produto vencido]] no meu corredor. O que falta?”', COR.ambar, 'solta'],
        ['90', 'Fale no dia 80', '“Meu contrato vence no dia [[10]] e eu quero ficar. Podemos conversar esta semana?”', COR.verde, 'dupla'],
      ].map(([n, a, b, c, tipo], i) => {
        const x = 36 + i * 245;
        return (
          <g key={n}>
            <Numero x={x + 30} y={871} n={n} r={22} t={20} cor={c} />
            <Caixa x={x} y={904} w={232} h={146} tipo={tipo} cor={c} fundo="#fff" />
            <Txt x={x + 14} y={928} t={16.5} p={800} cor={c === COR.verde ? COR.verdeTexto : c === COR.ambar ? COR.ambarTexto : c}>{a}</Txt>
            <Txt x={x + 14} y={950} w={208} t={15.2} e={19.5}>{b}</Txt>
          </g>
        );
      })}
      <Txt x={36} y={1072} t={12.5} cor={COR.cinza}>CLT, arts. 168, 445, 451 e 479 a 481. Lei nº 6.019/1974. Vale-transporte: Lei nº 7.418/1985.</Txt>
    </>
  );
}
