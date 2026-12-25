import { COR } from '../caneta/cores.js';
import { Computador, Loja, Mochila, Moto } from '../caneta/figuras.jsx';
import { Alfinete, arrumaEtiquetas, Caixa, Circulo, Etiqueta, Fita, Linha, Numero, Papel, Seta, Sublinha } from '../caneta/pecas.jsx';
import { Aba } from '../caneta/respostas.jsx';
import { largura, Txt } from '../caneta/texto.jsx';

export const titulo = 'Banco de palavras-chave por área';
export const fundo = 'miudo';

const AREAS = [
  { nome: 'Varejo', sub: 'loja, mercado, farmácia', cor: COR.verde, fig: <Loja x={0} y={0} e={0.62} />,
    sim: ['operador de caixa', 'atendente de loja', 'PDV', 'fechamento de caixa', 'reposição', 'controle de validade', 'inventário', 'precificação', 'venda adicional', 'troca e devolução', 'Pix e cartão'],
    nao: ['simpática', 'boa aparência', 'faço de tudo'],
    frase: '“Caixa com [[2 anos de PDV]]: fechamento, reposição e controle de validade.”' },
  { nome: 'Logística', sub: 'entrega, estoque, galpão', cor: COR.azul, fig: <Moto x={0} y={4} e={0.62} />,
    sim: ['auxiliar de logística', 'separação de pedidos', 'conferência', 'roteirização', 'expedição', 'CNH A ou B', 'coletor de dados', 'carga e descarga', 'inventário', 'nota fiscal', 'paleteira'],
    nao: ['motoqueiro', 'topo tudo', 'tenho força'],
    frase: '“Separo [[120 pedidos por dia]] com coletor, confiro a nota e organizo a expedição.”' },
  { nome: 'Administrativo', sub: 'escritório, clínica, escola', cor: COR.preto, fig: <Computador x={2} y={0} e={0.56} />,
    sim: ['auxiliar administrativo', 'contas a pagar', 'Excel com PROCV', 'conciliação bancária', 'emissão de nota fiscal', 'cadastro', 'arquivo digital', 'agenda', 'TOTVS ou SAP', 'planilha de controle'],
    nao: ['informática básica', 'proativo', 'dinâmico'],
    frase: '“Auxiliar administrativo: [[40 notas por dia]], contas a pagar e planilha de controle no Excel.”' },
  { nome: '1º emprego', sub: 'aprendiz, estágio, balcão', cor: COR.ambar, fig: <Mochila x={6} y={-2} e={0.52} />,
    sim: ['jovem aprendiz', 'ensino médio completo', 'atendimento', 'organização', 'projeto escolar', 'trabalho voluntário', 'controle de caixa', 'Canva', 'curso técnico', 'horário da tarde livre'],
    nao: ['sem experiência', 'uma chance', 'esforçada'],
    frase: '“Aprendiz: [[cuidei do caixa da festa da escola]], 300 fichas e troco conferido.”' },
];

const ANUNCIO = ['Vai atuar com PDV, reposição e fechamento de caixa.', 'Reposição em horário de pico. Desejável: inglês.', 'Escala com fim de semana.'];

function Quadrante({ a, x, y, w, h, tipo }) {
  const area = { x: x + 14, w: w - 26, t: 13.5, vx: 6, vy: 6 };
  const sim = arrumaEtiquetas(a.sim, { ...area, y: y + 91 });
  const nao = arrumaEtiquetas(a.nao, { ...area, y: sim.fim + 31 });
  return (
    <g>
      <Caixa x={x} y={y} w={w} h={h} tipo={tipo} cor={a.cor} fundo="#fff" />
      <g transform={`translate(${x + 14} ${y + 12})`}>{a.fig}</g>
      <Txt x={x + 84} y={y + 36} t={23} p={800}>{a.nome}</Txt>
      <Txt x={x + 84} y={y + 55} t={14} cor={COR.cinza}>{a.sub}</Txt>
      <Aba x={x + 14} y={y + 76} cor={COR.azul}>Inserir no topo</Aba>
      {sim.itens.map((e) => <Etiqueta key={e.texto} x={e.x} y={e.y} t={13.5} cor={COR.azul} fundo="#EFF6FF">{e.texto}</Etiqueta>)}
      <Aba x={x + 14} y={sim.fim + 16} cor={COR.vermelho}>Evitar</Aba>
      {nao.itens.map((e) => <Etiqueta key={e.texto} x={e.x} y={e.y} t={13.5} cor={COR.vermelho} fundo="#FFF5F5" riscada>{e.texto}</Etiqueta>)}
      <Txt x={x + 14} y={nao.fim + 18} w={w - 26} t={14.2} e={17.2}>{a.frase}</Txt>
    </g>
  );
}

