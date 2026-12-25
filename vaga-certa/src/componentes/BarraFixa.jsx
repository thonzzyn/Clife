import { PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { Botao } from './Botao.jsx';
import { precoDo } from './Preco.jsx';
import { useNaTela } from './visivel.js';

/* Barra de compra do celular: aparece depois da abertura e some quando os planos estão na tela. */
export function BarraFixa() {
  const { plano, abrirCheckout, checkout, info } = useOferta();
  const noTopo = useNaTela('topo', true);
  const nosPlanos = useNaTela('cartoes');
  const visivel = !noTopo && !nosPlanos && !checkout && !info;
  const { nome, botao } = PLANOS[plano];
  return (
    <aside
      aria-label="Plano escolhido"
      inert={!visivel}
      className={`fixed inset-x-0 bottom-0 z-20 border-t border-risca bg-obsidiana px-4 pt-2.5 pb-[max(.65rem,env(safe-area-inset-bottom))] text-white transition-transform duration-250 lg:hidden ${visivel ? '' : 'translate-y-full'}`}
    >
      <div className="mx-auto flex max-w-[40rem] items-center justify-between gap-3">
        <p className="min-w-0 leading-tight">
          <span className="block truncate text-[.92rem] font-medium text-[#CBD5E3]">{nome}</span>
          <strong className="block text-[clamp(.95rem,4.1vw,1.2rem)] font-extrabold whitespace-nowrap">{precoDo(plano)}</strong>
        </p>
        <Botao onClick={() => abrirCheckout(plano, 'barra')} className="max-sm:px-4">{botao}</Botao>
      </div>
    </aside>
  );
}
