import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import Cabecalho from '@/components/Cabecalho';
import { FormCriarConta } from '@/components/FormConta';
import { lerSessao } from '@/lib/auth';

export const metadata: Metadata = { title: 'Criar conta grátis | Lança Já' };

export default async function Pagina() {
  if (await lerSessao()) redirect('/painel');
  return (
    <>
      <Cabecalho />
      <main className="app">
        <div className="largura" style={{ maxWidth: 480 }}>
          <h1 className="titulo-app">Criar conta grátis</h1>
          <p className="sub-app">Sem cartão. O primeiro lançamento de cada mês é por nossa conta.</p>
          <div className="folha">
            <FormCriarConta />
          </div>
        </div>
      </main>
    </>
  );
}
