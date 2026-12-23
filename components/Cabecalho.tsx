import Link from 'next/link';
import { lerSessao } from '@/lib/auth';

export default async function Cabecalho() {
  const sessao = await lerSessao();
  return (
    <header className="topo-site">
      <div className="largura">
        <Link href="/" className="marca-site">
          Lança Já
        </Link>
        <nav className="nav-site" aria-label="Principal">
          <Link href="/planos" className="so-largo">
            Planos
          </Link>
          {sessao ? (
            <>
              <Link href="/painel">Meus lançamentos</Link>
              <form action="/sair" method="post">
                <button className="botao pequeno vazado" type="submit">
                  Sair
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/entrar">Entrar</Link>
              <Link href="/criar-conta" className="botao pequeno">
                Criar conta grátis
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
