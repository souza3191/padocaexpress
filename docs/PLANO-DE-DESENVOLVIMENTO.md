# Plano de Desenvolvimento - Padoca Express

Este documento descreve o plano de ação para transformar o protótipo visual do Padoca Express em um aplicativo web totalmente funcional. Seguiremos uma abordagem passo a passo, construindo a base técnica antes de adicionar a interatividade completa.

---

## ✅ Etapa 1: Fundação - Integração com Firebase

**Objetivo:** Configurar a espinha dorsal do aplicativo. O Firebase irá gerenciar nossos usuários (autenticação) e todos os dados dinâmicos (banco de dados Firestore). Este é o passo mais crítico.

**Ações:**
1.  **Configurar o Projeto Firebase:** Iniciar e configurar o SDK do Firebase em nosso projeto Next.js.
2.  **Habilitar Serviços:** Ativar o **Firebase Authentication** (para logins) e o **Firestore** (nosso banco de dados NoSQL).
3.  **Definir a Estrutura de Dados (Schemas):** Planejar e estruturar como os dados serão armazenados no Firestore. Criaremos "coleções" para:
    *   `bakeries`: Para armazenar informações de cada padaria (nome, logo, configurações).
    *   `products`: Para os produtos de cada padaria.
    *   `customers`: Para os clientes que se cadastrarem na loja.
    *   `orders`: Para todos os pedidos feitos.
    *   `operators`: Para os logins dos funcionários do balcão.

---

## 🔐 Etapa 2: Autenticação - Acessos Seguros

**Objetivo:** Fazer as telas de login e cadastro funcionarem de verdade, garantindo que apenas as pessoas certas acessem as áreas corretas.

**Ações:**
1.  **Cadastro do Dono da Padaria:** Conectar o formulário de `/cadastro-padaria` ao Firebase Authentication para criar um novo usuário (dono).
2.  **Login do Dono da Padaria:** Conectar o formulário de `/login` para permitir o acesso ao Dashboard.
3.  **Login do Operador:** Conectar o formulário de `/operacao/login` para permitir o acesso apenas ao Painel de Operação.
4.  **Proteção de Rotas:** Implementar uma lógica para que as páginas do `/dashboard/*` só sejam acessíveis pelo dono logado, e as páginas do `/operacao/*` só sejam acessíveis por operadores logados.

---

## 🛒 Etapa 3: Dinamizando a Loja - Produtos e Clientes

**Objetivo:** Substituir todos os dados estáticos (hard-coded) do protótipo por informações dinâmicas, lidas diretamente do banco de dados.

**Ações:**
1.  **Gestão de Produtos:**
    *   Fazer o formulário "Adicionar Produto" no dashboard salvar um novo item na coleção `products` do Firestore.
    *   Listar os produtos na vitrine (`/[bakerySlug]`) e no dashboard (`/dashboard/produtos`) a partir do Firestore.
    *   Implementar a funcionalidade do switch "Disponível/Esgotado" para atualizar o status do produto no banco de dados.
2.  **Gestão de Clientes:**
    *   Fazer os formulários de cadastro (`/[bakerySlug]/cadastro` e `/totem`) salvarem os dados do novo cliente na coleção `customers`.
    *   Listar os clientes na página `/dashboard/clientes` a partir do Firestore.

---

## 💳 Etapa 4: O Pedido - Carrinho e Checkout Funcionais

**Objetivo:** Dar vida à experiência de compra do cliente.

**Ações:**
1.  **Lógica do Carrinho:**
    *   Implementar um estado para o carrinho de compras.
    *   Fazer o botão "Adicionar" nos cards de produto realmente adicionar o item ao carrinho.
    *   Calcular o subtotal e o total dinamicamente.
2.  **Finalização do Pedido (Checkout):**
    *   Ao clicar em "Pagar com PIX", pegar os dados do carrinho e do cliente e criar um novo documento na coleção `orders` do Firestore.
    *   O pedido deve conter: itens, quantidade, preço total, nome do cliente, horário de retirada e um status inicial (ex: "Confirmado").

---

## 🖥️ Etapa 5: Gestão em Tempo Real - Painéis Interativos

**Objetivo:** Fazer os painéis de gestão refletirem e controlarem o estado real do negócio.

**Ações:**
1.  **Listagem Dinâmica de Pedidos:**
    *   Buscar e exibir os pedidos da coleção `orders` nas páginas `/dashboard/pedidos` e `/operacao/painel`, separando-os por status.
2.  **Interatividade do Painel:**
    *   Fazer os botões ("Iniciar Preparo", "Marcar como Pronto", "Entregar Pedido") atualizarem o campo `status` do pedido correspondente no Firestore.
3.  **Atualizações em Tempo Real (Real-time Updates):**
    *   Usar os recursos do Firestore para que, quando um novo pedido for criado, ele apareça **automaticamente** nos painéis de operação sem a necessidade de recarregar a página.

---
Com este plano, podemos avançar com confiança, garantindo que cada parte do aplicativo seja construída sobre uma base sólida. **Vamos começar pela Etapa 1!**
