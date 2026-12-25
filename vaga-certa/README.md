# Vaga Certa

Página de vendas em React, Tailwind CSS e ilustrações em SVG. Tudo em português, sem imagens externas.

## O que preencher antes de anunciar

Tudo fica em `src/config.js`:

| Campo | O que colocar |
| --- | --- |
| `PRECOS` | Número com ponto, por exemplo `37.99`. A página mostra "R$ 37,99" e soma o total |
| `CHECKOUT` | Link de pagamento da Básica, da Básica com scripts e da Premium |
| `EMPRESA` | Nome, CNPJ ou CPF, endereço, e-mail e WhatsApp de quem vende |
| `META_PIXEL_ID` | Número do pixel da Meta |
| `DEPOIMENTOS` | Depoimentos reais. Enquanto a lista estiver vazia, aparecem perfis ilustrativos com aviso |
| `SELO_PREMIUM` | Texto da faixa do plano Premium |

Os textos da página ficam em `src/conteudo.js`.

Sem link de pagamento, o botão final só mostra um aviso de prévia.
Se houver link da Básica mas não da Básica com scripts, o adicional deixa de aparecer no pedido.

## Como rodar

Precisa do Node 22 ou mais novo.

```bash
npm install
npm run dev                  # abre em http://localhost:5173
npm run build                # gera a pasta dist, pronta para publicar
npm run build:arquivo-unico  # gera também dist/vaga-certa.html, um arquivo só
```

Na Vercel: escolha a pasta `vaga-certa` como raiz. O comando é `npm run build` e a saída é `dist`.

## Eventos

Com o pixel configurado, a página envia:

- `PageView` ao abrir
- `ViewContent` quando os planos aparecem
- `AddToCart` ao escolher um plano
- `InitiateCheckout` ao seguir para o pagamento
- `DiagnosticoCompleto` ao terminar os 3 toques

Os parâmetros do anúncio (`utm_*`, `fbclid`, `src` e `sck`) seguem junto para o link de pagamento.

## Pastas

- `src/secoes`: as seções, na ordem da página
- `src/mockups`: as ilustrações em SVG
- `src/componentes`: botões, janelas, diagnóstico e barra de compra
- `src/fontes`: Gabarito e Mansalva, com licença aberta (OFL)
