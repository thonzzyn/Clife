# Lança Já

SaaS pra quem está começando a vender: responde 10 perguntas e sai com a oferta (preço terminando em ,99), a página de vendas no ar, anúncios pra Meta e roteiros de vídeo curto.

- Next.js 16 (App Router), AI SDK 7, Vercel Blob privado como banco.
- Planos: Grátis, Criador (R$ 29,99), Pro (R$ 59,99), Agência (R$ 129,99). Limites em `lib/plans.ts`.
- Pagamento fora do app (Hotmart ou Perfect Pay). O webhook libera o plano pelo e-mail do comprador.

## Rodar local

```bash
npm install
STORAGE=fs AI_MOCK=1 npm run dev
```

Testes da lógica: `STORAGE=fs DATA_DIR=/tmp/lj AI_MOCK=1 node --conditions=react-server --import tsx scripts/teste-local.ts`

Variáveis de ambiente: veja `.env.example`.
