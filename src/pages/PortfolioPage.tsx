import React from "react";
import { Link } from "react-router-dom";
import GlowCard from "../components/GlowCard";
import { projectsProntas } from "../data/portfolioImages";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <div className="pt-28 pb-8 u-section">
        <div className="mx-auto max-w-[1180px] px-4">
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
            Portfólio
          </p>
          <h1 className="mt-3 text-[32px] sm:text-[48px] font-bold leading-tight text-white">
            Casas entregues
          </h1>
          <p className="mt-4 text-[16px] text-white/65 leading-relaxed max-w-[640px]">
            Selecione uma obra para ver a galeria e solicitar contato com um
            especialista.
          </p>
        </div>
      </div>

      <section className="pb-20 u-section">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {projectsProntas.map((p) => (
              <div key={p.slug} data-reveal>
                <GlowCard theme="dark" className="!p-4 !bg-transparent !border-white/10">
                  <Link to={`/portfolio/${p.slug}`} className="portfolio-card">
                    <div className="portfolio-card-image">
                      <img src={p.images[0]} alt={p.title} loading="lazy" draggable={false} />
                      <span className="portfolio-card-badge">Entregue</span>
                    </div>
                    <div className="portfolio-card-body">
                      <h3 className="portfolio-card-title">Obra residencial</h3>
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
        </div>
      </section>
    </div>
  );
}
