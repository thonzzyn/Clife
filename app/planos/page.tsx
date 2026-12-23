import type { Metadata } from 'next';
import Cabecalho from '@/components/Cabecalho';
import Rodape from '@/components/Rodape';
import Planos from '@/components/Planos';
import { lerSessao } from '@/lib/auth';
import { planoDoUsuario } from '@/lib/db';

export const metadata: Metadata = { title: 'Planos | Lança Já' };

export default async function PaginaPlanos() {
  const s = await lerSessao();
  const atual = s ? (await planoDoUsuario(s.uid)).plano : undefined;
  return (
    <>
      <Cabecalho />
      <main className="bloco">
        <div className="largura">
          <h1 className="cartaz" style={{ fontSize: 'clamp(2.4rem, 6vw, 3.6rem)', marginBottom: 12 }}>Planos</h1>
          <p className="intro">
            Assine com o mesmo e-mail da sua conta no Lança Já. O plano entra sozinho depois que o pagamento é aprovado.
          </p>
          <Planos atual={atual} logado={Boolean(s)} />
          <p className="texto-suave" style={{ marginTop: 28, maxWidth: 720 }}>
            Todos os planos pagos têm 7 dias pra pedir o dinheiro de volta. Depois disso, você cancela quando quiser pela
            plataforma de pagamento e o plano vale até o fim do mês pago.
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}
