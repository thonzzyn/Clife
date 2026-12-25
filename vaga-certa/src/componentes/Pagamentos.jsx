import { Boleto, Cartao, Pix } from './Icones.jsx';

export const Pagamentos = ({ className = '', selo = 'bg-[#EEF2F7] text-marinho' }) => (
  <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Formas de pagamento">
    {[[Pix, 'Pix', 'text-[#0f9d8a]'], [Cartao, 'Cartão', ''], [Boleto, 'Boleto', '']].map(([Desenho, nome, cor]) => (
      <li key={nome} className={`flex h-10 items-center gap-2 rounded-lg px-3 text-[.95rem] font-semibold ${selo}`}>
        <Desenho className={`size-5 ${cor}`} />{nome}
      </li>
    ))}
  </ul>
);
