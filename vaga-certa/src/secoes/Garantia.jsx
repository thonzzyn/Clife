import { Botao } from '../componentes/Botao.jsx';
import { GARANTIA, PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { Selo } from '../mockups/Selo.jsx';

export function Garantia() {
  const { plano, abrirCheckout } = useOferta();
  return (
    <section id="garantia" className="overflow-hidden bg-verde text-obsidiana">
      <div className="mx-auto grid max-w-[1320px] grid-cols-[34%_minmax(0,1fr)] items-center gap-x-4 px-4 py-14 sm:gap-x-10 sm:px-6 lg:grid-cols-[27%_minmax(0,1fr)] lg:gap-x-16 lg:py-20 xl:px-10">
        <div className="-rotate-6 lg:row-span-3"><Selo /></div>
        <h2 className="text-[clamp(1.72rem,7.6vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-.018em] text-balance">{GARANTIA.titulo}</h2>
        <div className="col-span-2 mt-6 grid gap-1.5 text-[clamp(1.08rem,4.5vw,1.35rem)] leading-snug font-medium lg:col-span-1 lg:mt-4">
          {GARANTIA.texto.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="col-span-2 mt-7 lg:col-span-1 lg:mt-8 lg:flex lg:items-center lg:gap-12">
          <ol className="relative grid flex-1 grid-cols-7" aria-label="Seus 7 dias">
            <span aria-hidden="true" className="absolute top-[1.05rem] right-[7.1%] left-[7.1%] h-1 bg-obsidiana" />
            {[1, 2, 3, 4, 5, 6, 7].map((dia) => (
              <li key={dia} className="relative text-center">
                <span className={`mx-auto grid size-9 place-items-center rounded-full border-[3px] border-obsidiana text-[1.05rem] font-extrabold ${GARANTIA.dias[dia] ? 'bg-obsidiana text-white' : 'bg-verde'}`}>{dia}</span>
                <span className="mt-1.5 block text-[clamp(.95rem,4vw,1.1rem)] font-bold">{GARANTIA.dias[dia]}</span>
              </li>
            ))}
          </ol>
          <Botao peso="escuro" tamanho="grande" onClick={() => abrirCheckout(plano, 'garantia')} className="mt-7 max-lg:w-full lg:mt-0">{PLANOS[plano].botao}</Botao>
        </div>
      </div>
    </section>
  );
}
