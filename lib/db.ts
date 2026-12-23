import 'server-only';
import { randomBytes } from 'node:crypto';
import { store, atualizar, JaExiste } from './store';
import { idDoEmail, normalizarEmail } from './auth';
import { PLANOS, type PlanId, isPlanId } from './plans';
import type { Respostas, Kit } from './kit';

export type Usuario = {
  id: string;
  email: string;
  nome: string;
  senha: string; // hash
  criadoEm: string;
};

export type Direito = {
  plano: PlanId;
  ate: string; // ISO
  fonte: string; // hotmart | perfectpay | manual
  atualizadoEm: string;
  pedido?: string;
};

export type ItemDaLista = { id: string; titulo: string; criadoEm: string; slug?: string | null };

export type KitSalvo = {
  id: string;
  dono: string;
  criadoEm: string;
  respostas: Respostas;
  kit: Kit;
  tema: TemaId;
  slug: string | null;
  plano: PlanId; // plano usado para gerar
};

export type TemaId = 'caderno' | 'noite' | 'feira';

const k = {
  usuario: (id: string) => `usuarios/${id}.json`,
  direito: (id: string) => `direitos/${id}.json`,
  uso: (id: string, mes: string) => `uso/${id}/${mes}.json`,
  lista: (id: string) => `kits/${id}/lista.json`,
  kit: (id: string, kitId: string) => `kits/${id}/${kitId}.json`,
  pagina: (slug: string) => `paginas/${slug}.json`,
};

export function novoId(bytes = 8): string {
  return randomBytes(bytes).toString('base64url');
}

export function mesAtual(d = new Date()): string {
  // Mês no fuso de Brasília
  const br = new Date(d.getTime() - 3 * 60 * 60 * 1000);
  return br.toISOString().slice(0, 7);
}

// ---------- Usuários ----------
export async function buscarUsuarioPorEmail(email: string): Promise<Usuario | null> {
  const r = await store().getJSON<Usuario>(k.usuario(idDoEmail(email)));
  return r?.value ?? null;
}

export async function criarUsuario(dados: { email: string; nome: string; senhaHash: string }): Promise<Usuario | null> {
  const email = normalizarEmail(dados.email);
  const u: Usuario = {
    id: idDoEmail(email),
    email,
    nome: dados.nome.trim().slice(0, 80),
    senha: dados.senhaHash,
    criadoEm: new Date().toISOString(),
  };
  try {
    await store().putJSON(k.usuario(u.id), u, { onlyIfNew: true });
    return u;
  } catch (e) {
    if (e instanceof JaExiste) return null;
    throw e;
  }
}

// ---------- Plano ----------
export async function planoDoUsuario(uid: string): Promise<{ plano: PlanId; ate: string | null }> {
  const r = await store().getJSON<Direito>(k.direito(uid));
  if (!r || !isPlanId(r.value.plano)) return { plano: 'gratis', ate: null };
  if (new Date(r.value.ate).getTime() < Date.now()) return { plano: 'gratis', ate: null };
  return { plano: r.value.plano, ate: r.value.ate };
}

/** Grava o plano pago a partir do e-mail do comprador. Funciona mesmo antes de a pessoa criar a conta. */
export async function definirPlanoPorEmail(email: string, d: Omit<Direito, 'atualizadoEm'>) {
  const uid = idDoEmail(email);
  await store().putJSON(k.direito(uid), { ...d, atualizadoEm: new Date().toISOString() });
}

export async function encerrarPlanoPorEmail(email: string, fonte: string) {
  const uid = idDoEmail(email);
  await store().putJSON(k.direito(uid), {
    plano: 'gratis',
    ate: new Date().toISOString(),
    fonte,
    atualizadoEm: new Date().toISOString(),
  } satisfies Direito);
}

// ---------- Uso do mês ----------
export async function usoDoMes(uid: string): Promise<number> {
  const r = await store().getJSON<{ kits: number }>(k.uso(uid, mesAtual()));
  return r?.value.kits ?? 0;
}

