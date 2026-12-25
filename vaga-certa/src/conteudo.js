/* Textos da página. Cada bloco cabe em uma ou duas linhas no celular. */

export const MARCA = {
  nome: 'Vaga Certa',
  etiqueta: 'Emprego Certo • Janeiro 2027',
  assinatura: 'Emprego Certo • Janela de Contratações Janeiro 2027',
};

export const CTA = 'Garantir minha vaga';

export const MENU = [
  { id: 'por-que-voce-perde', rotulo: 'Por que você perde' },
  { id: 'por-dentro', rotulo: 'Por dentro' },
  { id: 'planos', rotulo: 'Planos' },
  { id: 'garantia', rotulo: 'Garantia' },
];

export const HERO = {
  chamada: 'PARE DE PERDER VAGA POR DETALHE INVISÍVEL',
  titulo: 'Por que você perde a entrevista\u00a0— e como virar o jogo em janeiro.',
  sub: 'Currículos prontos no Canva, respostas exatas de RH e plano de ataque em um só lugar.',
  secundario: 'Descobrir onde eu travo',
  confianca: ['Acesso imediato', 'Celular e PC', '7 dias de garantia'],
};

/* ---------------------------------------------------------------- planos */

export const PLANOS = {
  basica: {
    nome: 'Entrevista Básica',
    curto: 'Básica',
    frase: 'Currículo e respostas em dia.',
    botao: 'Quero a Básica',
  },
  premium: {
    nome: 'Entrevista Premium',
    curto: 'Premium',
    frase: 'Para agir já em janeiro.',
    botao: 'Quero a Premium',
  },
};

export const ITENS = [
  { id: 'modelos', curto: '5 modelos Canva', nome: '5 modelos de currículo no Canva', planos: ['basica', 'premium'] },
  { id: 'respostas', curto: '15 respostas', nome: '15 respostas para o RH', planos: ['basica', 'premium'] },
  { id: 'checklist', curto: 'Checklist', nome: 'Checklist da entrevista', planos: ['basica', 'premium'] },
  { id: 'acesso', curto: 'PDF e Canva', nome: 'Acesso imediato em PDF e Canva', planos: ['basica', 'premium'] },
  { id: 'scripts', curto: 'Scripts para o RH', nome: 'Scripts de WhatsApp e e\u2060-\u2060mail para o RH', planos: ['premium'] },
  { id: 'palavras', curto: 'Palavras-chave', nome: 'Palavras-chave por área', detalhe: 'Loja, entregas, administrativo e 1º emprego', planos: ['premium'] },
  { id: 'ataque', curto: 'Plano de 72 horas', nome: 'Plano de ataque de 72 horas', detalhe: 'Com mapa de canais e estratégia no bairro', planos: ['premium'] },
  { id: 'salario', curto: 'Falas de salário', nome: 'Falas de salário e negociação', planos: ['premium'] },
  { id: 'noventa', curto: 'Bônus de 90 dias', nome: 'Bônus: Primeiros 90 Dias e Efetivação', planos: ['premium'] },
];

export const OFERTA = {
  titulo: 'Dois jeitos de chegar pronto em janeiro',
  sub: 'Escolha um, pague e abra na hora.',
  condicao: 'pagamento único',
  tabela: 'O que vem em cada plano',
  paraVoce: 'para o seu caso',
  curto: 'Qual plano é o seu?',
  garantia: '7 dias para pedir seu dinheiro de volta.',
};

export const PEDIDO = {
  titulo: 'Seu pedido',
  adicional: 'Scripts de WhatsApp para RH',
  adicionalTexto: 'Mensagens prontas para os dias 1, 3 e 7.',
  adicionar: 'Quero incluir',
  jaVem: 'Já vem na Premium.',
  semPreco: 'valor no pagamento',
  total: 'Total',
  botao: 'Ir para o pagamento',
  seguro: 'Pagamento em ambiente seguro',
  previa: 'Prévia: cole o link de pagamento em src/config.js para ativar este botão.',
};

/* ----------------------------------------------- por que você sempre perde */

