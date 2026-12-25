import { useEffect } from 'react';
import { BarraFixa } from './componentes/BarraFixa.jsx';
import { JanelaInfo } from './componentes/JanelaInfo.jsx';
import { ModalCheckout } from './componentes/ModalCheckout.jsx';
import { OfertaProvider } from './estado.jsx';
import { Defs } from './mockups/base.jsx';
import { carregarPixel } from './rastreio.js';
import { AntesDepois } from './secoes/AntesDepois.jsx';
import { Cabecalho } from './secoes/Cabecalho.jsx';
import { Garantia } from './secoes/Garantia.jsx';
import { Hero } from './secoes/Hero.jsx';
import { Laboratorio } from './secoes/Laboratorio.jsx';
import { Planos } from './secoes/Planos.jsx';
import { PorDentro } from './secoes/PorDentro.jsx';
import { PorQuePerde } from './secoes/PorQuePerde.jsx';
import { ProvaDuvidas } from './secoes/ProvaDuvidas.jsx';
import { Rodape } from './secoes/Rodape.jsx';

export function App() {
  // O pixel só entra quando a página já está pronta para uso.
  useEffect(() => {
    const espera = setTimeout(carregarPixel, 1500);
    return () => clearTimeout(espera);
  }, []);

  return (
    <OfertaProvider>
      <Defs />
      <Cabecalho />
      <main>
        <Hero />
        <PorQuePerde />
        <AntesDepois />
        <Laboratorio />
        <PorDentro />
        <Planos />
        <ProvaDuvidas />
        <Garantia />
      </main>
      <Rodape />
      <BarraFixa />
      <ModalCheckout />
      <JanelaInfo />
    </OfertaProvider>
  );
}
