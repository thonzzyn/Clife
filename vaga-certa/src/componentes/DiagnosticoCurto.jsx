import { OFERTA, PASSOS, PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { Icone } from './Icones.jsx';

/* O mesmo diagnóstico, uma pergunta por vez, ao lado dos planos. */
export function DiagnosticoCurto({ className = '' }) {
  const { respostas, responder, refazer, diagnostico } = useOferta();
  const passo = PASSOS.findIndex((p) => !respostas[p.id]);

  return (
    <div className={`rounded-2xl border-2 border-[#C9D3DF] bg-gelo p-4 sm:p-5 ${className}`} aria-live="polite">
      {diagnostico ? (
        <>
          <p className="flex items-center gap-2 text-[1.12rem] leading-tight font-bold">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mata text-white"><Icone nome="certo" className="size-3.5" peso={4} /></span>
            Seu plano: {PLANOS[diagnostico.plano].nome}
          </p>
          <p className="mt-2 text-[1rem] leading-snug text-grafite">
            {diagnostico.motivo}{' '}
            <button type="button" onClick={refazer} className="cursor-pointer font-semibold whitespace-nowrap text-marinho underline underline-offset-4">Refazer</button>
          </p>
        </>
      ) : (
        <>
          <p className="flex items-baseline justify-between gap-3 text-[1rem] font-semibold text-grafite">
            {OFERTA.curto} <span className="whitespace-nowrap">{passo + 1} de 3</span>
          </p>
          <p className="mt-1 text-[1.2rem] leading-tight font-bold">{PASSOS[passo].pergunta}</p>
          <div className={`mt-3 grid gap-2 ${PASSOS[passo].opcoes.length === 4 ? 'grid-cols-2' : 'grid-cols-3'}`}>
            {PASSOS[passo].opcoes.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => responder(PASSOS[passo].id, o.id)}
                className="min-h-13 cursor-pointer rounded-lg border-2 border-[#B9C5D3] bg-white px-1 text-[clamp(.82rem,4vw,1rem)] lg:text-[clamp(.86rem,1.25vw,1rem)] leading-[1.15] font-semibold text-balance transition-colors hover:border-mata hover:bg-folha"
              >
                {o.rotulo}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
