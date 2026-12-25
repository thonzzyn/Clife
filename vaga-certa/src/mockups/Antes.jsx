import { Caneta, Carimbo, COR, Papel, Arte, T } from './base.jsx';
import { CurriculoAprovado, CurriculoReprovado } from './Curriculos.jsx';

/* Recado à mão com contorno branco, para ler por cima do texto impresso. */
const Recado = ({ x, y, t = 27, giro = -5, cor, a, children }) => (
  <T x={x} y={y} t={t} caneta cor={cor} a={a} transform={`rotate(${giro} ${x} ${y})`} stroke="#fff" strokeWidth="7" strokeLinejoin="round" paintOrder="stroke">
    {children}
  </T>
);

const VB = '-12 -10 400 548';

export function PapelReprovado({ aceso }) {
  return (
    <Arte vb={VB} titulo="Currículo poluído, com foto, RG, CPF e frases vagas, riscado de caneta vermelha e carimbado como descartado.">
      <Papel sombra={0.4}>
        <CurriculoReprovado />
        <g className={`anotado ${aceso ? 'aceso' : ''}`}>
          <Caneta tipo="volta" x={5} y={20} sx={0.6} sy={1.9} w={4.4} />
          <Recado x={134} y={29} cor={COR.rubro} giro={-3}>tira a foto</Recado>
          <Caneta tipo="risco" x={10} y={163} sx={0.5} sy={0.5} w={4} ordem={1} />
          <Caneta tipo="risco" x={10} y={177} sx={0.5} sy={0.5} w={4} ordem={1} />
          <Recado x={352} y={213} cor={COR.rubro} a="end" t={24} giro={-3}>CPF pra quê?</Recado>
          <Caneta tipo="onda" x={134} y={119} sx={1.05} sy={0.5} w={3.4} ordem={2} />
          <Recado x={354} y={143} cor={COR.rubro} a="end" t={24} giro={-3}>e-mail de 2009!</Recado>
          <Caneta tipo="onda" x={134} y={259} sx={1.42} sy={0.5} w={3.4} ordem={3} />
          <Recado x={354} y={289} cor={COR.rubro} a="end" t={24} giro={-3}>cadê o número?</Recado>
        </g>
        <Carimbo x={226} y={420} w={236} h={78} t={33} giro={-10} cor={COR.rubro} linhas={['DESCARTADO']} />
      </Papel>
    </Arte>
  );
}

export function PapelAprovado({ aceso }) {
  return (
    <Arte vb={VB} titulo="Modelo limpo de uma coluna, com cargo no título, palavras da vaga grifadas e números, com vistos verdes e carimbo de pronto para passar.">
      <Papel sombra={0.4}>
        <CurriculoAprovado />
        <g className={`anotado ${aceso ? 'aceso' : ''}`}>
          <Caneta tipo="visto" x={196} y={26} sx={0.72} cor={COR.verde} w={6} />
          <Recado x={246} y={62} cor={COR.mata} giro={-4}>é a vaga!</Recado>
          <Caneta tipo="visto" x={250} y={207} sx={0.6} cor={COR.verde} w={6} ordem={1} />
          <Recado x={354} y={262} cor={COR.mata} a="end" t={25} giro={-4}>tem número!</Recado>
          <Recado x={352} y={350} cor={COR.mata} a="end" t={25} giro={-3}>li tudo em 6 s</Recado>
        </g>
        <Carimbo x={234} y={456} w={226} h={86} t={29} giro={-8} linhas={['PRONTO', 'PARA PASSAR']} />
      </Papel>
    </Arte>
  );
}

/* Medidor em arco, de 0 a 100. */
export function Medidor({ nota, cor, veredito }) {
  const volta = Math.PI * 80;
  return (
    <Arte vb="0 0 200 122" titulo={`Leitura do filtro: ${nota} de 100. ${veredito}.`}>
      <path d="M20 104a80 80 0 0 1 160 0" fill="none" stroke="#2F3E56" strokeWidth="19" strokeLinecap="round" />
      <path
        d="M20 104a80 80 0 0 1 160 0"
        fill="none"
        stroke={cor}
        strokeWidth="19"
        strokeLinecap="round"
        strokeDasharray={volta}
        strokeDashoffset={volta * (1 - nota / 100)}
        className="medidor"
      />
      <T x="100" y="94" t="58" p={900} a="middle" cor="#fff" esp="-.03em">{nota}</T>
      <T x="100" y="115" t="15" p={600} a="middle" cor="#C6D0DD">de 100</T>
    </Arte>
  );
}
