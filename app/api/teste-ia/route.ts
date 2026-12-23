// Rota TEMPORÁRIA: testa a IA com 3 exemplos fixos, sem salvar nada.
// Só responde com ?chave= igual a TESTE_CHAVE. Apagar depois do teste.
import { NextResponse } from 'next/server';
import { gerarKit } from '@/lib/gerar';
import { PLANOS } from '@/lib/plans';
import { respostasSchema } from '@/lib/kit';
import { iguais } from '@/lib/pagamentos';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;

const EXEMPLOS = [
  {
    produto: 'Apostila de bolos de pote pra vender',
    tipo: 'digital',
    publico: 'mulheres que querem renda extra em casa',
    problema: 'ganhar um dinheiro sem sair de casa e sem gastar muito pra começar',
    conteudo: 'PDF com 25 receitas de bolo de pote, custo de cada uma e preço de venda sugerido',
    autoridade: 'vendo bolo de pote no bairro há 3 anos',
    preco: '27',
    extras: '',
    link: '',
    tom: 'proximo',
    tema: 'caderno',
  },
  {
    produto: 'Cooler térmico 12 litros',
    tipo: 'fisico',
    publico: 'quem vai à praia no fim de semana em Salvador',
    problema: 'manter a bebida gelada o dia todo na areia',
    conteudo: 'cooler de 12 litros com alça, cabe 18 latas, mantém gelo por até 24 horas segundo o fabricante',
    autoridade: '',
    preco: '149',
    extras: 'entrega em Lauro de Freitas e Salvador',
    link: '',
    tom: 'direto',
    tema: 'feira',
  },
  {
    produto: 'Limpeza de piscina mensal',
    tipo: 'servico',
    publico: 'donos de casa com piscina em Lauro de Freitas',
    problema: 'piscina verde e falta de tempo pra cuidar',
    conteudo: '4 visitas por mês com aspiração, escovação e tratamento da água',
    autoridade: 'atendo condomínios da região',
    preco: '',
    extras: '',
    link: '',
    tom: 'serio',
    tema: 'noite',
  },
];

export async function GET(req: Request) {
  const chave = process.env.TESTE_CHAVE;
  const dada = new URL(req.url).searchParams.get('chave') ?? '';
  if (!chave || !iguais(dada, chave)) return new NextResponse('não', { status: 404 });
  const n = Number(new URL(req.url).searchParams.get('n') ?? '0');
  const r = respostasSchema.parse(EXEMPLOS[Math.max(0, Math.min(2, n))]);
  const inicio = Date.now();
  try {
    const kit = await gerarKit(r, PLANOS.pro);
    return NextResponse.json({ ok: true, ms: Date.now() - inicio, kit });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, ms: Date.now() - inicio, erro: msg.slice(0, 500) });
  }
}
