import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Cabecalho from '@/components/Cabecalho';
import { FormEntrar } from '@/components/FormConta';
import { lerSessao } from '@/lib/auth';

export const metadata: Metadata = { title: 'Entrar | Lança Já' };

export default async function Pagina({ searchParams }: { searchParams: Promise<{ volta?: string }> }) {
  if (await lerSessao()) redirect('/painel');
  const { volta } = await searchParams;
  return (
    <>
      <Cabecalho />
      <main className="app">
        <div className="largura" style={{ maxWidth: 480 }}>
          <h1 className="titulo-app">Entrar</h1>
          <p className="sub-app">Seus lançamentos ficam salvos na sua conta.</p>
          <div className="folha">
            <FormEntrar destino={volta} />
          </div>
        </div>
      </main>
    </>
  );
}
