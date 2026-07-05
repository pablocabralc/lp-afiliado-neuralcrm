import { siteConfig } from "../config/site";
import { CheckIcon, XIcon } from "./icons";

export function Comparativo() {
  return (
    <section id="comparativo" className="bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          {siteConfig.produto.nome} vs. CRM tradicional
        </h2>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="p-4 text-sm font-semibold text-slate-700">Recurso</th>
                <th className="p-4 text-center text-sm font-semibold text-sky-700">
                  {siteConfig.produto.nome}
                </th>
                <th className="p-4 text-center text-sm font-semibold text-slate-500">
                  CRM tradicional
                </th>
              </tr>
            </thead>
            <tbody>
              {siteConfig.comparativo.map((linha) => (
                <tr key={linha.recurso} className="border-b border-slate-100 last:border-0">
                  <td className="p-4 text-sm text-slate-700">{linha.recurso}</td>
                  <td className="p-4 text-center">
                    {linha.neuralCrm ? (
                      <CheckIcon className="mx-auto size-5 text-green-600" />
                    ) : (
                      <XIcon className="mx-auto size-5 text-slate-300" />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {linha.tradicional ? (
                      <CheckIcon className="mx-auto size-5 text-green-600" />
                    ) : (
                      <XIcon className="mx-auto size-5 text-slate-300" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
