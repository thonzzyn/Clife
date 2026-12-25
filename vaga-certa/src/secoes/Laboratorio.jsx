import { useState } from 'react';
import { Botao } from '../componentes/Botao.jsx';
import { Icone } from '../componentes/Icones.jsx';
import { CTA, LABORATORIO, PERGUNTAS } from '../conteudo.js';
import { Entrevista } from '../mockups/Entrevista.jsx';

const TOM = {
  ruim: { icone: 'errado', bola: 'bg-carmim', texto: 'text-rubro', aceso: 'border-carmim bg-white shadow-[6px_7px_0_#f6c9c9]' },
  boa: { icone: 'certo', bola: 'bg-mata', texto: 'text-mata', aceso: 'border-verde bg-white shadow-[6px_7px_0_#a9e8cc]' },
};

export function Laboratorio() {
  const [aba, setAba] = useState(PERGUNTAS[0].id);
  const [lado, setLado] = useState('ruim');
  const atual = PERGUNTAS.find((p) => p.id === aba);

  const trocarAba = (id) => {
    setAba(id);
    setLado('ruim');
  };

  return (
    <section id="laboratorio" className="mx-auto max-w-[1320px] px-4 pt-16 pb-18 sm:px-6 lg:pt-24 lg:pb-28 xl:px-10">
      <h2 className="text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">{LABORATORIO.titulo}</h2>
      <p className="mt-3 text-[1.14rem] leading-snug text-grafite">{LABORATORIO.sub}</p>

      <fieldset className="mt-7 grid grid-cols-4 border-b-2 border-[#C9D3DF] lg:mt-9">
        <legend className="sr-only">Escolha a pergunta</legend>
        {PERGUNTAS.map((p) => (
          <label
            key={p.id}
            className="-mb-0.5 grid min-h-14 cursor-pointer place-items-center rounded-t-lg border-b-4 border-transparent px-1 text-center text-[clamp(.9rem,3.85vw,1.15rem)] leading-[1.12] font-bold text-grafite transition-colors hover:text-marinho has-checked:border-marinho has-checked:text-marinho has-focus-visible:outline-3 has-focus-visible:-outline-offset-2 has-focus-visible:outline-verde"
          >
            <input type="radio" name="pergunta" checked={aba === p.id} onChange={() => trocarAba(p.id)} className="sr-only" />
            {p.aba}
          </label>
        ))}
      </fieldset>

      <div className="mt-6 grid gap-6 lg:mt-9 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
        <Entrevista pergunta={atual.pergunta} resposta={atual[lado]} boa={lado === 'boa'} />

        <div>
          <fieldset className="grid gap-4 lg:gap-5">
            <legend className="sr-only">Escolha a resposta</legend>
            {['ruim', 'boa'].map((id) => {
              const { icone, bola, texto, aceso } = TOM[id];
              return (
                <label
                  key={id}
                  className={`block cursor-pointer rounded-2xl border-[3px] px-4.5 py-4 transition-[border-color,box-shadow,background-color] duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-verde sm:px-6 sm:py-5 ${id === lado ? aceso : 'border-[#C9D3DF] bg-[#EEF2F7] hover:border-nevoa'}`}
                >
                  <input type="radio" name="resposta" checked={id === lado} onChange={() => setLado(id)} className="sr-only" />
                  <span className={`flex items-center gap-2 text-[clamp(.95rem,4vw,1.05rem)] leading-tight font-bold ${texto}`}>
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full text-white ${bola}`}><Icone nome={icone} className="size-3.5" peso={4} /></span>
                    {LABORATORIO[id]}
                  </span>
                  <span className="mt-2.5 block text-[clamp(1.12rem,4.7vw,1.4rem)] leading-[1.25] font-semibold text-pretty">“{atual[id].fala}”</span>
                </label>
              );
            })}
          </fieldset>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-8">
            <Botao href="#planos" tamanho="grande" className="max-sm:w-full">{CTA}</Botao>
            <p className="text-[1rem] leading-snug text-grafite max-sm:w-full max-sm:text-center sm:max-w-[13rem]">{LABORATORIO.fecho}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
