/* Tudo o que você pode querer mudar sem mexer nos desenhos. */

/* Pranchas que só entram no Plano Premium, sempre as últimas do livro. Para devolver
   canais (8) e scripts (9) ao Básico, use [10, 11, 12]. As capas, o total e os PDFs
   se ajustam sozinhos. */
export const PAGINAS_PREMIUM = [8, 9, 10, 11, 12];

export const ROTULO_EDICAO = 'Edição Janeiro 2027';
export const GARANTIA_DIAS = 7;

/* Mês em que as leis citadas foram conferidas (aparece na prancha 3). */
export const LEIS_CONFERIDAS_EM = 'dezembro de 2026';

export const PLANOS = {
  basico: { nome: 'Plano Básico', capa: 'Plano Básico', botao: 'Ver Conteúdo: Plano Básico', arquivo: 'Vaga-Certa-Plano-Basico' },
  premium: { nome: 'Plano Premium', capa: 'Plano Premium + Bônus', botao: 'Ver Conteúdo: Plano Premium + Bônus', arquivo: 'Vaga-Certa-Plano-Premium' },
};
