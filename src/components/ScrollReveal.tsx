import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")
      .matches;
    if (prefersReduced) {
      els.forEach((el) => {
        el.style.opacity = "1";
        el.style.filter = "none";
        el.style.transform = "none";
      });
      return;
    }

    const ctx = gsap.context(() => {
      els.forEach((el) => {
        const start = el.dataset.revealStart || "top 85%";
        gsap.fromTo(
          el,
          { opacity: 0, y: 20, filter: "blur(14px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start,
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

