# Padoca Express - Resumo Visual do Aplicativo

Este documento fornece uma visão geral das principais telas e funcionalidades que construiremos para o aplicativo Padoca Express.

---

## 🥖 Fluxo do Cliente

O cliente interage com a vitrine da padaria, faz seus pedidos e pode se cadastrar.

1.  **Página Inicial (`/`)**
    *   **Propósito:** Apresentar o serviço Padoca Express para donos de padaria.
    *   **Funcionalidades:**
        *   Banner principal destacando os benefícios.
        *   Seção "Para Padarias" com as vantagens da plataforma.
        *   Botões para "Cadastre sua Padaria" e "Entrar".

2.  **Página da Padaria (`/pao-de-forno`)**
    *   **Propósito:** Vitrine online da padaria.
    *   **Funcionalidades:**
        *   Lista de produtos com foto, nome, descrição e preço.
        *   Botão "Adicionar" ao carrinho.
        *   Indicação de produtos "Esgotados".
        *   Botão flutuante para "Ver carrinho".

3.  **Página de Finalizar Pedido (`/pao-de-forno/pedido`)**
    *   **Propósito:** Checkout do pedido.
    *   **Funcionalidades:**
        *   Seleção de horário para retirada.
        *   Campos para dados do cliente (Nome, Celular).
        *   Resumo do pedido com subtotal e total.
        *   Botão para pagamento (simulado com PIX).

4.  **Confirmação do Pedido (`/pao-de-forno/confirmacao/[orderId]`)**
    *   **Propósito:** Exibir a confirmação do pedido e o código de retirada.
    *   **Funcionalidades:**
        *   Mensagem de "Pedido Confirmado!".
        *   Exibição do código de retirada em destaque.
        *   **CTA para Cadastro:** Card com QR Code (simulado) convidando o cliente a criar uma conta para agilizar pedidos futuros.

5.  **Cadastro do Cliente (`/pao-de-forno/cadastro`)**
    *   **Propósito:** Permitir que o cliente crie uma conta.
    *   **Funcionalidades:**
        *   Formulário simples: Nome, Celular e Foto (opcional).

---

## 📈 Fluxo do Dono da Padaria (Dashboard)

O dono da padaria gerencia todo o seu negócio através de um painel administrativo completo.

1.  **Login (`/login`) & Cadastro da Padaria (`/cadastro-padaria`)**
    *   **Propósito:** Acesso seguro ao painel de controle e registro de novas padarias.

2.  **Visão Geral (`/dashboard`)**
    *   **Propósito:** Tela inicial do painel com métricas chave.
    *   **Funcionalidades:**
        *   Cards de resumo: Vendas do Dia, Pedidos Agendados, Item mais vendido, Novos Clientes.
        *   Gráfico de "Pedidos por Hora".

3.  **Pedidos (`/dashboard/pedidos`)**
    *   **Propósito:** Painel de operação integrado para o dono da padaria.
    *   **Funcionalidades:**
        *   Visão Kanban com colunas: "Próximos", "Em Preparo", "Pronto para Retirada".
        *   Permite mover os pedidos entre as etapas.

4.  **Produtos (`/dashboard/produtos`)**
    *   **Propósito:** Gerenciamento do catálogo de produtos.
    *   **Funcionalidades:**
        *   Tabela com todos os produtos.
        *   Opção de ativar/desativar a disponibilidade de um item.
        *   Ações para editar ou excluir produtos.

5.  **Clientes (`/dashboard/clientes`)**
    *   **Propósito:** Visualizar a base de clientes.
    *   **Funcionalidades:**
        *   Tabela com nome, contato, último pedido, total de pedidos e valor total gasto.
        *   Cards de resumo: Total de Clientes e Cliente Mais Valioso.

6.  **Operação (`/dashboard/operacao`)**
    *   **Propósito:** Centralizar a gestão dos funcionários e do acesso ao painel de operação.
    *   **Funcionalidades:**
        *   Listagem de operadores (funcionários).
        *   Ações para adicionar, redefinir senha e excluir operadores.
        *   Atalho para acessar o "Painel ao Vivo".

7.  **Configurações (`/dashboard/configuracoes`)**
    *   **Propósito:** Personalizar a loja.
    *   **Funcionalidades:**
        *   Alterar identidade visual (logo, cores).
        *   Definir horários e capacidade de pedidos.
        *   Visualizar e copiar o link da loja.
        *   Acessar o "Modo Totem".

---

## 👨‍🍳 Fluxo do Operador (Funcionário do Balcão)

Um fluxo simplificado e focado para a equipe que está na linha de frente.

1.  **Login do Operador (`/operacao/login`)**
    *   **Propósito:** Página de login simplificada, exclusiva para funcionários. Usa um nome de usuário em vez de e-mail.

2.  **Painel de Operação (`/operacao/painel`)**
    *   **Propósito:** Visão em tela cheia da fila de pedidos.
    *   **Funcionalidades:**
        *   Layout Kanban com colunas e cores distintas para cada status.
        *   Cards de pedido grandes e legíveis para fácil visualização à distância.
        *   Foco total na gestão dos pedidos, sem menus ou distrações.

---

## 📱 Modo Totem (Tablet na Loja)

Uma página projetada para um tablet no balcão, para capturar cadastros de novos clientes.

1.  **Página Totem (`/totem`)**
    *   **Propósito:** Engajar clientes na loja física.
    *   **Funcionalidades:**
        *   **Lado Esquerdo:** Apelo visual, lista de benefícios e um QR Code para o cliente se cadastrar no próprio celular.
        *   **Lado Direito:** Formulário de cadastro para quem prefere se inscrever diretamente no tablet.
