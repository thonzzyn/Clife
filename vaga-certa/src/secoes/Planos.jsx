import { useEffect, useState } from 'react';
import { SELO_PREMIUM } from '../config.js';
import { Botao } from '../componentes/Botao.jsx';
import { DiagnosticoCurto } from '../componentes/DiagnosticoCurto.jsx';
import { Icone } from '../componentes/Icones.jsx';
import { PrecoGrande } from '../componentes/Preco.jsx';
import { ITENS, OFERTA, PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { PilhaBasica, PilhaPremium } from '../mockups/Planos.jsx';
import { rastrear } from '../rastreio.js';

const PILHA = { basica: PilhaBasica, premium: PilhaPremium };
const COLUNAS = 'lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-5';

/* Prazo de verdade: conta os dias até 1º de janeiro e some depois do mês. */
function usePrazo() {
  const [texto, setTexto] = useState('Contratações de janeiro de 2027');
  useEffect(() => {
    const dias = Math.ceil((new Date(2027, 0, 1) - Date.now()) / 864e5);
    if (dias > 1) setTexto(`Faltam ${dias} dias para janeiro`);
    else if (dias === 1) setTexto('Janeiro começa amanhã');
    else if (dias > -31) setTexto('As contratações de janeiro já começaram');
    else setTexto('');
  }, []);
  return texto;
}

function Cartao({ id }) {
  const { plano, setPlano, abrirCheckout } = useOferta();
  const { nome, curto, frase, botao } = PLANOS[id];
  const premium = id === 'premium';
  const Pilha = PILHA[id];
  const escolhido = plano === id;
  const [titulo, resto] = SELO_PREMIUM.split(' • ');
  return (
    <article
      onClick={() => setPlano(id)}
      className={`@container relative flex cursor-pointer flex-col rounded-2xl transition-[box-shadow] duration-200 sm:rounded-3xl ${premium ? 'bg-marinho text-white' : 'mt-[var(--selo)] bg-[#EEF2F7]'} ${escolhido ? 'shadow-[0_0_0_4px_var(--color-verde)]' : premium ? 'shadow-none' : 'shadow-[inset_0_0_0_2px_#d3dce7]'}`}
    >
      {premium && (
        <p className="grid h-[var(--selo)] place-items-center rounded-t-2xl content-center bg-ambar px-1 text-center text-[clamp(.8rem,8cqi,.92rem)] leading-[1.18] font-extrabold text-obsidiana sm:rounded-t-3xl lg:block lg:text-[clamp(.74rem,4.6cqi,.92rem)] lg:leading-[2.75rem]">
          <span>{titulo}</span><span className="max-lg:sr-only"> • </span><span className="text-[clamp(.6rem,5.75cqi,.8rem)] whitespace-nowrap lg:text-[1em]">{resto}</span>
        </p>
      )}
      <div className="flex flex-1 flex-col px-[6.5cqi] pt-[4cqi] pb-[6.5cqi]">
        <Pilha />
        <h3 className="mt-[3cqi] leading-none font-extrabold">
          <span className={`block text-[clamp(.92rem,7.6cqi,1.25rem)] font-bold ${premium ? 'text-menta' : 'text-mata'}`}>{nome.replace(` ${curto}`, '')}</span>
          <span className="mt-1 block text-[clamp(1.55rem,14.5cqi,2.5rem)] tracking-[-.015em]">{curto}</span>
        </h3>
        <p className={`mt-2 min-h-[2.4em] text-[clamp(.9rem,7cqi,1.1rem)] leading-[1.2] text-pretty ${premium ? 'text-[#CBD5E3]' : 'text-grafite'}`}>{frase}</p>
        <div className="mt-auto pt-[7cqi]">
          <PrecoGrande plano={id} />
          <p className={`mt-1.5 text-[clamp(.82rem,6cqi,.98rem)] ${premium ? 'text-nevoa' : 'text-grafite'}`}>{OFERTA.condicao}</p>
          <Botao
            peso={premium ? 'cheio' : 'escuro'}
            tamanho="grande"
            onClick={(e) => {
              e.stopPropagation();
              abrirCheckout(id, 'planos');
            }}
            className="mt-[5cqi] w-full px-2! text-[clamp(.96rem,8.2cqi,1.18rem)]!"
          >
            {botao}
          </Botao>
        </div>
      </div>
    </article>
  );
}

const Marca = ({ tem, curto, escura }) => (
  <>
    <span className="sr-only">{tem ? `Incluso na ${curto}` : `Não vem na ${curto}`}</span>
    {tem ? (
      <span className="grid size-7 place-items-center rounded-full bg-verde text-obsidiana"><Icone nome="certo" className="size-4" peso={4} /></span>
    ) : (
      <span aria-hidden="true" className={`h-[3px] w-4 rounded ${escura ? 'bg-[#55647c]' : 'bg-[#B9C5D3]'}`} />
    )}
  </>
);

function Tabela() {
  const { plano, diagnostico } = useOferta();
  const linha = `grid grid-cols-[minmax(0,1fr)_4.1rem_4.7rem] ${COLUNAS}`;
  const fundo = (id) => (id === plano ? (id === 'premium' ? 'bg-marinho' : 'bg-folha') : '');
  return (
    <table role="table" className="mt-8 block w-full lg:mt-5">
      <caption className="sr-only">{OFERTA.tabela}</caption>
      <thead role="rowgroup" className="block">
        <tr role="row" className={linha}>
          <th role="columnheader" scope="col" className="self-center pr-2 text-left text-[1.15rem] leading-tight font-extrabold">{OFERTA.tabela}</th>
          {Object.entries(PLANOS).map(([id, { curto }]) => (
            <th key={id} role="columnheader" scope="col" className={`rounded-t-xl py-3 text-[1rem] font-bold transition-colors duration-200 ${fundo(id)} ${id === 'premium' && plano === id ? 'text-white' : ''}`}>{curto}</th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block">
        {ITENS.map((item, i) => (
          <tr key={item.id} role="row" className={linha}>
            <th role="rowheader" scope="row" className="border-t border-[#D3DCE7] py-3 pr-3 text-left text-[clamp(1rem,4.1vw,1.08rem)] leading-[1.2] font-semibold text-balance">
              {item.nome}
              {item.detalhe && <span className="mt-0.5 block text-[clamp(.82rem,3.75vw,.92rem)] font-normal text-grafite">{item.detalhe}</span>}
              {diagnostico?.modulos.includes(item.id) && <span className="mt-1 block w-fit rounded bg-folha px-1.5 py-0.5 text-[.86rem] text-mata">{OFERTA.paraVoce}</span>}
            </th>
            {Object.entries(PLANOS).map(([id, { curto }]) => (
              <td key={id} role="cell" className={`grid place-items-center border-t transition-colors duration-200 ${id === plano && id === 'premium' ? 'border-risca' : 'border-[#D3DCE7]'} ${fundo(id)} ${i === ITENS.length - 1 ? 'rounded-b-xl' : ''}`}>
                <Marca tem={item.planos.includes(id)} curto={curto} escura={id === 'premium' && plano === id} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Planos() {
  const prazo = usePrazo();
  useEffect(() => {
    const alvo = document.getElementById('planos');
    const olho = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      rastrear('ViewContent', { conteudo: 'planos' });
      olho.disconnect();
    });
    olho.observe(alvo);
    return () => olho.disconnect();
  }, []);

  return (
    <section id="planos" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pt-16 pb-16 sm:px-6 lg:pt-24 lg:pb-28 xl:px-10">
        <div className={`lg:grid ${COLUNAS}`}>
          <div className="lg:flex lg:flex-col lg:justify-end lg:pr-8">
            <p className="flex min-h-[1.6em] items-center gap-2 text-[1.05rem] leading-tight font-bold">
              {prazo && <><span aria-hidden="true" className="size-3 rounded-full bg-ambar ring-4 ring-ambar/25" />{prazo}</>}
            </p>
            <h2 className="mt-2 text-[clamp(2rem,8.4vw,3.2rem)] leading-[1.03] font-extrabold tracking-[-.018em]">{OFERTA.titulo}</h2>
            <p className="mt-3 text-[1.14rem] leading-snug text-grafite">{OFERTA.sub}</p>
            <DiagnosticoCurto className="mt-6 lg:mt-8" />
          </div>
          <div id="cartoes" className="mt-7 grid grid-cols-2 gap-3 [--selo:3.1rem] sm:gap-5 lg:col-span-2 lg:mt-0 lg:[--selo:2.75rem]">
            <Cartao id="basica" />
            <Cartao id="premium" />
          </div>
        </div>
        <Tabela />
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-[1.05rem] font-semibold">
          <Icone nome="escudo" className="size-6 text-mata" />{OFERTA.garantia}
        </p>
      </div>
    </section>
  );
}
