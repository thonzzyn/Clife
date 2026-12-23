import type { Metadata } from 'next';
import Cabecalho from '@/components/Cabecalho';
import Rodape from '@/components/Rodape';
import { contato } from '@/lib/contato';

export const metadata: Metadata = { title: 'Privacidade | Lança Já' };

export default function Privacidade() {
  return (
    <>
      <Cabecalho />
      <main className="bloco">
        <div className="largura texto-legal">
          <h1 className="cartaz" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)' }}>Privacidade</h1>
          <p className="texto-suave">Versão de dezembro de 2026, em linha com a Lei Geral de Proteção de Dados (LGPD).</p>

          <h2>O que guardamos</h2>
          <ul>
            <li>Seu nome e e-mail, para você entrar na conta.</li>
            <li>Sua senha, guardada de forma embaralhada (ninguém consegue ler, nem a gente).</li>
            <li>As respostas sobre o seu produto e os textos gerados, para você ver e editar depois.</li>
            <li>O plano que você assinou e até quando ele vale. Os dados do cartão ficam só com a plataforma de pagamento.</li>
          </ul>

          <h2>Com quem os dados passam</h2>
          <ul>
            <li>Vercel, onde o Lança Já e os seus dados ficam hospedados (servidores nos Estados Unidos).</li>
            <li>
              Google (Gemini), que escreve os textos a partir das suas respostas. Só as respostas do produto vão para lá, sem o
              seu e-mail ou senha. Enquanto usarmos a cota gratuita do Google, ele pode usar esse conteúdo para melhorar os
              produtos dele.
            </li>
            <li>Hotmart ou Perfect Pay, que avisam quando um pagamento é aprovado ou cancelado.</li>
          </ul>
          <p>Não vendemos nem alugamos seus dados.</p>

          <h2>Cookies</h2>
          <p>Usamos um único cookie, para manter você conectado. Não usamos cookie de propaganda.</p>

          <h2>Seus direitos</h2>
          <p>
            Você pode pedir uma cópia dos seus dados, corrigir ou apagar a conta a qualquer momento. Cada lançamento também pode
            ser apagado no painel. Para o resto, escreva para {contato()}.
          </p>
        </div>
      </main>
      <Rodape />
    </>
  );
}
