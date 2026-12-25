/* ------------------------------------------------------------------
   TUDO O QUE VOCÊ EDITA ANTES DE ANUNCIAR ESTÁ NESTE ARQUIVO
------------------------------------------------------------------- */

/* PREÇOS
   Troque o texto entre aspas por um número, com ponto: 37.99
   A página mostra "R$ 37,99" sozinha e soma o total do pedido. */
export const PRECOS = {
  basica: '[PRECO_BASICO]',
  premium: '[PRECO_PREMIUM]',
  scriptsRH: '', // adicional da Básica. Vazio: aparece "valor no pagamento"
};

/* LINKS DE PAGAMENTO (Kiwify, Hotmart, Eduzz, Mercado Pago...)
   Enquanto estiverem vazios, o botão final avisa que é demonstração. */
export const CHECKOUT = {
  basica: '',
  'basica+scripts': '', // Básica já com os Scripts de WhatsApp para RH
  premium: '',
};

/* QUEM VENDE
   Aparece no rodapé e no suporte assim que for preenchido.
   Loja virtual no Brasil precisa mostrar estes dados (Decreto 7.962/2013). */
export const EMPRESA = {
  nome: '',
  documento: '', // CNPJ ou CPF
  endereco: '',
  email: '',
  whatsapp: '', // só números, com DDD
};

/* PIXEL DA META
   Cole o número do pixel. Ele carrega depois da página, sem travar a abertura. */
export const META_PIXEL_ID = '';

/* DEPOIMENTOS REAIS
   Vazio: a seção mostra perfis ilustrativos, com aviso.
   Preenchido: os perfis dão lugar aos depoimentos. Exemplo:
   { nome: 'Fulana S.', cargo: 'Operadora de caixa', cidade: 'Recife', texto: '...' } */
export const DEPOIMENTOS = [];

/* SELO DO PLANO PREMIUM */
export const SELO_PREMIUM = 'MAIS ESCOLHIDO • MAIOR CHANCE DE APROVAÇÃO';