export default function P10() {
  const T = [['curva', 'solta'], ['canto', 'dupla']];
  return (
    <>
      <Txt x={36} y={66} t={39} p={800} max={440}>Banco de palavras</Txt>
      <Sublinha x={38} y={79} w={404} tipo="dupla" cor={COR.azul} esp={4} />
      <Txt x={758} y={48} t={16.5} p={700} a="end" max={300}>O sistema procura a palavra do anúncio.</Txt>
      <Txt x={758} y={70} t={16.5} p={700} a="end" cor={COR.vermelho} max={300}>Use só o que você já fez de verdade.</Txt>

      {/* método dos 3 marcadores */}
      <Papel x={36} y={104} w={392} h={144} giro={-0.5}>
        <Txt x={16} y={25} t={13} cor={COR.cinza}>anúncio</Txt>
        <Txt x={16} y={47} t={17} p={700} fam="impresso">Atendente de Loja</Txt>
        <Txt x={16} y={70} t={14} p={400} fam="impresso" e={24}>{ANUNCIO.join('\n')}</Txt>
        <Linha x1={14} y1={53} x2={158} y2={52} w={3.2} cor={COR.preto} />
        {[[0, 'reposição', COR.azul], [1, 'Reposição', COR.azul], [1, 'inglês', COR.vermelho]].map(([l, p, c]) => {
          const ini = 16 + largura(ANUNCIO[l].slice(0, ANUNCIO[l].indexOf(p)), 14, 400, 'impresso');
          const lp = largura(p, 14, 400, 'impresso');
          const yy = 70 + l * 24;
          return c === COR.azul
            ? <Circulo key={l + p} cx={ini + lp / 2} cy={yy - 4} rx={lp / 2 + 7} ry={10.5} cor={c} w={2.2} voltas={1.05} s={l + 3} />
            : <Linha key={l + p} x1={ini - 3} y1={yy - 3} x2={ini + lp + 4} y2={yy - 6} cor={c} w={3} />;
        })}
        <Fita x={320} y={-8} giro={4} />
      </Papel>
      {[[COR.preto, '**Preto:** sublinhe o nome do cargo. Ele vira o título do seu currículo.'], [COR.azul, '{a:Azul:} circule o que se repete ou vem primeiro. Isso vai no resumo.'], [COR.vermelho, '{r:Vermelho:} risque o que você nunca fez. Não invente: vão perguntar.']].map(([c, t], i) => (
        <g key={c}>
          <Numero x={458} y={122 + i * 47} n={i + 1} r={13} cor={c} />
          <Txt x={482} y={119 + i * 47} w={276} t={14.5} e={18}>{t}</Txt>
        </g>
      ))}

      {AREAS.map((a, i) => <Quadrante key={a.nome} a={a} x={i % 2 ? 404 : 36} y={258 + Math.floor(i / 2) * 342} w={354} h={332} tipo={T[Math.floor(i / 2)][i % 2]} />)}

      {/* onde colar */}
      <Txt x={36} y={960} t={19} p={800}>Onde colar cada palavra</Txt>
      <Papel x={36} y={971} w={128} h={98} giro={-1}>
        <path d="M12 14H84" stroke={COR.preto} strokeWidth="7" strokeLinecap="round" />
        <path d="M12 30H116M12 38H100" stroke={COR.azul} strokeWidth="4" strokeLinecap="round" />
        <path d="M12 54H112M12 62H116M12 70H92" stroke={COR.neblina} strokeWidth="4" strokeLinecap="round" />
        <path d="M12 86H40M48 86H76M84 86H112" stroke={COR.verde} strokeWidth="6" strokeLinecap="round" />
      </Papel>
      {[['Título', 'o cargo igualzinho ao da vaga', 985, 985], ['Resumo', '3 palavras do anúncio', 1009, 1005], ['Experiência', '1 palavra com 1 número em cada linha', 1033, 1033], ['Habilidades', '6 a 8 palavras, separadas por vírgula', 1058, 1057]].map(([n, t, y, alvo]) => (
        <g key={n}>
          <Seta pts={[[196, y], [184, y - 2], [170, alvo]]} cor={COR.azul} w={2.2} t={7} s={y} />
          <Txt x={202} y={y + 5} t={14.5} max={290}>{`**${n}:** ${t}`}</Txt>
        </g>
      ))}
      <Caixa x={512} y={946} w={246} h={124} tipo="curva" cor={COR.ambar} fundo="#FFFBEB" />
      <Alfinete x={742} y={944} />
      <Txt x={526} y={968} t={16} p={800} max={196}>No site de vagas também</Txt>
      <Txt x={526} y={988} w={222} t={14} e={17.2}>Na Gupy, **Experiência** e **Habilidades** pesam na ordem da lista. Preencha as duas com as mesmas palavras. Só anexar o PDF não basta.</Txt>
    </>
  );
}
