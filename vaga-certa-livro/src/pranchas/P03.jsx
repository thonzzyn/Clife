import { COR } from '../caneta/cores.js';
import { Anzol, Celular, Escudo, Pessoa, R } from '../caneta/figuras.jsx';
import { Alfinete, Caixa, Circulo, Errado, Fita, Hachura, Linha, Numero, Papel, Pilha, PostIt, Seta, Sublinha, Traco } from '../caneta/pecas.jsx';
import { Txt } from '../caneta/texto.jsx';
import { LEIS_CONFERIDAS_EM } from '../config.js';

export const titulo = 'Lei, privacidade e golpes de vaga';
export const fundo = 'miudo';

const Lei = ({ x, y, w, children }) => <Txt x={x} y={y} w={w} t={12.5} e={15.5} cor={COR.cinza}>{children}</Txt>;

export default function P03() {
  const sinais = new Pilha(400, 474, 358);
  sinais.itens([
    '**Cobrou qualquer valor**: taxa de cadastro, curso, exame, uniforme.',
    '**Aprovou sem conversar** e tem pressa para você decidir.',
    '**Salário alto** e nenhuma exigência.',
    '**Só existe no WhatsApp**: sem CNPJ, sem site, sem endereço.',
    '**Pediu selfie, senha ou código** que chegou por SMS.',
  ], { marca: 'errado', t: 14.5, vao: 5, e: 17.5 });
  const limites = [
    { t: 'Teste ou atestado de gravidez', d: 'Exigir é crime.', lei: 'Lei nº 9.029/1995, art. 2º' },
    { t: 'Antecedentes criminais', d: 'Só se a lei ou a função justificar. Exemplo: cuidador.', lei: 'TST, Tema Repetitivo nº 1' },
    { t: 'Partido, sindicato, religião', d: 'Não têm relação com a vaga e são dados sensíveis.', lei: 'LGPD, art. 5º, II' },
    { t: 'Experiência acima de 6 meses', d: 'A vaga não pode exigir mais que isso na mesma atividade.', lei: 'CLT, art. 442-A' },
  ];
  return (
    <>
      <Escudo x={36} y={28} e={0.98} />
      <Txt x={132} y={68} t={40} p={800}>Lei, privacidade e golpes</Txt>
      <Sublinha x={134} y={80} w={540} tipo="volta" cor={COR.vermelho} esp={3.2} />
      <Txt x={134} y={114} t={18} p={700}>O que você precisa saber antes de mandar qualquer dado</Txt>

      <Numero x={52} y={152} n="1" r={15} cor={COR.azul} />
      <Txt x={76} y={159} t={20} p={800} cor={COR.azul}>Seu currículo não é ficha de cadastro</Txt>
      <Caixa x={36} y={176} w={252} h={222} tipo="solta" cor={COR.vermelho} fundo="#fff" />
      <Txt x={52} y={203} t={19} p={800} cor={COR.vermelho}>Fica de fora</Txt>
      {new Pilha(52, 216, 226).itens(['CPF e RG', 'Foto de documento', 'Data de nascimento', 'Rua e número da casa', 'Estado civil e religião', 'Nome do pai e da mãe'], { marca: 'errado', t: 15.5, vao: 9 }).els}
      <Hachura x={222} y={182} w={60} h={26} cor={COR.vermelho} passo={7} />

      <Caixa x={312} y={176} w={218} h={222} tipo="curva" cor={COR.verde} fundo="#fff" />
      <Txt x={328} y={203} t={19} p={800} cor={COR.verdeTexto}>Pode ficar</Txt>
      {new Pilha(328, 216, 194).itens(['Nome e sobrenome', 'Bairro e cidade', 'WhatsApp com DDD', 'E-mail com seu nome', 'LinkedIn ou portfólio', 'Horário disponível'], { marca: 'certo', t: 15.5, vao: 9 }).els}

      <PostIt x={552} y={180} w={206} h={216} giro={1.2} cor={COR.azulClaro} prende="ima" corIma={COR.azul}>
        <Txt x={14} y={38} t={16.5} p={800} max={178}>E quando eu entrego?</Txt>
        <Txt x={14} y={60} w={182} t={14.5} e={17.5}>Documento, só **depois da proposta**, para o RH da empresa e pelo canal oficial dela.</Txt>
        <Lei x={14} y={142} w={182}>LGPD (Lei nº 13.709/2018), art. 6º, III: a empresa deve pedir só o dado necessário para aquele fim.</Lei>
      </PostIt>

      <Traco pts={[[36, 420], [300, 424], [540, 418], [758, 422]]} w={2.2} />
      <Numero x={52} y={450} n="2" r={15} cor={COR.vermelho} />
      <Txt x={76} y={457} t={20} p={800} cor={COR.vermelho}>Vaga de verdade não cobra nada de você</Txt>

      <Celular x={54} y={474} w={262} h={218}>
        <rect x="8" y="22" width="246" height="34" fill="#E2E8F0" /><circle cx="28" cy="39" r="11" fill="#94A3B8" />
        <Txt x={46} y={44} t={13} p={700} fam="impresso">RH Contratação Imediata</Txt>
        <R d="M18 66H226Q232 66 232 72V138Q232 144 226 144H18Q12 144 12 138V72Q12 66 18 66Z" f="#F1F5F9" cor="#CBD5E1" w={1.2} />
        <Txt x={22} y={84} w={206} t={13.5} e={17} fam="impresso" p={400}>Parabéns! Você foi aprovado na vaga de R$ 4.200. Para garantir, faça um Pix de R$ 89 do uniforme ainda hoje.</Txt>
        <R d="M70 156H244Q250 156 250 162V190Q250 196 244 196H70Q64 196 64 190V162Q64 156 70 156Z" f="#D1FAE5" cor="#A7F3D0" w={1.2} />
        <Txt x={76} y={181} t={13.5} fam="impresso" p={400}>Mas eu nem fiz entrevista…</Txt>
      </Celular>
      <Circulo cx={146} cy={554} rx={74} ry={12} w={2.4} s={21} voltas={1.05} />
      <Circulo cx={212} cy={588} rx={66} ry={12} w={2.4} s={25} voltas={1.05} />
      <Anzol x={336} y={548} e={0.92} linha={82} />
      <Txt x={330} y={630} t={15} p={700} cor={COR.vermelho} giro={-4}>é isca</Txt>
      {sinais.els}

      <Papel x={400} y={668} w={358} h={102} giro={0.5}>
        <Txt x={14} y={24} t={15.5} p={800}>O que a lei diz sobre pagar</Txt>
        <Txt x={14} y={44} w={334} t={14} e={17}>Exame de admissão é por conta da empresa (CLT, art. 168). Agência de trabalho temporário não pode cobrar nada do trabalhador (Lei nº 6.019/1974, art. 18).</Txt>
        <Fita x={300} y={-8} giro={6} />
      </Papel>
      <Txt x={54} y={722} w={330} t={14} e={17.5} cor={COR.vermelho} p={700}>Caiu? Avise o banco na hora e peça a devolução do Pix pelo MED. Depois, faça o boletim de ocorrência.</Txt>

      <Traco pts={[[36, 786], [260, 782], [500, 788], [758, 784]]} w={2.2} />
      <Numero x={52} y={814} n="3" r={15} />
      <Txt x={76} y={821} t={20} p={800}>O que a entrevista não pode exigir</Txt>
      {limites.map((l, i) => {
        const x = 36 + (i % 2) * 246;
        const y = 838 + Math.floor(i / 2) * 104;
        return (
          <g key={l.t}>
            <Caixa x={x} y={y} w={234} h={92} tipo="canto" cor={COR.preto} fundo="#fff" />
            <Errado x={x + 10} y={y + 11} t={12} />
            <Txt x={x + 30} y={y + 22} t={14.5} p={800} max={194}>{l.t}</Txt>
            <Txt x={x + 12} y={y + 41} w={214} t={13.5} e={16}>{l.d}</Txt>
            <Lei x={x + 12} y={y + 84}>{l.lei}</Lei>
          </g>
        );
      })}
      <Pessoa x={532} y={824} e={0.66} quem="sandra" humor="fala" />
      <Caixa x={604} y={806} w={154} h={114} tipo="curva" cor={COR.azul} fundo="#fff" r={18} />
      <Traco pts={[[606, 868], [594, 876], [608, 882]]} cor={COR.azul} w={2.4} />
      <Txt x={616} y={828} w={134} t={14} e={17} cor={COR.azul}>“Prefiro falar do que a vaga pede. Posso contar minha experiência com atendimento?”</Txt>
      <Linha x1={530} y1={899} x2={600} y2={898} w={2.4} />
      <Txt x={532} y={950} t={15} p={800}>Onde denunciar</Txt>
      {new Pilha(532, 958, 226).itens(['Discriminação: mpt.mp.br', 'Golpe: delegacia online', 'Vaga falsa: botão do site'], { marca: 'seta', t: 14.5, vao: 7, e: 17.5 }).els}
      <Alfinete x={44} y={1064} e={0.8} />
      <Txt x={60} y={1070} t={12.5} cor={COR.cinza}>{`Leis conferidas em ${LEIS_CONFERIDAS_EM}. Conteúdo informativo: não substitui advogado nem sindicato.`}</Txt>
    </>
  );
}
