import { DEPOIMENTOS } from '../config.js';
import { Icone } from '../componentes/Icones.jsx';
import { DUVIDAS, PERFIS, PROVA } from '../conteudo.js';
import { Arte } from '../mockups/base.jsx';
import { Retrato } from '../mockups/Retratos.jsx';

const FUNDO = { camila: '#A7F3D0', rafael: '#CBD5E1', bia: '#BFDBFE', sandra: '#FDE2E2' };

const Situacao = ({ bom, children }) => (
  <p className="flex items-start gap-[.45em] text-[clamp(.9rem,3.8vw,1.02rem)] leading-[1.22]">
    <span className={`mt-[.05em] grid size-[1.2em] shrink-0 place-items-center rounded-full text-white ${bom ? 'bg-mata' : 'bg-carmim'}`}><Icone nome={bom ? 'certo' : 'errado'} className="size-[.72em]" peso={4.5} /></span>
    {children}
  </p>
);

/* Crachá: retrato, nome, a trava e a peça do material que resolve. */
const Perfil = ({ id, nome, area, trava, usa }) => (
  <li className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_2px_#d3dce7]">
    <div className="relative" style={{ background: FUNDO[id] }}>
      <span aria-hidden="true" className="absolute top-2.5 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-marinho" />
      <Arte vb="0 0 260 176" titulo={`Ilustração de ${nome.split(',')[0]}.`}><g transform="translate(43 12) scale(.87)"><Retrato quem={id} fundo="none" /></g></Arte>
    </div>
    <div className="p-3.5 sm:p-5">
      <h3 className="text-[clamp(1.15rem,5vw,1.4rem)] leading-tight font-extrabold">{nome}</h3>
      <p className="text-[clamp(.88rem,3.7vw,1rem)] leading-tight text-grafite">{area}</p>
      <div className="mt-3 grid gap-2">
        <Situacao>{trava}</Situacao>
        <Situacao bom><strong className="font-bold">{usa}</strong></Situacao>
      </div>
    </div>
  </li>
);

const Depoimento = ({ nome, cargo, cidade, texto }) => (
  <li className="rounded-2xl bg-white p-4 shadow-[0_0_0_2px_#d3dce7] sm:p-6">
    <p className="text-[clamp(1rem,4.2vw,1.15rem)] leading-snug font-semibold">“{texto}”</p>
    <p className="mt-3 text-[.98rem] leading-tight text-grafite"><strong className="block font-bold text-marinho">{nome}</strong>{cargo}, {cidade}</p>
  </li>
);

export function ProvaDuvidas() {
  const reais = DEPOIMENTOS.length > 0;
  return (
    <section id="duvidas" className="bg-[#EEF2F7]">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 pb-16 sm:px-6 lg:pt-24 lg:pb-28 xl:px-10">
        <h2 className="text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">{reais ? PROVA.tituloReais : PROVA.titulo}</h2>
        {!reais && <p className="mt-3 text-[1.05rem] leading-snug text-grafite">{PROVA.aviso}</p>}
        <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-4 lg:mt-9 lg:grid-cols-4">
          {reais ? DEPOIMENTOS.map((d) => <Depoimento key={d.nome + d.texto} {...d} />) : PERFIS.map((p) => <Perfil key={p.id} {...p} />)}
        </ul>

        <div className="mt-16 lg:mt-24 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
          <h2 className="text-[clamp(1.75rem,7.2vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-.015em]">{PROVA.duvidas}</h2>
          <div className="mt-6 border-t-2 border-marinho lg:mt-0">
            {DUVIDAS.map(({ p, r }, i) => (
              <details key={p} name="duvidas" open={i === 0} className="group border-b border-[#B9C5D3]">
                <summary className="flex min-h-15 cursor-pointer items-center justify-between gap-4 py-3 text-[clamp(1.1rem,4.6vw,1.25rem)] leading-tight font-bold [&::-webkit-details-marker]:hidden">
                  {p}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-marinho text-white transition-transform duration-200 group-open:rotate-45"><Icone nome="mais" className="size-4" peso={3} /></span>
                </summary>
                <p className="max-w-[38rem] pr-10 pb-5 text-[1.08rem] leading-snug text-grafite">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
