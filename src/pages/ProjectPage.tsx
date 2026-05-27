import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import GlowCard from "../components/GlowCard";
import {
  getProjectBySlug,
  projectsProntas,
} from "../data/portfolioImages";
import { getProjectDisplayTitle, getProjectHighlights } from "../utils/projectDisplay";

const whatsappBase = "554430376009";

export default function ProjectPage() {
  const { slug } = useParams();
  const project = useMemo(
    () => (slug ? getProjectBySlug(slug) : undefined),
    [slug],
  );
  const [activeIdx, setActiveIdx] = useState(0);

  const imageCount = project?.images.length ?? 0;
  const hasMultiple = imageCount > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIdx((i) => (i - 1 + imageCount) % imageCount);
  }, [hasMultiple, imageCount]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIdx((i) => (i + 1) % imageCount);
  }, [hasMultiple, imageCount]);

  useEffect(() => {
    setActiveIdx(0);
  }, [slug]);

  useEffect(() => {
    if (!hasMultiple) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext, hasMultiple]);

  const related = useMemo(() => {
    if (!project) return [];
    return projectsProntas
      .filter((p) => p.slug !== project.slug)
      .slice(0, 3);
  }, [project]);

  if (!project) {
    return (
      <div className="project-page project-page--empty">
        <div className="mx-auto max-w-[1180px] px-4 pt-32 pb-20">
          <p className="project-page__eyebrow">Portfólio</p>
          <h1 className="project-page__title">Obra não encontrada</h1>
          <p className="mt-4 text-white/60 max-w-md">
            O projeto que você procura não está disponível ou foi removido do
            portfólio.
          </p>
          <Link to="/portfolio" className="project-page__back-link mt-8">
            <i className="bi bi-arrow-left" />
            Voltar ao portfólio
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = getProjectDisplayTitle();
  const highlights = getProjectHighlights(project.title);
  const active = project.images[activeIdx] ?? project.images[0];

  const waHref = `https://wa.me/${whatsappBase}?text=${encodeURIComponent(
    `Olá! Quero solicitar contato sobre uma obra residencial do portfólio da Urbano Engenharia.`,
  )}`;

  return (
    <div className="project-page">
      <header className="project-page__hero u-section">
        <div className="mx-auto max-w-[1180px] px-4">
          <nav className="project-page__breadcrumb" aria-label="Navegação">
            <Link to="/portfolio">Portfólio</Link>
            <span aria-hidden="true">/</span>
            <span className="project-page__breadcrumb-current">{displayTitle}</span>
          </nav>

          <div className="project-page__hero-grid">
            <div className="project-page__hero-copy">
              <p className="project-page__eyebrow">Obra entregue</p>
              <h1 className="project-page__title">{displayTitle}</h1>
              <p className="project-page__lead">
                Galeria completa desta entrega — execução, acabamento e resultado
                final com o padrão de qualidade Urbano Engenharia.
              </p>

              <ul className="project-page__tags">
                <li>
                  <i className="bi bi-check-circle-fill" />
                  Entregue
                </li>
                <li>
                  <i className="bi bi-geo-alt-fill" />
                  Maringá, PR
                </li>
                <li>
                  <i className="bi bi-images" />
                  {imageCount} {imageCount === 1 ? "foto" : "fotos"}
                </li>
              </ul>

              <Link to="/portfolio" className="project-page__back-link">
                <i className="bi bi-arrow-left" />
                Voltar ao portfólio
              </Link>
            </div>

            <div className="project-page__hero-stats">
              <GlowCard theme="dark" className="project-page__stat-card">
                <p className="project-page__stat-label">Status</p>
                <p className="project-page__stat-value">Obra concluída</p>
              </GlowCard>
              <GlowCard theme="dark" className="project-page__stat-card">
                <p className="project-page__stat-label">Segmento</p>
                <p className="project-page__stat-value">Residencial alto padrão</p>
              </GlowCard>
            </div>
          </div>
        </div>
      </header>

      <section className="project-page__gallery-section u-section pb-20">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="project-page__layout">
            <div className="project-page__viewer-col">
              <div className="project-page__viewer">
                {active ? (
                  <img
                    src={active}
                    alt={`${displayTitle} — foto ${activeIdx + 1}`}
                    className="project-page__viewer-img"
                    draggable={false}
                  />
                ) : null}

                <div className="project-page__viewer-shade" aria-hidden="true" />

                {hasMultiple ? (
                  <>
                    <button
                      type="button"
                      className="project-page__viewer-nav project-page__viewer-nav--prev"
                      onClick={goPrev}
                      aria-label="Foto anterior"
                    >
                      <i className="bi bi-chevron-left" />
                    </button>
                    <button
                      type="button"
                      className="project-page__viewer-nav project-page__viewer-nav--next"
                      onClick={goNext}
                      aria-label="Próxima foto"
                    >
                      <i className="bi bi-chevron-right" />
                    </button>
                    <span className="project-page__viewer-counter">
                      {String(activeIdx + 1).padStart(2, "0")} /{" "}
                      {String(imageCount).padStart(2, "0")}
                    </span>
                  </>
                ) : null}
              </div>

              {hasMultiple ? (
                <div
                  className="project-page__thumbs"
                  role="tablist"
                  aria-label="Galeria de fotos"
                >
                  {project.images.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIdx}
                      aria-label={`Foto ${idx + 1}`}
                      onClick={() => setActiveIdx(idx)}
                      className={[
                        "project-page__thumb",
                        idx === activeIdx ? "is-active" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <img src={src} alt="" draggable={false} loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="project-page__aside">
              <GlowCard theme="dark" className="project-page__panel">
                <h2 className="project-page__panel-title">Sobre esta entrega</h2>
                <p className="project-page__panel-text">
                  Cada projeto Urbano combina planejamento, gestão de obra e
                  execução técnica para entregar residências com acabamento
                  refinado e prazos controlados.
                </p>

                <ul className="project-page__highlights">
                  {highlights.map((item) => (
                    <li key={item}>
                      <i className="bi bi-check-lg" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-page__panel-divider" />

                <p className="project-page__panel-cta-label">
                  Interessado em um projeto assim?
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-page__cta-primary"
                >
                  <i className="bi bi-whatsapp" />
                  Solicitar contato
                  <i className="bi bi-arrow-right" />
                </a>
                <a href="tel:+554430376009" className="project-page__cta-secondary">
                  <i className="bi bi-telephone" />
                  (44) 3037-6009
                </a>
              </GlowCard>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="project-page__related u-section u-section-divider pb-24">
          <div className="mx-auto max-w-[1180px] px-4">
            <div className="project-page__related-header">
              <div>
                <p className="project-page__eyebrow">Explore mais</p>
                <h2 className="project-page__related-title">Outras obras entregues</h2>
              </div>
              <Link to="/portfolio" className="project-page__related-all">
                Ver portfólio completo
                <i className="bi bi-arrow-up-right" />
              </Link>
            </div>

            <div className="project-page__related-grid">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/portfolio/${p.slug}`}
                  className="project-page__related-card"
                >
                  <div className="project-page__related-media">
                    <img
                      src={p.images[0]}
                      alt={getProjectDisplayTitle()}
                      loading="lazy"
                      draggable={false}
                    />
                    <span className="project-page__related-badge">Entregue</span>
                  </div>
                  <div className="project-page__related-body">
                    <h3>{getProjectDisplayTitle()}</h3>
                    <p>Maringá, PR</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
