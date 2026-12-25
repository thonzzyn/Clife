import { COR } from '../caneta/cores.js';
import { Apagador, Cracha, Funil, Lupa, Marcador, Mesa, Pessoa } from '../caneta/figuras.jsx';
import { Alfinete, Caixa, Certo, Circulo, Fita, Linha, MarcaTexto, Numero, Papel, Pilha, PostIt, Seta, Sublinha, Traco } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Capa e mapa do jogo';
export const fundo = 'pontos';

export default function P01({ tem, total, plano }) {
  const etapas = [
    { nome: 'Filtro', x: 36, fig: <Funil x={74} y={442} e={0.86} />, texto: 'O sistema compara seu currículo com a vaga e põe todos em fila.', ref: 'Pranchas 2 e 4', cor: COR.vermelho },
    { nome: 'Triagem', x: 222, fig: <Lupa x={262} y={446} e={0.92} />, texto: 'O RH passa o olho nos primeiros e escolhe quem vai chamar.', ref: tem(9) ? 'Pranchas 4 e 9' : 'Pranchas 3 e 4', cor: COR.preto },
    { nome: 'Entrevista', x: 408, fig: <Mesa x={414} y={440} e={0.98} />, texto: 'Você mostra, com exemplo, que dá conta do serviço.', ref: 'Pranchas 5, 6 e 7', cor: COR.azul },
    { nome: 'Contratação', x: 594, fig: <Cracha x={640} y={434} e={0.86} />, texto: 'Proposta por escrito, carteira assinada e experiência.', ref: tem(11) ? 'Pranchas 11 e 12' : 'Prancha 3', cor: COR.verdeTexto },
  ];
  const dias = [
    { h: '24h', nome: 'Hoje', tarefa: 'Arrume o currículo', itens: ['Tire CPF, RG e foto (3)', 'Monte o resumo (4)', tem(10) ? 'Use as palavras da sua área, na prancha 10' : 'Confira se caiu em algum dos 5 erros (2)'], cor: COR.vermelho },
    { h: '48h', nome: 'Amanhã', tarefa: 'Treine em voz alta', itens: ['Leia as 15 respostas', 'Ponha os seus exemplos', 'Grave três no celular e escute de volta'], cor: COR.azul },
    { h: '72h', nome: 'Depois', tarefa: 'Apareça para as vagas', itens: tem(9) ? ['Escolha 3 canais (8)', 'Mande a mensagem (9)', 'Visite a pé 5 empresas do seu bairro'] : ['Inscreva-se em 5 vagas', 'Leve a 5 lojas', 'Anote a data e o nome de quem recebeu'], cor: COR.verde },
  ];
  return (
    <>
      <Fita x={30} y={31} w={318} h={30} giro={-1.2} cor="#BFDBFE" />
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

      <Txt x={38} y={378} t={20} p={700} max={490}>{`Edição Janeiro 2027 em ${total} pranchas ilustradas`}</Txt>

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

      <Numero x={52} y={704} n="B" tipo="quadro" r={13} />
      <Txt x={74} y={711} t={21} p={800}>Seu plano de 72 horas</Txt>
      <Linha x1={40} y1={744} x2={738} y2={742} w={6} />
      <Seta pts={[[720, 742.5], [756, 742]]} w={6} t={18} />
      {dias.map((d, i) => {
        const x = 36 + i * 243;
        const p = new Pilha(x + 16, 806, 206);
        p.itens(d.itens, { marca: 'caixa', t: 15, vao: 7, e: 18.5 });
        return (
          <g key={d.h}>
            <Caixa x={x} y={768} w={228} h={146} tipo={['curva', 'solta', 'curva'][i]} cor={d.cor} fundo="#fff" />
            <Numero x={x + 28} y={743} n={d.h} r={23} t={16} cor={d.cor} />
            <Txt x={x + 58} y={732} t={15.5} p={700} cor={COR.cinza}>{d.nome}</Txt>
            <Txt x={x + 16} y={793} t={18} p={800} max={200} cor={d.cor === COR.verde ? COR.verdeTexto : d.cor}>{d.tarefa}</Txt>
            {p.els}
          </g>
        );
      })}

      <Papel x={36} y={944} w={336} h={122} giro={-0.6}>
        <Txt x={16} y={25} t={16} p={800}>Como ler as pranchas</Txt>
        {[[COR.vermelho, '{r:Vermelho}: erro que derruba. Não faça.'], [COR.azul, '{a:Azul}: fórmula e palavra que funciona.'], [COR.preto, '**Preto**: texto pronto. É só trocar o seu.'], [COR.ambar, '{l:Âmbar}: atenção antes de seguir.']].map(([c, t], i) => (
          <g key={c}>
            <Linha x1={17} y1={43 + i * 21} x2={41} y2={42 + i * 21} cor={c} w={7} />
            <Txt x={52} y={47.5 + i * 21} t={14}>{t}</Txt>
          </g>
        ))}
        <Alfinete x={204} y={6} />
      </Papel>
      <Marcador x={262} y={958} giro={4} cor={COR.azul} e={0.6} />
      <Apagador x={318} y={1036} e={0.6} giro={-7} />

      <PostIt x={394} y={946} w={176} h={128} giro={1.4} cor={COR.verdeClaro} prende="ima" corIma={COR.verde}>
        <Txt x={88} y={34} t={16} p={800} a="middle" cor={COR.verdeTexto}>Dentro da lei</Txt>
        <Txt x={88} y={54} w={156} t={13.5} a="middle" e={16.5}>Ninguém pode garantir emprego. Aqui você se prepara, com as leis citadas pelo número.</Txt>
      </PostIt>
      <g transform="rotate(-3 672 1008)">
        <Circulo cx={672} cy={1006} rx={76} ry={64} cor={COR.azul} w={3.6} fundo="#fff" voltas={1.05} />
        <Circulo cx={672} cy={1006} rx={67} ry={55.5} cor={COR.azul} w={1.6} voltas={1.02} s={5} />
        <Txt x={672} y={1006} t={38} p={800} a="middle" cor={COR.azul}>7 dias</Txt>
        <Txt x={672} y={972} t={14.5} p={700} a="middle">garantia de</Txt>
        <Txt x={672} y={1025} t={13} p={700} a="middle" e={15}>{'não gostou, 100%\ndo dinheiro volta'}</Txt>
      </g>
          </>
  );
}
