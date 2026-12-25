import { useState } from 'react';
import { CHECKOUT, PRECOS } from '../config.js';
import { ITENS, OFERTA, PEDIDO, PLANOS } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { PilhaBasica, PilhaPremium } from '../mockups/Planos.jsx';
import { comOrigemDoAnuncio, linkDoPedido, rastrear } from '../rastreio.js';
import { Botao } from './Botao.jsx';
import { Icone } from './Icones.jsx';
import { Janela } from './Janela.jsx';
import { Pagamentos } from './Pagamentos.jsx';
import { emReais, precoDo, temPreco } from './Preco.jsx';
import { SeletorPlano } from './SeletorPlano.jsx';

/* O adicional some se existir link da Básica mas não o link da Básica com scripts. */
const vendeAdicional = !CHECKOUT.basica || Boolean(CHECKOUT['basica+scripts']);

function Adicional() {
  const { plano, comScripts, setComScripts } = useOferta();
  if (plano === 'premium')
    return (
      <p className="flex items-center gap-3 rounded-xl bg-folha px-4 py-3 text-[1rem] leading-tight">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mata text-white"><Icone nome="certo" className="size-3.5" peso={4} /></span>
        <span><strong className="block font-bold">{PEDIDO.adicional}</strong>{PEDIDO.jaVem}</span>
      </p>
    );
  if (!vendeAdicional) return null;
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 py-3 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-verde ${comScripts ? 'border-mata bg-folha' : 'border-[#93a1b5] bg-gelo hover:border-marinho'}`}>
      <span className="min-w-0 flex-1 leading-tight">
        <strong className="block text-[1.08rem] font-bold">{PEDIDO.adicional}</strong>
        <span className="mt-0.5 block text-[.96rem] text-balance text-grafite">{PEDIDO.adicionalTexto}</span>
        <span className="mt-1.5 block text-[1rem] font-bold text-mata">{temPreco('scriptsRH') ? `+ ${precoDo('scriptsRH')}` : PEDIDO.semPreco}</span>
      </span>
      <input type="checkbox" role="switch" checked={comScripts} onChange={(e) => setComScripts(e.target.checked)} aria-label={`${PEDIDO.adicionar}: ${PEDIDO.adicional}`} className="peer sr-only" />
      <span aria-hidden="true" className="relative h-8 w-14 shrink-0 rounded-full bg-[#93a1b5] transition-colors after:absolute after:top-1 after:left-1 after:size-6 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-mata peer-checked:after:translate-x-6" />
    </label>
  );
}

function Resumo() {
  const { plano, comScripts } = useOferta();
  const linhas = [[PLANOS[plano].nome, precoDo(plano)]];
  if (comScripts) linhas.push([PEDIDO.adicional, temPreco('scriptsRH') ? precoDo('scriptsRH') : PEDIDO.semPreco]);
  const fechado = temPreco(plano) && (!comScripts || temPreco('scriptsRH'));
  const total = fechado ? emReais(PRECOS[plano] + (comScripts ? PRECOS.scriptsRH : 0)) : `${precoDo(plano)}${comScripts ? ' + scripts' : ''}`;
  return (
    <dl className="rounded-xl bg-[#EEF2F7] px-4 py-3" aria-live="polite">
      {linhas.map(([nome, valor]) => (
        <div key={nome} className="flex items-baseline justify-between gap-4 py-1 text-[1rem]"><dt>{nome}</dt><dd className="text-right font-semibold">{valor}</dd></div>
      ))}
      <div className="mt-2 flex items-baseline justify-between gap-4 border-t-2 border-dashed border-[#B9C5D3] pt-2.5 text-[1.25rem] font-extrabold"><dt>{PEDIDO.total}</dt><dd className="text-right">{total}</dd></div>
    </dl>
  );
}

function Conteudo() {
  const { plano, comScripts } = useOferta();
  const [avisar, setAvisar] = useState(false);
  const Pilha = plano === 'premium' ? PilhaPremium : PilhaBasica;
  const link = linkDoPedido(plano, comScripts);

  const seguir = (e) => {
    rastrear('InitiateCheckout', { plano, scripts: comScripts });
    if (link) e.currentTarget.href = comOrigemDoAnuncio(link);
    else setAvisar(true);
  };

  return (
    <div className="grid gap-4 px-5 pb-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-7 sm:px-7 sm:pb-8">
      <div>
        <SeletorPlano nome="plano-pedido" className="w-full" />
        <div className="mt-3 grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-marinho p-4 text-white sm:grid-cols-1">
          <Pilha />
          <ul className="grid gap-2 text-[clamp(.88rem,3.8vw,1rem)] leading-tight font-medium">
            {ITENS.filter((i) => i.planos.includes(plano) && (plano === 'basica' || !i.planos.includes('basica'))).map((i) => (
              <li key={i.id} className="flex items-start gap-2"><Icone nome="certo" className="mt-px size-4 text-menta" peso={4} />{i.curto}</li>
            ))}
            {plano === 'premium' && <li className="font-bold text-menta">+ tudo da Básica</li>}
          </ul>
        </div>
      </div>
      <div className="grid content-start gap-3.5">
        <Adicional />
        <Resumo />
        <Botao href={link || undefined} onClick={seguir} tamanho="grande" className="w-full">
          <Icone nome="cadeado" className="size-5" peso={2.4} />{PEDIDO.botao}
        </Botao>
        {avisar && !link && <p role="status" className="rounded-lg bg-[#FEF3C7] px-3 py-2 text-[.95rem] leading-snug">{PEDIDO.previa}</p>}
        <Pagamentos className="justify-center" />
        <p className="flex items-center justify-center gap-2 text-center text-[.98rem] text-grafite"><Icone nome="escudo" className="size-5 text-mata" />{OFERTA.garantia}</p>
      </div>
    </div>
  );
}

export function ModalCheckout() {
  const { checkout, fecharCheckout } = useOferta();
  return (
    <Janela aberta={Boolean(checkout)} aoFechar={fecharCheckout} titulo={PEDIDO.titulo} className="sm:max-w-[54rem]">
      <Conteudo />
    </Janela>
  );
}
