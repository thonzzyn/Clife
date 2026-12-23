import Link from 'next/link';
import Cabecalho from '@/components/Cabecalho';
import Rodape from '@/components/Rodape';
import Planos from '@/components/Planos';
import { lerSessao } from '@/lib/auth';

const PERGUNTAS = [
  {
    p: 'Serve pra produto físico?',
    r: 'Serve. Cooler, roupa, doce, peça de artesanato: a página leva o cliente direto pro seu WhatsApp ou pro checkout que você já usa. Serviço também entra, como aula, consultoria ou manutenção.',
  },
  {
    p: 'Preciso saber escrever ou mexer com site?',
    r: 'Não. Você responde como responderia a um amigo, e o Lança Já transforma isso em oferta, página e anúncio. O que você precisa fazer é conferir se está tudo verdadeiro antes de publicar.',
  },
  {
    p: 'Onde a página fica?',
    r: 'Num endereço do Lança Já, no formato lanca-ja.vercel.app/p/nome-do-produto. Nos planos Pro e Agência você também baixa o HTML e hospeda onde quiser.',
  },
  {
    p: 'Quem recebe o dinheiro da venda?',
    r: 'Você. O botão da página aponta pro seu checkout (Hotmart, Kiwify, Perfect Pay, Mercado Pago) ou pro seu WhatsApp. O Lança Já não fica com parte de nada.',
  },
  {
    p: 'A IA pode escrever alguma coisa errada?',
    r: 'Pode, por isso ela só usa o que você contou e marca num aviso amarelo o que merece atenção, como uma promessa que a Meta costuma recusar. Você lê tudo antes de colocar no ar.',
  },
  {
    p: 'Como cancelo um plano pago?',
    r: 'Pela plataforma onde você assinou, sem multa. O plano continua valendo até o fim do mês que você já pagou. E nos primeiros 7 dias você pode pedir o dinheiro de volta.',
  },
];

