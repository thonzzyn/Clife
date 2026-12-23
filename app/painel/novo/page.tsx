import type { Metadata } from 'next';
import Link from 'next/link';
import Cabecalho from '@/components/Cabecalho';
import { exigirLogin } from '@/lib/sessao';
import { usoDoMes } from '@/lib/db';
import FormNovo from './FormNovo';

export const metadata: Metadata = { title: 'Novo lançamento | Lança Já' };
export const maxDuration = 120;

export default async function Novo() {
  const s = await exigirLogin('/painel/novo');
  const usados = await usoDoMes(s.uid);
  const acabou = usados >= s.plano.kitsPorMes;
  return (
    <>
      <Cabecalho />
      <main className="app">
        <div className="largura" style={{ maxWidth: 720 }}>
          <h1 className="titulo-app">Novo lançamento</h1>
          <p className="sub-app">10 perguntas. Quanto mais concreto você for, melhor sai a página.</p>
          <div className="folha">
            {acabou ? (
              <>
                <p>Os {s.plano.kitsPorMes} lançamentos do plano {s.plano.nome} deste mês já foram usados.</p>
                <Link className="botao" href="/planos">Ver planos</Link>
              </>
            ) : (
              <FormNovo anuncios={s.plano.anuncios} roteiros={s.plano.roteiros} />
            )}
          </div>
        </div>
      </main>
    </>
  );
}
