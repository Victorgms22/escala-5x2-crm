# Escala 5x2 Crm

nos botoes poe o link https://pay.cakto.com.br/nccr29o_1426185
## 6. RASTREAMENTO
- Crie uma constante única META_PIXEL_ID = "COLE_O_ID_AQUI" em um arquivo de configuração. Só carregue o pixel se ela estiver preenchida.
- Eventos: PageView e ViewContent (content_name "Escala 5x2", value 27.90, currency BRL) ao carregar. InitiateCheckout no clique de qualquer botão de compra, e só depois redirecione, com um atraso de uns 150 ms.
- NÃO dispare Purchase na página: ele é disparado pelo checkout da Cakto.
- Repasse para o link do checkout todos os parâmetros da URL atual (utm_source, utm_medium, utm_campaign, utm_content, utm_term, fbclid, src, sck e quaisquer outros), mantendo os que já existem no link. Se o visitante chegar sem parâmetros, use o link puro.
- O redirecionamento é na mesma aba.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://escala-5x2-crm.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/296c2ccb-b1cb-415e-94a7-db1a9233e935).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
