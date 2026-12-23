import { NextResponse } from 'next/server';
import { store, atualizar, ConflitoDeVersao, JaExiste } from '@/lib/store';
import { iguais } from '@/lib/pagamentos';
import * as db from '@/lib/db';
import { kitDeExemplo, tratar } from '@/lib/gerar';
import { PLANOS } from '@/lib/plans';
import { respostasSchema } from '@/lib/kit';
import { slugDe } from '@/lib/slug';

// Teste de ponta a ponta do armazenamento. Só responde com a chave certa (SAUDE_CHAVE).
export async function GET(req: Request) {
  const chave = new URL(req.url).searchParams.get('chave');
  if (!process.env.SAUDE_CHAVE || !iguais(chave, process.env.SAUDE_CHAVE)) {
    return new NextResponse('Não encontrado', { status: 404 });
  }
  const passos: string[] = [];
  const ok = (cond: unknown, nome: string) => {
    if (!cond) throw new Error(`falhou: ${nome}`);
    passos.push(nome);
  };
  const s = store();
  const id = db.novoId(6);
  const chaveTeste = `saude/${id}.json`;
  try {
    await s.putJSON(chaveTeste, { n: 1 }, { onlyIfNew: true });
    const a = await s.getJSON<{ n: number }>(chaveTeste);
    ok(a?.value.n === 1, 'grava e lê');
    let barrou = false;
    try {
      await s.putJSON(chaveTeste, { n: 9 }, { onlyIfNew: true });
    } catch (e) {
      barrou = e instanceof JaExiste;
    }
    ok(barrou, 'não sobrescreve quando pede só novo');
    await s.putJSON(chaveTeste, { n: 2 }, { ifMatch: a!.etag });
    let conflito = false;
    try {
      await s.putJSON(chaveTeste, { n: 3 }, { ifMatch: a!.etag });
    } catch (e) {
      conflito = e instanceof ConflitoDeVersao;
    }
    ok(conflito, 'detecta versão antiga');
    await Promise.all(Array.from({ length: 5 }, () => atualizar<{ n: number }>(chaveTeste, { n: 0 }, (x) => ({ n: x.n + 1 }))));
    ok((await s.getJSON<{ n: number }>(chaveTeste))?.value.n === 7, 'contador com 5 gravações ao mesmo tempo');

    // Fluxo do produto
    const email = `saude-${id}@teste.invalid`;
    const u = await db.criarUsuario({ email, nome: 'Teste', senhaHash: 'x' });
    ok(u, 'cria conta');
    ok(await db.reservarLancamento(u!.id, 'gratis'), 'reserva lançamento');
    ok(!(await db.reservarLancamento(u!.id, 'gratis')), 'barra o segundo no grátis');
    const respostas = respostasSchema.parse({
      produto: 'Produto de teste', tipo: 'digital', publico: 'gente', problema: 'x', conteudo: 'y', tom: 'direto', tema: 'caderno',
    });
    const kit = tratar(kitDeExemplo(respostas, PLANOS.gratis), respostas, PLANOS.gratis);
    const salvo = { id: db.novoId(), dono: u!.id, criadoEm: new Date().toISOString(), respostas, kit, tema: 'caderno' as const, slug: null, plano: 'gratis' as const };
    await db.salvarKit(salvo);
    ok((await db.listarKits(u!.id)).length === 1, 'salva e lista');
    const slug = await db.publicar(salvo, `${slugDe('teste saude')}-${id.toLowerCase().replace(/[^a-z0-9]/g, '')}`);
    ok((await db.lerPagina(slug))?.id === salvo.id, 'publica e abre a página');
    await db.definirPlanoPorEmail(email, { plano: 'pro', ate: new Date(Date.now() + 60000).toISOString(), fonte: 'saude' });
    ok((await db.planoDoUsuario(u!.id)).plano === 'pro', 'webhook muda o plano');
    await db.apagarKit(u!.id, salvo.id);
    ok((await db.lerPagina(slug)) === null, 'apaga e tira do ar');

    // Limpeza
    await Promise.all([
      s.del(chaveTeste),
      s.del(`usuarios/${u!.id}.json`),
      s.del(`direitos/${u!.id}.json`),
      s.del(`uso/${u!.id}/${db.mesAtual()}.json`),
      s.del(`kits/${u!.id}/lista.json`),
    ]);
    return NextResponse.json({ ok: true, armazenamento: process.env.BLOB_STORE_ID ? 'blob' : 'outro', passos });
  } catch (e) {
    return NextResponse.json({ ok: false, passos, erro: String(e) }, { status: 500 });
  }
}
