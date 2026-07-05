# lp-afiliado-neuralcrm

Landing page de cupom/desconto para produtos de afiliado, otimizada para SEO de
fundo de funil. Este exemplo promove um produto **fictício**, o "NeuralCRM" (um
CRM com IA), mirando a busca **"Cupom NeuralCRM — Desconto de R$ 100/mês"**, mas o
projeto inteiro é controlado por um único arquivo de configuração — trocando esse
arquivo (e as imagens), a mesma estrutura serve para divulgar qualquer produto
digital com programa de afiliados (SaaS, curso, ferramenta, marketplace etc.).

> **NeuralCRM é uma marca fictícia** criada apenas para fins didáticos deste
> template. Não é um produto real. Ao reutilizar este projeto, troque
> `linkAfiliado` pelo seu link de afiliado real do produto que você promove.

## Stack

Vite + React + TypeScript + Tailwind CSS v4. Sem backend — é uma página estática,
o único "envio de formulário" é clicar em um CTA que abre `siteConfig.linkAfiliado`
em uma nova aba.

Essa stack foi escolhida de propósito: é a mesma que o [Lovable](https://lovable.dev)
usa por padrão, então dá para importar este repositório lá e editar por prompt. Veja
[`PROMPT_LOVABLE.md`](./PROMPT_LOVABLE.md).

## Rodando localmente

```bash
npm install
npm run dev
```

```bash
npm run build   # gera /dist
npm run preview # serve o build de produção localmente
```

## Como customizar para outro produto de afiliado

**Edite apenas `src/config/site.ts`.** Lá estão todas as variáveis:

- `produto` — nome, tagline e descrição curta do produto/serviço
- `keywordAlvo` — a palavra-chave de fundo de funil que vira o `<h1>`
- `cupom` — código do cupom e valor do desconto exibidos na página
- `linkAfiliado` — **o link de afiliado real que você quer promover.** Todos os
  CTAs da página (header, hero, planos, barra fixa, CTA final) apontam para ele
- `stats` — a linha de números de confiança no Hero (empresas atendidas, nota, etc.)
- `features` — os 6 cards de funcionalidades do produto
- `substitui` — o que o produto substitui (planilhas, ferramentas concorrentes etc.)
- `planos` — os 3 planos de preço, com preço original, preço com cupom e features
- `comparativo` — a tabela comparando o produto com a alternativa tradicional
- `segmentos` — os nichos/indústrias atendidos
- `passos` — os 3 passos para ativar o cupom (também vira o schema.org `HowTo`)
- `depoimentos` — prova social (5 depoimentos fictícios)
- `faq` — perguntas/respostas sobre o cupom (também viram o schema.org `FAQPage`)
- `barraFixa` — o texto da barra fixa inferior, que muda conforme a seção visível
- `organizacao` — nome, URL, logo e redes sociais (schema.org `Organization`)
- `siteUrl` — domínio final, usado no canonical, Open Graph e sitemap

Depois de editar, rode `npm run sync-seo` (isso já acontece automaticamente antes de
`npm run dev` e `npm run build`). Esse script regenera, a partir do `site.ts`:

- `<title>`, meta description, canonical, Open Graph, Twitter Card e os blocos
  `JSON-LD` (`Organization`, `WebSite`, `SoftwareApplication`, `FAQPage`, `HowTo`)
  dentro de `index.html`
- `public/robots.txt` e `public/sitemap.xml`

Isso é feito em `index.html` (HTML puro, não gerado por JS) de propósito: como é uma
página única, isso garante que Google e redes sociais leiam as tags corretas sem
precisar executar JavaScript — o problema comum de SEO em SPAs não existe aqui.

### Imagens

Troque os arquivos em `public/` (mantendo os mesmos nomes):

- `hero.jpg` — screenshot/imagem principal do produto (recomendado 1200×900 ou 4:3)
- `og-image.jpg` — imagem de preview ao compartilhar o link (1200×630)

As imagens atuais são placeholders gerados automaticamente — **precisam ser
trocadas antes de publicar**.

## Aviso de afiliado (compliance)

O rodapé (`src/components/Footer.tsx`) já inclui um parágrafo de divulgação de
afiliado ("Este site pode receber uma comissão..."). **Não remova esse aviso** —
é uma boa prática e, em vários países, uma exigência legal ao divulgar links de
afiliado.

## SEO incluído

- Meta tags completas (title, description, canonical, Open Graph, Twitter Card)
- Schema.org `Organization`, `WebSite`, `SoftwareApplication` (com `offers`,
  `aggregateRating` e `review`), `FAQPage` e `HowTo` (JSON-LD)
- `robots.txt` e `sitemap.xml`
- FAQ com `<details>/<summary>` nativos (acessível e indexável, sem JS extra)
- Hierarquia de headings correta (um único `<h1>` no Hero)
- Imagens com `alt` e `width`/`height`

> As 5 avaliações/depoimentos usados no schema `SoftwareApplication` e na seção
> de depoimentos são fictícios, feitos apenas para demonstrar a estrutura do
> template. Substitua por avaliações e depoimentos reais de clientes antes de
> publicar com um produto de verdade.

## Deploy

Projeto 100% estático — funciona em qualquer host (Vercel, Netlify, Cloudflare
Pages). Build command: `npm run build`, output: `dist/`.

## Padrão de nomenclatura desta série de landing pages

Para não bagunçar o GitHub com muitas páginas (uma por produto/nicho/palavra-chave),
o padrão de nome de repositório é:

```
lp-<nicho>-<slug-do-produto-ou-palavra-chave-alvo>
```

Exemplo deste repositório: nicho `afiliado`, produto "NeuralCRM" →
`lp-afiliado-neuralcrm`.
