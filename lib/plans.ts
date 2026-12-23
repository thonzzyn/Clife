export type PlanId = 'gratis' | 'criador' | 'pro' | 'agencia';

export type Plan = {
  id: PlanId;
  nome: string;
  preco: number; // por mês, sempre terminando em ,99
  resumo: string;
  kitsPorMes: number;
  paginasNoAr: number; // Infinity = sem limite
  anuncios: number;
  roteiros: boolean;
  selo: boolean; // selo "Feito com Lança Já" na página
  exportarHtml: boolean;
  itens: string[];
};

export const PLANOS: Record<PlanId, Plan> = {
  gratis: {
    id: 'gratis',
    nome: 'Grátis',
    preco: 0,
    resumo: 'Pra testar com o seu produto de verdade.',
    kitsPorMes: 1,
    paginasNoAr: 1,
    anuncios: 2,
    roteiros: false,
    selo: true,
    exportarHtml: false,
    itens: [
      '1 lançamento por mês',
      'Oferta com preço, bônus e garantia',
      '1 página de vendas no ar, com o selo do Lança Já',
      '2 textos de anúncio',
    ],
  },
  criador: {
    id: 'criador',
    nome: 'Criador',
    preco: 29.99,
    resumo: 'Pra quem está colocando o primeiro produto na rua.',
    kitsPorMes: 5,
    paginasNoAr: 3,
    anuncios: 5,
    roteiros: false,
    selo: false,
    exportarHtml: false,
    itens: [
      '5 lançamentos por mês',
      '3 páginas no ar, sem o selo',
      '5 textos de anúncio por produto',
    ],
  },
  pro: {
    id: 'pro',
    nome: 'Pro',
    preco: 59.99,
    resumo: 'Pra quem testa várias ofertas e grava vídeo.',
    kitsPorMes: 20,
    paginasNoAr: 10,
    anuncios: 5,
    roteiros: true,
    selo: false,
    exportarHtml: true,
    itens: [
      '20 lançamentos por mês',
      '10 páginas no ar, sem o selo',
      '5 anúncios e 3 roteiros de vídeo curto por produto',
      'Baixar a página em HTML pra hospedar onde quiser',
    ],
  },
  agencia: {
    id: 'agencia',
    nome: 'Agência',
    preco: 129.99,
    resumo: 'Pra quem monta lançamento pros clientes.',
    kitsPorMes: 60,
    paginasNoAr: Number.POSITIVE_INFINITY,
    anuncios: 5,
    roteiros: true,
    selo: false,
    exportarHtml: true,
    itens: [
      '60 lançamentos por mês',
      'Páginas no ar sem limite',
      'Tudo do Pro',
    ],
  },
};

export const ORDEM_PLANOS: PlanId[] = ['gratis', 'criador', 'pro', 'agencia'];

export function isPlanId(v: unknown): v is PlanId {
  return typeof v === 'string' && v in PLANOS;
}

export function formatBRL(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/** Link de assinatura de cada plano pago. Vem das variáveis de ambiente. */
export function checkoutUrl(plano: PlanId): string | null {
  const map: Record<PlanId, string | undefined> = {
    gratis: undefined,
    criador: process.env.CHECKOUT_CRIADOR_URL,
    pro: process.env.CHECKOUT_PRO_URL,
    agencia: process.env.CHECKOUT_AGENCIA_URL,
  };
  const url = map[plano];
  return url && url.startsWith('https://') ? url : null;
}
