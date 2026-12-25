/* Ícones de traço, 24 x 24, na cor do texto. */
const TRACOS = {
  raio: 'M13 2 5 13.5h6L10 22l9-12.5h-6.5L13 2Z',
  aparelhos: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h11A1.5 1.5 0 0 1 17 6.5V9M3 6.5V15h9M1.5 18.5H12M15.5 9h5A1.5 1.5 0 0 1 22 10.5v9a1.5 1.5 0 0 1-1.5 1.5h-5a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 15.5 9ZM17.5 18.5h1',
  escudo: 'M12 2.5 4.5 5.5V11c0 5 3.2 8.7 7.5 10.5 4.3-1.8 7.5-5.5 7.5-10.5V5.5L12 2.5ZM8.5 11.8l2.5 2.5 4.6-5',
  cadeado: 'M6 10.5h12v10H6zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5M12 14.5v2.5',
  certo: 'M4.5 12.5l5 5 10-11',
  errado: 'M6 6l12 12M18 6 6 18',
  mais: 'M12 5v14M5 12h14',
  menos: 'M5 12h14',
  troca: 'M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4',
  volta: 'M4 9h10a5.5 5.5 0 0 1 0 11H8M4 9l4.5-4.5M4 9l4.5 4.5',
};

export function Icone({ nome, className = 'size-5', peso = 2 }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={peso} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRACOS[nome]} />
    </svg>
  );
}

export const Pix = ({ className = 'size-5' }) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
    <path d="M12 1.8c.7 0 1.3.3 1.8.7l3.9 3.9h-1.3c-.8 0-1.6.3-2.2.9l-2 2a.3.3 0 0 1-.4 0l-2-2c-.6-.6-1.4-.9-2.2-.9H6.3l3.9-3.9c.5-.4 1.1-.7 1.8-.7ZM4.9 7.8h2.7c.5 0 .9.2 1.2.5l2 2c.7.7 1.7.7 2.4 0l2-2c.3-.3.7-.5 1.2-.5h2.7l2.4 2.4c1 1 1 2.6 0 3.6l-2.4 2.4h-2.7c-.5 0-.9-.2-1.2-.5l-2-2a1.7 1.7 0 0 0-2.4 0l-2 2c-.3.3-.7.5-1.2.5H4.9l-2.4-2.4c-1-1-1-2.6 0-3.6l2.4-2.4ZM6.3 17.6h1.3c.8 0 1.6-.3 2.2-.9l2-2a.3.3 0 0 1 .4 0l2 2c.6.6 1.4.9 2.2.9h1.3l-3.9 3.9c-1 1-2.6 1-3.6 0l-3.9-3.9Z" />
  </svg>
);

export const Cartao = ({ className = 'size-5' }) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="2.5" />
    <path d="M2 9.8h20" strokeWidth="3" />
    <path d="M5.5 15.2h4" strokeLinecap="round" />
  </svg>
);

export const Boleto = ({ className = 'size-5' }) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden="true">
    <path d="M2 5h2v14H2zM5.5 5h1v14h-1zM8 5h2.5v14H8zM12 5h1v14h-1zM14.5 5h2v14h-2zM18 5h1v14h-1zM20.5 5H22v14h-1.5z" />
  </svg>
);

/* Crachá com o visto: a marca da página. */
export const Cracha = ({ className = 'h-9' }) => (
  <svg viewBox="0 0 30 37" className={`w-auto shrink-0 ${className}`} aria-hidden="true">
    <path d="M10.5 0h9l-1.5 9h-6z" fill="#0B8F64" />
    <rect x="1" y="6" width="28" height="30" rx="6.5" fill="#10B981" />
    <rect x="10.5" y="9.5" width="9" height="3.2" rx="1.6" fill="#090D16" />
    <path d="M8.5 23.5l4.8 4.8 8.8-10.3" fill="none" stroke="#090D16" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
