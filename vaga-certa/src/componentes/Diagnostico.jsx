import { ITENS, PASSOS, PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { Botao } from './Botao.jsx';
import { Icone } from './Icones.jsx';

const ORDEM = ['1º toque', '2º toque', '3º toque'];

/* As três perguntas ficam à vista: um toque em cada e o resultado aparece. */
export function Perguntas({ grupo, className = '' }) {
  const { respostas, responder } = useOferta();
  const proximo = PASSOS.findIndex((p) => !respostas[p.id]);
  return (
    <div className={className}>
      {PASSOS.map(({ id, pergunta, opcoes }, i) => (
        <fieldset key={id} className="min-w-0">
          <legend className="flex flex-wrap items-baseline gap-x-2.5 text-[1.2rem] leading-snug font-bold">
            <span className={`text-[.92rem] font-semibold ${i === proximo ? 'text-mata' : 'text-grafite'}`}>{ORDEM[i]}</span>
            {pergunta}
          </legend>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {opcoes.map((o) => (
              <label
                key={o.id}
                className={`flex min-h-13 cursor-pointer items-center justify-center rounded-lg border-2 border-[#B9C5D3] bg-white px-1 py-1.5 text-center text-[clamp(.84rem,4.1vw,1.02rem)] sm:px-2 leading-[1.15] font-semibold text-balance transition-colors ${opcoes.length === 4 ? 'col-span-3' : 'col-span-2'} hover:border-marinho has-checked:border-mata has-checked:bg-mata has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-verde`}
              >
                <input type="radio" name={`${grupo}-${id}`} checked={respostas[id] === o.id} onChange={() => responder(id, o.id)} className="sr-only" />
                {o.rotulo}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}

/* A ficha é preenchida à caneta conforme a pessoa responde. */
function Ficha() {
  const { respostas, diagnostico, abrirCheckout, refazer } = useOferta();
  return (
    <div className="relative rotate-[.6deg] rounded-[3px] bg-white px-6 pt-11 pb-7 shadow-[10px_12px_0_#cdd6e1] sm:px-9" aria-live="polite">
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-8 w-32 -translate-x-1/2 rounded-md bg-marinho">
        <span className="absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 rounded-full border-4 border-marinho bg-gelo" />
      </span>
      <h3 className="text-[1.35rem] leading-tight font-extrabold">Sua ficha</h3>
      <dl className="mt-2">
        {PASSOS.map(({ id, campo, opcoes }) => {
          const resposta = opcoes.find((o) => o.id === respostas[id])?.rotulo;
          return (
            <div key={id} className="flex h-12 items-end gap-3 border-b border-[#C3CEDB] pb-1">
              <dt className="shrink-0 text-[.95rem] text-grafite">{campo}</dt>
              <dd className="font-caneta text-[1.3rem] leading-none text-mata">
                {resposta && <span key={resposta} className="escrita">{resposta}</span>}
              </dd>
            </div>
          );
        })}
      </dl>

      {diagnostico ? (
        <div className="mt-6">
          <p className="text-[1.35rem] leading-tight font-bold">{diagnostico.achado}</p>
          <p className="mt-1.5 text-[1.05rem] text-grafite">{diagnostico.comece}</p>
          <ul className="mt-4 grid gap-1.5">
            {diagnostico.modulos.map((id) => (
              <li key={id} className="flex items-start gap-2.5 text-[1.05rem] font-medium">
                <Icone nome="certo" className="mt-0.5 size-5 text-verde" peso={3.4} />
                {ITENS.find((item) => item.id === id).nome}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-[#C3CEDB] pt-5">
            <p className="text-[1.05rem]">Plano indicado: <strong className="font-extrabold">{PLANOS[diagnostico.plano].nome}</strong></p>
            <p className="text-[.98rem] text-grafite">{diagnostico.motivo}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Botao onClick={() => abrirCheckout(diagnostico.plano, 'diagnostico')} className="max-sm:w-full">{PLANOS[diagnostico.plano].botao}</Botao>
              <button type="button" onClick={refazer} className="min-h-11 cursor-pointer font-semibold text-grafite underline underline-offset-4 hover:text-marinho">Refazer</button>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-[1.05rem] text-grafite">Toque nas três respostas e veja o que consertar primeiro.</p>
      )}
    </div>
  );
}

export function Diagnostico() {
  return (
    <div id="diagnostico" className="mx-auto max-w-[1320px] px-4 pt-14 pb-20 sm:px-6 lg:pt-20 lg:pb-28 xl:px-10">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h3 className="text-[clamp(1.6rem,5.6vw,2.2rem)] leading-[1.08] font-extrabold tracking-[-.01em]">Diagnóstico rápido (3 toques)</h3>
          <p className="mt-2 text-[1.12rem] text-grafite">Descubra qual parte do material resolve o seu caso.</p>
          <Perguntas grupo="diag" className="mt-8 grid gap-8" />
        </div>
        <div><Ficha /></div>
      </div>
    </div>
  );
}
