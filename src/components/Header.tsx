import { siteConfig } from "../config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-slate-900">{siteConfig.produto.nome}</span>
        </div>
        <a
          href={siteConfig.linkAfiliado}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center justify-center rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 active:scale-[0.98]"
        >
          Ver oferta
        </a>
      </div>
    </header>
  );
}
