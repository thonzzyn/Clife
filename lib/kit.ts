import { z } from 'zod';

// ---------- As 10 perguntas ----------
export const TIPOS = { digital: 'Produto digital', fisico: 'Produto físico', servico: 'Serviço' } as const;
export const TONS = {
  direto: 'Direto e objetivo',
  proximo: 'Próximo, de conversa',
  divertido: 'Leve e bem-humorado',
  serio: 'Sério e técnico',
} as const;
export const TEMAS = {
  caderno: 'Caderno: claro, tinta azul e marca-texto',
  noite: 'Noite: escuro, com destaque amarelo',
  feira: 'Feira: cores fortes de cartaz',
} as const;

const texto = (max: number) => z.string().trim().max(max);

export const respostasSchema = z.object({
  produto: texto(200).min(2, 'Diga o que você vende.'),
  tipo: z.enum(['digital', 'fisico', 'servico']),
  publico: texto(400).min(2, 'Diga pra quem é.'),
  problema: texto(600).min(2, 'Diga o que a pessoa quer resolver.'),
  conteudo: texto(1500).min(2, 'Diga o que a pessoa recebe.'),
  autoridade: texto(800).optional().default(''),
  preco: texto(40).optional().default(''),
  extras: texto(800).optional().default(''),
  link: texto(300).optional().default(''),
  tom: z.enum(['direto', 'proximo', 'divertido', 'serio']),
  tema: z.enum(['caderno', 'noite', 'feira']),
});
export type Respostas = z.infer<typeof respostasSchema>;

// ---------- O que a IA devolve ----------
const item = z.object({ titulo: z.string(), texto: z.string() });

export const kitSchema = z.object({
  oferta: z.object({
    nome: z.string().describe('Nome curto do produto, como o vendedor chamaria. Até 40 caracteres.'),
    promessa: z.string().describe('Título principal da página: o resultado que a pessoa quer, sem exagero. Até 90 caracteres.'),
    subtitulo: z.string().describe('Uma ou duas frases dizendo pra quem é e o que recebe.'),
    paraQuem: z.string().describe('Descrição curta do comprador ideal.'),
    precoSugerido: z.number().describe('Preço em reais. Use o preço que o vendedor informou; se não informou, sugira um preço justo para iniciante.'),
    porQuePreco: z.string().describe('Uma frase explicando por que esse preço faz sentido para quem compra.'),
    bonus: z.array(z.object({ nome: z.string(), descricao: z.string() })).describe('Somente bônus que o vendedor disse que tem. Lista vazia se ele não citou nenhum.'),
    garantia: z.string().describe('Texto da garantia. No mínimo 7 dias, como manda o Código de Defesa do Consumidor para compras pela internet.'),
    urgencia: z.string().nullable().describe('Motivo real para comprar agora, só se existir nas respostas. Senão null.'),
  }),
  pagina: z.object({
    cta: z.string().describe('Texto do botão de compra, dizendo o que acontece ao clicar. Até 28 caracteres.'),
    dores: z.array(z.string()).describe('3 situações concretas que o comprador vive hoje, na voz dele.'),
    virada: item.describe('Por que este produto resolve: o jeito diferente, explicado sem mistério.'),
    beneficios: z.array(item).describe('3 a 5 ganhos concretos, cada um ligado a algo que vem no produto.'),
    oQueVem: z.array(z.object({ item: z.string(), detalhe: z.string() })).describe('Cada coisa que a pessoa recebe, com detalhe prático (formato, tamanho, quantidade, prazo).'),
    praQuemE: z.array(z.string()).describe('2 a 4 perfis para quem é.'),
    praQuemNaoE: z.array(z.string()).describe('1 a 3 perfis para quem não é, com honestidade.'),
    sobre: item.nullable().describe('Quem vende e por que confiar, só com fatos dados pelo vendedor. Null se ele não contou nada.'),
    faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).describe('5 perguntas reais de quem vai comprar: entrega, acesso, pagamento, dúvida principal, garantia.'),
    fechamento: item.describe('Chamada final, curta, lembrando o principal ganho e a garantia.'),
  }),
  anuncios: z
    .array(
      z.object({
        angulo: z.string().describe('Nome curto do ângulo, ex.: dor, curiosidade, prova, comparação.'),
        textoPrincipal: z.string().describe('Texto principal do anúncio da Meta, 2 a 5 frases, com quebra de linha.'),
        titulo: z.string().describe('Título do anúncio, até 40 caracteres.'),
        descricao: z.string().describe('Descrição curta, até 30 caracteres.'),
        imagem: z.string().describe('Ideia de imagem ou vídeo para o criativo, descrita em uma frase.'),
      }),
    )
    .describe('Anúncios para Facebook e Instagram.'),
  roteiros: z
    .array(
      z.object({
        titulo: z.string(),
        gancho: z.string().describe('O que se fala ou mostra nos 3 primeiros segundos.'),
        cenas: z.array(z.string()).describe('3 a 6 cenas curtas, cada uma com o que aparece e o que se fala.'),
        chamada: z.string().describe('Fala final pedindo a ação.'),
        segundos: z.number().describe('Duração total aproximada, de 15 a 45.'),
      }),
    )
    .describe('Roteiros de vídeo curto para Reels e TikTok.'),
  avisos: z.array(z.string()).describe('Alertas para o vendedor: promessas que a Meta pode recusar, informações que faltam, algo para conferir.'),
  sugestoes: z.array(z.string()).describe('Até 4 ideias práticas para deixar a oferta mais forte (prova para coletar, bônus possível, ajuste de preço). Ficam só no painel, não vão para a página.'),
});
export type KitGerado = z.infer<typeof kitSchema>;

// Kit já tratado (preço com ,99, listas cortadas pelo plano)
export type Kit = Omit<KitGerado, 'oferta'> & {
  oferta: Omit<KitGerado['oferta'], 'precoSugerido'> & { preco: number | null };
};
