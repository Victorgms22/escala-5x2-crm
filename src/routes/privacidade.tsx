import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Privacidade | Escala 5x2 Pronta" },
      {
        name: "description",
        content: "Saiba como funcionam as escolhas de privacidade e o rastreamento nesta página.",
      },
      { property: "og:title", content: "Privacidade | Escala 5x2 Pronta" },
      {
        property: "og:description",
        content: "Informações sobre privacidade, publicidade e checkout.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});
function Privacy() {
  return (
    <main className="legal-page container">
      <span className="eyebrow">SUA PRIVACIDADE</span>
      <h1>Política de privacidade</h1>
      <p>
        Esta página explica o funcionamento da análise de visitas, da publicidade e do
        encaminhamento ao checkout da Escala 5x2 Pronta.
      </p>
      <h2>Análise de visitas</h2>
      <p>
        A Lovable fornece a análise de visitas do site. Contamos visitas sem identificar você. A
        autorização para análise permite também medir cliques. Há um cookie estritamente necessário
        para o funcionamento da hospedagem.
      </p>
      <h2>Publicidade e Meta Pixel</h2>
      <p>
        Quando configurado com um ID válido e permitido pelas suas escolhas, o Meta Pixel comunica à
        Meta a visita à página, a visualização da oferta “Escala 5x2” e o início do checkout. O
        valor da oferta enviado é R$ 27,90, em BRL. O pixel pode compartilhar informações de
        navegação, dispositivo, endereço IP e identificadores de cookies para medição, otimização de
        anúncios e remarketing. Não habilitamos coleta automática de dados de formulários nesta
        página.
      </p>
      <h2>Suas escolhas</h2>
      <p>
        Pedimos autorização para análise e publicidade na União Europeia e Espaço Econômico Europeu,
        Reino Unido, Suíça, Canadá e quando não conseguimos confirmar sua região. O Meta Pixel
        aguarda autorização nessas situações. Fora dessas regiões, a medição pode ocorrer,
        respeitando recusas e o sinal global de privacidade do navegador. No Canadá fora de Quebec,
        ferramentas controladas apenas pelo modo de consentimento podem funcionar antes da escolha;
        o Meta Pixel continua aguardando autorização.
      </p>
      <p>
        Você pode recusar ou alterar cada finalidade em “Configurações de cookies”, disponível no
        final de todas as páginas. A recusa impede novos eventos da Meta e a mudança é aplicada sem
        recarregar a página, inclusive em outras abas. As escolhas ficam registradas no navegador
        com finalidade e data; uma autorização dura até 365 dias e uma recusa é reapresentada após
        183 dias.
      </p>
      <h2>Checkout da Cakto</h2>
      <p>
        Ao clicar em comprar, você abre a Cakto na mesma aba. Todos os parâmetros presentes no
        endereço da página, inclusive UTMs e identificadores de campanha, são repassados ao checkout
        para preservar a origem da visita. Não inclua dados pessoais em parâmetros da URL. O
        pagamento, a entrega e o evento de compra são gerenciados no checkout, de acordo com as
        políticas da Cakto e do vendedor. Esta página não envia o evento Purchase.
      </p>
      <h2>Contato e responsável</h2>
      <p>
        Consulte os dados de identificação e contato do vendedor apresentados no checkout da Cakto.
        Informações específicas sobre o responsável, atendimento e demais práticas comerciais devem
        ser conferidas antes da contratação.
      </p>
    </main>
  );
}
