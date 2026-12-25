import { COR } from '../caneta/cores.js';
import { Pessoa, R } from '../caneta/figuras.jsx';
import { Caixa, Certo, Circulo, Errado, Fita, Linha, Numero, Papel, Seta, SetaBloco, Sublinha } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Blueprint do currículo campeão';
export const fundo = 'larga';

const I = (p) => <Txt fam="impresso" p={400} {...p} />;
const Secao = ({ x, y, w, children }) => <g><I x={x} y={y} t={10.5} p={700} cor={COR.azul}>{children}</I><path d={`M${x} ${y + 5}H${x + w}`} stroke={COR.azul} strokeWidth="1" /></g>;

export default function P04() {
  const perfis = [
    { quem: 'camila', nome: 'Loja', fala: '**Atendente de loja** há 2 anos em supermercado. Atendo 180 clientes por dia e fecho caixa sem diferença. Livre aos fins de semana.' },
    { quem: 'rafael', nome: 'Entregas', fala: '**Entregador** com moto própria e CNH A. Faço 35 entregas por dia na Zona Norte, com rota montada por mim. Livre em qualquer turno.' },
    { quem: 'lucas', nome: 'Escritório', fala: '**Auxiliar administrativo** com 1 ano em contas a pagar. Lanço 40 notas por dia e uso Excel com PROCV. Livre em horário comercial.' },
    { quem: 'bia', nome: '1º emprego', fala: '**Jovem aprendiz**, ensino médio completo. Cuidei do caixa da festa da escola e do Instagram da loja da minha tia. Livre à tarde.' },
    { quem: 'sandra', nome: 'Recolocação', fala: '**Assistente de RH** com 12 anos em folha e benefícios. Reduzi erros de ponto na última empresa. Atualizei o Excel em 2026.' },
  ];
  return (
    <>
      <Txt x={36} y={70} t={42} p={800} max={420}>O currículo campeão</Txt>
      <Sublinha x={38} y={82} w={416} tipo="zig" cor={COR.azul} esp={3} />
      <Txt x={758} y={54} t={17} p={700} max={270} a="end">Mesma pessoa, mesma história.</Txt>
      <Txt x={758} y={77} t={17} p={700} max={270} a="end" cor={COR.azul}>Só um deles é lido até o fim.</Txt>

      {/* antes */}
      <Txt x={38} y={124} t={22} p={800} cor={COR.vermelho}>Antes</Txt>
      <Papel x={38} y={136} w={246} h={352} giro={-1.2}>
        <I x={126} y={26} t={13} p={700} a="middle">CURRICULUM VITAE</I>
        <R d="M196 36H236V84H196Z" f="#CBD5E1" w={1.2} /><circle cx="216" cy="55" r="10" fill="#94A3B8" /><path d="M200 83Q203 68 216 68Q229 68 232 83Z" fill="#94A3B8" />
        <I x={16} y={48} t={10} e={14}>{'Camila Reis, 27 anos, solteira\nCPF 000.000.000-00\nRua das Flores, 120, casa 2\nTel: (11) 90000-0000'}</I>
        <I x={16} y={118} t={10.5} p={700}>OBJETIVO</I>
        <I x={16} y={133} t={10} w={220} e={13.5}>Busco uma oportunidade para mostrar meu potencial e crescer junto com a empresa.</I>
        <I x={16} y={172} t={10.5} p={700}>EXPERIÊNCIA</I>
        <I x={16} y={187} t={10} w={220} e={13.5}>Mercado Boa Praça. Trabalhei no caixa e ajudava em tudo que precisava.</I>
        <I x={16} y={226} t={10.5} p={700}>QUALIDADES</I>
        <I x={16} y={241} t={10} w={220} e={13.5}>Esforçada, proativa, dinâmica, pontual, perfeccionista, boa comunicação.</I>
        <I x={16} y={280} t={10.5} p={700}>FORMAÇÃO</I>
        <I x={16} y={295} t={10} w={220} e={13.5}>Ensino fundamental: E.E. Santos. Ensino médio: E.E. Santos. Curso de violão.</I>
        <Fita x={96} y={-9} giro={2} />
      </Papel>
      <Circulo cx={110} cy={198} rx={76} ry={26} s={31} w={2.5} voltas={1.06} />
      <Txt x={272} y={250} t={14} p={700} cor={COR.vermelho} a="end" livre>CPF e rua? Não.</Txt>
      <Linha x1={54} y1={272} x2={272} y2={266} cor={COR.vermelho} w={2.4} />
      <Linha x1={54} y1={286} x2={222} y2={281} cor={COR.vermelho} w={2.4} />
      <Txt x={274} y={306} t={14} p={700} cor={COR.vermelho} a="end" livre>quantos? quando?</Txt>
      <Linha x1={54} y1={380} x2={268} y2={375} cor={COR.vermelho} w={2.4} s={71} />
      <Errado x={232} y={434} t={38} w={7} />

      <SetaBloco x={291} y={290} w={42} h={44} cor={COR.preto} fundo="#FDE68A" />

      {/* depois */}
      <Txt x={346} y={124} t={22} p={800} cor={COR.verdeTexto}>Depois</Txt>
      <Papel x={342} y={136} w={270} h={362} giro={0.6}>
        <I x={16} y={30} t={19} p={700}>Camila Reis</I>
        <I x={16} y={46} t={12.5} p={700} cor={COR.azul}>Atendente de Loja</I>
        <I x={16} y={62} t={9.5} cor={COR.cinza} w={244} e={12.5}>Penha, São Paulo • (11) 90000-0000 • camila.reis@email.com</I>
        <Secao x={16} y={94} w={238}>RESUMO</Secao>
        <I x={16} y={112} t={10} w={240} e={13.5}>Atendente de loja há 2 anos em supermercado. Atendo 180 clientes por dia e fecho caixa sem diferença. Livre aos fins de semana.</I>
        <Secao x={16} y={164} w={238}>EXPERIÊNCIA</Secao>
        <I x={16} y={181} t={10.5} p={700}>Atendente de Loja, Mercado Boa Praça</I>
        <I x={16} y={194} t={9.5} cor={COR.cinza}>março de 2024 a novembro de 2026</I>
        <I x={16} y={209} t={10} w={240} e={13.5}>{'• Atendimento no PDV: 180 clientes por dia\n• Fechamento de caixa com Pix, cartão e dinheiro\n• Reposição e controle de validade em 3 corredores'}</I>
        <Secao x={16} y={262} w={238}>HABILIDADES</Secao>
        <I x={16} y={279} t={10} w={240} e={13.5}>Atendimento ao cliente • Fechamento de caixa • Reposição • Controle de validade</I>
        <Secao x={16} y={318} w={238}>FORMAÇÃO</Secao>
        <I x={16} y={335} t={10} w={240} e={13.5}>Ensino médio completo, 2017. Curso de atendimento ao cliente, 20 horas, 2026.</I>
        <Certo x={222} y={326} t={24} w={6} />
      </Papel>
      {[[160, 178, 'nome do cargo\nigual ao da vaga', 484], [232, 252, 'resumo pela\nfórmula abaixo', 600], [324, 344, 'número em\ncada emprego', 600], [398, 410, 'palavras\ndo anúncio', 598], [462, 468, 'tudo em\n1 página', 598]].map(([y, alvo, t, fim], i) => (
        <g key={t}>
          <Txt x={646} y={y} t={14.5} max={112} p={700} cor={COR.azul} e={16}>{t}</Txt>
          <Seta pts={[[641, y + 4], [626, y + 11], [fim, alvo]]} cor={COR.azul} w={2.2} t={9} s={i + 2} />
        </g>
      ))}

      {/* fórmula */}
      <Caixa x={36} y={516} w={722} h={216} tipo="dupla" cor={COR.azul} fundo="#fff" />
      <Txt x={58} y={550} t={21} p={800} marca="#BFDBFE">A fórmula do resumo: complete e copie</Txt>
      {[
        [56, 566, 'Cargo da vaga', 176], [254, 566, 'há quanto tempo e onde', 220], [496, 566, 'o que fazia, com número', 244],
        [56, 626, 'mais um resultado', 262], [340, 626, 'curso ou ferramenta', 190], [552, 626, 'horário livre', 188],
      ].map(([x, y, r, w], i) => (
        <g key={r}>
          <Caixa x={x} y={y} w={w} h={34} tipo="tracejada" cor={COR.azul} esp={1.9} r={6} s={i + 80} />
          <Txt x={x + 8} y={y + 49} t={13} p={700} cor={COR.azul}>{r}</Txt>
          <Numero x={x + 16} y={y + 17} n={i + 1} r={10} cor={COR.azul} />
          {[2, 5].includes(i) || <Txt x={x + w + 7} y={y + 26} t={22} p={800}>+</Txt>}
        </g>
      ))}
      <Txt x={56} y={704} w={690} t={14.5} e={18}>**Limite: 3 frases.** Escreva do jeito que você fala, sem “sou dinâmico e proativo”. Nunca trabalhou? O número 2 vira escola, projeto, bico ou trabalho na família.</Txt>

      <Txt x={36} y={764} t={20} p={800}>Cinco resumos prontos. Pegue o seu e troque os dados.</Txt>
      {perfis.map((p, i) => {
        const x = i < 3 ? 36 + i * 245 : 36 + (i - 3) * 367.5;
        const y = i < 3 ? 778 : 944;
        const w = i < 3 ? 232 : 354;
        const h = i < 3 ? 154 : 124;
        return (
          <g key={p.nome}>
            <Caixa x={x} y={y} w={w} h={h} tipo={['curva', 'solta', 'curva', 'solta', 'curva'][i]} fundo="#fff" esp={2.2} cor={[COR.verde, COR.azul, COR.preto, COR.ambar, COR.vermelho][i]} />
            <Pessoa x={x + 8} y={y + 4} e={0.44} quem={p.quem} />
            <Linha x1={x + 6} y1={y + 53} x2={x + 58} y2={y + 53} w={1.8} />
            <Txt x={x + 62} y={y + 34} t={18} p={800}>{p.nome}</Txt>
            <Txt x={x + 14} y={y + 74} w={w - 26} t={14} e={17.5}>{p.fala}</Txt>
          </g>
        );
      })}
    </>
  );
}
