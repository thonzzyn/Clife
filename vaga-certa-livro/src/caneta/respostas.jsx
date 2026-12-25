/* Blocos das 15 respostas: vermelho (nunca diga), azul (estrutura) e preto (roteiro pronto). */
import { COR } from './cores.js';
import { mancha } from './tinta.js';
import { Caixa, Errado, Numero, Pilha, Seta } from './pecas.jsx';
import { largura, Txt } from './texto.jsx';

/* Rótulo em cima da borda da caixa. */
export function Aba({ x, y, cor = COR.preto, t = 13, children }) {
  const w = largura(children, t, 800) + 16;
  return (
    <g>
      <path d={mancha(x, y - t * 0.78, w, t * 1.55, x + y, 2.5)} fill={cor} />
      <Txt x={x + 8} y={y + t * 0.36} t={t} p={800} cor="#fff" livre>{children}</Txt>
    </g>
  );
}

export function Nunca({ x, y, w, h, r, tipo = 'solta', t = 14.5 }) {
  const p = new Pilha(x + 12, y + 17, w - 22);
  r.nunca.forEach((f) => p.txt(f, { t, p: 700, cor: COR.vermelho, e: t * 1.22 }).vao(3));
  if (r.porque) p.vao(2).txt(r.porque, { t: 13.5, e: 16.5 });
  return (
    <g>
      <Caixa x={x} y={y} w={w} h={h} tipo={tipo} cor={COR.vermelho} fundo="#FFF5F5" esp={2.3} />
      <Aba x={x + 10} y={y} cor={COR.vermelho}>Nunca diga</Aba>
      <Errado x={x + w - 24} y={y - 7} t={13} />
      {p.els}
    </g>
  );
}

export function Estrutura({ x, y, w, h, r, tipo = 'curva', t = 14.5 }) {
  const passo = (h - 22) / 3;
  return (
    <g>
      <Caixa x={x} y={y} w={w} h={h} tipo={tipo} cor={COR.azul} fundo="#F5F9FF" esp={2.3} />
      <Aba x={x + 10} y={y} cor={COR.azul}>Estrutura</Aba>
      {r.passos.map((s, i) => {
        const yy = y + 17 + passo * i;
        return (
          <g key={s}>
            <Numero x={x + 21} y={yy + passo / 2} n={i + 1} r={10} cor={COR.azul} tipo="aro" />
            <Txt x={x + 39} y={yy + passo / 2 + 5} max={w - 46} t={t} p={700} cor={COR.azul} e={16.5}>{s}</Txt>
          </g>
        );
      })}
    </g>
  );
}

export function Roteiro({ x, y, w, h, r, tipo = 'solta', t = 14.8, e = 19 }) {
  return (
    <g>
      <Caixa x={x} y={y} w={w} h={h} tipo={tipo} cor={COR.preto} fundo="#fff" esp={2.8} />
      <Aba x={x + 12} y={y}>Roteiro pronto</Aba>
      <Txt x={x + 14} y={y + 31} w={w - 26} t={t} e={e}>{r.roteiro}</Txt>
    </g>
  );
}

export const Pensa = ({ x, y, w, t = 14, children }) => <Txt x={x} y={y} w={w} t={t} cor={COR.azul}>{`**O RH pensa:** “${children}”`}</Txt>;

export function Fluxo({ x, y, w, passos, t = 14 }) {
  const vao = 24;
  const lw = (w - vao * (passos.length - 1)) / passos.length;
  return passos.map((s, i) => (
    <g key={s}>
      <Caixa x={x + i * (lw + vao)} y={y} w={lw} h={42} tipo={i === 1 ? 'solta' : 'curva'} cor={COR.azul} fundo="#F5F9FF" esp={2} />
      <Txt x={x + i * (lw + vao) + lw / 2} y={y + (largura(s, t, 700) > lw - 12 ? 18 : 26)} w={lw - 10} t={t} p={700} a="middle" cor={COR.azul} e={16}>{s}</Txt>
      {i < passos.length - 1 && <Seta pts={[[x + i * (lw + vao) + lw + 4, y + 21], [x + (i + 1) * (lw + vao) - 4, y + 20]]} cor={COR.azul} w={2.4} t={7} s={i + y} />}
    </g>
  ));
}
