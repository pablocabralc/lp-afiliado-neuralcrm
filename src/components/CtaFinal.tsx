import { siteConfig } from "../config/site";

export function CtaFinal() {
  return (
    <section id="cta-final" className="bg-sky-700">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Pronto para vender mais com o {siteConfig.produto.nome}?
        </h2>
        <p className="mt-3 text-sky-100">
          Ative agora o cupom {siteConfig.cupom.codigo} e garanta{" "}
          {siteConfig.cupom.valorDesconto} de desconto antes que a oferta acabe.
        </p>
        <div className="mt-8">
          <a
            href={siteConfig.linkAfiliado}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white bg-white px-6 py-3.5 font-semibold text-sky-700 transition hover:bg-sky-50 active:scale-[0.98]"
          >
            Resgatar cupom {siteConfig.cupom.codigo}
          </a>
        </div>
      </div>
    </section>
  );
}
