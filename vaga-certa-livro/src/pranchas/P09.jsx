import { alturaBalao, Balao } from '../caneta/balao.jsx';
import { COR } from '../caneta/cores.js';
import { Envelope, Pessoa, Relogio } from '../caneta/figuras.jsx';
import { Caixa, Circulo, Errado, Etiqueta, Fita, Linha, Papel, Pilha, PostIt, Sublinha, Traco } from '../caneta/pecas.jsx';
import { Aba } from '../caneta/respostas.jsx';
import { Txt } from '../caneta/texto.jsx';

export const titulo = 'Scripts de WhatsApp e e-mail';
export const fundo = 'pontos';

export default function P09() {
  const etapas = [
    { quando: 'Dia 1', nota: 'primeiro contato', cor: COR.azul, falas: [
      ['eu', '“Bom dia, [[Renata]]! Sou o [[Rafael Dias]], moro na [[Penha]] e vi a vaga de [[entregador]]. Faço [[35 entregas por dia]], de moto própria. Posso mandar meu currículo por aqui?”'],
      ['rh', 'Oi, Rafael! Pode sim.'],
      ['eu', '“Aqui está: **Rafael-Dias-Entregador.pdf**. Posso começar [[na segunda]].”'],
    ] },
    { quando: '48 h', nota: 'se ninguém respondeu', cor: COR.ambar, falas: [
      ['eu', '“Oi, [[Renata]], tudo bem? Mandei meu currículo na [[terça]] para a vaga de [[entregador]]. As entrevistas já começaram? Consigo ir [[quarta ou quinta de manhã]].”'],
    ] },
    { quando: 'Convite', nota: 'confirme na hora', cor: COR.verde, falas: [
      ['rh', 'Entrevista na quinta, às 10h. Confirma?'],
      ['eu', '“Confirmado: [[quinta, às 10h]], na [[Rua do Comércio, 200]]. Levo documento e currículo impresso. Procuro por quem na chegada? Obrigado!”'],
    ] },
    { quando: 'Dia 7', nota: 'última tentativa', cor: COR.vermelho, falas: [
      ['eu', '“Oi, [[Renata]]! A vaga de [[entregador]] ainda está aberta? Se já fecharam, sem problema. Pode guardar meu contato para a próxima?”'],
    ] },
  ];
  let y = 126;
  const blocos = etapas.map((et) => {
    const topo = y;
    const baloes = et.falas.map(([de, texto], k) => {
      const w = de === 'rh' ? 262 : 344;
      const x = de === 'rh' ? 132 : 146;
      const b = <Balao key={k} x={x} y={y} w={w} de={de}>{texto}</Balao>;
      y += alturaBalao(texto, w) + 12;
      return b;
    });
    y += 27;
    return { ...et, topo, baloes };
  });
  const fim = y;
  return (
    <>
      <Envelope x={36} y={34} e={0.98} />
      <Txt x={122} y={62} t={36} p={800} max={338}>Mensagens que abrem conversa</Txt>
      <Sublinha x={124} y={76} w={336} tipo="onda" cor={COR.azul} />
      <Txt x={124} y={104} t={16.5} p={700} max={380}>Copie, troque o que está em azul e envie uma por vez.</Txt>

      {/* linha do tempo */}
      <Traco pts={[[70, 140], [66, 320], [73, 520], [69, fim - 60]]} w={4} cor={COR.neblina} passo={14} />
      {blocos.map((b) => (
        <g key={b.quando}>
          <Circulo cx={70} cy={b.topo + 26} rx={36} ry={23} cor={b.cor} w={3} fundo="#fff" voltas={1.06} s={b.topo} />
          <Txt x={70} y={b.topo + 32} t={16} p={800} a="middle" max={62}>{b.quando}</Txt>
          <Txt x={70} y={b.topo + 66} w={72} t={13} e={15.5} a="middle" cor={COR.cinza} marca={COR.quadro} livre>{b.nota}</Txt>
          {b.baloes}
        </g>
      ))}

      {/* coluna direita */}
      <Pessoa x={646} y={24} e={0.84} quem="renata" />
      <Linha x1={640} y1={118} x2={742} y2={117} w={2.6} />
      <Txt x={630} y={66} t={15} p={700} a="end">Quem lê do outro lado</Txt>
      <Txt x={630} y={86} t={15} p={700} a="end">é a Renata, do RH</Txt>

      <Caixa x={530} y={142} w={228} h={290} tipo="canto" cor={COR.vermelho} fundo="#fff" />
      <Aba x={542} y={142} cor={COR.vermelho} t={14}>Não mande</Aba>
      {[['oi', 'e some esperando resposta'], ['tem vaga???', 'qual? em qual loja?'], ['PELO AMOR DE DEUS, preciso muito', 'pena não preenche vaga']].map(([m, p], i) => {
        const yy = 166 + i * 67;
        return (
          <g key={m}>
            <Balao x={548} y={yy} w={i === 0 ? 62 : i === 1 ? 126 : 186} de="ruim" t={14}>{m}</Balao>
            {i < 2 && <Errado x={i ? 692 : 628} y={yy + 12} t={15} />}
            <Txt x={548} y={yy + (i === 2 ? 74 : 56)} t={13.5} cor={COR.cinza}>{p}</Txt>
          </g>
        );
      })}
      {new Pilha(546, 385, 200).itens(['Áudio de dois minutos', 'Cinco mensagens seguidas'], { marca: 'errado', t: 14, vao: 1, e: 17 }).els}

      <PostIt x={530} y={454} w={228} h={250} giro={0.8} cor={COR.azulClaro} prende="ima" corIma={COR.azul}>
        <Txt x={16} y={38} t={17.5} p={800}>As regras do envio</Txt>
        {new Pilha(16, 50, 200).itens(['Segunda a sexta, das 9h às 17h', 'Até 4 linhas por mensagem', 'Nome da pessoa e nome da vaga', 'Foto de perfil com seu rosto', 'Depois do dia 7, siga em frente'], { marca: 'certo', t: 14.2, vao: 6, e: 17 }).els}
      </PostIt>

      <Relogio x={536} y={718} e={0.6} />
      <Txt x={600} y={738} t={15.5} p={800} w={150} e={18}>Perdeu a ligação do RH?</Txt>
      <Balao x={530} y={774} w={222} t={14}>{'“Oi! Vi sua ligação agora. Posso retornar [[às 12h10]]? [[Rafael]], vaga de [[entregador]].”'}</Balao>

      {/* e-mail */}
      <Papel x={36} y={fim + 6} w={474} h={1070 - fim} giro={-0.3}>
        <path d={`M0 0H474V30H0Z`} fill="#E2E8F0" />
        {[COR.vermelho, COR.ambar, COR.verde].map((c, i) => <circle key={c} cx={16 + i * 16} cy={15} r={4.6} fill={c} />)}
        <Txt x={74} y={20} t={14} p={700}>E-mail para mandar o currículo</Txt>
        <Txt x={16} y={51} t={14.5} max={446}>{'**Assunto:** [[Entregador]] | [[Rafael Dias]] | [[moto própria, Penha]]'}</Txt>
        <path d="M14 61H460" stroke={COR.neblina} strokeWidth="1.4" />
        <Txt x={16} y={80} w={446} t={14.2} e={17.4}>{'“Bom dia! Escrevo pela vaga de [[entregador]] publicada no [[InfoJobs]]. Trabalhei [[um ano]] com entregas: [[35 por dia]], rota montada por mim e troco conferido. Moro na [[Penha]] e posso trabalhar [[de segunda a sábado]]. O currículo vai em anexo e meu WhatsApp é [[(11) 90000-0000]]. Obrigado, [[Rafael Dias]].”'}</Txt>
        <Fita x={400} y={-8} giro={3} />
        <Etiqueta x={16} y={1070 - fim - 38} t={13} cor={COR.azul} fundo="#EFF6FF">anexo: Rafael-Dias-Entregador.pdf</Etiqueta>
        <Errado x={270} y={1070 - fim - 34} t={12} />
        <Txt x={288} y={1070 - fim - 22} t={13.5} max={172} cor={COR.vermelho}>e-mail vazio só com o anexo</Txt>
      </Papel>

      <Caixa x={530} y={fim + 20} w={228} h={1056 - fim} tipo="dupla" cor={COR.verde} fundo="#fff" />
      <Txt x={546} y={fim + 46} t={16.5} p={800} cor={COR.verdeTexto} max={198}>Depois da entrevista</Txt>
      <Txt x={546} y={fim + 67} w={200} t={14.2} e={17.4}>{'No mesmo dia: “[[Renata]], obrigado pela conversa. Gostei de saber da [[rota nova]]. Posso começar [[na segunda]].”'}</Txt>
      {new Pilha(546, fim + 148, 200).itens(['Anote o que perguntaram', 'Marque o dia de cobrar'], { marca: 'caixa', t: 14.2, vao: 7, e: 17 }).els}
    </>
  );
}
