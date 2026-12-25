# Vaga Certa: livro de pranchas

O produto digital da Vaga Certa: 12 pranchas A4 desenhadas como quadro branco, com troca de plano e exportação em PDF.

| Plano | Pranchas | PDF gerado por `npm run pdf` |
| --- | --- | --- |
| Básico | 1 a 7 | `pdf/Vaga-Certa-Plano-Basico.pdf` |
| Premium + Bônus | 1 a 12 | `pdf/Vaga-Certa-Plano-Premium.pdf` |

Para o cliente, mande o PDF do plano que ele comprou. A página de edição mostra os dois planos, então não serve como entrega.

## Usar

```bash
npm install
npm run dev     # abre a página de edição
npm run build   # gera dist/vaga-certa-livro.html, um arquivo só
npm run pdf     # gera os dois PDFs em pdf/ (precisa do Playwright com Chromium)
```

Sem o Playwright, abra `dist/vaga-certa-livro.html` no navegador, escolha o plano e clique em "Exportar / Imprimir PDF (A4)".

## Mudar

- `src/config.js`: quais pranchas são do Premium, nome da edição, prazo de garantia e mês em que as leis foram conferidas.
- `src/conteudo.js`: as 15 respostas. O que fica entre `[[ ]]` sai em azul e sublinhado: é o trecho que o leitor troca.
- `src/pranchas/P01.jsx` a `P12.jsx`: uma prancha por arquivo.
- `src/capas/`: a capa de cada plano. O Básico tem a sua e o Premium tem a dele.
- `src/caneta/`: o traço à mão, as caixas, as setas e os personagens.

Depois de mudar um texto, rode `npm run pdf` e olhe a prancha: o texto quebra linha sozinho, mas a caixa em volta tem altura fixa.

## Leis

As leis citadas foram conferidas em dezembro de 2026. Antes de lançar outra edição, confira de novo, principalmente jornada e folgas (prancha 7) e contratos (pranchas 8 e 11). O conteúdo é informativo e não substitui advogado.

## Fontes

Shantell Sans e Gabarito, com licença OFL (textos em `src/fontes/`). O Shantell Sans foi estreitado em 5% e renomeado para "Caneta" por `scripts/fontes.py`.
