# Guia de Estilo (Design System) - Padoca Express

Este documento define os padrões visuais para o aplicativo Padoca Express, garantindo uma experiência de usuário coesa e alinhada com a identidade da marca. O sistema suporta um modo claro e um modo escuro, que se adaptam à preferência do usuário.

---

## 1. Filosofia de Design

Nossa abordagem de design é **Moderna**, **Convidativa** e **Eficiente**. Queremos que a interface seja limpa, intuitiva e que transmita a sensação de uma padaria artesanal com a agilidade de uma plataforma digital.

---

## 2. Tipografia

-   **Fonte Principal:** **Plus Jakarta Sans**
    -   **Uso:** Títulos, corpo de texto, botões e todos os elementos textuais.
    -   **Peso:** Varia de `400` (Regular) para texto normal a `700` (Bold) e `800` (ExtraBold) para títulos e destaques.
    -   **Estilo:** `normal`

---

## 3. Paleta de Cores (Modo Claro)

Ideal para ambientes bem iluminados, oferecendo uma sensação de limpeza e calor.

| Cor | Amostra | HEX | Uso Principal |
| :--- | :--- | :--- | :--- |
| **Fundo** | <div style="background-color: #FAF9F6; width: 50px; height: 20px; border: 1px solid #3C2A21;"></div> | `#FAF9F6` | Fundo principal das páginas. |
| **Primeiro Plano** | <div style="background-color: #3C2A21; width: 50px; height: 20px; border: 1px solid #FAF9F6;"></div> | `#3C2A21` | Títulos principais e textos importantes. |
| **Cartões** | <div style="background-color: #FFFFFF; width: 50px; height: 20px; border: 1px solid #E0DCD6;"></div> | `#FFFFFF` | Fundo de cartões e seções de conteúdo. |
| **Primária** | <div style="background-color: #F77F11; width: 50px; height: 20px; border: 1px solid #3C2A21;"></div> | `#F77F11` | Botões de ação, links e destaques. |
| **Destaque** | <div style="background-color: #CC6600; width: 50px; height: 20px; border: 1px solid #3C2A21;"></div> | `#CC6600` | Ícones ativos, preços e pequenos detalhes. |
| **Texto Secundário**| <div style="background-color: #4F4F4F; width: 50px; height: 20px; border: 1px solid #FAF9F6;"></div> | `#4F4F4F` | Descrições e textos de menor importância. |
| **Bordas** | <div style="background-color: #E0DCD6; width: 50px; height: 20px; border: 1px solid #3C2A21;"></div> | `#E0DCD6` | Divisores e bordas de cartões. |

---

## 4. Paleta de Cores (Modo Escuro)

Perfeito para ambientes com pouca luz, criando uma experiência imersiva e elegante.

| Cor | Amostra | HEX | Uso Principal |
| :--- | :--- | :--- | :--- |
| **Fundo** | <div style="background-color: #0A0A0A; width: 50px; height: 20px; border: 1px solid #F5F5F5;"></div> | `#0A0A0A` | Fundo principal da aplicação. |
| **Primeiro Plano** | <div style="background-color: #F5F5F5; width: 50px; height: 20px; border: 1px solid #0A0A0A;"></div> | `#F5F5F5` | Cor principal para textos e títulos. |
| **Cartões** | <div style="background-color: #1A1A1A; width: 50px; height: 20px; border: 1px solid #F5F5F5;"></div> | `#1A1A1A` | Fundo de cartões, inputs e áreas de conteúdo. |
| **Primária** | <div style="background-color: #FF6B00; width: 50px; height: 20px; border: 1px solid #0A0A0A;"></div> | `#FF6B00` | Cor principal de ação para botões e links. |
| **Destaque** | <div style="background-color: #FFB800; width: 50px; height: 20px; border: 1px solid #0A0A0A;"></div> | `#FFB800` | Detalhes, ícones e gradientes. |
| **Texto Secundário**| <div style="background-color: #999999; width: 50px; height: 20px; border: 1px solid #0A0A0A;"></div> | `#999999` | Textos de apoio e ícones inativos. |
| **Bordas** | <div style="background-color: #2a2a2a; width: 50px; height: 20px; border: 1px solid #F5F5F5;"></div> | `~#2A2A2A`| Divisores e bordas de cartões (variável `--border`).|

---

## 5. Componentes

-   **Botões (Buttons):**
    -   **Primário:** Fundo `primary` (laranja), texto `primary-foreground` (branco no modo claro, escuro no modo escuro). Usado para a ação principal.
    -   **Secundário/Outline:** Fundo transparente, borda `border` e texto `foreground`.
-   **Cartões (Cards):**
    -   Fundo `card` e bordas arredondadas (`rounded-lg` ou `rounded-3xl` na landing page).
    -   Sombra sutil para dar profundidade.
-   **Ícones:**
    -   **Biblioteca:** `lucide-react`.
    -   **Estilo:** Ícones lineares e modernos.
