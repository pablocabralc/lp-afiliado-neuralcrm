import { useEffect, useState } from "react";
import { siteConfig } from "../config/site";

type BarraFixaKey = keyof typeof siteConfig.barraFixa;

const sectionIds = Object.keys(siteConfig.barraFixa) as BarraFixaKey[];

export function StickyAffiliateBar() {
  const [activeId, setActiveId] = useState<BarraFixaKey>(sectionIds[0]);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible) {
          setActiveId(mostVisible.target.id as BarraFixaKey);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-64px 0px -40% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = siteConfig.barraFixa[activeId];

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <p className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
          {current.texto}
        </p>
        <a
          href={siteConfig.linkAfiliado}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700 active:scale-[0.98]"
        >
          Ver oferta
        </a>
      </div>
    </div>
  );
}
