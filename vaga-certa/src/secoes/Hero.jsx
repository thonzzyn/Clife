import { Botao } from '../componentes/Botao.jsx';
import { Icone } from '../componentes/Icones.jsx';
import { CTA, HERO } from '../conteudo.js';
import { Calendario, Livreto, Notebook, TelefoneEditor } from '../mockups/Cena.jsx';

const ICONES = ['raio', 'aparelhos', 'escudo'];

export function Hero() {
  return (
    <section id="topo" className="abertura relative overflow-hidden bg-obsidiana text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_74%_30%,#1d2c44_0%,#0f1726_55%,#090d16_100%)]" />
      {/* tampo da mesa */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[calc(63vw+4.5rem)] border-t border-[#33435c] bg-[linear-gradient(#1f2c40,#141d2c)] sm:h-[calc(30vw+4.5rem)] lg:h-44" />

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] px-4 pt-19 sm:px-6 sm:pt-22 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-6 lg:pt-10 xl:px-10">
        <div className="lg:flex lg:flex-col lg:justify-center lg:pt-4 lg:pb-52">
          <p className="text-[clamp(.8rem,3.6vw,.95rem)] font-bold tracking-[.045em] text-menta">{HERO.chamada}</p>
          <h1 className="mt-3 text-[clamp(2.05rem,9.2vw,3rem)] leading-[1.02] font-extrabold tracking-[-.018em] lg:mt-3.5 lg:text-[clamp(2.5rem,3.78vw,3.4rem)]">{HERO.titulo}</h1>
          <p className="mt-3.5 max-w-[34rem] text-[clamp(1.02rem,4.35vw,1.25rem)] leading-snug text-[#CBD5E3] lg:mt-4">{HERO.sub}</p>
          <div className="mt-5 flex items-center justify-between gap-3 sm:justify-start sm:gap-6 lg:mt-6">
            <Botao href="#planos" tamanho="grande" className="max-sm:px-[4.6vw] max-sm:text-[clamp(1rem,4.4vw,1.18rem)]">{CTA}</Botao>
            <a href="#diagnostico" className="py-2 text-[clamp(.9rem,3.9vw,1.05rem)] leading-tight font-semibold text-balance underline decoration-menta decoration-2 underline-offset-[5px] hover:decoration-white sm:whitespace-nowrap sm:underline-offset-[6px]">{HERO.secundario}</a>
          </div>
        </div>

        <div className="relative -mx-4 mt-7 h-[121vw] sm:-mx-6 sm:h-[72vw] lg:mx-0 lg:mt-0 lg:-mr-[max(1.25rem,calc((100vw-1320px)/2-.5rem))] lg:h-full lg:min-h-[600px]">
          <div className="absolute top-0 left-0 w-full sm:left-[4%] sm:w-[88%] lg:top-auto lg:bottom-[8.6rem] lg:left-0 lg:w-[94%]"><Notebook /></div>
          <div className="absolute right-[2.5vw] bottom-[2vw] w-[41.5vw] sm:right-[5%] sm:bottom-0 sm:w-[27%] lg:right-[1%] lg:bottom-7 lg:w-[26.5%]"><TelefoneEditor /></div>
          <div className="absolute bottom-[8vw] left-[4vw] w-[31.5vw] -rotate-6 sm:bottom-[3%] sm:left-[7%] sm:w-[22%] lg:bottom-9 lg:left-[4%] lg:max-xl:left-[9%]"><Livreto /></div>
          <div className="absolute bottom-[8vw] left-[34.5vw] w-[22vw] sm:bottom-[5%] sm:left-[38%] sm:w-[20%] lg:bottom-10 lg:left-[33%]"><Calendario /></div>
        </div>

        <ul className="flex h-18 items-center justify-between pb-1 text-[clamp(.7rem,3.28vw,1rem)] leading-tight font-medium whitespace-nowrap sm:justify-start lg:absolute lg:bottom-0 lg:left-6 lg:h-44 xl:left-10">
          {HERO.confianca.map((frase, i) => (
            <li key={frase} className="flex items-center gap-[1.1vw] not-first:border-l not-first:border-[#3b4c67] not-first:pl-[2.4vw] sm:gap-2.5 sm:pr-5 sm:not-first:pl-5 lg:max-xl:gap-1.5 lg:max-xl:pr-3 lg:max-xl:text-[.92rem] lg:max-xl:not-first:pl-3">
              <Icone nome={ICONES[i]} className="size-[1.3em] text-menta sm:size-7 lg:max-xl:size-6" />
              {frase}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
