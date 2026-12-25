import { createRoot, hydrateRoot } from 'react-dom/client';
import './estilos.css';
import { App } from './App.jsx';

const raiz = document.getElementById('raiz');

// Na versão publicada o HTML já vem pronto; o React só assume os cliques.
if (raiz.firstElementChild) hydrateRoot(raiz, <App />);
else createRoot(raiz).render(<App />);
