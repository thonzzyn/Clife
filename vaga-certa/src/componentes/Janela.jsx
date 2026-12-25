import { useEffect, useRef } from 'react';
import { Icone } from './Icones.jsx';

/* Janela sobre a página, com o <dialog> do navegador: Esc fecha e o foco volta para onde estava. */
export function Janela({ aberta, aoFechar, titulo, className = '', children }) {
  const caixa = useRef(null);

  useEffect(() => {
    const d = caixa.current;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
    document.documentElement.classList.toggle('travada', aberta);
    return () => document.documentElement.classList.remove('travada');
  }, [aberta]);

  return (
    <dialog
      ref={caixa}
      onClose={aoFechar}
      onClick={(e) => e.target === caixa.current && aoFechar()}
      aria-labelledby={aberta ? 'titulo-janela' : undefined}
      className={`janela m-auto max-h-[94dvh] w-full overflow-y-auto overscroll-contain bg-white p-0 text-marinho backdrop:bg-obsidiana/75 max-sm:mb-0 max-sm:max-w-none max-sm:rounded-t-3xl sm:rounded-3xl ${className}`}
    >
      {aberta && (
        <>
          <div className="sticky top-0 z-2 flex items-center justify-between bg-inherit px-5 pt-4 pb-3 sm:px-7 sm:pt-6">
            <h2 id="titulo-janela" className="text-[1.5rem] leading-tight font-extrabold">{titulo}</h2>
            <button type="button" onClick={aoFechar} aria-label="Fechar" className="-mr-2 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-[#EEF2F7]"><Icone nome="errado" className="size-6" peso={2.6} /></button>
          </div>
          {children}
        </>
      )}
    </dialog>
  );
}
