import { siteConfig } from "../config/site";
import { CheckIcon } from "./icons";

export function Substitui() {
  return (
    <section id="substitui" className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          O que o {siteConfig.produto.nome} substitui
        </h2>
        <p className="mt-2 text-center text-slate-600">
          Uma única ferramenta no lugar de vários processos manuais e desconectados.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {siteConfig.substitui.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
            >
              <CheckIcon className="mt-0.5 size-4 shrink-0 text-green-600" />
              <span className="text-slate-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
