import { NextResponse } from 'next/server';
import { definirPlanoPorEmail, encerrarPlanoPorEmail, registrarEvento } from '@/lib/db';
import { acharPlano, hashEmail, iguais, mapaDePlanos, validoAte } from '@/lib/pagamentos';

// Perfect Pay: o token público vem no corpo. Status: 2 aprovado, 10 concluído,
// 6 cancelado, 7 devolvido, 9 chargeback. Confira com um evento de teste antes de ligar.
const LIBERA = new Set([2, 10]);
const CORTA = new Set([6, 7, 9]);

type Corpo = {
  token?: string;
  code?: string;
  sale_status_enum?: number | string;
  customer?: { email?: string };
  product?: { code?: string };
  plan?: { code?: string; name?: string };
};

export async function POST(req: Request) {
  const tipo = req.headers.get('content-type') || '';
  let corpo: Corpo | null = null;
  if (tipo.includes('application/json')) corpo = (await req.json().catch(() => null)) as Corpo | null;
  else {
    const f = await req.formData().catch(() => null);
    if (f) corpo = JSON.parse(JSON.stringify(Object.fromEntries(f))) as Corpo;
  }
  if (!corpo || !iguais(corpo.token, process.env.PERFECTPAY_TOKEN)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const status = Number(corpo.sale_status_enum);
  const email = corpo.customer?.email || '';
  const plano = acharPlano(mapaDePlanos(process.env.PERFECTPAY_PLANOS), [corpo.plan?.code, corpo.product?.code]);

  await registrarEvento('perfectpay', {
    status,
    produto: corpo.product?.code ?? null,
    planoPerfectPay: corpo.plan?.code ?? null,
    planoLancaJa: plano,
    email: email ? hashEmail(email) : null,
    quando: new Date().toISOString(),
  });

  if (!email) return NextResponse.json({ ok: true, ignorado: 'sem e-mail' });
  if (LIBERA.has(status) && plano) {
    await definirPlanoPorEmail(email, { plano, ate: validoAte(), fonte: 'perfectpay', pedido: corpo.code });
  } else if (CORTA.has(status)) {
    await encerrarPlanoPorEmail(email, 'perfectpay');
  }
  return NextResponse.json({ ok: true });
}
