import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cabecalho from '@/components/Cabecalho';
import Copiar from '@/components/Copiar';
import { exigirLogin, urlBase } from '@/lib/sessao';
import { lerKit } from '@/lib/db';
import { renderizarPagina, linkDeCompra } from '@/lib/pagina';
import { reais } from '@/lib/preco';
import { TEMAS } from '@/lib/kit';
import { BotaoPublicar, FormLink } from './Acoes';
import { excluirKit, tirarDoAr, trocarTema } from './acoes';

export const metadata: Metadata = { title: 'Seu lançamento | Lança Já' };

export default async function KitPagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await exigirLogin(`/painel/kit/${id}`);
  const salvo = await lerKit(s.uid, id);
  if (!salvo) notFound();
  const { kit, respostas } = salvo;
  const o = kit.oferta;
  const base = urlBase();
  const html = renderizarPagina({ kit, respostas, tema: salvo.tema, selo: s.plano.selo, urlBase: base });
  const urlPublica = salvo.slug ? `${base}/p/${salvo.slug}` : null;
  const temLink = Boolean(linkDeCompra(respostas.link || '', o.nome));

  const textoAnuncio = (a: (typeof kit.anuncios)[number]) =>
    `${a.textoPrincipal}\n\nTítulo: ${a.titulo}\nDescrição: ${a.descricao}`;

  return (
    <>
      <Cabecalho />
      <main className="app">
        <div className="largura">
          <p style={{ margin: '0 0 8px' }}>
            <Link href="/painel">Meus lançamentos</Link>
          </p>
          <h1 className="titulo-app">{o.nome}</h1>
          <p className="sub-app">{o.promessa}</p>

          {kit.avisos.length > 0 && (
            <div className="aviso" style={{ marginBottom: 18 }}>
              <strong>Confira antes de publicar</strong>
              <ul style={{ margin: '6px 0 0', paddingLeft: '1.1em' }}>
                {kit.avisos.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="grade-2">
            <div>
              <section className="folha" aria-labelledby="oferta">
                <h2 id="oferta" style={{ marginTop: 0 }}>A oferta</h2>
                <p style={{ fontSize: '2rem', fontStretch: '62%', fontWeight: 850, color: 'var(--preco)', margin: '0 0 4px' }}>
                  {o.preco ? reais(o.preco) : 'Preço a definir'}
                </p>
                <p className="texto-suave" style={{ marginTop: 0 }}>{o.porQuePreco}</p>
                <p><strong>Pra quem é:</strong> {o.paraQuem}</p>
                {o.bonus.length > 0 && (
                  <>
                    <p style={{ marginBottom: 4 }}><strong>Bônus</strong></p>
                    <ul style={{ marginTop: 0 }}>
                      {o.bonus.map((b, i) => (
                        <li key={i}>
                          {b.nome}: {b.descricao}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <p><strong>Garantia:</strong> {o.garantia}</p>
                {o.urgencia && <p><strong>Por que agora:</strong> {o.urgencia}</p>}
                {kit.sugestoes.length > 0 && (
                  <>
                    <h3>Ideias pra deixar a oferta mais forte</h3>
                    <ul>
                      {kit.sugestoes.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                  </>
                )}
              </section>

              <section className="folha" aria-labelledby="anuncios">
                <h2 id="anuncios" style={{ marginTop: 0 }}>Anúncios pra Facebook e Instagram</h2>
                {kit.anuncios.map((a, i) => (
                  <div className="bloco-copia" key={i}>
                    <h4>{a.angulo}</h4>
                    <Copiar texto={textoAnuncio(a)} />
                    {a.textoPrincipal}
                    {'\n\n'}
                    <strong>Título:</strong> {a.titulo}
                    {'\n'}
                    <strong>Descrição:</strong> {a.descricao}
                    {'\n'}
                    <span className="texto-suave">Ideia de imagem: {a.imagem}</span>
                  </div>
                ))}
                {s.plano.anuncios < 5 && (
                  <p className="texto-suave" style={{ marginTop: 14 }}>
                    No plano Criador saem 5 anúncios por produto. <Link href="/planos">Ver planos</Link>
                  </p>
                )}
              </section>

              <section className="folha" aria-labelledby="roteiros">
                <h2 id="roteiros" style={{ marginTop: 0 }}>Roteiros de vídeo curto</h2>
                {kit.roteiros.length > 0 ? (
                  kit.roteiros.map((r, i) => {
                    const texto = `${r.titulo} (${r.segundos} s)\n\nGancho: ${r.gancho}\n\n${r.cenas
                      .map((c, j) => `Cena ${j + 1}: ${c}`)
                      .join('\n')}\n\nFinal: ${r.chamada}`;
                    return (
                      <div className="bloco-copia" key={i}>
                        <h4>
                          {r.titulo} · {r.segundos} segundos
                        </h4>
                        <Copiar texto={texto} />
                        {texto}
                      </div>
                    );
                  })
                ) : (
                  <p className="texto-suave" style={{ margin: 0 }}>
                    Os roteiros pra Reels e TikTok vêm no plano Pro. <Link href="/planos">Ver planos</Link>
                  </p>
                )}
              </section>
            </div>

            <div>
              <section className="folha" aria-labelledby="pagina">
                <h2 id="pagina" style={{ marginTop: 0 }}>Página de vendas</h2>
                {urlPublica ? (
                  <div className="sucesso" style={{ marginBottom: 14 }}>
                    No ar em <a href={urlPublica} target="_blank" rel="noopener">{urlPublica.replace(/^https?:\/\//, '')}</a>
                  </div>
                ) : (
                  <p className="texto-suave" style={{ marginTop: 0 }}>Ainda não está no ar. Confira a prévia e publique quando quiser.</p>
                )}
                {!temLink && (
                  <p className="aviso" style={{ marginBottom: 14 }}>
                    A página está sem link de compra, então o botão aparece desligado. Coloque o link abaixo.
                  </p>
                )}
                <FormLink id={id} atual={respostas.link || ''} />

                <form action={trocarTema.bind(null, id)} className="campo" style={{ marginTop: 18 }}>
                  <label htmlFor="tema">Visual</label>
                  <div className="linha-acoes">
                    <select id="tema" name="tema" defaultValue={salvo.tema} style={{ flex: 1, minWidth: 200 }}>
                      {Object.entries(TEMAS).map(([t, nome]) => (
                        <option key={t} value={t}>
                          {nome}
                        </option>
                      ))}
                    </select>
                    <button className="botao vazado" type="submit">Trocar visual</button>
                  </div>
                </form>

                <div className="linha-acoes" style={{ marginBottom: 14 }}>
                  {urlPublica ? (
                    <>
                      <Copiar texto={urlPublica} rotulo="Copiar link da página" />
                      <form action={tirarDoAr.bind(null, id)}>
                        <button className="botao pequeno vazado" type="submit">Tirar do ar</button>
                      </form>
                    </>
                  ) : (
                    <BotaoPublicar id={id} />
                  )}
                  {s.plano.exportarHtml && (
                    <a className="botao pequeno vazado" href={`/painel/kit/${id}/html`} download>
                      Baixar HTML
                    </a>
                  )}
                </div>
                <iframe title="Prévia da página de vendas" className="previa" srcDoc={html} sandbox="" loading="lazy" />
              </section>

              <form action={excluirKit.bind(null, id)} style={{ marginTop: 18 }}>
                <button className="botao pequeno perigo" type="submit">Apagar este lançamento</button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
