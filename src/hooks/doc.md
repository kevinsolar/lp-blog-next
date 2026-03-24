# 📖 Documentação — `src/hooks`

> Pasta responsável pela lógica do botão de **compartilhamento em redes sociais** que aparece na página individual de cada post do blog (`/blog/[slug]`).

---

## 📂 Arquivos

```
src/hooks/
├── index.ts              # Ponto de entrada (re-exporta o hook)
├── social-providers.tsx  # Lista das redes sociais suportadas
└── use-share.ts          # Hook principal que monta os botões de share
```

---

## Como o botão de "Compartilhar" funciona — visão geral

O fluxo é simples:

```
[slug].tsx
  └── chama useShare({ url, title, text })
        └── useShare lê o SOCIAL_PROVIDERS
              └── monta um botão para cada rede social
                    └── ao clicar → abre um popup com o link de compartilhamento
```

---

## 📄 `social-providers.tsx`

**O que é:** A "lista de redes sociais" do projeto. Define quais plataformas são suportadas e como montar o link de compartilhamento de cada uma.

### Tipos exportados

```ts
type ShareConfig = {
  url: string    // URL do post (obrigatório)
  title?: string // Título do post (opcional)
  text?: string  // Descrição do post (opcional)
}

type SocialProvider = "linkedin" | "facebook" | "slack" | "xwitter"
```

### `SOCIAL_PROVIDERS` — o dicionário das redes

Cada chave do objeto representa uma rede social. Cada rede tem:

| Propriedade | O que faz |
|-------------|-----------|
| `name`      | Nome exibido no botão (ex: "LinkedIn") |
| `icon`      | Ícone do `lucide-react` exibido ao lado do nome |
| `shareUrl`  | Função que recebe o `ShareConfig` e devolve a URL de compartilhamento pronta |

#### Exemplo — LinkedIn

```ts
linkedin: {
  name: "LinkedIn",
  icon: <Linkedin className="h-4 w-4" />,
  shareUrl: (config) =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(config.url)}`,
}
```

> **`encodeURIComponent`**: converte a URL do post em um formato seguro para ser passada como parâmetro na URL da rede social (substitui caracteres especiais como `/`, `:`, `?` pelos seus equivalentes codificados).

#### Redes suportadas e seus links

| Rede      | URL base usada |
|-----------|----------------|
| LinkedIn  | `linkedin.com/sharing/share-offsite/?url=...` |
| Facebook  | `facebook.com/sharer/sharer.php?u=...` |
| Slack     | `slack.com/share?url=...&text=...` |
| X (Twitter) | `x.com/intent/tweet?url=...&text=...` |

---

## 📄 `use-share.ts`

**O que é:** O hook React que une tudo. Ele recebe as informações do post e devolve a lista de botões prontos para renderizar.

### Recebe

```ts
useShare({
  url: string,    // slug do post (ex: "meu-primeiro-post")
  title?: string, // título do post
  text?: string,  // descrição/resumo do post
})
```

### O que faz internamente

#### 1. `shareConfig` (useMemo)
Monta um objeto limpo com as informações do post. Usa `useMemo` para não recriar esse objeto desnecessariamente a cada renderização — só atualiza se `url`, `title` ou `text` mudarem.

```ts
const shareConfig = useMemo(() => ({
  url,
  ...(title && { title }), // só inclui title se existir
  ...(text && { text }),   // só inclui text se existir
}), [text, title, url])
```

#### 2. `share` (useCallback)
Função que abre o popup de compartilhamento. Recebe o nome da rede (ex: `"linkedin"`) e:

1. Busca a configuração da rede no `SOCIAL_PROVIDERS`
2. Monta a URL de compartilhamento via `shareUrl(shareConfig)`
3. Abre um popup (`window.open`) com dimensões 600×600px
4. Retorna `true` se o popup abriu ou `false` se houve erro

```ts
const share = useCallback((provider: SocialProvider) => {
  const providerConfig = SOCIAL_PROVIDERS[provider]
  const shareURL = providerConfig.shareUrl(shareConfig)
  window.open(shareURL, "_blank", "width=600,height=600,location=yes,status=yes")
}, [shareConfig])
```

#### 3. `shareButtons` (useMemo)
Transforma o `SOCIAL_PROVIDERS` em um array de objetos prontos para o `.map()` no JSX:

```ts
const shareButtons = useMemo(() => [
  ...Object.entries(SOCIAL_PROVIDERS).map(([key, provider]) => ({
    provider: key,   // id único (ex: "linkedin")
    name: provider.name, // nome exibido (ex: "LinkedIn")
    icon: provider.icon, // ícone JSX
    action: () => share(key as SocialProvider) // função de clique
  }))
], [share])
```

### Retorna

```ts
return { shareButtons }
// shareButtons é um array de { provider, name, icon, action }
```

---

## 📄 `index.ts`

**O que é:** Apenas re-exporta o hook para facilitar a importação.

```ts
export * from './use-share'
```

Isso permite importar de forma limpa em qualquer lugar:
```ts
// ✅ limpo
import { useShare } from "@/hooks"

// ❌ sem o index.ts seria necessário
import { useShare } from "@/hooks/use-share"
```

---

## 📄 Uso em `src/pages/blog/[slug].tsx`

A página do post usa o hook assim:

```tsx
const { shareButtons } = useShare({
  url: slug,           // ex: "meu-primeiro-post"
  title: post.title,   // ex: "Como criar uma loja virtual"
  text: post.description
})
```

E renderiza os botões no `<aside>` (coluna lateral direita):

```tsx
{shareButtons.map((provider) => (
  <Button key={provider.provider} variant="outline" onClick={() => provider.action}>
    {provider.icon}
    {provider.name}
  </Button>
))}
```

> ⚠️ **Bug identificado:** o `onClick` está errado. A função `provider.action` não está sendo **chamada**, apenas referenciada. O correto seria:
> ```tsx
> onClick={() => provider.action()}
> ```
> Como está atualmente: `onClick={() => provider.action}` → não faz nada ao clicar.

---

## 🗺️ Diagrama do fluxo

```
[slug].tsx
│
├─ pega o post pelo slug (allPosts.find)
│
├─ chama useShare({ url: slug, title, text })
│     │
│     ├─ shareConfig  → objeto com { url, title?, text? }
│     │
│     ├─ share(provider) → monta URL → abre popup
│     │
│     └─ shareButtons → array com { provider, name, icon, action }
│
└─ renderiza <Button> para cada item de shareButtons
      └─ clique → abre popup da rede social
```
