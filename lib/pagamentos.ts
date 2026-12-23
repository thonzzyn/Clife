import 'server-only';
import { timingSafeEqual, createHash } from 'node:crypto';
import { isPlanId, type PlanId } from './plans';

export const DIAS_POR_PAGAMENTO = 35; // um mês e uns dias de folga pra renovação cair

export function iguais(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b) return false;
  const x = createHash('sha256').update(a).digest();
  const y = createHash('sha256').update(b).digest();
  return timingSafeEqual(x, y);
}

/** Lê um mapa JSON da variável de ambiente: {"codigo-do-produto-ou-plano": "criador"} */
export function mapaDePlanos(variavel: string | undefined): Record<string, PlanId> {
  if (!variavel) return {};
  try {
    const bruto = JSON.parse(variavel) as Record<string, string>;
    const saida: Record<string, PlanId> = {};
    for (const [chave, valor] of Object.entries(bruto)) if (isPlanId(valor)) saida[String(chave)] = valor;
    return saida;
  } catch {
    return {};
  }
}

export function acharPlano(mapa: Record<string, PlanId>, candidatos: unknown[]): PlanId | null {
  for (const c of candidatos) {
    if (c == null) continue;
    const chave = String(c);
    if (mapa[chave]) return mapa[chave];
  }
  return null;
}

export function validoAte(dias = DIAS_POR_PAGAMENTO): string {
  return new Date(Date.now() + dias * 24 * 60 * 60 * 1000).toISOString();
}

export function hashEmail(email: string): string {
  return createHash('sha256').update(email.trim().toLowerCase()).digest('hex').slice(0, 16);
}
