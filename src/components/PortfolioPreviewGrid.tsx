import React, { useState } from "react";
import { Link } from "react-router-dom";
import GlowCard from "./GlowCard";

export type GridItem = {
  slug: string;
  title: string;
  imageSrc: string;
};

const INITIAL = 6;

export default function PortfolioPreviewGrid({ items }: { items: GridItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, INITIAL);

  return (
    <section id="portfolio" className="u-section py-20 u-section-divider">
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
              Portfólio
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[40px] font-semibold leading-tight text-white">
              Obras selecionadas para inspirar o seu projeto
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-[var(--u-yellow)] transition shrink-0"
          >
            Ver portfólio completo
            <i className="bi bi-arrow-right" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {visible.map((it) => (
            <div key={it.slug} data-reveal>
              <GlowCard theme="dark" className="!p-4 !bg-transparent !border-white/10">
                <Link to={`/portfolio/${it.slug}`} className="portfolio-card">
                  <div className="portfolio-card-image">
                    <img src={it.imageSrc} alt={it.title} loading="lazy" draggable={false} />
                    <span className="portfolio-card-badge">Entregue</span>
                  </div>
                  <div className="portfolio-card-body">
                    <h3 className="portfolio-card-title">{it.title}</h3>
                    <p className="portfolio-card-meta">Maringá, PR</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--u-yellow)] flex items-center gap-2">
                      Ver projeto
                      <i className="bi bi-arrow-up-right" />
                    </p>
                  </div>
                </Link>
              </GlowCard>
            </div>
          ))}
        </div>

        {items.length > INITIAL && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-3.5 text-white font-semibold hover:bg-white/5 transition"
            >
              {expanded ? "Ver menos" : "Ver mais obras"}
              <i className={`bi bi-chevron-${expanded ? "up" : "down"}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
