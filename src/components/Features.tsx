import { siteConfig } from "../config/site";
import { BoltIcon, ChartIcon, FunnelIcon, MobileIcon, PlugIcon, ReportIcon } from "./icons";

const iconMap = {
  chart: ChartIcon,
  bolt: BoltIcon,
  funnel: FunnelIcon,
  plug: PlugIcon,
  report: ReportIcon,
  mobile: MobileIcon,
} as const;

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Tudo que você precisa para vender mais
        </h2>
        <p className="mt-2 text-slate-600">
          Funcionalidades pensadas para eliminar trabalho manual e acelerar seu funil.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.features.map((feature) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap];
          return (
            <article
              key={feature.titulo}
              className="rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                <Icon />
              </div>
              <h3 className="font-semibold text-slate-900">{feature.titulo}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.descricao}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
