// Roda com: STORAGE=fs DATA_DIR=/tmp/lj-teste AI_MOCK=1 node --conditions=react-server --import tsx scripts/teste-local.ts
import assert from 'node:assert/strict';
import { rm } from 'node:fs/promises';
import { precoNoventaENove, lerPreco } from '../lib/preco';
import { slugDe } from '../lib/slug';
import { linkDeCompra, renderizarPagina } from '../lib/pagina';
import { gerarKit } from '../lib/gerar';
import { PLANOS } from '../lib/plans';
import { respostasSchema } from '../lib/kit';
import * as db from '../lib/db';
import { hashSenha, conferirSenha } from '../lib/auth';
import { acharPlano, mapaDePlanos } from '../lib/pagamentos';

async function main() {
  await rm(process.env.DATA_DIR!, { recursive: true, force: true });

  // Preço
  assert.equal(precoNoventaENove(47), 47.99);
  assert.equal(precoNoventaENove(47.9), 47.99);
  assert.equal(precoNoventaENove(139), 139.99);
  assert.equal(precoNoventaENove(0), null);
  assert.equal(lerPreco('R$ 1.234,56'), 1234.56);
  assert.equal(lerPreco('47,90'), 47.9);
  assert.equal(lerPreco('abc'), null);

  // Slug
  assert.equal(slugDe('Cooler Térmico 12 Litros!'), 'cooler-termico-12-litros');
  assert.equal(slugDe('ó'), 'pagina-o');

  // Link de compra
  assert.equal(linkDeCompra('javascript:alert(1)', 'x'), null);
  assert.equal(linkDeCompra('http://site.com', 'x'), null);
  assert.ok(linkDeCompra('https://pay.hotmart.com/A1', 'x')?.href.startsWith('https://pay.hotmart.com/'));
  const zap = linkDeCompra('(71) 99999-1234', 'Cooler');
  assert.ok(zap?.href.startsWith('https://wa.me/5571999991234?text='));
  assert.equal(zap?.whatsapp, true);

  // Senha
  const h = await hashSenha('segredo123');
  assert.ok(await conferirSenha('segredo123', h));
  assert.ok(!(await conferirSenha('errada', h)));

  // Usuário, plano e limites
  const u = await db.criarUsuario({ email: 'Teste@Exemplo.com ', nome: 'Teste', senhaHash: h });
  assert.ok(u);
  assert.equal(await db.criarUsuario({ email: 'teste@exemplo.com', nome: 'Outro', senhaHash: h }), null, 'e-mail repetido');
  assert.equal((await db.planoDoUsuario(u!.id)).plano, 'gratis');
  assert.equal(await db.reservarLancamento(u!.id, 'gratis'), true);
  assert.equal(await db.reservarLancamento(u!.id, 'gratis'), false, 'grátis só 1 por mês');
  await db.devolverLancamento(u!.id);
  assert.equal(await db.usoDoMes(u!.id), 0);

  // Webhook: plano por e-mail
  const mapa = mapaDePlanos('{"OFERTA-PRO":"pro","123":"criador","x":"invalido"}');
  assert.deepEqual(mapa, { 'OFERTA-PRO': 'pro', '123': 'criador' });
  assert.equal(acharPlano(mapa, [null, 'OFERTA-PRO', 123]), 'pro');
  await db.definirPlanoPorEmail('teste@exemplo.com', { plano: 'pro', ate: new Date(Date.now() + 86400000).toISOString(), fonte: 'teste' });
  assert.equal((await db.planoDoUsuario(u!.id)).plano, 'pro');

  // Gerar (mock), salvar, publicar
  const respostas = respostasSchema.parse({
    produto: 'Cooler térmico 12 litros',
    tipo: 'fisico',
    publico: 'família que vai pra praia',
    problema: 'bebida esquenta',
    conteudo: 'cooler 12 L, alça',
    preco: '139',
    link: '71 99999-1234',
    tom: 'proximo',
    tema: 'feira',
  });
  const kit = await gerarKit(respostas, PLANOS.pro);
  assert.equal(kit.oferta.preco, 139.99);
  assert.equal(kit.anuncios.length, 5);
  assert.ok(kit.roteiros.length > 0);
  const kitGratis = await gerarKit(respostas, PLANOS.gratis);
  assert.equal(kitGratis.anuncios.length, 2);
  assert.equal(kitGratis.roteiros.length, 0);

  const salvo = { id: db.novoId(), dono: u!.id, criadoEm: new Date().toISOString(), respostas, kit, tema: 'feira' as const, slug: null, plano: 'pro' as const };
  await db.salvarKit(salvo);
  assert.equal((await db.listarKits(u!.id)).length, 1);
  const slug = await db.publicar(salvo, slugDe(kit.oferta.nome));
  assert.equal(slug, 'cooler-termico-12-litros');
  const salvo2 = { ...salvo, id: db.novoId(), slug: null };
  await db.salvarKit(salvo2);
  assert.equal(await db.publicar(salvo2, slugDe(kit.oferta.nome)), 'cooler-termico-12-litros-2');
  assert.equal(await db.paginasNoAr(u!.id), 2);
  const lida = await db.lerPagina('cooler-termico-12-litros');
  assert.equal(lida?.id, salvo.id);
  await db.despublicar(salvo2);
  assert.equal(await db.lerPagina('cooler-termico-12-litros-2'), null);

  // Página: escapa HTML e põe selo só quando pedido
  const malicioso = { ...kit, oferta: { ...kit.oferta, promessa: '<script>alert(1)</script>' } };
  const html = renderizarPagina({ kit: malicioso, respostas, tema: 'caderno', selo: true, urlBase: 'https://lanca-ja.vercel.app' });
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('Feito com Lança Já'));
  assert.ok(html.includes('https://wa.me/5571999991234'));
  const semSelo = renderizarPagina({ kit, respostas, tema: 'noite', selo: false, urlBase: 'https://x' });
  assert.ok(!semSelo.includes('Feito com Lança Já'));
  assert.ok(semSelo.includes('R$&nbsp;139,99') || semSelo.includes('R$ 139,99') || semSelo.includes('139,99'));

  // Encerrar plano
  await db.encerrarPlanoPorEmail('teste@exemplo.com', 'teste');
  assert.equal((await db.planoDoUsuario(u!.id)).plano, 'gratis');

  await db.apagarKit(u!.id, salvo.id);
  assert.equal(await db.lerPagina('cooler-termico-12-litros'), null);
  console.log('todos os testes passaram');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
