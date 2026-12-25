import { COR, Grifo, T } from './base.jsx';
import { Retrato } from './Retratos.jsx';

/* Folha A4 em 360 x 510. */

const Titulo = ({ y, cor = COR.marinho, children }) => (
  <>
    <T x="28" y={y} t="11.5" p={700} cor={cor}>{children}</T>
    <path d={`M28 ${y + 5}h304`} stroke={COR.linha} />
  </>
);

const Ponto = ({ y, aceso, children }) => (
  <>
    <circle cx="31" cy={y - 3.4} r="1.6" fill={COR.marinho} />
    <Grifo x="38" y={y} t={10.4} aceso={aceso}>{children}</Grifo>
  </>
);

export function CurriculoAprovado({ grifado = true, nome = 'Juliana Prado', cargo = 'Operadora de Caixa', cor = COR.mata }) {
  const g = { aceso: grifado };
  return (
    <>
      <T x="28" y="48" t="25" p={800}>{nome}</T>
      <Grifo x={28} y={68} t={14} p={600} cor={cor} {...g}>{`[${cargo}]`}</Grifo>
      <T x="28" y="87" t="9.8" cor={COR.aco}>(11) 90000-0000</T>
      <T x="110" y="87" t="9.8" cor={COR.aco}>{nome.toLowerCase().replace(' ', '.')}@email.com</T>
      <T x="332" y="87" t="9.8" cor={COR.aco} a="end">Zona Leste, SP</T>

      <Titulo y={116} cor={cor}>Resumo</Titulo>
      <Grifo x={28} y={137} t={10.4} {...g}>2 anos em supermercado com [PDV], abertura e</Grifo>
      <Grifo x={28} y={151} t={10.4} {...g}>fechamento de [caixa] e [atendimento]. Escala 6x1.</Grifo>

      <Titulo y={179} cor={cor}>Experiência</Titulo>
      <T x="28" y="200" t="11.2" p={700}>{cargo}</T>
      <T x="332" y="200" t="9.8" cor={COR.aco} a="end">2023 a 2025</T>
      <T x="28" y="213" t="10" cor={COR.aco}>Supermercado Boa Praça</T>
      <Ponto y={230} {...g}>180 clientes por dia no [PDV]</Ponto>
      <Ponto y={245} {...g}>11 meses de [caixa] fechado sem diferença</Ponto>
      <Ponto y={260} {...g}>3 colegas novos treinados na [frente de loja]</Ponto>
      <T x="28" y="284" t="11.2" p={700}>Repositora</T>
      <T x="332" y="284" t="9.8" cor={COR.aco} a="end">2021 a 2023</T>
      <T x="28" y="297" t="10" cor={COR.aco}>Mercadinho São Jorge</T>
      <Ponto y={314} {...g}>6 corredores com [reposição] e validade em dia</Ponto>
      <Ponto y={329} {...g}>Contagem mensal do [estoque]</Ponto>

      <Titulo y={357} cor={cor}>Habilidades</Titulo>
      <Grifo x={28} y={378} t={10.4} {...g}>[PDV], [estoque], [reposição], troca e devolução,</Grifo>
      <Grifo x={28} y={392} t={10.4} {...g}>[atendimento] ao público, Excel básico</Grifo>

      <Titulo y={420} cor={cor}>Formação</Titulo>
      <T x="28" y="441" t="10.4">Ensino médio completo, 2020</T>
      <T x="28" y="456" t="10.4">Atendimento ao cliente, curso de 20 horas</T>
    </>
  );
}

const Barra = ({ y, rotulo, v }) => (
  <>
    <T x="14" y={y} t="9" cor="#fff">{rotulo}</T>
    <rect x="14" y={y + 5} width="92" height="5" fill="#fff" opacity=".28" />
    <rect x="14" y={y + 5} width={92 * v} height="5" fill="#fff" opacity=".85" />
  </>
);

