import React from "react";
import { Link, useParams } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-28 pb-20 u-section min-h-screen">
        <div className="mx-auto max-w-[1180px] px-4">
          <h1 className="text-[32px] font-semibold text-white">Artigo não encontrado</h1>
          <div className="mt-4">
            <Link to="/blog" className="text-[var(--u-yellow)] font-semibold">
              Voltar ao blog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page min-h-screen">
      <div className="pt-28 pb-8 u-section blog-post-page__hero">
        <div className="mx-auto max-w-[980px] px-4">
          {post.coverSrc ? (
            <div className="blog-post-page__cover">
              <img src={post.coverSrc} alt={post.title} loading="lazy" draggable={false} />
            </div>
          ) : null}
          <p className="blog-page__meta">
            <span>{post.category}</span>
            <span className="blog-page__dot" />
            <span>{new Date(post.date).toLocaleDateString("pt-BR")}</span>
            <span className="blog-page__dot" />
            <span>{post.readTime} de leitura</span>
          </p>
          <h1 className="blog-post-page__title">{post.title}</h1>
          <p className="blog-post-page__excerpt">{post.excerpt}</p>
          <div className="mt-6">
            <Link to="/blog" className="blog-post-page__back">
              <i className="bi bi-arrow-left" />
              Voltar ao blog
            </Link>
          </div>
        </div>
      </div>

      <section className="pb-20 u-section">
        <div className="mx-auto max-w-[860px] px-4">
          <article className="blog-post-page__article">
            {post.content.map((para, idx) => (
              <p key={idx} className="blog-post-page__paragraph">
                {para}
              </p>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
