import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

/* Usado só na hora de gerar a versão final: transforma a página em HTML pronto. */
export const pagina = () => renderToString(<App />);
