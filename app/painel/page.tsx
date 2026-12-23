import type { Metadata } from 'next';
import Link from 'next/link';
import Cabecalho from '@/components/Cabecalho';
import { exigirLogin } from '@/lib/sessao';
import { listarKits, usoDoMes } from '@/lib/db';
import { formatBRL } from '@/lib/plans';

export const metadata: Metadata = { title: 'Meus lançamentos | Lança Já' };

export default async function Painel() {
  const s = await exigirLogin('/painel');
  const [kits, usados] = await Promise.all([listarKits(s.uid), usoDoMes(s.uid)]);
  const limite = s.plano.kitsPorMes;
  const restam = Math.max(0, limite - usados);
  const noAr = kits.filter((k) => k.slug).length;
  const primeiroNome = s.nome.split(' ')[0] || 'Oi';

  return (
    <>
      <Cabecalho />
      <main className="app">
        <div className="largura">
          <h1 className="titulo-app">{kits.length ? `${primeiroNome}, seus lançamentos` : `${primeiroNome}, vamos montar o primeiro?`}</h1>
          <p className="sub-app">
            Plano {s.plano.nome}
            {s.plano.preco ? ` (${formatBRL(s.plano.preco)} por mês)` : ''}.{' '}
            {restam > 0
              ? `Você ainda pode criar ${restam} ${restam === 1 ? 'lançamento' : 'lançamentos'} este mês.`
              : 'Os lançamentos deste mês acabaram.'}
          </p>

          <div className="grade-2">
            <section className="folha" aria-labelledby="lista">
              <div className="linha-acoes" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <h2 id="lista" style={{ margin: 0, fontSize: '1.25rem' }}>Lançamentos</h2>
                {restam > 0 ? (
                  <Link href="/painel/novo" className="botao pequeno">Novo lançamento</Link>
                ) : (
                  <Link href="/planos" className="botao pequeno">Ver planos</Link>
                )}
              </div>
              {kits.length === 0 ? (
                <p className="texto-suave">
                  Você responde 10 perguntas sobre o que vende e recebe a oferta, a página de vendas e os anúncios. Leva uns 5
                  minutos.
                </p>
              ) : (
                <ul className="lista-kits">
                  {kits.map((k) => (
                    <li key={k.id}>
                      <Link href={`/painel/kit/${k.id}`}>{k.titulo}</Link>
                      <span className={k.slug ? 'etiqueta' : 'etiqueta cinza'}>{k.slug ? 'Página no ar' : 'Rascunho'}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <aside className="folha" aria-labelledby="uso">
              <h2 id="uso" style={{ marginTop: 0, fontSize: '1.25rem' }}>Uso do mês</h2>
              <p style={{ margin: '0 0 6px' }}>
                {usados} de {limite} lançamentos
              </p>
              <div className="medidor" aria-hidden="true">
                <span style={{ width: `${Math.min(100, (usados / limite) * 100)}%` }} />
              </div>
              <p style={{ margin: '18px 0 6px' }}>
                {noAr} de {Number.isFinite(s.plano.paginasNoAr) ? s.plano.paginasNoAr : 'páginas sem limite'}{' '}
                {Number.isFinite(s.plano.paginasNoAr) ? 'páginas no ar' : ''}
              </p>
              {s.plano.id === 'gratis' && (
                <p className="texto-suave" style={{ marginTop: 18 }}>
                  No plano Criador você faz 5 lançamentos por mês e a página sai sem o selo do Lança Já.{' '}
                  <Link href="/planos">Ver planos</Link>
                </p>
              )}
              {s.ate && (
                <p className="texto-suave" style={{ marginTop: 18 }}>
                  Seu plano vale até {new Date(s.ate).toLocaleDateString('pt-BR')}. A renovação é feita pela plataforma onde você assinou.
                </p>
              )}
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}
