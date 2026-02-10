# Guia de Estilo (Design System) - Padoca Express

Este documento define os padrões visuais e de componentes para o aplicativo Padoca Express, garantindo uma experiência de usuário coesa, consistente e alinhada com a identidade da marca.

## 1. Filosofia de Design

Nossa abordagem de design é focada em ser **Aconchegante**, **Moderna** e **Confiável**. Queremos que os usuários sintam o calor de uma padaria artesanal, mas com a eficiência e a facilidade de uma plataforma digital moderna. A interface deve ser limpa, intuitiva e inspirar confiança.

---

## 2. Paleta de Cores

As cores foram extraídas diretamente do logo para garantir total alinhamento com a marca.

| Cor                 | Amostra                                                                            | HEX       | HSL (CSS)           | Uso Principal                                                     |
| ------------------- | ---------------------------------------------------------------------------------- | --------- | ------------------- | ----------------------------------------------------------------- |
| **Primária**        | <div style="background-color: #E87A24; width: 50px; height: 20px; border: 1px solid #4A2B1D;"></div> | `#E87A24` | `27 81% 53%`        | Botões de ação, links, elementos interativos, destaques.        |
| **Fundo**           | <div style="background-color: #F0EAD6; width: 50px; height: 20px; border: 1px solid #4A2B1D;"></div> | `#F0EAD6` | `42 48% 89%`        | Cor de fundo principal do aplicativo, áreas de conteúdo.        |
| **Texto/Primeiro Plano** | <div style="background-color: #4A2B1D; width: 50px; height: 20px; border: 1px solid #F0EAD6;"></div> | `#4A2B1D` | `18 44% 20%`        | Cor principal para textos, títulos e ícones.                    |
| **Cartões (Cards)** | <div style="background-color: #f3efe2; width: 50px; height: 20px; border: 1px solid #4A2B1D;"></div> | `#F3EFE2` | `42 48% 93%`        | Fundo para cartões, para se destacarem sutilmente do fundo.   |
| **Silenciado (Muted)**    | <div style="background-color: #dcd5c4; width: 50px; height: 20px; border: 1px solid #4A2B1D;"></div> | `#DCD5C4` | `42 30% 80%`        | Para textos secundários, descrições e bordas sutis.             |
| **Destaque (Accent)** | <div style="background-color: #ea8538; width: 50px; height: 20px; border: 1px solid #4A2B1D;"></div> | `#EA8538` | `27 81% 60%`        | Efeitos de *hover* e outros pequenos detalhes visuais.          |

---

## 3. Tipografia

A consistência tipográfica é crucial para a legibilidade e profissionalismo.

-   **Fonte Principal:** **PT Sans**
    -   **Uso:** Títulos, corpo de texto, botões e todos os elementos textuais da interface.
    -   **Peso:** `400` (Regular) para texto normal e `700` (Bold) para títulos e destaques.
    -   **Estilo:** `normal` e `italic` quando necessário.

-   **Hierarquia:**
    -   **H1 (Títulos de Página):** 36px (2.25rem), Bold
    -   **H2 (Títulos de Seção):** 30px (1.875rem), Bold
    -   **H3 (Títulos de Cards):** 20px (1.25rem), Bold
    -   **Corpo de Texto:** 16px (1rem), Regular
    -   **Texto Pequeno/Legendas:** 14px (0.875rem), Regular

---

## 4. Componentes

### Botões (Buttons)

-   **Primário:** Fundo `primary` (laranja), texto `primary-foreground` (creme claro). Deve ser usado para a ação principal da tela (ex: "Adicionar ao Carrinho", "Finalizar Pedido").
-   **Secundário/Outline:** Fundo transparente, borda `border` e texto `foreground` (marrom). Usado para ações secundárias (ex: "Voltar", "Saiba Mais").
-   **Estado de Hover:** Os botões devem ter uma leve transição de cor para fornecer feedback visual.
-   **Cantos:** Arredondados (`rounded-md`), conforme a variável `--radius`.

### Cartões (Cards)

-   **Fundo:** Cor `card` (creme um pouco mais claro que o fundo principal).
-   **Sombra:** Uma sombra sutil (`shadow-md`) para dar profundidade e destacar o cartão do fundo. A sombra pode aumentar levemente no *hover*.
-   **Bordas:** Arredondadas (`rounded-lg`), um pouco mais que os botões.
-   **Espaçamento Interno:** Conteúdo deve ter um preenchimento (padding) generoso para não parecer apertado.

### Layouts

-   **Espaçamento:** Use o sistema de espaçamento do Tailwind CSS (`p-4`, `gap-8`, etc.) para manter a consistência. Favoreça espaços em branco para uma interface mais limpa e legível.
-   **Estrutura:** As páginas devem ter um cabeçalho claro, um corpo principal bem definido e um rodapé. O painel administrativo utiliza um layout com barra lateral para navegação.

### Ícones

-   **Biblioteca:** `lucide-react`.
-   **Estilo:** Ícones lineares, simples e intuitivos.
-   **Cor:** Devem usar a cor `foreground` (marrom) ou `primary` (laranja) quando estiverem dentro de um elemento de destaque.

Este guia deve ser consultado sempre que um novo componente ou tela for desenvolvido para garantir a consistência e a qualidade da experiência do usuário no Padoca Express.
