import { CHECKOUT, META_PIXEL_ID, PRECOS } from './config.js';

const EVENTOS_META = ['PageView', 'ViewContent', 'AddToCart', 'InitiateCheckout'];

/* Avisa o pixel, o Google Tag Manager e quem mais escutar "vagacerta" na janela. */
export function rastrear(evento, dados = {}) {
  if (typeof window === 'undefined') return;
  const preco = PRECOS[dados.plano];
  const completo = typeof preco === 'number' ? { ...dados, value: preco, currency: 'BRL' } : dados;
  window.fbq?.(EVENTOS_META.includes(evento) ? 'track' : 'trackCustom', evento, completo);
  window.dataLayer?.push({ event: evento, ...completo });
  window.dispatchEvent(new CustomEvent('vagacerta', { detail: { evento, ...completo } }));
}

export function carregarPixel() {
  if (!META_PIXEL_ID || window.fbq) return;
  const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args));
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] });
  window.fbq = window._fbq = fbq;
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/pt_BR/fbevents.js';
  document.head.append(script);
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

export const linkDoPedido = (plano, comScripts) =>
  CHECKOUT[plano === 'basica' && comScripts ? 'basica+scripts' : plano];

/* Leva utm, fbclid, src e sck do anúncio até a plataforma de pagamento. */
export function comOrigemDoAnuncio(link) {
  const destino = new URL(link);
  for (const [chave, valor] of new URLSearchParams(window.location.search)) {
    if (/^(utm_|fbclid$|src$|sck$)/.test(chave)) destino.searchParams.set(chave, valor);
  }
  return destino.href;
}
