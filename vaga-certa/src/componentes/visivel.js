import { useEffect, useState } from 'react';

/* Diz se a seção com este id está na tela. */
export function useNaTela(id, inicial = false) {
  const [naTela, setNaTela] = useState(inicial);
  useEffect(() => {
    const alvo = document.getElementById(id);
    if (!alvo || !('IntersectionObserver' in window)) return undefined;
    const olho = new IntersectionObserver(([e]) => setNaTela(e.isIntersecting), { rootMargin: '-110px 0px 0px' });
    olho.observe(alvo);
    return () => olho.disconnect();
  }, [id]);
  return naTela;
}
