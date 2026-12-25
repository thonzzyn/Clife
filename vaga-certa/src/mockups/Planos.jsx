import { Arte, COR, Papel, T } from './base.jsx';
import { CurriculoAprovado } from './Curriculos.jsx';

/* A pilha de cada plano, em 300 x 200. Tudo o que aparece está incluso. */

const Capa = ({ x, y, giro = 0, fundo, cor = '#fff', grande, rotulo, w = 68, h = 92, t = 30 }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x="4" y="5" width={w} height={h} rx="3" fill="#000" opacity=".26" />
    <rect width={w} height={h} rx="3" fill={fundo} />
    <path d={`M0 3a3 3 0 0 1 3-3h5v${h}H3a3 3 0 0 1-3-3z`} fill="#000" opacity=".22" />
    <T x="14" y={h * 0.48} t={t} p={900} cor={cor} esp="-.03em">{grande}</T>
    <T x="14" y={h - 14} t={t > 30 ? 13 : 12} p={700} cor={cor}>{rotulo}</T>
  </g>
);

const Folha = ({ x, y, giro, nome = 'Camila Reis', cargo = 'Atendente de Loja', cor }) => (
  <Papel x={x} y={y} giro={giro} escala={0.27} sombra={0.2}><CurriculoAprovado nome={nome} cargo={cargo} cor={cor} /></Papel>
);

const Lista = ({ x, y, giro }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`}>
    <rect x="4" y="5" width="94" height="108" fill="#000" opacity=".2" />
    <rect width="94" height="108" fill="#fff" />
    <T x="10" y="21" t="14" p={800}>Checklist</T>
    {['Roupa', 'Rota', 'Documentos', 'Perguntas'].map((item, i) => (
      <g key={item} transform={`translate(10 ${32 + i * 18})`}>
        <rect width="11" height="11" rx="2" fill={COR.verde} />
        <path d="M2.7 5.5l2.2 2.4 3.7-4.5" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
        <T x="16" y="9.8" t="10.5">{item}</T>
      </g>
    ))}
  </g>
);

export const PilhaBasica = () => (
  <Arte vb="0 0 300 190" titulo="Material da Básica: modelos de currículo, livreto com 15 respostas e checklist.">
    <ellipse cx="150" cy="176" rx="128" ry="9" fill={COR.marinho} opacity=".14" />
    <Folha x={30} y={40} giro={-7} />
    <Lista x={188} y={50} giro={5} />
    <Capa x={110} y={54} giro={-1} w={84} h={116} t={48} fundo={COR.verde} cor={COR.obsidiana} grande="15" rotulo="respostas" />
  </Arte>
);

export const PilhaPremium = () => (
  <Arte vb="0 0 300 190" titulo="Material da Premium: tudo da Básica, mais scripts para o RH, plano de 72 horas, falas de salário e bônus de 90 dias.">
    <ellipse cx="150" cy="178" rx="148" ry="9" fill="#000" opacity=".45" />
    <Folha x={50} y={16} giro={-6} />
    <Lista x={166} y={8} giro={5} />
    <Capa x={2} y={80} giro={-4} fundo="#1D4ED8" grande="90" rotulo="dias" />
    <Capa x={234} y={78} w={62} giro={3} fundo="#F8FAFC" cor={COR.marinho} grande="R$" rotulo="salário" />
    <Capa x={56} y={82} giro={-2} fundo="#CBD5E1" cor={COR.marinho} grande="RH" rotulo="scripts" />
    <Capa x={176} y={81} w={64} giro={1.5} fundo={COR.menta} cor={COR.obsidiana} grande="72h" t={25} rotulo="ataque" />
    <Capa x={110} y={64} w={76} h={112} t={44} fundo={COR.verde} cor={COR.obsidiana} grande="15" rotulo="respostas" />
  </Arte>
);
