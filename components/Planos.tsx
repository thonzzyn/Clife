import Link from 'next/link';
import { ORDEM_PLANOS, PLANOS, checkoutUrl, formatBRL, type PlanId } from '@/lib/plans';

export default function Planos({ atual, logado }: { atual?: PlanId; logado?: boolean }) {
  return (
    <div className="planos">
      {ORDEM_PLANOS.map((id) => {
        const p = PLANOS[id];
        const url = checkoutUrl(id);
        const eAtual = atual === id;
        return (
          <article key={id} className={`plano${id === 'pro' ? ' destaque' : ''}`} aria-labelledby={`plano-${id}`}>
            {id === 'pro' && <span className="marcador">Mais completo</span>}
            <h3 id={`plano-${id}`}>{p.nome}</h3>
            <p className={`valor${p.preco ? '' : ' gratis'}`}>{p.preco ? formatBRL(p.preco) : 'R$ 0'}</p>
            <p className="mes">{p.preco ? 'por mês, cancela quando quiser' : 'pra sempre'}</p>
            <p className="resumo">{p.resumo}</p>
            <ul>
              {p.itens.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {eAtual ? (
              <span className="botao vazado" aria-disabled="true">Seu plano atual</span>
            ) : id === 'gratis' ? (
              <Link className="botao vazado" href={logado ? '/painel/novo' : '/criar-conta'}>
                {logado ? 'Criar lançamento' : 'Criar conta grátis'}
              </Link>
            ) : url ? (
              <a className="botao" href={url} rel="noopener">
                Assinar o {p.nome}
              </a>
            ) : (
              <span className="botao vazado" aria-disabled="true">Assinatura abre em breve</span>
            )}
          </article>
        );
      })}
    </div>
  );
}
