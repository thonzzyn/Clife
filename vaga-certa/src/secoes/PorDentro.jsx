import { PECAS, VITRINE } from '../conteudo.js';
import { ARTE_DO_BENTO } from '../mockups/Bento.jsx';

/* A mesma grade nos dois tamanhos: 4 colunas no computador, 2 no celular. */
export function PorDentro() {
  return (
    <section id="por-dentro" className="bg-obsidiana text-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 pb-16 sm:px-6 lg:pt-24 lg:pb-28 xl:px-10">
        <h2 className="text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">{VITRINE.titulo}</h2>
        <p className="mt-3 text-[1.14rem] leading-snug text-[#CBD5E3]">{VITRINE.sub}</p>
        <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-10 lg:grid-cols-4">
          {PECAS.map(({ id, titulo, legenda, plano, largo, fundo }) => {
            const Desenho = ARTE_DO_BENTO[id];
            return (
              <li key={id} className={`relative overflow-hidden rounded-2xl sm:rounded-3xl ${fundo} ${largo ? 'col-span-2 aspect-[612/470] lg:aspect-auto' : 'aspect-[298/470]'}`}>
                <Desenho />
                <div className="absolute inset-x-0 top-0 p-[3.6vw] sm:p-6">
                  <h3 className={`leading-[1.06] font-extrabold tracking-[-.01em] text-balance lg:text-[1.62rem] ${largo ? 'text-[clamp(1.25rem,5.6vw,2.4rem)]' : 'text-[clamp(1.08rem,4.75vw,2.2rem)]'}`}>{titulo}</h3>
                  <p className={`mt-1.5 text-[clamp(.88rem,3.7vw,1.4rem)] leading-[1.2] font-medium lg:text-[1.05rem] ${id === 'respostas' ? '' : 'opacity-85'}`}>{legenda}</p>
                </div>
                <span className={`absolute bottom-[2.6vw] left-[2.6vw] rounded-md px-2 py-1 text-[clamp(.72rem,3.1vw,1.1rem)] leading-tight font-bold sm:bottom-5 sm:left-5 sm:px-2.5 sm:py-1.5 lg:text-[.92rem] bg-obsidiana ${plano === 'ambos' ? 'text-white' : 'text-menta'}`}>
                  {VITRINE[plano]}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
