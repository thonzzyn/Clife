import { useCallback, useEffect, useLayoutEffect, useRef, useState, useTransition } from 'react';
import { Prancha } from './caneta/Prancha.jsx';
import { PAGINAS_PREMIUM, PLANOS } from './config.js';
import { exportar, linkPronto } from './exportar.js';
import { PRANCHAS } from './pranchas/lista.js';

const ZOOMS = [1, 1.4, 2.1, 2.7, 3.4];
const dois = (n) => String(n).padStart(2, '0');
const noPlano = (plano) => PRANCHAS.filter((p) => plano === 'premium' || !PAGINAS_PREMIUM.includes(p.n));

/* O endereço guarda onde você está: #premium-05, #basico-todas */
function lerEndereco() {
  const [, plano = 'premium', alvo = '01'] = window.location.hash.match(/^#(basico|premium)(?:-(\w+))?$/) || [];
  const lista = noPlano(plano);
  const n = lista.some((p) => p.n === Number(alvo)) ? Number(alvo) : 1;
  return { plano, n, todas: alvo === 'todas' };
}

const Icone = ({ d }) => <svg viewBox="0 0 24 24" className="icone" aria-hidden="true"><path d={d} /></svg>;
const CADEADO = 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13zM12 14.500v2.5';
const GRADE = 'M4 4h6.500v7H4zM13.5 4H20v7h-6.500zM4 14h6.500v6H4zM13.5 14H20v6h-6.500z';
const IMPRESSORA = 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z';
const ANTES = 'M15 5l-7 7 7 7';
const DEPOIS = 'M9 5l7 7-7 7';

/* Cada quadro só é redesenhado quando troca o plano. */
function Quadros({ plano, n, todas, prontas, abrir }) {
  const lista = noPlano(plano);
  const total = lista.length;
  const tem = (k) => lista.some((p) => p.n === k);
  return lista.map(({ n: k, titulo, fundo, Desenho }) => (
    <div key={k} className="quadro" data-ativo={todas || k === n || undefined}>
      {(prontas || k === n) && (
        <Prancha n={k} total={total} titulo={titulo} fundo={fundo} plano={PLANOS[plano].nome}>
          <Desenho tem={tem} total={total} plano={PLANOS[plano].capa} premium={plano === 'premium'} />
        </Prancha>
      )}
      {todas && <button type="button" className="abrir" onClick={() => abrir(k)}><span>{`Abrir prancha ${dois(k)}: ${titulo}`}</span></button>}
    </div>
  ));
}

export default function App() {
  const [{ plano, n, todas }, ir] = useState(lerEndereco);
  const [prontas, setProntas] = useState(false);
  const [, emSegundoPlano] = useTransition();
  const [zoom, setZoom] = useState(0);
  const [aviso, setAviso] = useState('');
  const [ocupado, setOcupado] = useState(false);
  const mesa = useRef(null);
  const janela = useRef(null);
  const foco = useRef(null);
  const toque = useRef({ t: 0, x: 0, y: 0 });

  const lista = noPlano(plano);
  const atual = PRANCHAS.find((p) => p.n === n);
  const pos = lista.findIndex((p) => p.n === n);

  /* A prancha aberta aparece primeiro; as outras vêm logo atrás. */
  useEffect(() => { emSegundoPlano(() => setProntas(true)); }, []);

  useEffect(() => {
    try { window.history.replaceState(null, '', `#${plano}-${todas ? 'todas' : dois(n)}`); } catch { /* endereço bloqueado */ }
  }, [plano, n, todas]);

  useEffect(() => {
    const aoMudar = () => ir(lerEndereco());
    window.addEventListener('hashchange', aoMudar);
    return () => window.removeEventListener('hashchange', aoMudar);
  }, []);

  const abrir = useCallback((k) => {
    setAviso('');
    ir((e) => ({ ...e, n: k, todas: false }));
    if (mesa.current) { mesa.current.scrollTop = 0; mesa.current.scrollLeft = 0; }
    const topo = document.getElementById('mesa')?.getBoundingClientRect().top ?? 0;
    if (topo < 0) document.getElementById('legenda')?.scrollIntoView({ block: 'start' });
  }, []);

  const passo = useCallback((d) => {
    const alvo = lista[pos + d];
    if (alvo && !todas) abrir(alvo.n);
  }, [lista, pos, todas, abrir]);

  useEffect(() => {
    const tecla = (ev) => {
      if (ev.altKey || ev.ctrlKey || ev.metaKey || janela.current?.open) return;
      if (ev.key === 'ArrowRight') passo(1);
      if (ev.key === 'ArrowLeft') passo(-1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [passo]);

  const trocarPlano = (p) => {
    setAviso('');
    ir((e) => ({ ...e, plano: p, n: noPlano(p).some((x) => x.n === e.n) ? e.n : 1 }));
  };

  /* Zoom mantém no lugar o ponto tocado. */
  const aproximar = (i, ponto) => {
    const m = mesa.current;
    const c = m.getBoundingClientRect();
    const px = ponto ? ponto.x - c.left : c.width / 2;
    const py = ponto ? ponto.y - c.top : Math.min(c.height, window.innerHeight) / 3;
    foco.current = { fx: (m.scrollLeft + px) / m.scrollWidth, fy: (m.scrollTop + py) / m.scrollHeight, px, py };
    setZoom(i);
    if (i && !zoom) document.getElementById('legenda').scrollIntoView({ block: 'start' });
  };
  useLayoutEffect(() => {
    const f = foco.current;
    const m = mesa.current;
    if (!f || !m) return;
    m.scrollLeft = f.fx * m.scrollWidth - f.px;
    m.scrollTop = f.fy * m.scrollHeight - Math.min(f.py, m.clientHeight / 2);
    foco.current = null;
  }, [zoom]);

  const aoTocar = (ev) => {
    if (todas) return;
    const a = toque.current;
    const agora = ev.timeStamp;
    if (agora - a.t < 340 && Math.hypot(ev.clientX - a.x, ev.clientY - a.y) < 30) {
      aproximar(zoom ? 0 : 2, { x: ev.clientX, y: ev.clientY });
      toque.current = { t: 0, x: 0, y: 0 };
    } else toque.current = { t: agora, x: ev.clientX, y: ev.clientY };
  };

  const pedirPdf = async () => {
    setOcupado(true);
    setProntas(true);
    await new Promise((r) => { setTimeout(r, 60); });
    const r = await exportar(plano, PLANOS[plano].arquivo);
    setOcupado(false);
    if (r !== 'ok') janela.current?.showModal();
  };

  const aberto = zoom && !todas;
  return (
    <>
      <header className="topo so-tela">
        <p className="marca"><strong>VAGA CERTA</strong><span>Emprego Certo • Janela Janeiro 2027</span></p>
        <div className="planos" role="group" aria-label="Conteúdo do plano">
          {Object.entries(PLANOS).map(([k, p]) => <button key={k} type="button" aria-pressed={plano === k} onClick={() => trocarPlano(k)}>{p.botao}</button>)}
        </div>
        <div className="acoes">
          <button type="button" className="todas" aria-pressed={todas} onClick={() => { setZoom(0); setAviso(''); ir((e) => ({ ...e, todas: !e.todas })); }}>
            <Icone d={GRADE} />Ver Todas as Pranchas
          </button>
          <button type="button" className="exportar" onClick={pedirPdf} disabled={ocupado}><Icone d={IMPRESSORA} />{ocupado ? 'Preparando o PDF…' : 'Exportar / Imprimir PDF (A4)'}</button>
        </div>
      </header>

      <main>
        <div className={`legenda so-tela${todas ? ' larga' : ''}`} id="legenda">
          <h1 aria-live="polite">{todas ? `${lista.length} pranchas no ${PLANOS[plano].nome}` : <><b>{dois(n)}</b>{atual.titulo}</>}</h1>
          {!todas && (
            <div className="zoom" role="group" aria-label="Tamanho da prancha">
              <button type="button" aria-label="Diminuir" disabled={!zoom} onClick={() => aproximar(zoom - 1)}>−</button>
              <button type="button" className="meio" onClick={() => aproximar(zoom ? 0 : 2)}>{zoom ? 'Ajustar' : 'Ampliar'}</button>
              <button type="button" aria-label="Aumentar" disabled={zoom === ZOOMS.length - 1} onClick={() => aproximar(zoom + 1)}>+</button>
            </div>
          )}
        </div>
        <div
          id="mesa" ref={mesa} className={`mesa${todas ? ' em-grade' : ''}${aberto ? ' perto' : ''}`} style={{ '--zoom': ZOOMS[zoom] }}
          onClick={aoTocar} tabIndex={aberto ? 0 : undefined} role={aberto ? 'region' : undefined} aria-label={aberto ? 'Prancha ampliada, role para ler' : undefined}
        >
          <Quadros plano={plano} n={n} todas={todas} prontas={prontas} abrir={abrir} />
          {todas && plano === 'basico' && PAGINAS_PREMIUM.map((k) => (
            <div key={k} className="trancada so-tela"><Icone d={CADEADO} /><b>{dois(k)}</b><span>{PRANCHAS.find((p) => p.n === k).titulo}</span><small>Só no Plano Premium</small></div>
          ))}
        </div>
        {!todas && (
          <div className="passos so-tela">
            <button type="button" onClick={() => passo(-1)} disabled={pos === 0}><Icone d={ANTES} />Anterior</button>
            <p>Toque duas vezes na prancha para ler de perto.</p>
            <button type="button" onClick={() => passo(1)} disabled={pos === lista.length - 1}>Próxima<Icone d={DEPOIS} /></button>
          </div>
        )}
      </main>

      <nav className="canaleta so-tela" aria-label="Pranchas">
        <p role="status">{aviso}</p>
        <ol>
          {PRANCHAS.map((p) => {
            const fora = !lista.some((x) => x.n === p.n);
            return (
              <li key={p.n}>
                <button
                  type="button" title={p.titulo} aria-current={!todas && p.n === n ? 'page' : undefined} className={fora ? 'trancado' : undefined}
                  aria-label={fora ? `Prancha ${dois(p.n)}, só no Plano Premium` : `Prancha ${dois(p.n)}: ${p.titulo}`}
                  onClick={() => (fora ? setAviso(`A prancha ${dois(p.n)} é do Plano Premium. Troque o plano no alto da página para ver.`) : abrir(p.n))}
                >
                  {dois(p.n)}{fora && <Icone d={CADEADO} />}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <dialog ref={janela} className="so-tela" aria-labelledby="titulo-aviso">
        <h2 id="titulo-aviso">{linkPronto(plano) ? 'O PDF não baixou por aqui' : 'Esta janela não deixa imprimir'}</h2>
        {linkPronto(plano)
          ? <p>Abra o PDF do {PLANOS[plano].nome} em outra aba e salve de lá. <a href={linkPronto(plano)} target="_blank" rel="noreferrer">Abrir o PDF pronto</a></p>
          : <p>Abra o arquivo <b>vaga-certa-livro.html</b> no Chrome, no Edge ou no Safari e clique em exportar de novo. Na janela de impressão, escolha “Salvar como PDF”.</p>}
        <form method="dialog"><button>Entendi</button></form>
      </dialog>
    </>
  );
}
