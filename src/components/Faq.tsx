import { siteConfig } from "../config/site";
import { ChevronDownIcon } from "./icons";

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
        Perguntas frequentes sobre o cupom {siteConfig.cupom.codigo}
      </h2>

      <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
        {siteConfig.faq.map((item) => (
          <details key={item.pergunta} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900">
              {item.pergunta}
              <ChevronDownIcon className="size-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-slate-600">{item.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
