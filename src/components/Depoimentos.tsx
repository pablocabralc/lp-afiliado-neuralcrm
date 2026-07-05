import { siteConfig } from "../config/site";
import { StarIcon } from "./icons";

export function Depoimentos() {
  return (
    <section id="depoimentos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
        Quem já usa o {siteConfig.produto.nome}
      </h2>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.depoimentos.map((depoimento) => (
          <figure
            key={depoimento.nome}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex gap-0.5 text-amber-400">
              {Array.from({ length: depoimento.nota }).map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <blockquote className="mt-3 text-slate-700">“{depoimento.texto}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-slate-900">
              {depoimento.nome}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
