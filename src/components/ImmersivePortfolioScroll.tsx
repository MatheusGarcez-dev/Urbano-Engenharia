import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEM_W = 280;

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

type ItemNodes = {
  shell: HTMLElement;
  stage: HTMLElement;
};

type ItemMetric = {
  nodes: ItemNodes;
  centerX: number;
  focus: number;
  side: -1 | 0 | 1;
};

function updateCarouselFocus(nodes: ItemNodes[]) {
  const viewportCenter = window.innerWidth / 2;
  const falloff = window.innerWidth * 0.4;

  const metrics: ItemMetric[] = nodes.map(({ shell, stage }) => {
    const rect = shell.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const dist = Math.abs(centerX - viewportCenter);
    const focus = Math.max(0, 1 - dist / falloff);
    const side =
      centerX < viewportCenter - 6 ? -1 : centerX > viewportCenter + 6 ? 1 : 0;

    return { nodes: { shell, stage }, centerX, focus, side };
  });

  const packSide = (side: -1 | 1) => {
    const stack = metrics
      .filter((m) => m.side === side && m.focus < 0.78)
      .sort((a, b) => (side === -1 ? a.centerX - b.centerX : b.centerX - a.centerX));

    const rankByShell = new Map<HTMLElement, number>();
    stack.forEach((m, rank) => rankByShell.set(m.nodes.shell, rank));

    return rankByShell;
  };

  const leftRanks = packSide(-1);
  const rightRanks = packSide(1);

  metrics.forEach((meta) => {
    const { shell, stage } = meta.nodes;
    const { centerX, focus, side } = meta;

    const focusT = smoothstep(0, 1, focus);
    const scale = 0.58 + focusT * 0.42;
    const opacity = 0.3 + focusT * 0.7;
    const blur = (1 - focusT) * 14;

    let packX = 0;
    let zIndex = Math.round(20 + focus * 80);
    let stacked = false;

    if (side === -1 && focus < 0.78) {
      const rank = leftRanks.get(shell) ?? 0;
      const pack = smoothstep(0.22, 0.78, 1 - focus);
      const anchor = window.innerWidth * 0.11;
      const anchorPull = Math.max(0, anchor - centerX) * 0.22;

      packX = pack * (anchorPull + rank * 44);
      zIndex = 30 + rank;
      stacked = pack > 0.08;
    } else if (side === 1 && focus < 0.78) {
      const rank = rightRanks.get(shell) ?? 0;
      const pack = smoothstep(0.22, 0.78, 1 - focus);
      const anchor = window.innerWidth * 0.89;
      const anchorPull = Math.max(0, centerX - anchor) * 0.22;

      packX = -pack * (anchorPull + rank * 44);
      zIndex = 30 + rank;
      stacked = pack > 0.08;
    }

    gsap.set(stage, {
      x: packX,
      scale,
      opacity,
      filter: `blur(${blur}px)`,
      transformOrigin: side === -1 ? "right center" : side === 1 ? "left center" : "center center",
      force3D: true,
    });

    shell.style.zIndex = String(zIndex);
    shell.classList.toggle("is-active", focus > 0.68);
    shell.classList.toggle("is-stacked", stacked);
  });
}

export default function ImmersivePortfolioScroll({
  images,
}: {
  images: string[];
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const display = images.filter(Boolean);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || display.length === 0) return;

    const track = wrap.querySelector<HTMLElement>(".immersive-track");
    if (!track) return;

    const nodes: ItemNodes[] = gsap.utils
      .toArray<HTMLElement>(track.querySelectorAll(".immersive-item"))
      .map((shell) => ({
        shell,
        stage: shell.querySelector<HTMLElement>(".immersive-item__stage")!,
      }))
      .filter((n) => n.stage);

    const ctx = gsap.context(() => {
      const getMaxX = () => Math.max(0, track.scrollWidth - window.innerWidth);

      ScrollTrigger.create({
        trigger: wrap,
        start: "top top",
        end: () =>
          `+=${Math.max(window.innerHeight, getMaxX() + window.innerWidth * 0.25)}`,
        pin: true,
        scrub: 1.1,
        invalidateOnRefresh: true,
        animation: gsap.to(track, {
          x: () => -getMaxX(),
          ease: "none",
        }),
        onUpdate: () => updateCarouselFocus(nodes),
      });

      updateCarouselFocus(nodes);

      const onRefresh = () => updateCarouselFocus(nodes);
      ScrollTrigger.addEventListener("refreshInit", onRefresh);

      const onResize = () => {
        ScrollTrigger.refresh();
        updateCarouselFocus(nodes);
      };
      window.addEventListener("resize", onResize);

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", onRefresh);
        window.removeEventListener("resize", onResize);
      };
    }, wrap);

    return () => ctx.revert();
  }, [display]);

  if (display.length === 0) return null;

  const sidePad = `calc(50vw - ${ITEM_W / 2}px)`;

  return (
    <section
      ref={wrapRef}
      className="immersive-carousel u-section relative w-full u-section-divider"
      aria-label="Galeria imersiva de obras"
    >
      <div className="immersive-carousel__viewport h-screen w-full flex items-center overflow-hidden">
        <div
          className="immersive-track flex items-center gap-14 sm:gap-16 w-max will-change-transform"
          style={{
            paddingLeft: sidePad,
            paddingRight: sidePad,
          }}
        >
          {display.map((src, i) => (
            <figure
              key={`${src}-${i}`}
              className="immersive-item relative shrink-0"
            >
              <div className="immersive-item__stage overflow-hidden">
                <img
                  src={src}
                  alt={`Obra ${i + 1}`}
                  className="immersive-item__img w-full h-full object-cover select-none pointer-events-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>

      <p className="immersive-carousel__hint">
        <span className="immersive-carousel__hint-icon" aria-hidden="true">
          <i className="bi bi-chevron-down" />
        </span>
        <span className="immersive-carousel__hint-text">Role para continuar</span>
      </p>
    </section>
  );
}
