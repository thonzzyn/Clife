import type { Metadata } from 'next';
import Cabecalho from '@/components/Cabecalho';
import Rodape from '@/components/Rodape';
import { contato } from '@/lib/contato';

export const metadata: Metadata = { title: 'Termos de uso | Lança Já' };

export default function Termos() {
  return (
    <>
      <Cabecalho />
      <main className="bloco">
        <div className="largura texto-legal">
          <h1 className="cartaz" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)' }}>Termos de uso</h1>
          <p className="texto-suave">Versão de dezembro de 2026.</p>

          <h2>O que é o Lança Já</h2>
          <p>
            Uma ferramenta que, a partir das suas respostas, escreve com inteligência artificial uma oferta, uma página de
            vendas, textos de anúncio e roteiros de vídeo, e publica a página num endereço do Lança Já.
          </p>

          <h2>O que fica com você</h2>
          <p>
            Você é responsável pelo que vende e pelo que publica. Antes de colocar a página no ar ou usar um anúncio, leia o
            texto e confirme que tudo é verdadeiro: preço, prazo, o que vem no produto, garantia e qualquer promessa. A
            inteligência artificial pode errar.
          </p>
          <p>
            Não é permitido usar o Lança Já para vender produto ilegal, falsificado, arma, remédio sem registro, conteúdo
            adulto, promessa de cura ou de ganho financeiro garantido, ou qualquer coisa que engane o comprador. Páginas assim
            podem ser tiradas do ar sem aviso.
          </p>

          <h2>Os textos são seus</h2>
          <p>
            O que é gerado a partir das suas respostas é seu para usar como quiser. A venda acontece fora do Lança Já, no
            checkout ou WhatsApp que você informar, e o Lança Já não participa dela.
          </p>

          <h2>Planos e pagamento</h2>
          <p>
            O plano grátis não pede cartão e tem os limites mostrados na página de planos. Os planos pagos são cobrados por mês
            pela plataforma de pagamento escolhida. Você pode pedir o dinheiro de volta em até 7 dias da compra e pode cancelar
            quando quiser; depois do cancelamento, o plano vale até o fim do período já pago. Se um pagamento for devolvido ou
            contestado, a conta volta para o plano grátis.
          </p>

          <h2>Disponibilidade</h2>
          <p>
            O serviço pode ficar fora do ar por manutenção ou falha de fornecedores. Se o Lança Já encerrar as atividades,
            avisaremos com pelo menos 30 dias para você baixar seus textos.
          </p>

          <h2>Contato</h2>
          <p>Dúvidas, pedidos e reclamações: {contato()}.</p>
        </div>
      </main>
      <Rodape />
    </>
  );
}
