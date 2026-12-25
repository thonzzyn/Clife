import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { diagnosticar, PASSOS } from './conteudo.js';
import { rastrear } from './rastreio.js';

const Contexto = createContext(null);
const CHAVE = 'vaga-certa';

export const useOferta = () => useContext(Contexto);

export function OfertaProvider({ children }) {
  const [plano, setPlano] = useState('premium');
  const [comScripts, setComScripts] = useState(false);
  const [respostas, setRespostas] = useState({});
  const [checkout, setCheckout] = useState(null); // null fechado, ou a origem do clique
  const [info, setInfo] = useState(null); // 'termos' | 'privacidade' | 'reembolso' | 'suporte'
  const carregado = useRef(false);

  const diagnostico = useMemo(() => diagnosticar(respostas), [respostas]);

  // Vem antes da leitura: na primeira passada não grava nada por cima do que já existe.
  useEffect(() => {
    if (!carregado.current) return;
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ plano, respostas }));
    } catch {
      /* idem */
    }
  }, [plano, respostas]);

  // Quem volta encontra o plano e o diagnóstico como deixou.
  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? '{}');
      if (salvo.plano === 'basica' || salvo.plano === 'premium') setPlano(salvo.plano);
      const validas = PASSOS.filter((p) => p.opcoes.some((o) => o.id === salvo.respostas?.[p.id]));
      if (validas.length) setRespostas(Object.fromEntries(validas.map((p) => [p.id, salvo.respostas[p.id]])));
    } catch {
      /* navegador sem armazenamento: segue com o padrão */
    }
    carregado.current = true;
  }, []);

  const responder = useCallback(
    (passo, valor) => {
      const novas = { ...respostas, [passo]: valor };
      setRespostas(novas);
      const resultado = diagnosticar(novas);
      if (resultado) {
        setPlano(resultado.plano);
        rastrear('DiagnosticoCompleto', { ...novas, plano: resultado.plano });
      }
    },
    [respostas],
  );

  const abrirCheckout = useCallback(
    (escolhido, origem) => {
      setPlano(escolhido);
      setCheckout(origem);
      rastrear('AddToCart', { plano: escolhido, origem });
    },
    [],
  );

  const valor = useMemo(
    () => ({
      plano,
      setPlano,
      comScripts: plano === 'basica' && comScripts,
      setComScripts,
      respostas,
      responder,
      refazer: () => setRespostas({}),
      diagnostico,
      checkout,
      abrirCheckout,
      fecharCheckout: () => setCheckout(null),
      info,
      setInfo,
    }),
    [plano, comScripts, respostas, responder, diagnostico, checkout, abrirCheckout, info],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
