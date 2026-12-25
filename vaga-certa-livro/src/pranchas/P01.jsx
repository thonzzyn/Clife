/* Cada plano tem a sua capa. O desenho delas fica em src/capas/. */
import CapaBasico from '../capas/Basico.jsx';
import CapaPremium from '../capas/Premium.jsx';

export const titulo = 'Capa e mapa do jogo';
export const fundo = 'pontos';

export default function P01({ premium, ...resto }) {
  return premium ? <CapaPremium {...resto} /> : <CapaBasico {...resto} />;
}
