import { useState } from 'react';
import { Botao } from '../componentes/Botao.jsx';
import { Icone } from '../componentes/Icones.jsx';
import { CTA, CURRICULOS, ESTUDIO } from '../conteudo.js';
import { COR } from '../mockups/base.jsx';
import { Medidor, PapelAprovado, PapelReprovado } from '../mockups/Antes.jsx';

const PAPEL = { antes: PapelReprovado, depois: PapelAprovado };

export function AntesDepois() {
  const [lado, setLado] = useState('antes');
  const bom = lado === 'depois';
  const { nota, veredito, pontos } = CURRICULOS[lado];

  return (
    <section id="antes-e-depois" className="relative overflow-hidden bg-marinho text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_34%_52%,#26354e_0%,#111827_72%)]" />
      <div className="relative mx-auto max-w-[1320px] px-4 pt-16 pb-16 sm:px-6 lg:pt-24 lg:pb-24 xl:px-10">
        <h2 className="text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">{ESTUDIO.titulo}</h2>
        <p className="mt-3 text-[1.14rem] leading-snug text-[#CBD5E3]">{ESTUDIO.sub}</p>

        <div className="mt-8 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,1.95fr)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          {/* os dois papéis ficam sempre à vista; o escolhido vem para a frente */}
          <div className="relative -mx-2 aspect-[374/346] sm:mx-0 lg:aspect-auto lg:h-full lg:min-h-[560px]">
            {Object.keys(CURRICULOS).map((id) => {
              const Folha = PAPEL[id];
              const frente = id === lado;
              return (
                <button
                  key={id}
                  type="button"
                  tabIndex={-1}
                  aria-hidden={!frente}
                  onClick={() => setLado(id)}
                  className={`absolute top-0 w-[66%] cursor-pointer transition-[transform,filter] duration-300 lg:w-[56%] ${id === 'antes' ? 'left-0 origin-top-left -rotate-1' : 'right-0 origin-top-right rotate-1'} ${frente ? 'z-1' : 'translate-y-[7%] scale-[.84] brightness-[.52]'}`}
                >
                  <Folha aceso={frente} />
                </button>
              );
            })}
          </div>

          <div className="mt-6 lg:mt-0">
            <fieldset className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              <legend className="sr-only">Escolha o currículo</legend>
              {Object.entries(CURRICULOS).map(([id, { rotulo }]) => (
                <label
                  key={id}
                  className={`flex min-h-15 cursor-pointer items-center gap-2 rounded-xl border-2 px-2.5 text-[clamp(.84rem,3.85vw,1.1rem)] sm:gap-2.5 leading-[1.15] font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-menta lg:px-4 ${
                    id !== lado ? 'border-[#40506a] text-[#D5DDE8] hover:border-nevoa' : id === 'antes' ? 'border-carmim bg-white text-rubro' : 'border-menta bg-menta text-obsidiana'
                  }`}
                >
                  <input type="radio" name="curriculo" checked={id === lado} onChange={() => setLado(id)} className="sr-only" />
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-white ${id === 'antes' ? 'bg-carmim' : 'bg-mata'}`}>
                    <Icone nome={id === 'antes' ? 'errado' : 'certo'} className="size-4" peso={4} />
                  </span>
                  {rotulo}
                </label>
              ))}
            </fieldset>

            <div className="mt-6 grid grid-cols-[42%_1fr] items-center gap-x-5 lg:mt-8 lg:grid-cols-1 lg:gap-y-6" aria-live="polite">
              <div className="lg:mx-auto lg:w-[15.5rem]">
                <Medidor nota={nota} cor={bom ? COR.menta : COR.carmim} veredito={veredito} />
                <p className="mt-1.5 text-center text-[clamp(1rem,4.3vw,1.3rem)] leading-tight font-extrabold">
                  <span className="block text-[.95rem] leading-snug font-medium text-[#CBD5E3]">{ESTUDIO.medidor}</span>
                  {veredito}
                </p>
              </div>
              <ul className="grid gap-2.5 text-[clamp(.95rem,4vw,1.08rem)] leading-[1.22] font-medium lg:gap-3">
                {pontos.map((ponto) => (
                  <li key={ponto} className="flex items-start gap-2.5">
                    <Icone nome={bom ? 'certo' : 'errado'} className={`mt-px size-5 ${bom ? 'text-menta' : 'text-[#FF6B6B]'}`} peso={3.6} />
                    {ponto}
                  </li>
                ))}
              </ul>
            </div>

            <Botao href="#planos" tamanho="grande" className="mt-7 w-full lg:mt-8">{CTA}</Botao>
            <p className="mt-3 text-center text-[.9rem] text-nevoa">{ESTUDIO.nota}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
