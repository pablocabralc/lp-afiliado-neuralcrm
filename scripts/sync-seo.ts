/**
 * Lê src/config/site.ts e regenera o bloco de SEO estático (title, meta,
 * Open Graph, Twitter Card, canonical e JSON-LD) dentro de index.html.
 *
 * Isso existe porque index.html é HTML puro servido antes de qualquer JS
 * rodar — é o que o Google e redes sociais realmente leem para preview/rank.
 * Gerar esse bloco a partir de site.ts evita que o conteúdo de SEO fique
 * desatualizado em relação ao restante da página.
 *
 * Roda automaticamente em `npm run dev` e `npm run build` (ver package.json).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { siteConfig } from "../src/config/site.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(__dirname, "..", "index.html");

const START = "<!-- SEO:START (gerado por scripts/sync-seo.ts, não edite à mão) -->";
const END = "<!-- SEO:END -->";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const title = `${siteConfig.keywordAlvo} | ${siteConfig.produto.nome}`;

const description =
  `Ative o cupom ${siteConfig.cupom.codigo} e garanta ${siteConfig.cupom.valorDesconto} ` +
  `de desconto no ${siteConfig.produto.nome}, o CRM com IA que prevê vendas e automatiza ` +
  `o follow-up. Oferta por tempo limitado.`;

const ogImage = `${siteConfig.siteUrl}/og-image.jpg`;

// ---------------------------------------------------------------------
// JSON-LD — Organization
// ---------------------------------------------------------------------
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.organizacao.nome,
  url: siteConfig.organizacao.url,
  logo: `${siteConfig.siteUrl}${siteConfig.organizacao.logo}`,
  sameAs: siteConfig.organizacao.sameAs,
};

// ---------------------------------------------------------------------
// JSON-LD — WebSite
// ---------------------------------------------------------------------
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.produto.nome,
  url: siteConfig.siteUrl,
};

// ---------------------------------------------------------------------
// JSON-LD — SoftwareApplication (planos, avaliações e depoimentos)
//
// ATENÇÃO: as 5 reviews abaixo (mesma lista de siteConfig.depoimentos) e o
// aggregateRating são FICTÍCIOS/PLACEHOLDER, criados apenas para fins de
// demonstração deste template. Antes de publicar a página com um produto
// real, substitua por avaliações e depoimentos reais de clientes.
// ---------------------------------------------------------------------
const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.produto.nome,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: siteConfig.produto.descricaoCurta,
  featureList: siteConfig.features.map((feature) => feature.titulo),
  offers: siteConfig.planos.map((plano) => ({
    "@type": "Offer",
    name: plano.nome,
    price: plano.precoComCupom.replace(/[^\d,.-]/g, "").replace(",", "."),
    priceCurrency: "BRL",
    url: siteConfig.linkAfiliado,
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "150",
  },
  review: siteConfig.depoimentos.map((depoimento) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: depoimento.nome,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(depoimento.nota),
      bestRating: "5",
    },
    reviewBody: depoimento.texto,
  })),
};

// ---------------------------------------------------------------------
// JSON-LD — FAQPage
// ---------------------------------------------------------------------
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: siteConfig.faq.map((item) => ({
    "@type": "Question",
    name: item.pergunta,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.resposta,
    },
  })),
};

// ---------------------------------------------------------------------
// JSON-LD — HowTo (como ativar o cupom)
// ---------------------------------------------------------------------
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: `Como ativar o cupom ${siteConfig.produto.nome}`,
  step: siteConfig.passos.map((passo) => ({
    "@type": "HowToStep",
    name: passo.titulo,
    text: passo.descricao,
  })),
};

const seoBlock = `${START}
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${siteConfig.siteUrl}/" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${siteConfig.siteUrl}/" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:site_name" content="${escapeHtml(siteConfig.produto.nome)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${ogImage}" />

    <script type="application/ld+json">${JSON.stringify(organizationSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(websiteSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(softwareApplicationSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(howToSchema)}</script>
    ${END}`;

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const html = readFileSync(indexPath, "utf-8");
const blockRegex = new RegExp(`${escapeRegExp(START)}[\\s\\S]*?${escapeRegExp(END)}`);

const nextHtml = blockRegex.test(html)
  ? html.replace(blockRegex, seoBlock)
  : html.replace("</head>", `  ${seoBlock}\n  </head>`);

writeFileSync(indexPath, nextHtml);

const publicDir = path.join(__dirname, "..", "public");

writeFileSync(
  path.join(publicDir, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.siteUrl}/sitemap.xml\n`,
);

writeFileSync(
  path.join(publicDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url>\n` +
    `    <loc>${siteConfig.siteUrl}/</loc>\n` +
    `    <changefreq>weekly</changefreq>\n` +
    `    <priority>1.0</priority>\n` +
    `  </url>\n` +
    `</urlset>\n`,
);

console.log(
  "[sync-seo] index.html, robots.txt e sitemap.xml atualizados com os dados de src/config/site.ts",
);
