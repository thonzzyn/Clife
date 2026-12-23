'use client';

import { useActionState, useState } from 'react';
import { gerarLancamento, type EstadoNovo } from './acoes';
import { TIPOS, TONS, TEMAS } from '@/lib/kit';

type P = { nome: string; rotulo: string; ajuda?: string; longo?: boolean; obrigatorio?: boolean; exemplo?: string };

const ETAPAS: { titulo: string; perguntas: P[] }[] = [
  {
    titulo: 'O produto',
    perguntas: [
      { nome: 'produto', rotulo: '1. O que você vende?', exemplo: 'Ex.: ebook de marmitas da semana, cooler de 12 litros, aula de violão online', obrigatorio: true },
      { nome: 'publico', rotulo: '3. Pra quem é?', exemplo: 'Ex.: mãe que trabalha fora e chega em casa sem tempo de cozinhar', longo: true, obrigatorio: true },
      { nome: 'problema', rotulo: '4. O que essa pessoa quer resolver ou conseguir?', exemplo: 'Ex.: parar de pedir delivery toda noite e gastar menos no mercado', longo: true, obrigatorio: true },
      { nome: 'conteudo', rotulo: '5. O que a pessoa recebe quando compra?', ajuda: 'Liste tudo: formato, quantidade, tamanho, prazo de entrega, como acessa.', exemplo: 'Ex.: PDF com 40 receitas, lista de compras por semana, acesso pelo e-mail na hora', longo: true, obrigatorio: true },
    ],
  },
  {
    titulo: 'Você e a venda',
    perguntas: [
      { nome: 'autoridade', rotulo: '6. Por que comprar de você?', ajuda: 'Sua história, há quanto tempo faz isso, resultados que você mesmo viu. Só coisa verdadeira: o Lança Já não inventa depoimento.', longo: true },
      { nome: 'preco', rotulo: '7. Quanto pensa cobrar?', ajuda: 'O preço sempre sai terminando em ,99. Se não souber, deixe em branco que a gente sugere.', exemplo: 'Ex.: 37' },
      { nome: 'extras', rotulo: '8. Tem bônus, brinde ou garantia?', ajuda: 'Só o que você vai entregar de verdade. A garantia mínima por lei é de 7 dias.', longo: true },
      { nome: 'link', rotulo: '9. Onde a pessoa compra?', ajuda: 'Cole o link do checkout (Hotmart, Kiwify, Perfect Pay, Mercado Pago) ou o seu WhatsApp com DDD. Dá pra colocar depois.', exemplo: 'https://pay.hotmart.com/... ou 71 99999-9999' },
    ],
  },
];

export default function FormNovo({ anuncios, roteiros }: { anuncios: number; roteiros: boolean }) {
  const [estado, acao, pendente] = useActionState<EstadoNovo, FormData>(gerarLancamento, {});
  const [etapa, setEtapa] = useState(0);
  const v = estado.campos ?? {};
  const total = 3;

  return (
    <form action={acao}>
      <div className="passos-form" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i <= etapa ? 'feito' : ''} />
        ))}
      </div>
      {estado.erro && <p className="erro" role="alert">{estado.erro}</p>}

      {/* Todas as etapas ficam no formulário; só a atual aparece. */}
      <fieldset hidden={etapa !== 0} style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="titulo-app" style={{ fontSize: '1.5rem', marginBottom: 18 }}>{ETAPAS[0].titulo}</legend>
        <Pergunta p={ETAPAS[0].perguntas[0]} valor={v.produto} />
        <fieldset className="campo" style={{ border: 0, padding: 0 }}>
          <legend>2. É produto digital, físico ou serviço?</legend>
          <div className="opcoes">
            {Object.entries(TIPOS).map(([id, nome]) => (
              <label key={id}>
                <input type="radio" name="tipo" value={id} defaultChecked={(v.tipo || 'digital') === id} /> {nome}
              </label>
            ))}
          </div>
        </fieldset>
        {ETAPAS[0].perguntas.slice(1).map((p) => (
          <Pergunta key={p.nome} p={p} valor={v[p.nome]} />
        ))}
      </fieldset>

      <fieldset hidden={etapa !== 1} style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="titulo-app" style={{ fontSize: '1.5rem', marginBottom: 18 }}>{ETAPAS[1].titulo}</legend>
        {ETAPAS[1].perguntas.map((p) => (
          <Pergunta key={p.nome} p={p} valor={v[p.nome]} />
        ))}
      </fieldset>

      <fieldset hidden={etapa !== 2} style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="titulo-app" style={{ fontSize: '1.5rem', marginBottom: 18 }}>Jeito da página</legend>
        <fieldset className="campo" style={{ border: 0, padding: 0 }}>
          <legend>10. Como a página deve falar?</legend>
          <div className="opcoes">
            {Object.entries(TONS).map(([id, nome]) => (
              <label key={id}>
                <input type="radio" name="tom" value={id} defaultChecked={(v.tom || 'proximo') === id} /> {nome}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="campo" style={{ border: 0, padding: 0 }}>
          <legend>E como ela deve parecer?</legend>
          <p className="ajuda">Dá pra trocar depois sem gastar lançamento.</p>
          <div className="opcoes">
            {Object.entries(TEMAS).map(([id, nome]) => (
              <label key={id}>
                <input type="radio" name="tema" value={id} defaultChecked={(v.tema || 'caderno') === id} /> {nome}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="aviso">
          No seu plano saem a oferta, a página e {anuncios} {anuncios === 1 ? 'anúncio' : 'anúncios'}
          {roteiros ? ', mais 3 roteiros de vídeo curto' : ''}. Leva até um minuto.
        </p>
      </fieldset>

      <div className="linha-acoes" style={{ marginTop: 22, justifyContent: 'space-between' }}>
        {etapa > 0 ? (
          <button type="button" className="botao vazado" onClick={() => setEtapa(etapa - 1)} disabled={pendente}>
            Voltar
          </button>
        ) : (
          <span />
        )}
        {etapa < total - 1 ? (
          <button type="button" className="botao" onClick={() => setEtapa(etapa + 1)}>
            Continuar
          </button>
        ) : (
          <button type="submit" className="botao" disabled={pendente}>
            {pendente ? 'Montando seu lançamento…' : 'Montar meu lançamento'}
          </button>
        )}
      </div>
    </form>
  );
}

function Pergunta({ p, valor }: { p: P; valor?: string }) {
  const id = `q-${p.nome}`;
  const ajudaId = p.ajuda ? `${id}-ajuda` : undefined;
  return (
    <div className="campo">
      <label htmlFor={id}>
        {p.rotulo}
        {!p.obrigatorio && <span className="texto-suave" style={{ fontWeight: 400 }}> (opcional)</span>}
      </label>
      {p.ajuda && (
        <p className="ajuda" id={ajudaId}>
          {p.ajuda}
        </p>
      )}
      {p.longo ? (
        <textarea id={id} name={p.nome} defaultValue={valor} placeholder={p.exemplo} aria-describedby={ajudaId} maxLength={1500} />
      ) : (
        <input id={id} name={p.nome} defaultValue={valor} placeholder={p.exemplo} aria-describedby={ajudaId} maxLength={300} />
      )}
    </div>
  );
}
