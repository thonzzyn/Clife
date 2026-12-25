import { COR } from '../caneta/cores.js';
import { Pessoa, R } from '../caneta/figuras.jsx';
import { Alfinete, Caixa, Circulo, Fita, Linha, Numero, Papel, PostIt, Quadradinho, Seta, Sublinha, Traco } from '../caneta/pecas.jsx';
import { quebra, Txt } from '../caneta/texto.jsx';

export const titulo = 'Anatomia do “não”';
export const fundo = 'grade';

const I = (p) => <Txt fam="impresso" p={400} {...p} />;

function CurriculoRuim() {
  return (
    <Papel x={272} y={330} w={250} h={336} giro={-1.4}>
      <rect x="0" y="0" width="94" height="336" fill="#334155" />
      <R d="M26 20H68V70H26Z" f="#CBD5E1" w={1.4} /><circle cx="47" cy="40" r="11" fill="#94A3B8" /><path d="M29 69Q32 53 47 53Q62 53 65 69Z" fill="#94A3B8" />
      <I x={10} y={92} t={8.6} cor="#E2E8F0" e={12}>{'CPF 000.000.000-00\nRG 00.000.000\nNasc. 03/05/1999\nSolteira\nRua das Flores, 120'}</I>
      <I x={12} y={170} t={9.5} p={700} cor="#fff">QUALIDADES</I>
      {['Esforçada', 'Proativa', 'Pontual', 'Dinâmica'].map((q, i) => <g key={q}><I x={12} y={186 + i * 22} t={8.5} cor="#E2E8F0">{q}</I><rect x="12" y={190 + i * 22} width="70" height="5" rx="2.5" fill="#64748B" /><rect x="12" y={190 + i * 22} width={64 - i * 6} height="5" rx="2.5" fill="#F59E0B" /></g>)}
      <I x={104} y={26} t={13} p={700}>CURRICULUM VITAE</I>
      <I x={104} y={42} t={9.2} cor={COR.cinza}>gatinha_mila22@email.com</I>
      <I x={104} y={72} t={10} p={700}>OBJETIVO</I>
      <I x={104} y={86} t={9.5} w={138} e={12.5}>Busco uma oportunidade para crescer junto com a empresa.</I>
      <I x={104} y={136} t={10} p={700}>EXPERIÊNCIA</I>
      <I x={104} y={151} t={9.5} w={138} e={12.5}>Mercado: trabalhei no caixa e ajudava em tudo.</I>
      <I x={104} y={184} t={9.5} w={138} e={12.5}>Loja: responsável por várias coisas.</I>
      <I x={104} y={232} t={10} p={700}>CURSOS</I>
      <I x={104} y={246} t={9.5} w={138} e={12.5}>Informática básica, inglês básico, violão.</I>
      <I x={104} y={292} t={9} cor={COR.cinza}>arquivo: curriculo_final2(1).pdf</I>
    </Papel>
  );
}

function Chamada({ x, y, w, n, erro, conserto }) {
  const linhas = quebra(erro, { w: w - 36, t: 16, p: 800 }).length;
  return (
    <g>
      <Numero x={x + 14} y={y + 12} n={n} r={14} cor={COR.vermelho} />
      <Txt x={x + 36} y={y + 17} w={w - 36} t={16} p={800} cor={COR.vermelho} e={18}>{erro}</Txt>
      <Txt x={x} y={y + 24 + linhas * 18} w={w} t={14} e={17.5}>{conserto}</Txt>
    </g>
  );
}

