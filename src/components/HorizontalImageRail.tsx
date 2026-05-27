import React, { useLayoutEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

type RailItem = {
  slug: string;
  title: string;
  imageSrc: string;
};

export default function HorizontalImageRail({
  items,
  ctaSuffix = "",
}: {
  items: RailItem[];
  ctaSuffix?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const ordered = useMemo(() => items, [items]);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const track = wrap.querySelector<HTMLElement>(".rail-track");
    if (!track) return;

    const ctx = gsap.context(() => {
      const getMaxX = () => track.scrollWidth - wrap.clientWidth;
      const maxX = () => Math.max(0, getMaxX());

      const st = ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: () => `+=${Math.max(600, maxX())}`,
        pin: true,
        scrub: true,
        invalidateOnRefresh: true,
        animation: gsap.to(track, {
          x: () => -maxX(),
          ease: "none",
        }),
      });

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);

      return () => {
        window.removeEventListener("resize", onResize);
        st.kill();
      };
    }, wrap);

    return () => ctx.revert();
  }, [ordered]);

  return (
    <section ref={wrapRef} className="relative w-full bg-[rgba(35,17,20,1)]">
      <div className="mx-auto max-w-[1180px] px-4 py-12">
        <div className="text-white/90">
          <div className="text-white/70 text-xs uppercase tracking-[0.22em] font-semibold">
            PORTFÓLIO
          </div>
          <h2 className="mt-3 text-[28px] sm:text-[36px] font-semibold leading-tight">
            Obras selecionadas para inspirar o seu projeto
          </h2>
        </div>
      </div>

      <div className="relative w-full px-4 pb-14">
        <div className="rail-track flex gap-5 w-max pl-1 pr-4">
          {ordered.map((it) => (
            <div
              key={it.slug}
              className="w-[320px] sm:w-[380px] shrink-0"
            >
              <Link to={`/portfolio/${it.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[rgba(255,255,255,0.03)]">
                  <img
                    src={it.imageSrc}
                    alt={it.title}
                    className="w-full h-[260px] object-cover transition-transform duration-700 group-hover:scale-[1.03] select-none pointer-events-none"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(35,17,20,0.85)] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="text-white font-semibold text-lg">
                      {it.title}
                    </div>
                    <div className="text-white/70 text-sm mt-1">
                      Solicitar contato{ctaSuffix}
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[rgba(242,218,42,0.14)] border border-[rgba(242,218,42,0.35)] flex items-center justify-center">
                    <span className="text-[var(--u-yellow)] font-black text-sm">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

