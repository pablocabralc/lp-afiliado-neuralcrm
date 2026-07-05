import { siteConfig } from "../config/site";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">{siteConfig.produto.nome}</p>
            <p className="text-sm">{siteConfig.produto.tagline}</p>
          </div>
          <div className="flex gap-4 text-sm">
            {siteConfig.organizacao.sameAs.map((link) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {new URL(link).hostname.replace("www.", "").split(".")[0]}
              </a>
            ))}
          </div>
        </div>

        <p className="mt-6 border-t border-slate-800 pt-6 text-xs text-slate-500">
          Este site pode receber uma comissão por compras realizadas através dos links
          de afiliado presentes nesta página. Isso não gera nenhum custo adicional para
          você. {siteConfig.produto.nome} é uma marca fictícia usada apenas para fins
          demonstrativos deste template. Página criada para fins informativos, os
          valores e condições anunciados estão sujeitos a disponibilidade e confirmação
          diretamente com o fornecedor do produto.
        </p>
      </div>
    </footer>
  );
}
