import { EMPRESA, META_PIXEL_ID } from '../config.js';
import { LEGAL } from '../conteudo.js';
import { useOferta } from '../estado.jsx';
import { Botao } from './Botao.jsx';
import { Janela } from './Janela.jsx';

/* Suporte, termos, privacidade e reembolso: frases curtas, uma janela só. */
export function JanelaInfo() {
  const { info, setInfo } = useOferta();
  const { titulo, linhas = [], pixel } = LEGAL[info] ?? {};
  const todas = pixel && META_PIXEL_ID ? [...linhas, pixel] : linhas;
  return (
    <Janela aberta={Boolean(info)} aoFechar={() => setInfo(null)} titulo={titulo} className="sm:max-w-[34rem]">
      <div className="px-5 pb-7 sm:px-7 sm:pb-8">
        <ul className="grid gap-3 text-[1.08rem] leading-snug">
          {todas.map((linha) => <li key={linha} className="border-l-4 border-verde pl-3.5">{linha}</li>)}
        </ul>
        {info === 'suporte' && (EMPRESA.whatsapp || EMPRESA.email) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {EMPRESA.whatsapp && <Botao href={`https://wa.me/55${EMPRESA.whatsapp}`} target="_blank" rel="noreferrer">Chamar no WhatsApp</Botao>}
            {EMPRESA.email && <Botao peso="escuro" href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</Botao>}
          </div>
        )}
      </div>
    </Janela>
  );
}
