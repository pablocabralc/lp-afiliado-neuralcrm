# Como usar esta página no Lovable

## Passo 1 — Importar o repositório

1. Acesse [lovable.dev](https://lovable.dev) e crie um novo projeto.
2. Escolha a opção de **importar de um repositório GitHub** e cole o link:
   `https://github.com/pablocabralc/lp-afiliado-neuralcrm`
3. Aguarde o Lovable importar o projeto (é um Vite + React + Tailwind, stack nativa
   do Lovable — o import funciona sem ajustes).

> Se a opção de importar repositório não aparecer na sua conta, crie um projeto em
> branco no Lovable e cole o **prompt de fallback** no final deste arquivo — ele
> pede para a IA recriar a página do zero com a mesma estrutura.

## Passo 2 — Cole este prompt no chat do Lovable

Preencha os campos entre colchetes antes de colar. Não precisa saber programar —
é só substituir o texto.

```
Esta é uma landing page de cupom/desconto para divulgar um produto através de um
link de afiliado. Quero que você personalize o arquivo src/config/site.ts com
estes dados, sem alterar a estrutura, o layout ou o schema.org de SEO já
existentes:

- Nome do produto: [ex: NeuralCRM]
- Tagline curta do produto: [ex: O CRM com IA que fecha vendas por você]
- Descrição curta do produto (1-2 frases): [descrição]
- Palavra-chave alvo (keywordAlvo): "[ex: Cupom NeuralCRM — Desconto de R$ 100/mês]"
- Código do cupom: [ex: PROMO100]
- Valor do desconto do cupom: [ex: R$ 100/mês]
- Link de afiliado (linkAfiliado) — O LINK REAL que todos os botões da página vão
  abrir: [cole aqui o seu link de afiliado]
- Domínio final do site (siteUrl, com https://): [ex: https://meusite.com.br]
- 3 estatísticas de confiança para o Hero (ex: "+1.200 empresas", "4.8/5
  avaliação", "24/7 suporte"): [lista]
- 6 funcionalidades principais do produto (título curto + 1 frase de descrição
  cada): [lista]
- O que o produto substitui (4-6 itens, ex: planilhas, ferramenta concorrente
  X, processo manual Y): [lista]
- 3 planos de preço, cada um com nome, preço original, preço com cupom e uma
  lista de features: [dados dos planos]
- Tabela comparativa do produto vs. a alternativa tradicional do mercado (linhas
  de recursos com check/x para cada lado): [dados]
- 6-8 segmentos/nichos atendidos pelo produto: [lista]
- 3 passos para ativar o cupom: [passos]
- Redes sociais da marca (Instagram, Facebook, LinkedIn, YouTube etc.): [links]

Também quero que você:
1. Reescreva os 5 depoimentos (depoimentos) com nomes e textos fictícios
   plausíveis em português, nota 5, mantendo o mesmo formato.
2. Reescreva a lista de FAQ (faq) mantendo as 6 perguntas de fundo de funil
   sobre o cupom (validade do cupom, renovação automática, cancelamento,
   reembolso, se o desconto vale para todos os planos, se precisa de cartão de
   crédito) — o formato pergunta/resposta precisa continuar igual, porque ele
   também gera o schema.org FAQPage automaticamente.
3. Não mexa em nenhum outro arquivo além de src/config/site.ts, a não ser que eu
   peça — o SEO (title, meta tags, JSON-LD, robots.txt, sitemap.xml) é gerado
   automaticamente a partir desse arquivo pelo script scripts/sync-seo.ts.
4. Depois de editar, troque as imagens placeholder em /public (hero.jpg e
   og-image.jpg) pelas imagens reais do produto que eu vou enviar a seguir.
5. Não adicione nenhum link ou botão de WhatsApp — todos os CTAs da página
   devem apontar sempre para siteConfig.linkAfiliado.
```

## Passo 3 — Envie as imagens reais

No próprio chat do Lovable, envie as imagens (screenshot do produto, banner de
divulgação) pedindo para substituir cada arquivo placeholder correspondente em
`/public`.

## Passo 4 — Publicar

Use o botão **Publish** do Lovable, ou conecte um domínio próprio em
Project Settings → Domains. Depois de publicar, confirme que `siteUrl` em
`src/config/site.ts` bate com o domínio final — é ele que alimenta o canonical, o
Open Graph e o sitemap. Confirme também que `linkAfiliado` é o seu link de
afiliado real (não o placeholder de exemplo).

---

## Prompt de fallback (projeto em branco, sem import de repositório)

Use apenas se o passo 1 não estiver disponível na sua conta Lovable:

```
Crie uma landing page de uma página só (Vite + React + TypeScript + Tailwind),
de fundo de funil, para divulgar um produto digital via link de afiliado, com
estas seções nesta ordem: cabeçalho fixo com CTA "Ver oferta" (abre o link de
afiliado em nova aba), hero com H1 usando a palavra-chave alvo e um badge de
cupom com código selecionável, grade de 6 funcionalidades do produto, seção "o
que o produto substitui", 3 planos de preço com preço original riscado e preço
com cupom, tabela comparativa do produto vs. alternativa tradicional (check/x),
grade de segmentos/nichos atendidos, 3 passos para ativar o cupom, 5
depoimentos com nota 5 estrelas, FAQ em acordeão nativo (<details>/<summary>)
que também gere JSON-LD schema.org FAQPage, CTA final e rodapé com aviso de
divulgação de afiliado ("este site pode receber comissão..."). Inclua também:
meta tags completas (title, description, canonical, Open Graph, Twitter Card),
JSON-LD schema.org Organization, WebSite, SoftwareApplication (com offers,
aggregateRating e review) e HowTo, robots.txt e sitemap.xml. Todos os CTAs da
página devem apontar para um único link de afiliado configurável, nunca para
WhatsApp. Centralize todo o conteúdo variável (produto, cupom, link de
afiliado, planos, funcionalidades, depoimentos, FAQ) em um único arquivo de
configuração. Depois, me pergunte os dados de: [mesma lista de variáveis do
prompt principal acima].
```
