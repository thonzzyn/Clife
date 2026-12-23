'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { lerSessao } from '@/lib/auth';
import { apagarKit, despublicar, lerKit, paginasNoAr, planoDoUsuario, publicar, salvarKit, type TemaId } from '@/lib/db';
import { PLANOS } from '@/lib/plans';
import { linkDeCompra } from '@/lib/pagina';
import { slugDe } from '@/lib/slug';

async function kitDoUsuario(id: string) {
  const s = await lerSessao();
  if (!s) redirect('/entrar');
  const kit = await lerKit(s.uid, id);
  if (!kit) redirect('/painel');
  return { s, kit };
}

export type EstadoAcao = { erro?: string; ok?: string };

export async function publicarPagina(id: string, _: EstadoAcao): Promise<EstadoAcao> {
  const { s, kit } = await kitDoUsuario(id);
  if (kit.slug) return { ok: 'A página já está no ar.' };
  const { plano } = await planoDoUsuario(s.uid);
  const limite = PLANOS[plano].paginasNoAr;
  if ((await paginasNoAr(s.uid)) >= limite) {
    return { erro: `Seu plano deixa ${limite} ${limite === 1 ? 'página' : 'páginas'} no ar. Tire outra do ar ou veja os planos.` };
  }
  await publicar(kit, slugDe(kit.kit.oferta.nome));
  revalidatePath(`/painel/kit/${id}`);
  return { ok: 'Página no ar.' };
}

export async function tirarDoAr(id: string) {
  const { kit } = await kitDoUsuario(id);
  await despublicar(kit);
  revalidatePath(`/painel/kit/${id}`);
}

export async function trocarTema(id: string, form: FormData) {
  const { kit } = await kitDoUsuario(id);
  const tema = String(form.get('tema'));
  if (tema === 'caderno' || tema === 'noite' || tema === 'feira') {
    kit.tema = tema as TemaId;
    await salvarKit(kit);
  }
  revalidatePath(`/painel/kit/${id}`);
}

export async function trocarLink(id: string, _: EstadoAcao, form: FormData): Promise<EstadoAcao> {
  const { kit } = await kitDoUsuario(id);
  const link = String(form.get('link') ?? '').trim().slice(0, 300);
  if (link && !linkDeCompra(link, kit.kit.oferta.nome)) {
    return { erro: 'Use um link que comece com https:// ou um número de WhatsApp com DDD.' };
  }
  kit.respostas.link = link;
  await salvarKit(kit);
  revalidatePath(`/painel/kit/${id}`);
  return { ok: link ? 'Link de compra salvo.' : 'Link de compra removido.' };
}

export async function excluirKit(id: string) {
  const { s } = await kitDoUsuario(id);
  await apagarKit(s.uid, id);
  redirect('/painel');
}
