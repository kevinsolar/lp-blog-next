# 📄 Documentação do Projeto — `site-blog`

> **Stack:** Next.js 15 (Pages Router) · Tailwind CSS v3 · ContentLayer · TypeScript

---

## 🗂️ Visão Geral da Estrutura

O projeto é um site de negócio fictício (**Site.Set**) que combina uma **landing page** e um **blog**. O blog é alimentado por arquivos Markdown gerenciados via ContentLayer.

```
nextjs-fundamentos-do-next/
├── posts/                        # Arquivos .md dos posts do blog
│   └── primeiro-post.md
├── public/
│   └── assets/                   # Imagens estáticas (SVGs, fotos de posts, avatars)
├── src/
│   ├── components/               # Componentes reutilizáveis
│   │   ├── active-link/
│   │   ├── footer/
│   │   ├── header/
│   │   ├── layout/
│   │   ├── logo/
│   │   ├── post-card/
│   │   ├── post-grid/
│   │   ├── search/
│   │   └── ui/                   # Componentes Shadcn/ui (Button)
│   ├── lib/
│   │   └── utils.ts              # Utilitário `cn()` para classnames
│   ├── pages/                    # Roteamento (Next.js Pages Router)
│   │   ├── _app.tsx
│   │   ├── _document.tsx
│   │   ├── index.tsx             # Rota: /  (Landing Page)
│   │   └── blog/
│   │       └── index.tsx         # Rota: /blog
│   ├── styles/
│   │   └── globals.css           # Diretivas Tailwind (@tailwind base/components/utilities)
│   └── templates/                # Camada de "views" — usada pelas páginas
│       ├── blog/
│       │   ├── blog-list.tsx     # Template do blog
│       │   └── index.ts
│       └── landing-page/
│           ├── landing-page.tsx  # Template da landing page
│           ├── index.ts
│           └── sections/
│               ├── hero/
│               ├── feature/
│               ├── support/
│               ├── customers/
│               └── cta/
├── contentlayer.config.ts        # Schema dos posts (ContentLayer)
├── next.config.ts                # Config Next.js + integração ContentLayer
├── tailwind.config.ts            # Design System (cores, tipografia, fontes)
├── tsconfig.json
└── package.json
```

---

## ⚙️ Configurações

### [next.config.ts](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/next.config.ts)
Integra o ContentLayer ao pipeline de build do Next.js usando o wrapper `withContentlayer`.

```ts
import { withContentlayer } from 'next-contentlayer';
const nextConfig = { reactStrictMode: true };
export default withContentlayer(nextConfig);
```

---

### [contentlayer.config.ts](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/contentlayer.config.ts)
Define o schema dos documentos Markdown. Cada arquivo [.md](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/README.md) dentro de `posts/` se torna um objeto **Post** fortemente tipado.

