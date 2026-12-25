import { createRoot } from 'react-dom/client';
import './estilos.css';
import App from './App.jsx';

/* O texto do quadro é medido para quebrar linha, então as fontes precisam chegar antes do desenho. */
const FONTES = ['500 20px Caneta', '700 20px Caneta', '800 20px Caneta', '400 20px Impresso', '700 20px Impresso'];
Promise.allSettled(FONTES.map((f) => document.fonts.load(f, 'Vaga'))).then(() => {
  createRoot(document.getElementById('raiz')).render(<App />);
});
