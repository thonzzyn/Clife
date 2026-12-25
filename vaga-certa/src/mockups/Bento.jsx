import { Arte, Carimbo, Certo, COR, Papel, T } from './base.jsx';
import { Balao } from './Cena.jsx';
import { Retrato } from './Retratos.jsx';

/* Cada desenho cobre o cartão inteiro. O terço de cima fica livre para o título.
   Cartão simples: 298 x 470. Cartão duplo: 612 x 470. */
const cheio = { className: 'absolute inset-0 h-full', preserveAspectRatio: 'xMidYMax slice' };

/* ---------------------------------------------------------- cinco modelos */

const MODELOS = [
  { area: ['Varejo'], nome: 'Camila Reis', cargo: 'Atendente de Loja', cor: '#047857', linhas: ['180 clientes por dia no PDV', 'Caixa fechado sem diferença', 'Reposição e validade em dia'], x: 2, y: 226, giro: -10, lado: 'start' },
  { area: ['Recolocação'], nome: 'Sandra Melo', cargo: 'Assistente Financeira', cor: '#475569', linhas: ['Contas a pagar de 3 filiais', 'Curso de Excel em 2026', 'Conciliação diária'], x: 436, y: 194, giro: 10, lado: 'end', t: 31 },
  { area: ['Entregas'], nome: 'Rafael Dias', cargo: 'Motorista Entregador', cor: '#B45309', linhas: ['45 entregas por dia', 'CNH B, sem multas', 'Rota da Zona Norte'], x: 104, y: 186, giro: -5, lado: 'start' },
  { area: ['Primeiro', 'emprego'], nome: 'Bia Nunes', cargo: 'Jovem Aprendiz', cor: '#1D4ED8', linhas: ['Vendas na feira da escola', 'Monitora de informática', 'Estuda à noite'], x: 322, y: 170, giro: 5, lado: 'end' },
  { area: ['Administrativo'], nome: 'Lucas Prado', cargo: 'Auxiliar Administrativo', cor: '#111827', linhas: ['60 notas lançadas por dia', 'Agenda de 4 gestores', 'Planilhas e arquivo'], x: 212, y: 162, giro: 0, lado: 'middle' },
];

function Modelo({ area, nome, cargo, cor, linhas, x, y, giro, lado, t = 37 }) {
  const tx = { start: 22, middle: 180, end: 338 }[lado];
  const alto = area.length > 1 ? 104 : 70;
  return (
    <Papel x={x} y={y} giro={giro} escala={0.52} sombra={0.3}>
      <path d={`M0 2C0 1 1 0 2 0h356c1 0 2 1 2 2v${alto}H0z`} fill={cor} />
      {area.map((l, i) => <T key={l} x={tx} y={47 + i * 37} t={t} p={800} a={lado} cor="#fff">{l}</T>)}
      <g transform={`translate(0 ${alto - 70})`}>
        <T x="26" y="122" t="32" p={800}>{nome}</T>
        <T x="26" y="150" t="20" p={600} cor={cor}>{cargo}</T>
        <path d="M26 168h308" stroke={COR.linha} strokeWidth="2" />
        <T x="26" y="200" t="20" p={700}>Experiência</T>
        {linhas.map((l, i) => (
          <g key={l}><circle cx="31" cy={223 + i * 28} r="3" fill={cor} /><T x="42" y={229 + i * 28} t="19">{l}</T></g>
        ))}
        <path d="M26 312h308" stroke={COR.linha} strokeWidth="2" />
        <T x="26" y="344" t="20" p={700}>Formação</T>
        <T x="26" y="372" t="19">Ensino médio completo</T>
      </g>
    </Papel>
  );
}

const Modelos = () => (
  <Arte vb="0 0 612 470" titulo="Leque com cinco modelos de currículo: Varejo, Entregas, Administrativo, Primeiro Emprego e Recolocação." {...cheio}>
    {MODELOS.map((m) => <Modelo key={m.nome} {...m} />)}
  </Arte>
);

/* ------------------------------------------------------- quinze respostas */

const INDICE = ['Fale de você', 'Maior defeito', 'Última saída', 'Sem experiência', 'Salário', 'Por que você?'];