export default async function Inicio() {
  const logado = Boolean(await lerSessao());
  return (
    <>
      <Cabecalho />
      <main>
        <div className="faixa-cartolina">
          <div className="largura heroi">
            <div>
              <h1 className="cartaz">Responda 10 perguntas. Saia com a página de vendas no ar.</h1>
              <p className="apoio">
                Pra quem vai vender o primeiro produto e trava na hora de escrever. Você conta o que vende e pra quem; o Lança
                Já monta a oferta com preço, a página com o seu link de compra e os anúncios pra Facebook e Instagram.
              </p>
              <div className="linha-acoes">
                <Link className="botao" href={logado ? '/painel/novo' : '/criar-conta'}>
                  {logado ? 'Criar um lançamento' : 'Criar conta grátis'}
                </Link>
                <a className="botao vazado" href="#exemplo">
                  Ver um exemplo
                </a>
              </div>
              <p className="miuda">Sem cartão. O primeiro lançamento de cada mês é grátis.</p>
            </div>
            <div className="etiqueta-preco" aria-label="Exemplo do que sai pronto">
              <p className="nome">Cooler de praia 12 litros</p>
              <p className="valor">
                R$ 139<small>,99</small>
              </p>
              <ul>
                <li>Oferta com brinde e troca em 7 dias</li>
                <li>Página no ar com botão pro WhatsApp</li>
                <li>5 anúncios com ângulos diferentes</li>
                <li>3 roteiros pra Reels e TikTok</li>
              </ul>
              <p className="rodinha">Exemplo de um lançamento no plano Pro</p>
            </div>
          </div>
        </div>

        <section className="bloco" aria-labelledby="como">
          <div className="largura">
            <h2 id="como" className="cartaz">Como funciona</h2>
            <p className="intro">Leva uns cinco minutos do seu lado. O resto sai pronto pra você conferir.</p>
            <ol className="passos">
              <li>
                <h3>Você responde</h3>
                <p>O que vende, pra quem, o que vem junto, quanto quer cobrar e onde a pessoa paga. São dez perguntas curtas.</p>
              </li>
              <li>
                <h3>O Lança Já monta</h3>
                <p>Oferta com preço terminando em ,99, garantia de 7 dias, página de vendas, anúncios e, no Pro, roteiros de vídeo.</p>
              </li>
              <li>
                <h3>Você confere e publica</h3>
                <p>Lê tudo, escolhe o visual, cola o link do checkout ou do WhatsApp e coloca a página no ar com um clique.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="bloco" id="exemplo" aria-labelledby="titulo-exemplo" style={{ background: 'var(--fundo-app)' }}>
          <div className="largura">
            <h2 id="titulo-exemplo" className="cartaz">O formato do que sai</h2>
            <p className="intro">
              Exemplo com um cooler vendido pelo WhatsApp em Salvador. O texto do seu produto sai a partir das suas respostas.
            </p>
            <div className="exemplo">
              <div className="cartao-exemplo">
                <h3>Topo da página</h3>
                <p className="promessa">Bebida gelada do primeiro mergulho até a hora de ir embora</p>
                <p>Cooler de 12 litros pra família que passa o domingo na praia. Cabe 18 latas e vai no ombro.</p>
                <p>
                  <strong style={{ color: 'var(--preco)', fontSize: '1.4rem' }}>R$ 139,99</strong> · troca em 7 dias
                </p>
              </div>
              <div className="cartao-exemplo">
                <h3>Um dos anúncios</h3>
                <p>
                  Sabe aquela lata que já está morna antes do almoço chegar na barraca? Pois é.
                </p>
                <p>
                  Esse cooler tem parede dupla e segura o gelo o dia todo (até 24 horas, segundo o fabricante). Entrega em Salvador e
                  Lauro em até 2 dias.
                </p>
                <p className="texto-suave">Título: Cooler 12 L com alça de ombro</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bloco" aria-labelledby="nao-faz">
          <div className="largura">
            <h2 id="nao-faz" className="cartaz">O que o Lança Já não faz</h2>
            <p className="intro">Porque página que mente até vende uma vez. Depois vira reclamação.</p>
            <ul className="nao-faz">
              <li>Não inventa depoimento, número de clientes nem resultado. Se você não contou, não aparece na página.</li>
              <li>Não promete que alguém vai emagrecer, ganhar dinheiro ou ficar bonito em tantos dias. A Meta recusa esse anúncio, e o comprador desconfia.</li>
              <li>Não coloca contador falso nem &quot;últimas vagas&quot;. Prazo só entra se ele existir de verdade.</li>
              <li>Não fica com parte da sua venda. O dinheiro vai direto pro seu checkout ou pro seu WhatsApp.</li>
            </ul>
          </div>
        </section>

        <section className="bloco" aria-labelledby="titulo-planos" style={{ background: 'var(--fundo-app)' }}>
          <div className="largura">
            <h2 id="titulo-planos" className="cartaz">Planos</h2>
            <p className="intro">Comece no grátis. Quando quiser mais lançamentos ou tirar o selo da página, troque de plano.</p>
            <Planos logado={logado} />
          </div>
        </section>

        <section className="bloco" aria-labelledby="duvidas">
          <div className="largura">
            <h2 id="duvidas" className="cartaz">Perguntas</h2>
            <div className="perguntas">
              {PERGUNTAS.map((q) => (
                <details key={q.p}>
                  <summary>{q.p}</summary>
                  <p>{q.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="faixa-cartolina">
          <div className="largura final">
            <h2 className="cartaz">O produto você já tem. Falta a página.</h2>
            <p style={{ margin: '16px 0 26px', fontSize: '1.15rem' }}>O primeiro lançamento é grátis e não pede cartão.</p>
            <Link className="botao" href={logado ? '/painel/novo' : '/criar-conta'}>
              {logado ? 'Criar um lançamento' : 'Criar conta grátis'}
            </Link>
          </div>
        </div>
      </main>
      <Rodape />
    </>
  );
}
