import { useEffect, useState } from 'react';
import { Diagnostico } from '../componentes/Diagnostico.jsx';
import { Icone } from '../componentes/Icones.jsx';
import { CAUSAS, causasDaTrava } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { ARTE_DA_CAUSA } from '../mockups/Causas.jsx';

const FUNDO = {
  curriculo: 'bg-marinho text-white',
  resposta: 'bg-[#CBD5E1] text-marinho',
  abordagem: 'bg-[#22304a] text-white',
  pressao: 'text-white',
};

function Quadro({ causa, ok, aoTocar }) {
  const Arte = ARTE_DA_CAUSA[causa.id];
  const fundo = causa.id === 'pressao' ? (ok ? 'bg-mata' : 'bg-[#DC2F2F]') : '';
  return (
    <li>
      <button
        type="button"
        aria-pressed={ok}
        onClick={aoTocar}
        className={`relative flex h-full w-full cursor-pointer flex-col text-left transition-colors duration-300 focus-visible:z-1 focus-visible:-outline-offset-6 focus-visible:outline-menta ${FUNDO[causa.id]} ${fundo}`}
      >
        <span className="block px-[4vw] pt-[5vw] lg:px-6 lg:pt-7">
          <strong className="block text-[clamp(1.02rem,5vw,2.2rem)] leading-[1.04] font-extrabold tracking-[-.01em] text-balance lg:text-[clamp(1.5rem,2vw,1.8rem)]"><span className="lg:block">{causa.titulo[0]}</span> <span className="lg:block">{causa.titulo[1]}</span></strong>
          <span className="mt-[2vw] block min-h-[2.6em] text-[clamp(.88rem,3.85vw,1.5rem)] leading-[1.28] text-pretty lg:mt-2 lg:min-h-0 lg:text-[1.06rem]">{ok ? causa.conserto : causa.legenda}</span>
        </span>
        <span className="relative mt-[1.5vw] block aspect-[320/286] w-full overflow-hidden lg:mt-6"><Arte ok={ok} /></span>
        <span
          className={`absolute bottom-[3vw] left-[2.5vw] flex max-w-[calc(100%-5vw)] items-center gap-[1.4vw] rounded-lg py-[1.7vw] pr-[2.4vw] pl-[1.6vw] text-[clamp(.72rem,3.25vw,1.3rem)] leading-tight font-bold whitespace-nowrap shadow-[3px_4px_0_rgba(0,0,0,.28)] lg:bottom-5 lg:left-5 lg:gap-2 lg:py-2.5 lg:pr-3.5 lg:pl-2.5 lg:text-[1rem] ${ok ? 'bg-menta text-obsidiana' : 'bg-white text-rubro'}`}
        >
          <span className={`grid size-[1.5em] shrink-0 place-items-center rounded-full text-white ${ok ? 'bg-mata' : 'bg-carmim'}`}>
            <Icone nome={ok ? 'certo' : 'errado'} className="size-[.9em]" peso={4} />
          </span>
          {ok ? causa.modulo : causa.problema}
        </span>
      </button>
    </li>
  );
}

export function PorQuePerde() {
  const { respostas } = useOferta();
  const [consertadas, setConsertadas] = useState([]);

  // Responder "Não me chamam" já mostra nos quadros o que será consertado.
  useEffect(() => setConsertadas(causasDaTrava(respostas.trava)), [respostas.trava]);

  const alternar = (id) => setConsertadas((lista) => (lista.includes(id) ? lista.filter((x) => x !== id) : [...lista, id]));

  return (
    <section id="por-que-voce-perde">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 pb-8 sm:px-6 lg:flex lg:items-end lg:justify-between lg:gap-10 lg:pt-24 lg:pb-10 xl:px-10">
        <h2 className="text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">Por que você sempre perde?</h2>
        <p className="mt-3 max-w-[27rem] text-[1.14rem] leading-snug text-balance text-grafite lg:mt-0 lg:pb-1">O RH vê e ninguém te conta. Toque em um para ver o conserto.</p>
      </div>
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {CAUSAS.map((causa) => (
          <Quadro key={causa.id} causa={causa} ok={consertadas.includes(causa.id)} aoTocar={() => alternar(causa.id)} />
        ))}
      </ul>
      <Diagnostico />
    </section>
  );
}
