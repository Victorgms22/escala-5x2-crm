import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de uso | Escala 5x2 Pronta" },
      {
        name: "description",
        content: "Informações sobre a oferta e a contratação da Escala 5x2 Pronta.",
      },
      { property: "og:title", content: "Termos de uso | Escala 5x2 Pronta" },
      {
        property: "og:description",
        content: "Confira as condições no checkout antes de contratar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Terms,
});
function Terms() {
  return (
    <main className="legal-page container">
      <span className="eyebrow">INFORMAÇÕES SOBRE A OFERTA</span>
      <h1>Termos de uso</h1>
      <h2>Sobre a página</h2>
      <p>
        Esta página apresenta a Escala 5x2 Pronta, uma solução digital para auxiliar na organização
        de escalas de trabalho. O painel exibido é uma ilustração do planejamento de uma equipe, não
        uma captura da plataforma.
      </p>
      <h2>Contratação</h2>
      <p>
        O preço apresentado é R$ 27,90. Antes do pagamento, confira no checkout da Cakto o conteúdo
        contratado, prazo de acesso, eventual recorrência, entrega, suporte e condições de
        cancelamento. Esta página não estabelece condições comerciais adicionais às apresentadas
        pelo vendedor no checkout.
      </p>
      <h2>Responsabilidade pelo planejamento</h2>
      <p>
        A organização de escalas é uma ferramenta de apoio. Cabe ao responsável pela equipe
        verificar a legislação, os contratos e demais regras aplicáveis aos horários de trabalho e
        descanso.
      </p>
      <h2>Pagamento e atendimento</h2>
      <p>
        O pagamento ocorre na Cakto. Consulte a identificação e o contato do vendedor no checkout
        para questões sobre entrega, acesso, cancelamento ou reembolso.
      </p>
    </main>
  );
}