export function CurriculoReprovado() {
  return (
    <>
      <rect width="122" height="510" fill="#5C6B85" />
      <T x="61" y="24" t="9.6" p={600} cor="#fff" a="middle">CURRICULUM VITAE</T>
      <svg x="24" y="34" width="74" height="92" viewBox="0 0 200 248">
        <Retrato quem="juliana" fundo="#C3CEDD" />
      </svg>
      <rect x="24" y="34" width="74" height="92" fill="none" stroke="#fff" strokeWidth="2.5" />
      <T x="14" y="146" t="9" cor="#fff">Nasc.: 12/03/2002</T>
      <T x="14" y="159" t="9" cor="#fff">Solteira, 1 filho</T>
      <T x="14" y="172" t="9" cor="#fff">RG 00.000.000-0</T>
      <T x="14" y="185" t="9" cor="#fff">CPF 000.000.000-00</T>
      <T x="14" y="198" t="9" cor="#fff">Título de eleitor</T>
      <T x="14" y="224" t="9.6" p={700} cor="#fff">HABILIDADES</T>
      <Barra y={242} rotulo="Proativa" v={0.95} />
      <Barra y={266} rotulo="Dinâmica" v={0.9} />
      <Barra y={290} rotulo="Perfeccionista" v={1} />
      <Barra y={314} rotulo="Word" v={0.6} />
      <Barra y={338} rotulo="Inglês" v={0.2} />
      <T x="14" y="376" t="9.6" p={700} cor="#fff">HOBBIES</T>
      <T x="14" y="391" t="9" cor="#fff">Séries e música</T>
      <T x="14" y="417" t="9.6" p={700} cor="#fff">REFERÊNCIAS</T>
      <T x="14" y="432" t="9" cor="#fff">Tia Lurdes (vizinha)</T>

      <text fontFamily="'Times New Roman', serif" fill="#1F2937">
        <tspan x="136" y="48" fontSize="19" fontWeight="700" fontStyle="italic">Juliana Aparecida</tspan>
        <tspan x="136" y="68" fontSize="19" fontWeight="700" fontStyle="italic">do Prado</tspan>
        <tspan x="136" y="90" fontSize="9.6">Rua das Acácias, 412, casa 2, fundos,</tspan>
        <tspan x="136" y="102" fontSize="9.6">próx. à padaria, CEP 00000-000</tspan>
        <tspan x="136" y="117" fontSize="9.6">juju_princesinha02@email.com</tspan>
        <tspan x="136" y="150" fontSize="12.5" fontWeight="700" textDecoration="underline">OBJETIVO</tspan>
        <tspan x="136" y="167" fontSize="10.6">Busco uma oportunidade de crescer junto</tspan>
        <tspan x="136" y="180" fontSize="10.6">com a empresa e mostrar todo o meu</tspan>
        <tspan x="136" y="193" fontSize="10.6">potencial. Aceito qualquer vaga.</tspan>
        <tspan x="136" y="226" fontSize="12.5" fontWeight="700" textDecoration="underline">EXPERIÊNCIA</tspan>
        <tspan x="136" y="243" fontSize="10.6" fontWeight="700">Mercado (2 anos)</tspan>
        <tspan x="136" y="256" fontSize="10.6">Fazia de tudo um pouco, ajudava no que</tspan>
        <tspan x="136" y="269" fontSize="10.6">precisava e cobria os colegas.</tspan>
        <tspan x="136" y="290" fontSize="10.6" fontWeight="700">Mercadinho</tspan>
        <tspan x="136" y="303" fontSize="10.6">Serviços gerais e outras atividades.</tspan>
        <tspan x="136" y="336" fontSize="12.5" fontWeight="700" textDecoration="underline">CURSOS</tspan>
        <tspan x="136" y="353" fontSize="10.6">Informática (básico), Digitação, Inglês</tspan>
        <tspan x="136" y="366" fontSize="10.6">(básico), Jovem Aprendiz (incompleto)</tspan>
        <tspan x="136" y="399" fontSize="12.5" fontWeight="700" textDecoration="underline">QUALIDADES</tspan>
        <tspan x="136" y="416" fontSize="10.6">Responsável, pontual, comunicativa,</tspan>
        <tspan x="136" y="429" fontSize="10.6">trabalho em equipe e sob pressão.</tspan>
        <tspan x="136" y="466" fontSize="9.6" fontStyle="italic">Declaro serem verdadeiras as informações</tspan>
        <tspan x="136" y="478" fontSize="9.6" fontStyle="italic">acima prestadas.</tspan>
      </text>
    </>
  );
}
