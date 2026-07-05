import { siteConfig } from "../config/site";

type Props = {
  className?: string;
};

export function CupomBadge({ className = "" }: Props) {
  return (
    <div
      className={`inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-sky-400 bg-sky-50 px-5 py-3 ${className}`}
    >
      <span className="text-xs font-medium uppercase tracking-wide text-sky-700">
        Cupom
      </span>
      <span className="select-all rounded-lg bg-white px-3 py-1 font-mono text-lg font-bold tracking-widest text-sky-800 shadow-sm">
        {siteConfig.cupom.codigo}
      </span>
      <span className="text-sm font-semibold text-sky-700">
        {siteConfig.cupom.valorDesconto} OFF
      </span>
    </div>
  );
}