/** Reserva um lançamento do mês. Devolve false se o limite do plano já acabou. */
export async function reservarLancamento(uid: string, plano: PlanId): Promise<boolean> {
  const limite = PLANOS[plano].kitsPorMes;
  let ok = false;
  await atualizar<{ kits: number }>(k.uso(uid, mesAtual()), { kits: 0 }, (atual) => {
    if (atual.kits >= limite) {
      ok = false;
      return atual;
    }
    ok = true;
    return { kits: atual.kits + 1 };
  });
  return ok;
}

export async function devolverLancamento(uid: string) {
  await atualizar<{ kits: number }>(k.uso(uid, mesAtual()), { kits: 0 }, (a) => ({ kits: Math.max(0, a.kits - 1) }));
}

// ---------- Lançamentos (kits) ----------
export async function listarKits(uid: string): Promise<ItemDaLista[]> {
  const r = await store().getJSON<ItemDaLista[]>(k.lista(uid));
  return r?.value ?? [];
}

export async function salvarKit(kit: KitSalvo) {
  await store().putJSON(k.kit(kit.dono, kit.id), kit);
  await atualizar<ItemDaLista[]>(k.lista(kit.dono), [], (lista) => {
    const item: ItemDaLista = { id: kit.id, titulo: kit.kit.oferta.nome, criadoEm: kit.criadoEm, slug: kit.slug };
    const resto = lista.filter((i) => i.id !== kit.id);
    return [item, ...resto].slice(0, 500);
  });
}

export async function lerKit(uid: string, kitId: string): Promise<KitSalvo | null> {
  if (!/^[A-Za-z0-9_-]{6,40}$/.test(kitId)) return null;
  const r = await store().getJSON<KitSalvo>(k.kit(uid, kitId));
  return r?.value ?? null;
}

export async function apagarKit(uid: string, kitId: string) {
  const kit = await lerKit(uid, kitId);
  if (!kit) return;
  if (kit.slug) await store().del(k.pagina(kit.slug));
  await store().del(k.kit(uid, kitId));
  await atualizar<ItemDaLista[]>(k.lista(uid), [], (lista) => lista.filter((i) => i.id !== kitId));
}

// ---------- Páginas públicas ----------
export type Ponteiro = { dono: string; kitId: string };

export async function lerPagina(slug: string): Promise<KitSalvo | null> {
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  const r = await store().getJSON<Ponteiro>(k.pagina(slug));
  if (!r) return null;
  const kit = await lerKit(r.value.dono, r.value.kitId);
  if (!kit || kit.slug !== slug) return null;
  return kit;
}

export async function paginasNoAr(uid: string): Promise<number> {
  const lista = await listarKits(uid);
  return lista.filter((i) => i.slug).length;
}

/** Publica com o primeiro slug livre a partir da base. */
export async function publicar(kit: KitSalvo, base: string): Promise<string> {
  if (kit.slug) return kit.slug;
  for (let i = 0; i < 20; i++) {
    const slug = i === 0 ? base : `${base}-${i + 1}`;
    try {
      await store().putJSON(k.pagina(slug), { dono: kit.dono, kitId: kit.id } satisfies Ponteiro, { onlyIfNew: true });
      kit.slug = slug;
      await salvarKit(kit);
      return slug;
    } catch (e) {
      if (e instanceof JaExiste) continue;
      throw e;
    }
  }
  throw new Error('Não achei um endereço livre para a página.');
}

export async function despublicar(kit: KitSalvo) {
  if (!kit.slug) return;
  await store().del(k.pagina(kit.slug));
  kit.slug = null;
  await salvarKit(kit);
}

export async function registrarEvento(fonte: string, corpo: unknown) {
  const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${novoId(4)}`;
  await store().putJSON(`eventos/${fonte}/${id}.json`, corpo);
}
