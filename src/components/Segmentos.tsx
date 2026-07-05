import { siteConfig } from "../config/site";

export function Segmentos() {
  return (
    <section id="segmentos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
        Feito para o seu segmento
      </h2>
      <p className="mt-2 text-center text-slate-600">
        Empresas de diferentes áreas já usam o {siteConfig.produto.nome} para vender mais.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {siteConfig.segmentos.map((segmento) => (
          <span
            key={segmento}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
          >
            {segmento}
          </span>
        ))}
      </div>
    </section>
  );
}
