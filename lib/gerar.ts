import 'server-only';
import { generateText, Output, type LanguageModel } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { kitSchema, type Kit, type KitGerado, type Respostas } from './kit';
import { SISTEMA, montarPedido } from './prompt';
import { lerPreco, precoNoventaENove } from './preco';
import type { Plan } from './plans';

/**
 * Com GEMINI_API_KEY (ou GOOGLE_GENERATIVE_AI_API_KEY) usa a cota grátis do Google AI Studio.
 * Sem ela, usa o AI Gateway da Vercel (precisa de crédito na conta).
 */
function modelo(): LanguageModel {
  const chave = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (chave) return createGoogleGenerativeAI({ apiKey: chave })(process.env.AI_MODEL || 'gemini-3.8-flash');
  return process.env.AI_MODEL || 'google/gemini-3.8-flash';
}

export async function gerarKit(r: Respostas, plano: Plan): Promise<Kit> {
  const bruto = process.env.AI_MOCK === '1' ? kitDeExemplo(r, plano) : await chamarModelo(r, plano);
  return tratar(bruto, r, plano);
}

async function chamarModelo(r: Respostas, plano: Plan): Promise<KitGerado> {
  const { output } = await generateText({
    model: modelo(),
    system: SISTEMA,
    prompt: montarPedido(r, plano),
    output: Output.object({ schema: kitSchema }),
    temperature: 0.8,
    maxRetries: 2,
  });
  return output;
}

export function tratar(g: KitGerado, r: Respostas, plano: Plan): Kit {
  const doVendedor = precoNoventaENove(lerPreco(r.preco));
  const preco = doVendedor ?? precoNoventaENove(g.oferta.precoSugerido);
  const { precoSugerido: _ignorado, ...oferta } = g.oferta;
  void _ignorado;
  return {
    ...g,
    oferta: { ...oferta, preco },
    pagina: {
      ...g.pagina,
      dores: g.pagina.dores.slice(0, 4),
      beneficios: g.pagina.beneficios.slice(0, 6),
      faq: g.pagina.faq.slice(0, 7),
    },
    anuncios: g.anuncios.slice(0, plano.anuncios),
    roteiros: plano.roteiros ? g.roteiros.slice(0, 3) : [],
    avisos: g.avisos.slice(0, 6),
    sugestoes: g.sugestoes.slice(0, 4),
  };
}

/** Usado em desenvolvimento e testes (AI_MOCK=1). */
export function kitDeExemplo(r: Respostas, plano: Plan): KitGerado {
  return {
    oferta: {
      nome: r.produto.slice(0, 40),
      promessa: `${r.produto}: o que ${r.publico.split(' ').slice(0, 4).join(' ')} precisava`,
      subtitulo: `Feito pra ${r.publico}. Você recebe ${r.conteudo.slice(0, 80)}.`,
      paraQuem: r.publico,
      precoSugerido: 37,
      porQuePreco: 'Custa menos que um lanche fora de casa.',
      bonus: r.extras ? [{ nome: 'Bônus', descricao: r.extras }] : [],
      garantia: 'Se não gostar, você pede o dinheiro de volta em até 7 dias.',
      urgencia: null,
    },
    pagina: {
      cta: 'Quero o meu',
      dores: ['Você tenta e não sai do lugar.', 'Falta um passo a passo.', 'O tempo passa.'],
      virada: { titulo: 'Por que funciona', texto: r.problema },
      beneficios: [{ titulo: 'Ganho 1', texto: 'Texto do ganho.' }, { titulo: 'Ganho 2', texto: 'Outro ganho.' }],
      oQueVem: [{ item: r.produto, detalhe: r.conteudo }],
      praQuemE: [r.publico],
      praQuemNaoE: ['Quem procura atalho mágico.'],
      sobre: r.autoridade ? { titulo: 'Quem faz', texto: r.autoridade } : null,
      faq: [{ pergunta: 'Como recebo?', resposta: 'Logo depois do pagamento.' }],
      fechamento: { titulo: 'Bora começar', texto: 'Garantia de 7 dias.' },
    },
    anuncios: Array.from({ length: plano.anuncios }, (_, i) => ({
      angulo: `Ângulo ${i + 1}`,
      textoPrincipal: `Texto do anúncio ${i + 1} sobre ${r.produto}.`,
      titulo: r.produto.slice(0, 40),
      descricao: 'Saiba mais',
      imagem: 'Foto do produto na mão.',
    })),
    roteiros: plano.roteiros
      ? [{ titulo: 'Roteiro 1', gancho: 'Para tudo.', cenas: ['Cena 1', 'Cena 2'], chamada: 'Link na bio.', segundos: 20 }]
      : [],
    avisos: [],
    sugestoes: ['Peça para 3 pessoas testarem e contarem o resultado.'],
  };
}
