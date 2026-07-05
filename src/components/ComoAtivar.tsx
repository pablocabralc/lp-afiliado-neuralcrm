import { siteConfig } from "../config/site";

export function ComoAtivar() {
  return (
    <section id="como-ativar" className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          3 passos para ativar o cupom {siteConfig.cupom.codigo}
        </h2>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {siteConfig.passos.map((passo, index) => (
            <li
              key={passo.titulo}
              className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <span className="mb-4 inline-flex size-10 items-center justify-center rounded-full bg-sky-600 font-bold text-white">
                {index + 1}
              </span>
              <h3 className="font-semibold text-slate-900">{passo.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{passo.descricao}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a
            href={siteConfig.linkAfiliado}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 active:scale-[0.98]"
          >
            Começar agora com desconto
          </a>
        </div>
      </div>
    </section>
  );
}
