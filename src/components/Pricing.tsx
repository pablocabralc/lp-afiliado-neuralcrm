import { siteConfig } from "../config/site";
import { CheckIcon } from "./icons";

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Planos com o cupom {siteConfig.cupom.codigo} aplicado
        </h2>
        <p className="mt-2 text-slate-600">
          Escolha o plano ideal para o seu negócio e garanta{" "}
          {siteConfig.cupom.valorDesconto} de desconto.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {siteConfig.planos.map((plano) => (
          <article
            key={plano.nome}
            className={`relative flex flex-col rounded-2xl border p-6 shadow-sm ${
              "maisPopular" in plano && plano.maisPopular
                ? "border-sky-600 ring-2 ring-sky-600"
                : "border-slate-200"
            }`}
          >
            {"maisPopular" in plano && plano.maisPopular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-sky-600 px-3 py-1 text-xs font-semibold text-white">
                Mais popular
              </span>
            )}

            <h3 className="text-lg font-bold text-slate-900">{plano.nome}</h3>

            <div className="mt-4 flex items-center gap-2">
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                {plano.badgeDesconto}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="line-through text-sm text-slate-400">{plano.precoOriginal}</span>
              <span className="text-2xl font-extrabold text-slate-900">{plano.precoComCupom}</span>
            </div>

            <ul className="mt-6 flex-1 space-y-2">
              {plano.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-green-600" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href={siteConfig.linkAfiliado}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className={`mt-6 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition active:scale-[0.98] ${
                "maisPopular" in plano && plano.maisPopular
                  ? "bg-sky-600 text-white shadow-lg shadow-sky-600/25 hover:bg-sky-700"
                  : "border-2 border-sky-600 text-sky-700 hover:bg-sky-50"
              }`}
            >
              Ativar com cupom
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
