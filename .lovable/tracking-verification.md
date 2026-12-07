# Escala 5x2 — checkout e eventos Meta

## Escolhas do usuário
- Checkout Cakto na mesma aba, conservando parâmetros e aguardando 150 ms.
- Oferta Escala 5x2, R$ 27,90, BRL; PageView, ViewContent e InitiateCheckout. Purchase pertence à Cakto.
- ID inicial "COLE_O_ID_AQUI", sem carregamento até haver ID numérico real.
- Autorização por finalidade nas regiões que exigem consentimento, sem aviso obrigatório fora delas, com recusa e GPC respeitados globalmente.

## Evidências
- 23 testes passaram: combinação integral de parâmetros, valores repetidos, parâmetros existentes, atraso, ID ausente, eventos e autorização regional.
- Navegador: quatro botões abriram destino interceptado de teste na mesma aba, com parâmetros e sem parâmetros. Nenhuma compra foi efetuada.
- Navegador: sem ID real não houve criação de fbq ou script Meta; preferências independentes, política legível e menu móvel foram exercitados. Navegação entre seções também preservou os parâmetros repetidos.
- Eventos com ID de teste foram verificados por fila simulada nos testes, não por envio à Meta.

## Pendente
- ID real do pixel; recebimento de eventos no Gerenciador de Eventos da Meta e restrições do conjunto de dados não verificados (Meta não conectado).
- Checkout externo real, conclusão de pagamento e Purchase na Cakto não verificados.
- Dados do responsável, contato, prazo de acesso, recorrência e condições comerciais precisam ser confirmados pelo proprietário. Painel da página é ilustrativo, não uma captura real.
- Antes de ativar: conferir restrições do conjunto de dados no Gerenciador de Eventos, aceitar os Termos das Ferramentas Empresariais da Meta, confirmar a política e manter evidências da autorização. Retirada disponível em Configurações de cookies.