const Respostas = () => (
  <Arte vb="0 0 298 470" titulo="Página do guia com a lista das perguntas do RH já respondidas." {...cheio}>
    <Papel x={22} y={156} w={256} h={252} giro={-2.5} sombra={0.24}>
      <path d="M0 0h18v252H0z" fill="#E2E8F0" />
      <path d="M18 0v252" stroke="#C3CEDB" strokeWidth="1.6" />
      {INDICE.map((item, i) => (
        <g key={item} transform={`translate(0 ${34 + i * 38})`}>
          {i === 1 && <path d="M54 -20l132 -1 -2 27 -131 1z" fill="#A7F3D0" />}
          <T x="46" y="0" t="21" p={800} a="end" cor={COR.mata}>{i + 1}</T>
          <T x="58" y="0" t="21" p={600}>{item}</T>
          {i < 5 && <path d="M30 13h212" stroke={COR.linha} strokeWidth="1.4" />}
          <Certo x={234} y={-7} r={10} />
        </g>
      ))}
    </Papel>
    <T x="274" y="448" t="30" p={900} a="end" cor={COR.obsidiana}>+9</T>
  </Arte>
);

/* ------------------------------------------------- scripts para o recrutador */

const Fala = ({ y, dia, linhas, h }) => (
  <g transform={`translate(0 ${y})`}>
    <T x="26" y="24" t="16.5" p={700} cor={COR.aco}>{dia}</T>
    <path d={`M88 0h170c9 0 16 7 16 16v${h - 32}c0 9-7 16-16 16H88c-9 0-16-7-16-16V16c0-9 7-16 16-16Z`} fill="#B9F3D6" />
    {linhas.map((l, i) => <T key={l} x="87" y={26 + i * 23} t="19">{l}</T>)}
  </g>
);

const Scripts = () => (
  <Arte vb="0 0 298 470" titulo="Conversa com o RH em três dias: mensagem no dia 1, no dia 3 e a resposta marcando a entrevista." {...cheio}>
    <Fala y={152} dia="Dia 1" h={86} linhas={['Oi, Renata! Vi a', 'vaga de atendente', 'e mandei currículo.']} />
    <Fala y={250} dia="Dia 3" h={62} linhas={['Posso passar aí', 'na quinta?']} />
    <g transform="translate(26 328)">
      <path d="M8 6h196v52H8z" fill="#000" opacity=".08" />
      <rect width="200" height="52" rx="16" fill="#fff" />
      <rect x="8" y="8" width="36" height="36" rx="18" fill={COR.verde} />
      <g transform="translate(9 9)"><Balao /></g>
      <T x="54" y="33" t="20.5" p={700}>Pode, às 10h!</T>
    </g>
  </Arte>
);

/* ------------------------------------------------------ estratégia no bairro */

