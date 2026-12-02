# Shakez — site e catálogo

Site da **Shakez** (milk shakes na garrafa): catálogo com carrinho que envia o pedido pronto pelo WhatsApp. Não usa banco de dados: tudo roda no navegador.

**Stack:** React 18 + TypeScript + Vite. Deploy na Vercel.

## Rodar localmente

```bash
npm install
npm run dev
```

## Editar produtos, preços e contatos

Tudo fica em [`src/config.ts`](src/config.ts):

- `PRODUTOS`: nome, descrição, preço e foto de cada shake
- `DESTAQUES`: os 3 do carrossel "Mais pedidos"
- `BAIRROS`: bairros de entrega (aparecem no carrinho)
- `WHATSAPP` e `INSTAGRAM`

As imagens ficam em `public/img/`.

## Como funciona o pedido

1. O cliente adiciona os sabores no carrinho (que fica salvo no navegador).
2. Escolhe entrega (Jaraguá ou Vila Aurora) ou retirada, nome e pagamento.
3. O botão abre o WhatsApp da loja com a mensagem do pedido já escrita.