export default function P02() {
  const passos = [['Chegou', 'junto com muitos outros'], ['O sistema ordena', 'por semelhança com a vaga'], ['O RH abre', 'começando pelos primeiros'], ['Alguém liga', 'para quem ficou no topo']];
  const trocas = [
    ['“Trabalhei no mercado.”', 'Atendente de loja: **180 clientes por dia** e caixa fechado sem diferença.'],
    ['“Fazia entregas.”', 'Entregas de moto: **35 por dia**, com rota montada por mim e troco conferido.'],
    ['“Ajudava no escritório.”', 'Lancei **40 notas por dia** no sistema e organizei o arquivo do setor.'],
  ];
  return (
    <>
      <Txt x={36} y={78} t={46} p={800}>Anatomia do</Txt>
      <Txt x={366} y={86} t={70} p={800} cor={COR.vermelho} giro={-3} livre>“NÃO”</Txt>
      <Circulo cx={468} cy={60} rx={124} ry={42} w={4.2} s={4} voltas={1.1} />
      <Txt x={38} y={122} t={19} p={700}>Por que você perde antes da entrevista</Txt>
      <Pessoa x={636} y={20} e={1.02} quem="bia" humor="mal" />
      <Linha x1={630} y1={134} x2={746} y2={133} w={3} />

      <Txt x={36} y={152} t={17} p={800}>O caminho do seu currículo lá dentro</Txt>
      {passos.map(([a, b], i) => {
        const x = 36 + i * 184;
        return (
          <g key={a}>
            <Caixa x={x} y={166} w={156} h={78} tipo={i === 1 ? 'dupla' : 'curva'} cor={i === 1 ? COR.vermelho : COR.preto} fundo="#fff" esp={2.4} />
            <Txt x={x + 78} y={189} t={16} p={800} max={134} a="middle" cor={i === 1 ? COR.vermelho : COR.preto}>{a}</Txt>
            <Txt x={x + 78} y={208} t={14} w={138} a="middle" e={17}>{b}</Txt>
            {i < 3 && <Seta pts={[[x + 160, 206], [x + 180, 205]]} w={3.4} t={10} />}
          </g>
        );
      })}
      <Txt x={36} y={268} w={724} t={14} cor={COR.cinza}>A Gupy, por exemplo, diz que o sistema dela ordena e não elimina ninguém. Só que a fila é lida de cima para baixo: quem fica no fim quase não é visto.</Txt>

      <CurriculoRuim />
      <Fita x={366} y={318} w={62} giro={-5} />
      <Chamada x={36} y={318} w={206} n="1" erro="Dados que não ajudam" conserto="Foto, CPF e endereço ocupam o topo, o lugar mais lido. {a:Ponha ali o nome da vaga.}" />
      <Seta pts={[[196, 398], [240, 404], [280, 386]]} cor={COR.vermelho} s={2} />
      <Circulo cx={318} cy={436} rx={50} ry={36} w={2.4} s={12} voltas={1.05} />

      <Chamada x={36} y={450} w={206} n="2" erro="Coluna, barra e enfeite" conserto="Duas colunas podem embaralhar a leitura do sistema. {a:Uma coluna só, com títulos simples.}" />
      <Seta pts={[[226, 540], [252, 548], [276, 540]]} cor={COR.vermelho} s={5} />
      <Txt x={36} y={590} t={14} w={206} e={17.5}>Barrinha de “pontual 90%” não prova nada. {'{a:Conte um fato.}'}</Txt>

      <Chamada x={552} y={300} w={206} n="3" erro="Nenhuma palavra da vaga" conserto="A vaga pede “atendente de loja”. Aqui só tem “oportunidade”. {a:Copie o nome do cargo e 5 termos do anúncio} que você já fez." />
      <Seta pts={[[548, 376], [532, 404], [506, 420]]} cor={COR.vermelho} s={7} />
      <Circulo cx={446} cy={420} rx={76} ry={25} w={2.4} s={9} voltas={1.05} />

      <Chamada x={552} y={446} w={206} n="4" erro="Zero números" conserto="“Ajudava em tudo” some no meio dos outros. {a:Quantos, por dia, em quanto tempo?}" />
      <Seta pts={[[548, 500], [532, 494], [516, 496]]} cor={COR.vermelho} s={11} />
      <Circulo cx={446} cy={494} rx={76} ry={36} w={2.4} s={14} voltas={1.05} />

      <Chamada x={552} y={566} w={206} n="5" erro="Contato que assusta" conserto="{a:E-mail com nome e sobrenome.} Arquivo com o cargo: Camila-Reis-Atendente.pdf" />
      <Seta pts={[[548, 606], [532, 620], [516, 624]]} cor={COR.vermelho} s={13} />

      <Traco pts={[[36, 694], [240, 690], [520, 696], [758, 691]]} w={2.2} cor={COR.preto} />
      <Txt x={36} y={724} t={19} p={800}>Troque a frase fraca pela frase com número</Txt>
      <Sublinha x={36} y={733} w={420} cor={COR.azul} tipo="onda" />
      {trocas.map(([a, b], i) => {
        const y = 750 + i * 54;
        return (
          <g key={a}>
            <Txt x={42} y={y + 26} t={16} cor={COR.vermelho} p={700} corta>{a}</Txt>
            <Seta pts={[[256, y + 20], [278, y + 14], [300, y + 20]]} cor={COR.azul} w={3.4} t={12} s={i + 2} />
            <Caixa x={308} y={y} w={450} h={44} tipo="solta" cor={COR.azul} fundo="#fff" esp={2} />
            <Txt x={320} y={y + 19} w={430} t={14.5} e={17.5} cor={COR.azul}>{b}</Txt>
          </g>
        );
      })}
      <Alfinete x={740} y={724} />
      <Txt x={726} y={727} t={15} p={700} max={230} a="end" cor={COR.ambarTexto}>Só números seus: vão perguntar.</Txt>

      <PostIt x={36} y={934} w={298} h={134} giro={-1} cor={COR.amareloVivo} prende="pino">
        <Txt x={16} y={34} t={18} p={800}>Teste do dedo (10 segundos)</Txt>
        <Txt x={16} y={56} w={268} t={14.5} e={17.5}>Abra o PDF no celular e segure o dedo no texto. **Selecionou a palavra?** O sistema também lê. Pegou a página inteira, como foto? {'{r:Baixe de novo em PDF padrão.}'}</Txt>
      </PostIt>

      <Caixa x={356} y={930} w={402} h={138} tipo="curva" fundo="#fff" />
      <Txt x={374} y={958} t={18} p={800}>A conta das 5 palavras</Txt>
      <Txt x={738} y={958} t={14.5} p={700} a="end" marca="#FDE047">toda vez</Txt>
      <Txt x={374} y={980} w={370} t={14} e={17.5}>Sublinhe 5 termos que se repetem na vaga. Marque quantos aparecem no seu currículo:</Txt>
      {['0', '1', '2', '3', '4', '5'].map((v, i) => <g key={v}><Quadradinho x={376 + i * 60} y={1016} t={17} cor={i < 3 ? COR.vermelho : i === 3 ? COR.ambar : COR.verde} /><Txt x={400 + i * 60} y={1031} t={17} p={800}>{v}</Txt></g>)}
      <Txt x={376} y={1056} t={14} p={700} cor={COR.vermelho}>até 2: reescreva</Txt>
      <Txt x={542} y={1056} t={14} p={700} a="middle" cor={COR.ambarTexto}>3: melhore</Txt>
      <Txt x={740} y={1056} t={14} p={700} a="end" cor={COR.verdeTexto}>4 ou 5: pode enviar</Txt>
    </>
  );
}
