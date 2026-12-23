'use server';

import { redirect } from 'next/navigation';
import { lerSessao } from '@/lib/auth';
import { devolverLancamento, novoId, planoDoUsuario, reservarLancamento, salvarKit } from '@/lib/db';
import { gerarKit } from '@/lib/gerar';
import { respostasSchema } from '@/lib/kit';
import { PLANOS } from '@/lib/plans';

export type EstadoNovo = { erro?: string; campos?: Record<string, string> };

const CAMPOS = ['produto', 'tipo', 'publico', 'problema', 'conteudo', 'autoridade', 'preco', 'extras', 'link', 'tom', 'tema'] as const;

export async function gerarLancamento(_: EstadoNovo, form: FormData): Promise<EstadoNovo> {
  const s = await lerSessao();
  if (!s) redirect('/entrar?volta=/painel/novo');

  const campos: Record<string, string> = {};
  for (const c of CAMPOS) campos[c] = String(form.get(c) ?? '');

  const r = respostasSchema.safeParse(campos);
  if (!r.success) return { erro: r.error.issues[0]?.message ?? 'Confira as respostas.', campos };

  const { plano: planoId } = await planoDoUsuario(s.uid);
  const plano = PLANOS[planoId];
  const reservou = await reservarLancamento(s.uid, planoId);
  if (!reservou) {
    return { erro: `Os ${plano.kitsPorMes} lançamentos do plano ${plano.nome} deste mês acabaram. Veja os planos pra fazer mais.`, campos };
  }

  let id: string;
  try {
    const kit = await gerarKit(r.data, plano);
    id = novoId();
    await salvarKit({
      id,
      dono: s.uid,
      criadoEm: new Date().toISOString(),
      respostas: r.data,
      kit,
      tema: r.data.tema,
      slug: null,
      plano: planoId,
    });
  } catch (e) {
    console.error('Falha ao gerar lançamento', e);
    await devolverLancamento(s.uid);
    return {
      erro: 'Não consegui montar o lançamento agora. Suas respostas continuam aqui e esse lançamento não contou no seu limite. Tente de novo em um minuto.',
      campos,
    };
  }
  redirect(`/painel/kit/${id}`);
}
