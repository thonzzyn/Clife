import { EMPRESA } from '../config.js';
import { Cracha, Icone } from '../componentes/Icones.jsx';
import { Pagamentos } from '../componentes/Pagamentos.jsx';
import { AVISO, LEGAL, MARCA, RODAPE } from '../conteudo.js';
import { useOferta } from '../estado.jsx';

export function Rodape() {
  const { setInfo } = useOferta();
  const vendedor = [EMPRESA.nome, EMPRESA.documento, EMPRESA.endereco].filter(Boolean).join(' • ');
  return (
    <footer className="bg-obsidiana text-[#CBD5E3] max-lg:pb-16">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:py-16 xl:px-10">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-7">
          <div className="flex items-center gap-3.5 text-white">
            <Cracha className="h-12" />
            <p className="leading-tight">
              <strong className="block text-[1.5rem] font-extrabold">VAGA CERTA</strong>
              <span className="mt-1 block text-[.95rem] text-nevoa">{MARCA.assinatura}</span>
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-[1.05rem] font-semibold text-white"><Icone nome="cadeado" className="size-5 text-menta" />{RODAPE.seguro}</p>
            <Pagamentos className="mt-3" selo="bg-white text-marinho" />
          </div>
        </div>

        <ul className="mt-9 flex justify-between gap-x-2 border-y border-risca py-1.5 text-[clamp(.95rem,4.2vw,1.05rem)] sm:justify-start sm:gap-x-8 font-semibold text-white">
          {Object.entries(LEGAL).map(([id, { link }]) => (
            <li key={id}><button type="button" onClick={() => setInfo(id)} className="min-h-12 cursor-pointer underline-offset-4 hover:underline">{link}</button></li>
          ))}
        </ul>

        <div className="mt-7 grid gap-5 text-[.98rem] leading-snug lg:grid-cols-2 lg:gap-12">
          <div className="grid content-start gap-1.5">{AVISO.map((t) => <p key={t}>{t}</p>)}</div>
          <div className="grid content-start gap-1.5 text-nevoa">
            <p>{RODAPE.marcas}</p>
            <p>{RODAPE.imagens}</p>
            {vendedor && <p>{vendedor}</p>}
            <p>© 2026 Vaga Certa</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