const Placa = ({ x, y, giro = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect width="112" height="46" rx="3" fill="#fff" />
    <T x="56" y="21" t="16.5" p={800} a="middle" cor={COR.rubro}>CONTRATA-SE</T>
    <T x="56" y="37" t="12.4" p={600} a="middle">Fale com a gerente</T>
  </g>
);

const Parada = ({ x, y, hora, lugar }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="9" fill={COR.menta} stroke={COR.obsidiana} strokeWidth="4" />
    <T x="0" y="32" t="19" p={800} a="middle" cor="#fff">{hora}</T>
    <T x="0" y="50" t="16" p={500} a="middle" cor="#C6D0DD">{lugar}</T>
  </g>
);

const Bairro = () => (
  <Arte vb="0 0 298 470" titulo="Fachada de mercado de bairro com placa de contrata-se e uma rota a pé com três paradas e horários." {...cheio}>
    <path d="M22 148h254v166H22z" fill="#F1E9DC" />
    <path d="M22 148h254v34H22z" fill={COR.marinho} />
    <T x="149" y="172" t="20" p={800} a="middle" cor="#fff">Mercado Boa Praça</T>
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M${18 + i * 32.75} 182h32.75v22a16.375 13 0 0 1-32.75 0z`} fill={i % 2 ? '#fff' : COR.verde} />
    ))}
    <rect x="36" y="226" width="136" height="68" fill="#8FC7E8" />
    <path d="M36 226h60l-44 68H36z" fill="#fff" opacity=".3" />
    <Placa x={48} y={238} giro={-3} />
    <rect x="188" y="220" width="72" height="94" fill="#324562" />
    <path d="M224 220v94" stroke="#F1E9DC" strokeWidth="3" />
    <path d="M194 226h25v82h-25zM229 226h25v82h-25z" fill="#8FC7E8" opacity=".75" />
    <path d="M0 314h298v156H0z" fill="#131C2B" />
    <path d="M0 314h298v9H0z" fill="#55647C" />
    <path d="M48 346H250" stroke={COR.menta} strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
    <Parada x={48} y={346} hora="9h" lugar="Padaria" />
    <Parada x={149} y={346} hora="10h" lugar="Mercado" />
    <Parada x={250} y={346} hora="11h" lugar="Farmácia" />
  </Arte>
);

/* ------------------------------------------------------------ 90 dias */

const Noventa = () => (
  <Arte vb="0 0 298 470" titulo="Crachá de funcionária efetivada e a linha dos 90 dias de experiência, em duas partes de 45." {...cheio}>
    <g transform="translate(0 -28)">
    <path d="M129 172l13 30h14l13-30" fill="none" stroke={COR.verde} strokeWidth="13" />
    <path d="M66 196h176v158H66z" fill="#000" opacity=".12" transform="translate(7 8)" />
    <rect x="62" y="194" width="176" height="160" rx="13" fill="#fff" stroke="#C3CEDB" strokeWidth="2" />
    <rect x="127" y="203" width="46" height="9" rx="4.5" fill={COR.marinho} />
    <svg x="76" y="222" width="66" height="82" viewBox="0 0 200 248"><Retrato quem="bia" fundo="#D1FAE5" /></svg>
    <T x="154" y="246" t="22" p={800}>Bia</T>
    <T x="154" y="266" t="15.5" cor={COR.aco}>Atendente</T>
    <path d="M76 322h148" stroke={COR.linha} strokeWidth="2" />
    <T x="76" y="343" t="15.5" p={600} cor={COR.aco}>Mercado Boa Praça</T>
    <Carimbo x={192} y={298} w={134} h={42} t={21} giro={-9} linhas={['EFETIVADA']} />
    </g>
    <g transform="translate(24 350)">
      <rect width="250" height="14" rx="7" fill="#D3DCE7" />
      <rect width="250" height="14" rx="7" fill={COR.verde} />
      <path d="M125 -5v24" stroke={COR.marinho} strokeWidth="4" />
      {[['Dia 1', 0, 'start'], ['45', 125, 'middle'], ['90', 250, 'end']].map(([t, x, a]) => <T key={t} x={x} y="37" t="19" p={700} a={a}>{t}</T>)}
    </g>
  </Arte>
);

/* -------------------------------------------- mapa de canais e temporários */

const Estacao = ({ x, y, nome, a = 'start', dx = 18, dy = 6 }) => (
  <g>
    <circle cx={x} cy={y} r="9" fill={COR.marinho} stroke="#fff" strokeWidth="5" />
    <T x={x + dx} y={y + dy} t="21" p={600} a={a} cor="#fff">{nome}</T>
  </g>
);

const Mapa = () => (
  <Arte vb="0 0 612 470" titulo="Mapa em estilo de metrô: Sine, agências, grupos do bairro e indicação levam à entrevista, depois ao trabalho temporário e à efetivação." {...cheio}>
    <g fill="none" strokeWidth="13" strokeLinejoin="round">
      <path d="M34 164H206L294 252H350" stroke={COR.menta} />
      <path d="M34 226H222L248 252H350" stroke="#7DB7F5" />
      <path d="M34 288H222L248 262H350" stroke="#CBD5E1" />
      <path d="M34 350H206L294 262H350" stroke="#0E9F6E" />
      <path d="M350 257H438V362H560" stroke={COR.menta} strokeWidth="17" />
    </g>
    <Estacao x={40} y={164} nome="Sine" dx={0} dy={-18} />
    <Estacao x={40} y={226} nome="Agências" dx={0} dy={-18} />
    <Estacao x={40} y={288} nome="Grupos do bairro" dx={0} dy={34} />
    <Estacao x={40} y={350} nome="Indicação" dx={0} dy={34} />
    <circle cx="350" cy="257" r="24" fill={COR.marinho} stroke="#fff" strokeWidth="8" />
    <circle cx="350" cy="257" r="8" fill={COR.menta} />
    <T x="350" y="214" t="27" p={800} a="middle" cor="#fff">Entrevista</T>
    <Estacao x={438} y={310} nome="Temporário" dx={22} dy={7} />
    <g transform="translate(560 362)">
      <circle r="21" fill={COR.menta} stroke="#fff" strokeWidth="6" />
      <path d="M-9 0l6 7 12-14" fill="none" stroke={COR.obsidiana} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <T x="22" y="52" t="27" p={800} a="end" cor="#fff">Efetivo</T>
    </g>
  </Arte>
);

export const ARTE_DO_BENTO = { modelos: Modelos, respostas: Respostas, scripts: Scripts, bairro: Bairro, noventa: Noventa, mapa: Mapa };
