import { siteConfig } from "../config/site";
import { CupomBadge } from "./CupomBadge";
import { CheckIcon } from "./icons";

const bullets = [
  "Previsão de vendas com inteligência artificial",
  "Automação de follow-up para nunca mais perder um lead",
  "Funil visual simples de configurar em minutos",
];

export function Hero() {
  return (
    <section id="hero" className="bg-gradient-to-b from-sky-50 to-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700">
            CRM com IA Integrada — Cupom Exclusivo 2026
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {siteConfig.keywordAlvo}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            {siteConfig.produto.descricaoCurta} Use o cupom{" "}
            <strong className="text-slate-800">{siteConfig.cupom.codigo}</strong> e
            garanta {siteConfig.cupom.valorDesconto} de desconto na sua assinatura.
          </p>

          <ul className="mt-6 space-y-2">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2 text-slate-700">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-green-600" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <CupomBadge />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.linkAfiliado}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 active:scale-[0.98]"
            >
              Resgatar cupom agora
            </a>
            <a
              href={siteConfig.linkAfiliado}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-sky-600 px-6 py-3.5 font-semibold text-sky-700 transition hover:bg-sky-50 active:scale-[0.98]"
            >
              Ver planos com desconto
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-extrabold text-slate-900">{stat.valor}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <img
            src="/hero.jpg"
            alt={`Painel do ${siteConfig.produto.nome} mostrando funil de vendas com IA`}
            className="aspect-4/3 w-full rounded-2xl object-cover shadow-xl"
            width={800}
            height={600}
          />
        </div>
      </div>
    </section>
  );
}
