import { lerSessao } from '@/lib/auth';
import { lerKit, planoDoUsuario } from '@/lib/db';
import { PLANOS } from '@/lib/plans';
import { renderizarPagina } from '@/lib/pagina';
import { urlBase } from '@/lib/sessao';
import { slugDe } from '@/lib/slug';

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await lerSessao();
  if (!s) return new Response('Entre na sua conta.', { status: 401 });
  const { id } = await params;
  const salvo = await lerKit(s.uid, id);
  if (!salvo) return new Response('Lançamento não encontrado.', { status: 404 });
  const { plano } = await planoDoUsuario(s.uid);
  if (!PLANOS[plano].exportarHtml) return new Response('Baixar o HTML faz parte dos planos Pro e Agência.', { status: 403 });
  const html = renderizarPagina({ kit: salvo.kit, respostas: salvo.respostas, tema: salvo.tema, selo: false, urlBase: urlBase() });
  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'content-disposition': `attachment; filename="${slugDe(salvo.kit.oferta.nome)}.html"`,
    },
  });
}
