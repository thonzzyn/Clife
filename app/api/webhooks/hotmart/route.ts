import { NextResponse } from 'next/server';
import { definirPlanoPorEmail, encerrarPlanoPorEmail, registrarEvento } from '@/lib/db';
import { acharPlano, hashEmail, iguais, mapaDePlanos, validoAte } from '@/lib/pagamentos';

// Hotmart Webhook 2.0: o token vem no cabeçalho X-HOTMART-HOTTOK.
const LIBERA = new Set(['PURCHASE_APPROVED', 'PURCHASE_COMPLETE', 'SUBSCRIPTION_CHARGE_SUCCESS']);
const CORTA = new Set(['PURCHASE_REFUNDED', 'PURCHASE_CHARGEBACK', 'PURCHASE_CANCELED', 'PURCHASE_PROTEST']);

type Corpo = {
  event?: string;
  data?: {
    buyer?: { email?: string };
    subscriber?: { email?: string };
    product?: { id?: number | string; ucode?: string };
    purchase?: { transaction?: string; offer?: { code?: string } };
    subscription?: { plan?: { id?: number | string; name?: string } };
  };
};

export async function POST(req: Request) {
  if (!iguais(req.headers.get('x-hotmart-hottok'), process.env.HOTMART_HOTTOK)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const corpo = (await req.json().catch(() => null)) as Corpo | null;
  if (!corpo?.event) return NextResponse.json({ ok: false }, { status: 400 });

  const d = corpo.data ?? {};
  const email = d.buyer?.email || d.subscriber?.email || '';
  const plano = acharPlano(mapaDePlanos(process.env.HOTMART_PLANOS), [
    d.purchase?.offer?.code,
    d.subscription?.plan?.id,
    d.subscription?.plan?.name,
    d.product?.id,
    d.product?.ucode,
  ]);

  await registrarEvento('hotmart', {
    evento: corpo.event,
    produto: d.product?.id ?? null,
    oferta: d.purchase?.offer?.code ?? null,
    planoHotmart: d.subscription?.plan?.name ?? null,
    planoLancaJa: plano,
    email: email ? hashEmail(email) : null,
    quando: new Date().toISOString(),
  });

  if (!email) return NextResponse.json({ ok: true, ignorado: 'sem e-mail' });

  if (LIBERA.has(corpo.event) && plano) {
    await definirPlanoPorEmail(email, { plano, ate: validoAte(), fonte: 'hotmart', pedido: d.purchase?.transaction });
  } else if (CORTA.has(corpo.event)) {
    await encerrarPlanoPorEmail(email, 'hotmart');
  }
  // Cancelamento de assinatura (SUBSCRIPTION_CANCELLATION): o acesso vai até o fim do período já pago.
  return NextResponse.json({ ok: true });
}