export const CAUSAS = [
  {
    id: 'curriculo',
    titulo: ['Currículo', 'invisível'],
    problema: 'Não aparece na busca',
    legenda: 'O RH procura e não te acha.',
    conserto: 'Uma coluna, com as palavras da vaga.',
    modulo: '5 modelos no Canva',
  },
  {
    id: 'resposta',
    titulo: ['Resposta', 'genérica'],
    problema: '14 iguais só hoje',
    legenda: 'Frase decorada não convence.',
    conserto: 'Defeito real, já em conserto.',
    modulo: '15 respostas prontas',
  },
  {
    id: 'abordagem',
    titulo: ['Falta de', 'abordagem direta'],
    problema: 'Nunca enviada',
    legenda: 'Você esperou. Outro chamou.',
    conserto: 'Mensagem curta, no dia certo.',
    modulo: 'Scripts para o RH',
  },
  {
    id: 'pressao',
    titulo: ['Sem preparo', 'pra pressão'],
    problema: '9 segundos mudo',
    legenda: 'A pergunta vem e a cabeça apaga.',
    conserto: 'Treino em voz alta, passo a passo.',
    modulo: 'Checklist da entrevista',
  },
];

/* ---------------------------------------------- diagnóstico em 3 toques */

export const PASSOS = [
  {
    id: 'trava',
    campo: 'Onde trava',
    pergunta: 'O que mais acontece com você?',
    opcoes: [
      { id: 'chamam', rotulo: 'Não me chamam' },
      { id: 'travo', rotulo: 'Travo nas perguntas' },
      { id: 'semexp', rotulo: 'Sem experiência' },
    ],
  },
  {
    id: 'area',
    campo: 'Vaga que quer',
    pergunta: 'Que vaga você quer?',
    opcoes: [
      { id: 'varejo', rotulo: 'Loja e atendimento' },
      { id: 'operacao', rotulo: 'Entregas e operação' },
      { id: 'adm', rotulo: 'Administrativo' },
      { id: 'primeiro', rotulo: 'Primeiro emprego' },
    ],
  },
  {
    id: 'prazo',
    campo: 'Para quando',
    pergunta: 'Para quando você precisa?',
    opcoes: [
      { id: 'janeiro', rotulo: 'Já em janeiro' },
      { id: 'semanas', rotulo: 'Até março' },
      { id: 'calma', rotulo: 'Estou me preparando' },
    ],
  },
];

const TRAVAS = {
  chamam: {
    achado: 'Seu currículo cai antes de alguém ler.',
    causas: ['curriculo', 'abordagem'],
    modulos: ['modelos', 'palavras', 'scripts'],
  },
  travo: {
    achado: 'Você sabe o trabalho. Falta a frase na hora.',
    causas: ['resposta', 'pressao'],
    modulos: ['respostas', 'checklist'],
  },
  semexp: {
    achado: 'Você tem experiência. Só não está no papel.',
    causas: ['curriculo', 'resposta'],
    modulos: ['modelos', 'respostas', 'palavras'],
  },
};

const MODELO_DA_AREA = {
  varejo: 'Modelo Varejo',
  operacao: 'Modelo Entregas',
  adm: 'Modelo Administrativo',
  primeiro: 'Modelo Primeiro Emprego',
};

const COMECE = {
  chamam: (area) => `Comece pelo ${MODELO_DA_AREA[area]}.`,
  travo: () => 'Comece pela resposta do maior defeito.',
  semexp: (area) => `Comece pelo ${MODELO_DA_AREA[area]}.`,
};

/* Recomenda a Básica quando ela basta: quem confia no conselho compra. */
function escolherPlano(trava, prazo) {
  if (prazo === 'janeiro') return ['premium', 'O plano de 72 horas organiza seus próximos três dias.'];
  if (prazo === 'calma') return ['basica', 'Com tempo para treinar, a Básica já resolve.'];
  if (trava === 'travo') return ['basica', 'Para destravar nas perguntas, a Básica já resolve.'];
  if (trava === 'chamam') return ['premium', 'Só a Premium traz as palavras da área e a mensagem para o RH.'];
  return ['premium', 'Só a Premium traz as palavras certas para quem está começando.'];
}

export const causasDaTrava = (trava) => TRAVAS[trava]?.causas ?? [];

export function diagnosticar({ trava, area, prazo }) {
  if (!trava || !area || !prazo) return null;
  const [plano, motivo] = escolherPlano(trava, prazo);
  const modulos = [...TRAVAS[trava].modulos, ...(prazo === 'janeiro' ? ['ataque'] : [])].filter((id) =>
    ITENS.find((item) => item.id === id).planos.includes(plano),
  );
  return { plano, motivo, modulos, achado: TRAVAS[trava].achado, comece: COMECE[trava](area) };
}

/* ------------------------------------------------------- antes e depois */

