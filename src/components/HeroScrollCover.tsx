import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Zoom no topo → imagem inteira → trava (não encolhe ao sair da hero). */
const HERO_ZOOM_START = 1.32;
const HERO_ZOOM_FULL = 1;
const HERO_PHASE_REVEAL = 0.28;

export default function HeroScrollCover({
  imageSrc,
  children,
}: {
  imageSrc: string;
  children: React.ReactNode;
}) {
  const stageRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const image = imageRef.current;
    if (!stage || !image) return;

    gsap.set(image, {
      scale: HERO_ZOOM_START,
      yPercent: 0,
      force3D: true,
    });

    const ctx = gsap.context(() => {
      const lockImage = () => {
        gsap.set(image, { scale: HERO_ZOOM_FULL, yPercent: 0 });
      };

      gsap
        .timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
            onLeave: lockImage,
            onLeaveBack: lockImage,
          },
        })
        .to(
          image,
          {
            scale: HERO_ZOOM_FULL,
            yPercent: 0,
            ease: "none",
            duration: HERO_PHASE_REVEAL,
          },
          0,
        )
        .to(
          image,
          {
            scale: HERO_ZOOM_FULL,
            yPercent: 0,
            ease: "none",
            duration: 1 - HERO_PHASE_REVEAL,
          },
          HERO_PHASE_REVEAL,
        );

      const reveals = gsap.utils.toArray<HTMLElement>(
        stage.querySelectorAll("[data-hero-reveal]"),
      );
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reveals.length > 0) {
        if (reducedMotion) {
          gsap.set(reveals, { autoAlpha: 1, y: 0, filter: "blur(0px)" });
        } else {
          gsap.set(reveals, { autoAlpha: 0, y: 22, filter: "blur(14px)" });
          gsap.to(reveals, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.14,
            delay: 0.2,
          });
        }
      }

      const actions = stage.querySelector<HTMLElement>("[data-hero-actions]");
      if (actions) {
        const hideActions = () => {
          gsap.killTweensOf(actions);
          gsap.to(actions, {
            autoAlpha: 0,
            y: 24,
            filter: "blur(16px)",
            duration: 0.5,
            ease: "power2.in",
            pointerEvents: "none",
            onComplete: () => {
              actions.setAttribute("aria-hidden", "true");
            },
          });
        };

        const showActions = () => {
          gsap.killTweensOf(actions);
          gsap.to(actions, {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power3.out",
            pointerEvents: "auto",
            onComplete: () => {
              actions.setAttribute("aria-hidden", "false");
            },
          });
        };

        gsap.set(actions, {
          autoAlpha: 0,
          y: 24,
          filter: "blur(16px)",
          pointerEvents: "none",
        });

        ScrollTrigger.create({
          trigger: stage,
          start: "top+=100 top",
          onEnter: showActions,
          onLeaveBack: hideActions,
          onRefresh: () => {
            if (window.scrollY >= 100) showActions();
            else hideActions();
          },
        });
      }
    }, stage);

    return () => ctx.revert();
  }, [imageSrc]);

  return (
    <section
      ref={stageRef}
      className="hero-cover relative w-full"
      data-hero-section
    >
      <div className="hero-cover__media sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-black">
        {imageSrc ? (
          <img
            ref={imageRef}
            src={imageSrc}
            alt=""
            className="hero-cover__image absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
            draggable={false}
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/50"
          aria-hidden="true"
        />
      </div>

      <div className="hero-cover__content absolute inset-x-0 top-0 z-10 flex h-[100svh] items-end pt-28 pointer-events-none">
        <div className="pointer-events-auto mx-auto w-full max-w-[1180px] px-4">
          {children}
        </div>
      </div>

      <div className="hero-cover__tail h-[95vh] sm:h-[105vh]" aria-hidden="true" />
    </section>
  );
}
