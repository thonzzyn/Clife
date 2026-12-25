/* Exportação. No navegador, abre a janela de impressão (Salvar como PDF).
   Onde a impressão é bloqueada (página aberta dentro do Claude), entrega o PDF pronto. */
const PRONTOS = () => window.VAGA_CERTA_PDFS || {};

function imprimir(titulo) {
  return new Promise((resolve) => {
    let abriu = false;
    const antes = document.title;
    const aoAbrir = () => { abriu = true; };
    window.addEventListener('beforeprint', aoAbrir, { once: true });
    document.title = titulo; /* vira o nome sugerido do arquivo */
    try { window.print(); } catch { /* sem permissão para imprimir */ }
    setTimeout(() => {
      window.removeEventListener('beforeprint', aoAbrir);
      document.title = antes;
      resolve(abriu);
    }, 700);
  });
}

const espera = (ms) => new Promise((r) => { setTimeout(r, ms, null); });

async function baixarPronto(url, nome) {
  const downloads = await Promise.race([window.claude.use('downloads'), espera(8000)]);
  if (!downloads) return false;
  const resposta = await fetch(url);
  if (!resposta.ok) return false;
  await downloads.save({ filename: `${nome}.pdf`, data: await resposta.blob() });
  return true;
}

/* Devolve 'ok' ou 'aviso' (a tela mostra o caminho manual). */
export async function exportar(plano, arquivo) {
  const url = PRONTOS()[plano];
  if (url && window.claude?.use) {
    try { return (await baixarPronto(url, arquivo)) ? 'ok' : 'aviso'; } catch (erro) { return erro?.code === 'declined' ? 'ok' : 'aviso'; }
  }
  return (await imprimir(arquivo)) ? 'ok' : 'aviso';
}

export const linkPronto = (plano) => PRONTOS()[plano];