export const ESTUDIO = {
  titulo: 'O mesmo candidato, dois currículos.',
  sub: 'A experiência é igual. Muda o que o filtro consegue ler.',
  medidor: 'Leitura do filtro',
  nota: 'Simulação ilustrativa. Cada empresa usa um filtro diferente.',
};

export const CURRICULOS = {
  antes: {
    rotulo: 'Currículo que cai no filtro',
    nota: 22,
    veredito: 'Descartado',
    pontos: [
      'O cargo da vaga sumiu',
      'Foto, RG e CPF no topo',
      'Duas colunas embaralhadas',
      'Nenhum número',
    ],
  },
  depois: {
    rotulo: 'Modelo Vaga Certa aprovado',
    nota: 94,
    veredito: 'Pronto para passar',
    pontos: [
      'Cargo da vaga no título',
      'Contato em uma linha',
      'Uma coluna só',
      'Número em cada emprego',
    ],
  },
};

/* ---------------------------------------------- laboratório de perguntas */

export const LABORATORIO = {
  titulo: 'O que o RH realmente ouve',
  sub: 'Toque em uma resposta e leia a anotação que você nunca vê.',
  ruim: 'O que 90% fala (elimina)',
  boa: 'O que você vai falar (segura a vaga)',
  fecho: 'O material traz 15 perguntas resolvidas assim.',
};

export const PERGUNTAS = [
  {
    id: 'defeito',
    aba: 'Maior defeito',
    pergunta: ['Qual seu', 'maior defeito?'],
    ruim: { fala: 'Sou perfeccionista demais.', anotacao: ['decorou da internet', 'não respondeu'], interesse: 18 },
    boa: { fala: 'Eu demorava para pedir ajuda. Hoje, se travo, pergunto.', anotacao: ['se conhece', 'já está corrigindo!'], interesse: 88 },
  },
  {
    id: 'saida',
    aba: 'Último emprego',
    pergunta: ['Por que saiu do', 'último emprego?'],
    ruim: { fala: 'Meu chefe era muito difícil.', anotacao: ['vai falar assim', 'da gente também?'], interesse: 12 },
    boa: { fala: 'Aprendi muito lá. Agora quero estoque, e é o que a vaga pede.', anotacao: ['saiu sem mágoa', 'leu a vaga!'], interesse: 91 },
  },
  {
    id: 'experiencia',
    aba: 'Sem experiência',
    pergunta: ['Sem experiência,', 'como vai dar conta?'],
    ruim: { fala: 'Aprendo rápido, só preciso de uma chance.', anotacao: ['pediu favor', 'cadê a prova?'], interesse: 24 },
    boa: { fala: 'Cuidei um ano das entregas do meu tio: rota, horário e troco.', anotacao: ['tem prova real', 'dá para treinar!'], interesse: 84 },
  },
  {
    id: 'salario',
    aba: 'Salário',
    pergunta: ['Qual sua', 'pretensão salarial?'],
    ruim: { fala: 'O que vocês puderem pagar.', anotacao: ['não pesquisou', 'aceita qualquer coisa?'], interesse: 28 },
    boa: { fala: 'Pesquisei a faixa aqui na região. Com os benefícios, eu fecho.', anotacao: ['fez a lição', 'sabe quanto vale!'], interesse: 86 },
  },
];

/* ----------------------------------------------- o produto por dentro */

export const VITRINE = {
  titulo: 'O produto perfeito por dentro',
  sub: 'Seis ferramentas. Você abre, preenche e usa hoje.',
  ambos: 'Nos dois planos',
  premium: 'Só na Premium',
};

export const PECAS = [
  { id: 'modelos', titulo: '5 modelos no Canva', legenda: 'Troque os dados e baixe em PDF.', plano: 'ambos', largo: true, fundo: 'bg-[#26354e] text-white' },
  { id: 'respostas', titulo: '15 respostas para o RH', legenda: 'Frase e explicação.', plano: 'ambos', fundo: 'bg-verde text-obsidiana' },
  { id: 'scripts', titulo: 'Scripts para o recrutador', legenda: 'WhatsApp e e-mail.', plano: 'premium', fundo: 'bg-[#E3E9F0] text-marinho' },
  { id: 'bairro', titulo: 'Estratégia no bairro', legenda: 'Rota e hora certas.', plano: 'premium', fundo: 'bg-[#22304a] text-white' },
  { id: 'noventa', titulo: 'Bônus: primeiros 90 dias', legenda: 'Do teste à efetivação.', plano: 'premium', fundo: 'bg-gelo text-marinho' },
  { id: 'mapa', titulo: 'Mapa de canais e temporários', legenda: 'Onde a vaga aparece e como virar efetivo.', plano: 'premium', largo: true, fundo: 'bg-marinho text-white ring-1 ring-inset ring-risca' },
];

