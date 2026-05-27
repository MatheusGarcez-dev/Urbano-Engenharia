import React from "react";
import { Link } from "react-router-dom";
import GlowCard from "../components/GlowCard";
import { blogPosts } from "../data/blogPosts";

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="blog-page min-h-screen">
      <div className="pt-28 pb-8 u-section blog-page__hero">
        <div className="mx-auto max-w-[1180px] px-4">
          <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
            Blog
          </p>
          <h1 className="mt-3 text-[30px] sm:text-[46px] font-bold leading-tight text-white blog-page__title">
            Conteúdo técnico para construir com segurança
          </h1>
          <p className="mt-4 text-[15px] text-white/65 leading-relaxed max-w-[760px] blog-page__desc">
            Artigos sobre planejamento, gestão de obra, custos e decisões
            técnicas para quem busca previsibilidade e alto padrão na
            construção residencial.
          </p>
        </div>
      </div>

      {featured ? (
        <section className="u-section blog-page__featured-wrap">
          <div className="mx-auto max-w-[1180px] px-4">
            <GlowCard theme="dark" className="blog-page__featured">
              <Link to={`/blog/${featured.slug}`} className="blog-page__featured-link">
                {featured.coverSrc ? (
                  <div className="blog-page__featured-media">
                    <img
                      src={featured.coverSrc}
                      alt={featured.title}
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                ) : null}
                <p className="blog-page__meta">
                  <span>{featured.category}</span>
                  <span className="blog-page__dot" />
                  <span>{new Date(featured.date).toLocaleDateString("pt-BR")}</span>
                  <span className="blog-page__dot" />
                  <span>{featured.readTime} de leitura</span>
                </p>
                <h2 className="blog-page__featured-title">{featured.title}</h2>
                <p className="blog-page__featured-excerpt">{featured.excerpt}</p>
                <p className="blog-page__featured-cta">
                  Ler artigo em destaque
                  <i className="bi bi-arrow-right" />
                </p>
              </Link>
            </GlowCard>
          </div>
        </section>
      ) : null}

      <section className="py-16 u-section pb-24">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="blog-page__grid">
            {rest.map((p) => (
              <div key={p.slug} data-reveal>
                <GlowCard theme="dark" className="blog-page__card h-full">
                  <Link to={`/blog/${p.slug}`} className="block blog-page__card-link">
                    <p className="blog-page__meta">
                      <span>{p.category}</span>
                      <span className="blog-page__dot" />
                      <span>{new Date(p.date).toLocaleDateString("pt-BR")}</span>
                      <span className="blog-page__dot" />
                      <span>{p.readTime}</span>
                    </p>
                    <h2 className="blog-page__card-title">{p.title}</h2>
                    <p className="blog-page__card-excerpt">{p.excerpt}</p>
                    <p className="blog-page__card-cta">
                      Ler artigo
                      <i className="bi bi-arrow-right" />
                    </p>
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
