/**
 * CONFIGURAÇÃO DA PÁGINA — edite apenas este arquivo para adaptar a landing
 * page de cupom/afiliado para outro produto, nicho ou link de afiliado.
 * Nenhum outro arquivo precisa ser tocado para uma reutilização básica.
 *
 * Depois de editar, rode `npm run sync-seo` (ou `npm run dev` / `npm run
 * build`, que já chamam isso automaticamente) para atualizar as tags de SEO
 * e o schema.org em `index.html` com os novos valores.
 */

export const siteConfig = {
  // ---------------------------------------------------------------------
  // PRODUTO (fictício — ajuste para o produto/serviço que você promove)
  // ---------------------------------------------------------------------
  produto: {
    nome: "NeuralCRM",
    tagline: "O CRM com IA que fecha vendas por você",
    descricaoCurta:
      "NeuralCRM é um CRM com inteligência artificial integrada que organiza seu " +
      "funil, prevê vendas e automatiza o follow-up — para você vender mais sem " +
      "perder tempo com planilha.",
  },

  // ---------------------------------------------------------------------
  // NICHO / PALAVRA-CHAVE ALVO (fundo de funil)
  // ---------------------------------------------------------------------
  keywordAlvo: "Cupom NeuralCRM — Desconto de R$ 100/mês",

  // ---------------------------------------------------------------------
  // CUPOM DE DESCONTO
  // ---------------------------------------------------------------------
  cupom: {
    codigo: "PROMO100",
    valorDesconto: "R$ 100/mês",
  },

  // ---------------------------------------------------------------------
  // LINK DE AFILIADO — troque pelo SEU link de afiliado real do produto que
  // você estiver promovendo. Este é um placeholder fictício de exemplo.
  // Todos os CTAs da página apontam para este link.
  // ---------------------------------------------------------------------
  linkAfiliado: "https://exemplo.com/neuralcrm?ref=SEU-CODIGO-AQUI",

  // ---------------------------------------------------------------------
  // DOMÍNIO (para canonical, OG e sitemap — troque ao publicar)
  // ---------------------------------------------------------------------
  siteUrl: "https://cupom-neuralcrm.com.br",

  // ---------------------------------------------------------------------
  // ESTATÍSTICAS (linha de confiança no Hero)
  // ---------------------------------------------------------------------
  stats: [
    { valor: "+1.200", label: "empresas usando" },
    { valor: "4.8/5", label: "avaliação média" },
    { valor: "24/7", label: "suporte" },
  ],

  // ---------------------------------------------------------------------
  // FUNCIONALIDADES
  // ---------------------------------------------------------------------
  features: [
    {
      icon: "chart",
      titulo: "Previsão de vendas com IA",
      descricao:
        "A IA analisa seu histórico de negociações e aponta quais oportunidades " +
        "têm mais chance de fechar neste mês.",
    },
    {
      icon: "bolt",
      titulo: "Automação de follow-up",
      descricao:
        "Sequências automáticas de e-mail e tarefas garantem que nenhum lead " +
        "esfrie por falta de retorno.",
    },
    {
      icon: "funnel",
      titulo: "Funil visual arrastar-e-soltar",
      descricao:
        "Organize suas oportunidades em um funil kanban simples de entender e " +
        "editar, sem curva de aprendizado.",
    },
    {
      icon: "plug",
      titulo: "Integrações nativas",
      descricao:
        "Conecta com e-mail, planilhas e as principais ferramentas de marketing e " +
        "automação em poucos cliques.",
    },
    {
      icon: "report",
      titulo: "Relatórios inteligentes",
      descricao:
        "Dashboards automáticos mostram taxa de conversão, ticket médio e " +
        "performance da equipe em tempo real.",
    },
    {
      icon: "mobile",
      titulo: "App mobile completo",
      descricao:
        "Acesse seu funil, seus contatos e suas tarefas de qualquer lugar, com " +
        "notificações em tempo real no celular.",
    },
  ],

  // ---------------------------------------------------------------------
  // O QUE O NEURALCRM SUBSTITUI
  // ---------------------------------------------------------------------
  substitui: [
    "Planilhas de controle de clientes e vendas",
    "CRM legado lento e sem automação",
    "Ferramentas de e-mail marketing separadas",
    "Agenda e lembretes manuais de follow-up",
    "Relatórios montados manualmente",
    "Vários apps desconectados para gerenciar o funil",
  ],

  // ---------------------------------------------------------------------
  // PLANOS (com preço original e preço com cupom aplicado)
  // ---------------------------------------------------------------------
  planos: [
    {
      nome: "Starter",
      precoOriginal: "R$ 197/mês",
      precoComCupom: "R$ 97/mês",
      badgeDesconto: "-R$100",
      features: [
        "Até 3 usuários",
        "Funil visual ilimitado",
        "Automação de follow-up básica",
        "Integração com e-mail",
        "Suporte por chat",
      ],
    },
    {
      nome: "Profissional",
      precoOriginal: "R$ 397/mês",
      precoComCupom: "R$ 297/mês",
      badgeDesconto: "-R$100",
      maisPopular: true,
      features: [
        "Até 15 usuários",
        "Previsão de vendas com IA",
        "Automação avançada de follow-up",
        "Todas as integrações",
        "Relatórios inteligentes",
        "Suporte prioritário 24/7",
      ],
    },
    {
      nome: "Escala",
      precoOriginal: "R$ 797/mês",
      precoComCupom: "R$ 697/mês",
      badgeDesconto: "-R$100",
      features: [
        "Usuários ilimitados",
        "IA preditiva avançada",
        "Automações personalizadas",
        "API dedicada",
        "Gerente de sucesso dedicado",
        "Suporte prioritário 24/7",
      ],
    },
  ],

  // ---------------------------------------------------------------------
  // COMPARATIVO — NeuralCRM vs CRM tradicional
  // ---------------------------------------------------------------------
  comparativo: [
    { recurso: "Previsão de vendas com IA", neuralCrm: true, tradicional: false },
    { recurso: "Automação de follow-up", neuralCrm: true, tradicional: false },
    { recurso: "Funil visual arrastar-e-soltar", neuralCrm: true, tradicional: true },
    { recurso: "Configuração em minutos", neuralCrm: true, tradicional: false },
    { recurso: "App mobile completo", neuralCrm: true, tradicional: false },
    { recurso: "Relatórios automáticos", neuralCrm: true, tradicional: true },
  ],

  // ---------------------------------------------------------------------
  // SEGMENTOS ATENDIDOS
  // ---------------------------------------------------------------------
  segmentos: [
    "E-commerce",
    "Infoprodutores",
    "Agências de marketing",
    "Imobiliárias",
    "Clínicas e consultórios",
    "Escritórios de advocacia",
    "Educação e cursos",
    "Serviços B2B",
  ],

  // ---------------------------------------------------------------------
  // 3 PASSOS PARA ATIVAR O CUPOM (também vira schema.org HowTo)
  // ---------------------------------------------------------------------
  passos: [
    {
      titulo: "Clique no botão de oferta",
      descricao: "Acesse o NeuralCRM através do link exclusivo desta página.",
    },
    {
      titulo: "Crie sua conta gratuita",
      descricao: "Cadastre-se em menos de 2 minutos, sem precisar de cartão de crédito.",
    },
    {
      titulo: "Aplique o cupom no checkout",
      descricao:
        "Digite o código PROMO100 na tela de assinatura para garantir o desconto de R$ 100/mês.",
    },
  ],

  // ---------------------------------------------------------------------
  // DEPOIMENTOS (fictícios — 5 estrelas)
  // ---------------------------------------------------------------------
  depoimentos: [
    {
      nome: "Rafael Mendes",
      texto:
        "Em 2 meses usando o NeuralCRM nossa taxa de conversão subiu 34%. A previsão " +
        "de vendas com IA é assustadoramente precisa.",
      nota: 5,
    },
    {
      nome: "Camila Souza",
      texto:
        "Migramos de uma planilha gigante para o NeuralCRM e recuperamos horas por " +
        "semana só com a automação de follow-up.",
      nota: 5,
    },
    {
      nome: "Bruno Carvalho",
      texto:
        "O funil visual é tão simples que toda a equipe adotou em um dia. Nunca mais " +
        "perdemos um lead por esquecimento.",
      nota: 5,
    },
    {
      nome: "Larissa Ferreira",
      texto:
        "Com o cupom o investimento ficou muito mais em conta e o retorno apareceu já " +
        "no primeiro mês. Recomendo demais.",
      nota: 5,
    },
    {
      nome: "Diego Almeida",
      texto:
        "Os relatórios automáticos me dão uma visão clara do time em segundos. " +
        "Trocamos o CRM antigo e não olhamos para trás.",
      nota: 5,
    },
  ],

  // ---------------------------------------------------------------------
  // FAQ (também vira schema.org FAQPage)
  // ---------------------------------------------------------------------
  faq: [
    {
      pergunta: "Por quanto tempo o cupom PROMO100 é válido?",
      resposta:
        "O cupom PROMO100 garante R$ 100/mês de desconto durante os primeiros 3 meses " +
        "de assinatura em qualquer plano, a partir da data de ativação.",
    },
    {
      pergunta: "O desconto é renovado automaticamente depois desse período?",
      resposta:
        "Não. Após o período promocional, a cobrança volta ao valor cheio do plano " +
        "escolhido, mas você pode cancelar a qualquer momento antes disso, sem multa.",
    },
    {
      pergunta: "Posso cancelar minha assinatura quando quiser?",
      resposta:
        "Sim. A assinatura é mensal e sem fidelidade — você pode cancelar quando " +
        "quiser diretamente pelo painel, sem burocracia.",
    },
    {
      pergunta: "Existe garantia ou política de reembolso?",
      resposta:
        "Sim, o NeuralCRM oferece garantia de 7 dias: se não gostar, é só pedir o " +
        "reembolso total dentro desse prazo, sem perguntas.",
    },
    {
      pergunta: "O desconto do cupom vale para todos os planos?",
      resposta:
        "Sim, o cupom PROMO100 se aplica aos planos Starter, Profissional e Escala, " +
        "sempre com R$ 100/mês de desconto no valor da assinatura.",
    },
    {
      pergunta: "Preciso informar o cartão de crédito para começar?",
      resposta:
        "Não é necessário cartão de crédito para criar a conta gratuita. O cartão só " +
        "é solicitado no momento de ativar um plano pago com o cupom.",
    },
  ],

  // ---------------------------------------------------------------------
  // BARRA FIXA — o texto muda conforme a seção da página que está visível
  // no momento (ver StickyAffiliateBar.tsx). Todas as entradas apontam para
  // siteConfig.linkAfiliado. A key de cada entrada precisa bater com o id
  // da <section> correspondente.
  // ---------------------------------------------------------------------
  barraFixa: {
    hero: { texto: "Garanta seu cupom de R$ 100/mês agora" },
    features: { texto: "Veja o NeuralCRM funcionando na prática" },
    substitui: { texto: "Substitua suas ferramentas por uma só" },
    pricing: { texto: "Escolha seu plano com desconto" },
    comparativo: { texto: "Veja por que o NeuralCRM ganha do CRM tradicional" },
    segmentos: { texto: "Feito para o seu tipo de negócio" },
    "como-ativar": { texto: "Ative seu cupom em 3 passos" },
    depoimentos: { texto: "Junte-se a +1.200 empresas satisfeitas" },
    faq: { texto: "Ainda com dúvidas? Veja a oferta completa" },
    "cta-final": { texto: "Última chance de garantir o cupom" },
  },

  // ---------------------------------------------------------------------
  // ORGANIZAÇÃO (schema.org Organization / WebSite)
  // ---------------------------------------------------------------------
  organizacao: {
    nome: "NeuralCRM",
    url: "https://cupom-neuralcrm.com.br",
    logo: "/favicon.svg",
    sameAs: [
      "https://instagram.com/neuralcrm",
      "https://facebook.com/neuralcrm",
      "https://linkedin.com/company/neuralcrm",
      "https://youtube.com/@neuralcrm",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