**Campos do tipo [Post](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-card/post-card.tsx#9-17):**

| Campo         | Tipo       | Obrigatório | Descrição                        |
|---------------|------------|-------------|----------------------------------|
| `title`       | `string`   | ✅          | Título do post                   |
| `date`        | `date`     | ✅          | Data de publicação               |
| `description` | `string`   | ✅          | Resumo do post                   |
| `image`       | `string`   | ✅          | Caminho da imagem de capa        |
| `author`      | [Author](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-card/post-card.tsx#4-8)   | ❌          | Objeto aninhado com `name` e `avatar` |

**Campo computado:**

| Campo    | Tipo     | Lógica                                               |
|----------|----------|------------------------------------------------------|
| `slug`   | `string` | Derivado do nome do arquivo: `arquivo.md` → `arquivo` |

**Fonte configurada:** `posts/` (pasta na raiz do projeto)

---

### [tailwind.config.ts](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/tailwind.config.ts) — Design System

#### Paleta de Cores (customizada)

| Token           | Valor     | Uso principal          |
|-----------------|-----------|------------------------|
| `blue-100`      | `#7EA4D7` | Textos secundários azuis |
| `blue-200`      | `#2C85FC` | Links hover, destaque  |
| `blue-300`      | `#2266C1` | Hover no PostCard      |
| `blue-400`      | `#0D284C` | Fundo azul escuro      |
| `cyan-100`      | `#2DEBFC` | Ícones, badge "BLOG"   |
| `cyan-200`      | `#187D86` | —                      |
| `cyan-300`      | `#0E474C` | Fundo do badge "BLOG"  |
| `gray-100`      | `#F9FAFC` | Texto principal (claro)|
| `gray-200`      | `#D3D5D9` | Texto body             |
| `gray-300`      | `#93979F` | Texto de suporte       |
| `gray-400`      | `#20242C` | Bordas                 |
| `gray-500`      | `#16181D` | Header e Footer        |
| `gray-600`      | `#14161A` | Fundo dos cards        |
| `gray-700`      | `#101216` | Fundo geral da página  |
| `gray-800`      | `#0B0C0F` | Fundo mais escuro      |

> O tema é **dark mode** por padrão (fundo escuro + textos claros).

#### Tipografia e Fontes

Dois tipos de fontes são carregados via `next/font/google` no componente [Layout](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/layout/layout.tsx#20-33):

| Fonte               | Variável CSS       | Uso                         |
|---------------------|--------------------|-----------------------------|
| `PT Sans Caption`   | `--font-sans`      | Headings (`font-sans`)      |
| `Inter`             | `--font-inter`     | Body e ações (`font-inter`) |

**Escala tipográfica customizada:**

| Token           | Tamanho | Line Height | Font Weight |
|-----------------|---------|-------------|-------------|
| `heading-hg`    | 40px    | 120%        | 700         |
| `heading-xl`    | 32px    | 120%        | 700         |
| `heading-lg`    | 28px    | 120%        | 700         |
| `heading-md`    | 24px    | 120%        | 700         |
| `heading-sm`    | 20px    | 120%        | 700         |
| `heading-xs`    | 16px    | 120%        | 700         |
| `body-md`       | 16px    | 150%        | 400         |
| `body-sm`       | 14px    | 150%        | 400         |
| `body-xs`       | 12px    | 150%        | 400         |
| `body-tag`      | 12px    | 100%        | 400         |
| `action-md`     | 16px    | normal      | 500         |
| `action-sm`     | 14px    | normal      | 500         |

**Container:** centralizado, padding `2rem`, max-width `1200px` em `2xl`.

---

## 🧩 Componentes

### [Layout](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/layout/layout.tsx#20-33) ([src/components/layout/layout.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/layout/layout.tsx))
Wrapper global aplicado em [_app.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/pages/_app.tsx) a todas as páginas. Carrega as fontes Google, define o fundo `bg-gray-700` e monta a estrutura `Header + main + Footer`.

### [Header](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/header/header.tsx#6-26) ([src/components/header/header.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/header/header.tsx))
- Barra de navegação **fixada no topo** (`fixed top-0 z-50`)
- Efeito de **glassmorphism** (`backdrop-blur`, `bg-background/60`)
- Links: **Inicio** `/` e **Blog** `/blog` via [ActiveLink](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/active-link/active-link.tsx#9-26)
- Botão **"Comecar"** → `/comecar` via `Button` (variante `secondary`)
- Exibe o componente [Logo](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/logo/logo.tsx#4-16)

### [Footer](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/footer/footer.tsx#5-31) ([src/components/footer/footer.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/footer/footer.tsx))
- Fundo `bg-gray-500`
- Exibe [Logo](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/logo/logo.tsx#4-16) + links: Termos de Uso, Política de Privacidade, Enviar Feedback

### [ActiveLink](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/active-link/active-link.tsx#9-26) ([src/components/active-link/active-link.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/active-link/active-link.tsx))
Wrapper do [Link](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/active-link/active-link.tsx#9-26) do Next.js que aplica estilo ativo (`text-blue-200`) quando a rota atual corresponde ao `href` do link.

### [Logo](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/logo/logo.tsx#4-16) ([src/components/logo/logo.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/logo/logo.tsx))
Imagem SVG `/assets/Brand-Logo.svg` linkada para `/`.

### [PostCard](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-card/post-card.tsx#22-69) ([src/components/post-card/post-card.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-card/post-card.tsx))
Card de post do blog. Recebe a prop `data: Post` com tipagem local. Exibe:
- Imagem de capa com data sobreposta (canto superior direito)
- Título (até 3 linhas com `line-clamp-3`)
- Descrição (até 3 linhas)
- Avatar + nome do autor
- Hover com borda `blue-300`
- Link para `/blog/[slug]`

### [PostGrid](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-grid/post-grid.tsx#5-12) ([src/components/post-grid/post-grid.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/post-grid/post-grid.tsx))
Grid responsivo que envolve os cards: 1 coluna → 2 colunas (md) → 3 colunas (lg).

### [Search](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/search/search.tsx#6-65) ([src/components/search/search.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/search/search.tsx))
Componente de busca via **query params** (`/blog?q=termo`).
- Usa `useRouter` para ler e atualizar a query `q`
- [handleQueryChange](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/search/search.tsx#23-31): atualiza a URL a cada keystroke (shallow routing, sem scroll)
- `handleSearch`: submete o formulário se houver texto
- [resetSearch](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/components/search/search.tsx#32-38): volta para `/blog` sem query (limpa o input)
- Ícone `CircleX` (limpar) aparece somente quando há query

---

## 📄 Páginas e Templates

### Landing Page (`/`)
- **Página:** [src/pages/index.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/pages/index.tsx) → renderiza `<LandingPage />`
- **Template:** [src/templates/landing-page/landing-page.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/landing-page.tsx)

Composição em seções:

| Seção           | Arquivo                       | Descrição                              |
|-----------------|-------------------------------|----------------------------------------|
| `<Hero />`      | [sections/hero/hero-section.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/sections/hero/hero-section.tsx) | Headline principal, CTA "Criar loja grátis", imagem hero |
| `<Feature />`   | [sections/feature/feature-section.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/sections/feature/feature-section.tsx) | Seção de funcionalidades do produto |
| `<Support />`   | [sections/support/support-section.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/sections/support/support-section.tsx) | Seção de suporte ao cliente |
| `<CustomersStory />` | [sections/customers/section.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/sections/customers/section.tsx) | Depoimentos/histórias de clientes |
| `<CTA />`       | [sections/cta/section.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/landing-page/sections/cta/section.tsx)    | Call-to-action final com background SVG |

### Blog (`/blog`)
- **Página:** [src/pages/blog/index.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/pages/blog/index.tsx) → renderiza `<BlogList />`
- **Template:** [src/templates/blog/blog-list.tsx](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/blog/blog-list.tsx)

**Fluxo de dados:**
```
posts/*.md  ──(ContentLayer)──▶  allPosts[]  ──▶  BlogList  ──▶  PostCard
```

O [BlogList](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/templates/blog/blog-list.tsx#7-49) importa `allPosts` diretamente do ContentLayer (`contentlayer/generated`), que gera os tipos e os dados a partir dos arquivos [.md](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/README.md). O título da página muda dinamicamente se houver uma query de busca ativa.

---

## 📝 Formato dos Posts (Markdown)

Cada arquivo [.md](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/README.md) em `posts/` deve ter o seguinte frontmatter:

```markdown
---
title: Título do Post
description: Resumo do post
date: 2026-02-20
image: /assets/posts/nome-da-imagem.png
author:
  name: Nome do Autor
  avatar: /assets/posts/avatar.png
---

Conteúdo do post em markdown...
```

O campo `slug` é gerado automaticamente a partir do nome do arquivo (sem extensão [.md](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/README.md)), e é usado para criar a URL do post: `/blog/[slug]`.

---

## 📦 Dependências Principais

| Pacote                   | Versão   | Função                              |
|--------------------------|----------|-------------------------------------|
| `next`                   | 15.1.7   | Framework base (Pages Router)       |
| `react` / `react-dom`    | ^19.0.0  | UI Library                          |
| `contentlayer`           | ^0.3.4   | CMS baseado em Markdown             |
| `next-contentlayer`      | ^0.3.4   | Integração ContentLayer + Next.js   |
| `tailwindcss`            | ^3.4.1   | Estilização (CSS utility-first)     |
| `tailwindcss-animate`    | ^1.0.7   | Plugin de animações para Tailwind   |
| `lucide-react`           | ^0.475.0 | Ícones (SearchIcon, CircleX, etc.)  |
| `@radix-ui/react-slot`   | ^1.1.2   | Primitiva do Shadcn/ui (Button)     |
| `class-variance-authority`| ^0.7.1  | Variantes do componente Button      |
| `clsx` + `tailwind-merge`| —        | Utilitário [cn()](file:///c:/Users/Kevin/Estudos/nextjs-fundamentos-do-next/src/lib/utils.ts#4-7) para classnames   |

---

## 🔄 Estado Atual do Projeto

| Área                    | Status       | Observações                                               |
|-------------------------|--------------|-----------------------------------------------------------|
| Layout Global           | ✅ Completo  | Header fixo, Footer, fontes Google, tema dark             |
| ActiveLink              | ✅ Completo  | Estilo ativo na rota atual                                |
| Landing Page (template) | ✅ Completo  | 5 seções: Hero, Feature, Support, Customers, CTA          |
| Blog List (`/blog`)     | ✅ Completo  | Grid de posts, busca por query param, título dinâmico     |
| ContentLayer Schema     | ✅ Completo  | Post + Author aninhado + slug computado                   |
| PostCard                | ✅ Completo  | Tipagem local, imagem, autor, hover                       |
| Search                  | ✅ Completo  | Shallow routing, reset, ícone de limpar                   |
| Página individual do post (`/blog/[slug]`) | ⏳ Pendente | Rota dinâmica ainda não criada          |
| Filtro de posts por query no BlogList | ⏳ Pendente | `allPosts` ainda não é filtrado pelo `query` da URL |

