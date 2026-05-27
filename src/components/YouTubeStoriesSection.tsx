import React from "react";
import GlowCard from "./GlowCard";

export default function YouTubeStoriesSection({
  images,
}: {
  images: string[];
}) {
  const items = images.slice(0, 4);

  return (
    <section className="u-section py-20 u-section-divider">
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
              Histórias
            </p>
            <h2
              className="mt-3 text-[32px] sm:text-[40px] font-bold leading-tight text-white"
              data-reveal
            >
              Histórias que já começaram com a Urbano
            </h2>
            <p
              className="mt-4 text-[16px] text-white/65 leading-relaxed"
              data-reveal
            >
              Momentos de entrega, emoção e resultado real — vídeos que
              comunicam confiança melhor que qualquer depoimento escrito.
            </p>
            <a
              href="https://www.youtube.com/@urbanoeng"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--u-yellow)] text-[var(--u-ink)] px-7 py-3.5 font-semibold hover:shadow-glow transition w-full sm:w-auto"
              data-reveal
            >
              <i className="bi bi-youtube text-lg" />
              Acessar canal no YouTube
            </a>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {items.map((src, idx) => (
              <a
                key={src}
                href="https://www.youtube.com/@urbanoeng"
                target="_blank"
                rel="noopener noreferrer"
                className={idx === 0 ? "sm:col-span-2" : ""}
                data-reveal
              >
                <GlowCard theme="dark" className="!p-0 overflow-hidden h-full">
                  <div
                    className={`relative overflow-hidden ${
                      idx === 0 ? "aspect-[21/9]" : "aspect-[4/3]"
                    }`}
                  >
                    <img
                      src={src}
                      alt={`Entrega ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                      loading="lazy"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--u-ink)]/90 via-[var(--u-ink)]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 font-semibold">
                          Entrega · {String(idx + 1).padStart(2, "0")}
                        </p>
                        <p className="mt-1 text-white font-semibold text-base">
                          O dia em que as chaves chegam
                        </p>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--u-yellow)] text-[var(--u-ink)]">
                        <i className="bi bi-play-fill text-xl" />
                      </span>
                    </div>
                  </div>
                </GlowCard>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
