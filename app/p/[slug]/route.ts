import { lerPagina, planoDoUsuario } from '@/lib/db';
import { PLANOS } from '@/lib/plans';
import { renderizarPagina } from '@/lib/pagina';
import { urlBase } from '@/lib/sessao';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const kit = await lerPagina(slug);
  if (!kit) {
    return new Response('<!doctype html><meta charset="utf-8"><title>Página não encontrada</title><p style="font-family:system-ui;padding:40px">Essa página não existe ou saiu do ar.</p>', {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    });
  }
  const { plano } = await planoDoUsuario(kit.dono);
  const base = urlBase();
  const html = renderizarPagina({
    kit: kit.kit,
    respostas: kit.respostas,
    tema: kit.tema,
    selo: PLANOS[plano].selo,
    urlBase: base,
    urlPagina: `${base}/p/${slug}`,
  });
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, s-maxage=60, stale-while-revalidate=300',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src https: data:; base-uri 'none'; form-action 'none'",
    },
  });
}
