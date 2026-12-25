import { useEffect, useState } from 'react';
import { Botao } from '../componentes/Botao.jsx';
import { Cracha } from '../componentes/Icones.jsx';
import { SeletorPlano } from '../componentes/SeletorPlano.jsx';
import { useNaTela } from '../componentes/visivel.js';
import { CTA, MARCA, MENU } from '../conteudo.js';

export function Logo() {
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <Cracha className="h-9 max-[22rem]:hidden sm:h-10" />
      <span className="leading-none">
        <strong className="block text-[1.12rem] font-extrabold tracking-[.01em] sm:text-[1.3rem]">VAGA CERTA</strong>
        <span className="mt-1 block text-[clamp(.66rem,2.95vw,.82rem)] font-medium whitespace-nowrap text-nevoa">{MARCA.etiqueta}</span>
      </span>
    </span>
  );
}

/* No celular os atalhos somem ao descer e voltam ao subir. */
function useDescendo() {
  const [descendo, setDescendo] = useState(false);
  useEffect(() => {
    let antes = window.scrollY;
    const olhar = () => {
      const agora = window.scrollY;
      if (Math.abs(agora - antes) < 6) return;
      setDescendo(agora > antes && agora > 140);
      antes = agora;
    };
    window.addEventListener('scroll', olhar, { passive: true });
    return () => window.removeEventListener('scroll', olhar);
  }, []);
  return descendo;
}

export function Cabecalho() {
  const descendo = useDescendo();
  // Passada a abertura, o botão desce para a barra fixa do celular e aqui entra o seletor de plano.
  const noTopo = useNaTela('topo', true);
  return (
    <header className="sticky top-0 z-30 text-white">
      <div className="relative z-1 border-b border-risca bg-obsidiana">
        <div className="mx-auto flex max-w-[1320px] items-center gap-2 px-4 sm:gap-3 py-2.5 sm:px-6 xl:px-10">
          <a href="#topo" className="mr-auto rounded-lg"><Logo /><span className="sr-only">, voltar ao topo</span></a>
          <nav aria-label="Seções da página" className="hidden lg:block">
            <ul className="flex gap-1 text-[.98rem] font-medium text-[#D5DDE8]">
              {MENU.map(({ id, rotulo }) => (
                <li key={id}><a href={`#${id}`} className="block rounded-lg px-3 py-2.5 hover:bg-ardosia hover:text-white">{rotulo}</a></li>
              ))}
            </ul>
          </nav>
          <SeletorPlano nome="plano-topo" className={noTopo ? 'max-lg:hidden' : ''} />
          <Botao href="#planos" tamanho="pequeno" className={`max-sm:px-[min(.75rem,3vw)] max-sm:text-[clamp(.78rem,3.7vw,.9rem)] ${noTopo ? '' : 'max-lg:hidden'}`}>{CTA}</Botao>
        </div>
      </div>
      <nav
        aria-label="Atalhos"
        inert={descendo}
        className={`absolute inset-x-0 top-full border-b border-risca bg-obsidiana transition-transform duration-200 lg:hidden ${descendo ? '-translate-y-full' : ''}`}
      >
        <ul className="flex justify-between px-4 text-[clamp(.82rem,3.65vw,1rem)] font-medium whitespace-nowrap text-[#D5DDE8] sm:justify-start sm:gap-8 sm:px-6">
          {MENU.map(({ id, rotulo }) => (
            <li key={id}><a href={`#${id}`} className="block py-3">{rotulo}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
