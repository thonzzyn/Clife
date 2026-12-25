import { COR } from '../caneta/cores.js';
import { Arvore, Casa, Loja, Pacote, Pessoa, Pino, Predio, R } from '../caneta/figuras.jsx';
import { Caixa, Circulo, Etiqueta, etiquetaW, Fita, Linha, Papel, Pilha, Seta, Sublinha, Tracejada } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Radar de contratação de janeiro';
export const fundo = 'larga';

export default function P08() {
  const canais = [
    { nome: 'Gupy', custo: 'grátis', x: 36, y: 112, t: 'Rede grande: mercado, farmácia, banco. Preencha Experiência e Habilidades por inteiro.', p: [246, 190] },
    { nome: 'LinkedIn', custo: 'grátis', x: 292, y: 112, t: 'Escritório e liderança. Ative “aberto a oportunidades” só para recrutadores.', p: [397, 214] },
    { nome: 'InfoJobs', custo: 'grátis ou pago', x: 548, y: 112, t: 'Operação, loja e administrativo. Filtre por bairro e por data.', p: [548, 190] },
    { nome: 'SINE', custo: 'grátis', x: 36, y: 254, t: 'App Carteira de Trabalho Digital, em “vagas de emprego”, ou no posto da cidade.', p: [246, 300] },
    { nome: 'Vagas.com', custo: 'grátis', x: 548, y: 254, t: 'Empresa média e grande. Crie um alerta com o nome do cargo.', p: [548, 300] },
    { nome: 'Catho', custo: 'grátis ou pago', x: 36, y: 396, t: 'Use o grátis primeiro. Se assinar, anote o dia de cancelar.', p: [246, 420] },
    { nome: 'Agências', custo: 'sem custo', x: 292, y: 396, t: 'Temporário e portaria. Peça para entrar no cadastro e ligue toda semana.', p: [397, 396] },
    { nome: 'Bairro a pé', custo: 'só o tênis', x: 548, y: 396, t: 'Loja pequena quase não anuncia. O cartaz fica na porta.', p: [548, 420] },
  ];
  /* ponto a tantos px do centro da roda, na direção do canal */
  const parte = ([x, y], d, desvio = 0) => { const n = Math.hypot(x - 397, y - 306); return [397 + ((x - 397) / n) * d, 306 + ((y - 306) / n) * d + desvio]; };
  return (
    <>
      <Txt x={36} y={66} t={40} p={800} max={470}>Radar de janeiro</Txt>
      <Sublinha x={38} y={78} w={348} tipo="onda" cor={COR.vermelho} />
      <Txt x={758} y={46} t={16.5} p={700} a="end" max={330}>Muita loja decide em janeiro quem fica do Natal</Txt>
      <Txt x={758} y={68} t={16.5} p={700} a="end" max={330} cor={COR.azul}>e repõe quem saiu. Esteja em 3 canais.</Txt>

      {canais.map((c, i) => <Seta key={c.nome} pts={[parte(c.p, 70), parte(c.p, (70 + Math.hypot(c.p[0] - 397, c.p[1] - 306)) / 2, i % 2 ? 4 : -4), c.p]} cor={i % 3 === 1 ? COR.vermelho : COR.azul} w={3} t={11} s={i + 1} />)}
      <Circulo cx={397} cy={306} rx={62} ry={62} w={4} cor={COR.preto} fundo="#fff" voltas={1.08} s={4} />
      <Pessoa x={353} y={254} e={0.88} quem="rafael" />
      <Linha x1={346} y1={352} x2={448} y2={351} w={2.6} />
      {canais.map((c, i) => (
        <g key={c.nome}>
          <Caixa x={c.x} y={c.y} w={210} h={104} tipo={['curva', 'solta', 'canto', 'solta', 'curva', 'canto', 'curva', 'dupla'][i]} fundo="#fff" cor={i === 7 ? COR.verde : COR.preto} esp={2.3} />
          <Txt x={c.x + 12} y={c.y + 23} t={18} p={800} max={110}>{c.nome}</Txt>
          <Etiqueta x={c.x + 202 - etiquetaW(c.custo, 11.5)} y={c.y + 7} t={11.5} cor={c.custo === 'grátis' ? COR.verdeTexto : c.custo.includes('pago') ? COR.ambarTexto : COR.verdeTexto}>{c.custo}</Etiqueta>
          <Txt x={c.x + 12} y={c.y + 45} w={190} t={13.8} e={16.6}>{c.t}</Txt>
        </g>
      ))}

      {/* mapa de 5 km */}
      <Papel x={36} y={522} w={424} h={312} giro={-0.6} cor="#FBFDFB">
        <R d="M12 214H412M12 118H412M112 12V300M270 12V300" cor="#E2E8F0" w={20} />
        <R d="M12 214H412M12 118H412M112 12V300M270 12V300" cor="#fff" w={2} />
        {[[84, '1 km'], [164, '3 km'], [240, '5 km']].map(([r, t], i) => <g key={t}><path d={`M${46 - r * 0.12} ${262 - r}A${r} ${r} 0 0 1 ${46 + r} ${262 + r * 0.14}`} fill="none" stroke={COR.neblina} strokeWidth="1.6" strokeDasharray="5 7" /><Txt x={46 + r + (i ? 0 : 26)} y={299} t={13} p={700} a="end" cor={COR.cinza} livre>{t}</Txt></g>)}
        <Casa x={14} y={222} e={0.8} />
        <Tracejada pts={[[74, 266], [112, 250], [112, 214], [190, 214], [270, 212], [270, 118], [190, 118], [112, 116], [112, 60]]} cor={COR.azul} w={3.6} s={4} cheio={12} />
        <Loja x={140} y={133} e={0.58} /><Loja x={298} y={137} e={0.54} cor="#FDE68A" /><Pacote x={312} y={42} e={0.7} /><Predio x={176} y={30} e={0.62} /><Loja x={26} y={30} e={0.6} cor="#A7F3D0" />
        <Arvore x={218} y={236} e={0.8} /><Arvore x={330} y={234} e={0.8} /><Arvore x={376} y={150} e={0.7} /><Arvore x={36} y={128} e={0.7} />
        <Pino x={170} y={132} e={0.62} /><Pino x={326} y={136} e={0.62} /><Pino x={335} y={42} e={0.62} /><Pino x={195} y={30} e={0.62} /><Pino x={56} y={30} e={0.62} />
        <Txt x={166} y={199} t={13} p={700} a="middle" marca="#FBFDFB" livre>rua do comércio</Txt><Txt x={326} y={199} t={13} p={700} a="middle" marca="#FBFDFB" livre>mercado</Txt><Txt x={338} y={108} t={13} p={700} a="middle" marca="#FBFDFB" livre>galpão</Txt><Txt x={196} y={100} t={13} p={700} a="middle" marca="#FBFDFB" livre>escola</Txt><Txt x={58} y={92} t={13} p={700} a="middle" marca="#FBFDFB" livre>shopping</Txt>
        <Fita x={176} y={-9} w={70} />
      </Papel>
      <Txt x={482} y={546} t={21} p={800}>A rota dos 5 km</Txt>
      {new Pilha(482, 560, 276).itens([
        'Marque no mapa 10 lugares que contratam perto de casa.',
        'Vá de terça a quinta, das 9h às 11h. A loja está mais vazia.',
        'Leve 10 currículos sem dobra e uma caneta.',
        'Anote data, nome de quem recebeu e dia de voltar.',
      ], { marca: 'caixa', t: 14.5, vao: 6, e: 17.6 }).els}
      <Caixa x={482} y={724} w={276} h={110} tipo="curva" cor={COR.azul} fundo="#F5F9FF" />
      <Txt x={496} y={746} t={15} p={800} cor={COR.azul}>Fala de 15 segundos no balcão</Txt>
      <Txt x={496} y={765} w={252} t={14.2} e={17.2}>“Bom dia! Sou o [[Rafael]], moro [[aqui perto]] e tenho [[um ano de entrega]]. Quem cuida das contratações? Posso deixar meu currículo?”</Txt>

      {/* temporário x experiência */}
      <Txt x={36} y={866} t={20} p={800}>Temporário ou experiência? Veja o que está assinando</Txt>
      <Caixa x={36} y={880} w={352} h={176} tipo="solta" cor={COR.ambar} fundo="#fff" />
      <Txt x={50} y={904} t={18} p={800} cor={COR.ambarTexto}>Trabalho temporário</Txt>
      {new Pilha(50, 916, 328).itens([
        'Quem assina sua carteira é a **agência**, registrada no Ministério do Trabalho.',
        'Até **180 dias**, com mais 90 se a necessidade continuar.',
        'Salário igual ao de quem faz o mesmo na empresa, FGTS e férias proporcionais.',
        'Cobrou do trabalhador? É proibido.',
      ], { marca: 'seta', corMarca: COR.ambar, t: 14, vao: 3.5, e: 16.8 }).els}
      <Caixa x={406} y={880} w={352} h={176} tipo="curva" cor={COR.azul} fundo="#fff" />
      <Txt x={420} y={904} t={18} p={800} cor={COR.azul}>Contrato de experiência (CLT)</Txt>
      {new Pilha(420, 916, 328).itens([
        'Quem assina é a **própria empresa**, em até 5 dias úteis.',
        'Até **90 dias**, com uma só prorrogação. Exemplo: 45 + 45.',
        'Passou de 90 dias trabalhando? Vira contrato sem data para acabar.',
        'Já foi temporário ali? Sem nova experiência.',
      ], { marca: 'seta', t: 14, vao: 3.5, e: 16.8 }).els}
      <Txt x={36} y={1074} t={12.5} cor={COR.cinza}>Lei nº 6.019/1974, arts. 2º, 10, 12 e 18. CLT, arts. 29, 445 e 451.</Txt>
    </>
  );
}
