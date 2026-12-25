import { PRECOS } from '../config.js';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const temPreco = (chave) => typeof PRECOS[chave] === 'number';

export const emReais = (valor) => (typeof valor === 'number' ? moeda.format(valor) : valor);

export const precoDo = (plano) => emReais(PRECOS[plano]);

/* Preço do cartão: acompanha a largura do cartão, com número ou com o texto provisório. */
export function PrecoGrande({ plano, className = '' }) {
  const valor = PRECOS[plano];
  if (typeof valor !== 'number') {
    return <span className={`block text-[clamp(.8rem,9.4cqi,1.9rem)] leading-none font-extrabold whitespace-nowrap ${className}`}>{valor}</span>;
  }
  const [inteiro, centavos] = valor.toFixed(2).split('.');
  return (
    <span className={`flex items-start text-[clamp(2.4rem,27cqi,4rem)] leading-[.86] font-extrabold ${className}`}>
      <span className="mr-[.12em] text-[.4em] leading-none">R$</span>
      <span className="tracking-tight">{inteiro}</span>
      <span className="text-[.4em] leading-none">,{centavos}</span>
    </span>
  );
}