/* --------------------------------------------------------- perfis e dúvidas */

export const PROVA = {
  titulo: 'Você se reconhece em algum deles?',
  aviso: 'Perfis ilustrativos, com situações comuns de quem procura vaga.',
  tituloReais: 'Quem já usou',
  duvidas: 'Dúvidas de quem está quase lá',
};

export const PERFIS = [
  { id: 'camila', nome: 'Camila, 23', area: 'Loja e atendimento', trava: '40 currículos, nenhum retorno.', usa: 'Modelo Varejo' },
  { id: 'rafael', nome: 'Rafael, 31', area: 'Entregas e operação', trava: 'Trava ao explicar a última saída.', usa: 'Resposta nº 3' },
  { id: 'bia', nome: 'Bia, 18', area: 'Primeiro emprego', trava: 'Nunca assinou carteira.', usa: 'Modelo Primeiro Emprego' },
  { id: 'sandra', nome: 'Sandra, 46', area: 'Administrativo', trava: 'Três anos fora do mercado.', usa: 'Modelo Recolocação' },
];

export const DUVIDAS = [
  { p: 'Nunca trabalhei. Serve para mim?', r: 'Serve. Um dos modelos foi feito só para o primeiro emprego.' },
  { p: 'Dá para fazer tudo pelo celular?', r: 'Dá. Você edita no app do Canva e baixa em PDF ali mesmo.' },
  { p: 'Quando eu recebo?', r: 'Pix e cartão: assim que aprovar. Boleto: em até 3 dias úteis.' },
  { p: 'E se eu não gostar?', r: 'Peça o reembolso em até 7 dias e receba 100% do valor.' },
  { p: 'Isso garante o emprego?', r: 'Ninguém pode garantir. Você chega pronto; quem decide é a empresa.' },
  { p: 'Qual plano eu escolho?', r: 'Só currículo e respostas: Básica. Falar com o RH já em janeiro: Premium.' },
];

export const GARANTIA = {
  titulo: 'Garantia Incondicional de 7 Dias',
  texto: ['Abra tudo, edite um modelo, treine uma resposta.', 'Não serviu? Peça em até 7 dias e devolvemos 100%.'],
  dias: { 1: 'Abra', 3: 'Edite', 5: 'Treine', 7: 'Decida' },
};

/* ---------------------------------------------------------------- rodapé */

export const AVISO = [
  'O Vaga Certa é material de preparação e não promete emprego.',
  'O resultado depende do seu esforço, da vaga, da empresa e do mercado.',
];

export const RODAPE = {
  seguro: 'Ambiente Seguro • Criptografia SSL',
  marcas: 'Canva e WhatsApp são marcas de seus donos, sem vínculo com o Vaga Certa.',
  imagens: 'Imagens e nomes ilustrativos.',
};

export const LEGAL = {
  suporte: {
    link: 'Suporte',
    titulo: 'Suporte',
    linhas: ['Fale com a gente sobre acesso, pagamento ou reembolso.', 'Se preferir, responda ao e-mail de confirmação da sua compra.'],
  },
  termos: {
    link: 'Termos',
    titulo: 'Termos de uso',
    linhas: [
      'Você compra material digital de preparação: modelos, textos e guias.',
      'O uso é pessoal. Não revenda nem distribua os arquivos.',
      'O material não é agência de emprego e não promete contratação.',
      'Preço e forma de pagamento aparecem antes de você concluir a compra.',
    ],
  },
  privacidade: {
    link: 'Privacidade',
    titulo: 'Privacidade',
    linhas: [
      'O plano escolhido e o diagnóstico ficam só no seu aparelho.',
      'Dados de pagamento vão direto para a plataforma de pagamento.',
      'Usamos seu e-mail para entregar o acesso e dar suporte.',
      'Você pode pedir a exclusão dos seus dados pelo suporte (LGPD).',
    ],
    pixel: 'Usamos o pixel da Meta para medir os anúncios.',
  },
  reembolso: {
    link: 'Reembolso',
    titulo: 'Reembolso',
    linhas: [
      'Você tem 7 dias corridos, a partir da compra, para desistir.',
      'Basta pedir. Não precisa explicar o motivo.',
      'Devolvemos 100% do valor, pelo mesmo meio de pagamento.',
      'É seu direito: artigo 49 do Código de Defesa do Consumidor.',
    ],
  },
};
