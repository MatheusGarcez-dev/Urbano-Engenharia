import React, { useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { urbanoLogoDark, urbanoLogoLight } from "../utils/assetUrls";

const whatsappNumber = "(44)3037-6009";
const SCROLL_RANGE = 160;
const LERP = 0.09;

function smoothstep(t: number) {
  return t * t * (3 - 2 * t);
}

function getTargetProgress(isHome: boolean) {
  if (!isHome) return 1;
  return smoothstep(Math.min(1, window.scrollY / SCROLL_RANGE));
}

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useLayoutEffect(() => {
    const header = headerRef.current;
    const shell = shellRef.current;
    if (!header || !shell) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let current = getTargetProgress(isHome);
    let target = current;
    let rafId = 0;

    const paint = (value: number) => {
      header.style.setProperty("--h", value.toFixed(4));
      shell.dataset.compact = value > 0.94 ? "true" : "false";
    };

    const syncTarget = () => {
      target = getTargetProgress(isHome);
    };

    const loop = () => {
      if (reducedMotion) {
        current = target;
      } else {
        const delta = target - current;
        if (Math.abs(delta) > 0.001) {
          current += delta * LERP;
        } else {
          current = target;
        }
      }

      paint(current);
      rafId = requestAnimationFrame(loop);
    };

    syncTarget();
    paint(current);
    rafId = requestAnimationFrame(loop);

    const onScroll = () => syncTarget();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isHome, location.pathname]);

  const waHref = `https://wa.me/55${whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Olá! Vim pelo site da Urbano Engenharia e gostaria de falar com um especialista.",
  )}`;

  const nav = [
    { to: "/", label: "Início" },
    { to: "/portfolio", label: "Portfólio" },
    { to: "/blog", label: "Blog" },
  ] as const;

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header ref={headerRef} className="site-header" data-header>
      <div ref={shellRef} className="site-header__shell">
        <Link to="/" className="site-header__brand" aria-label="Urbano Engenharia">
          <span className="site-header__logo">
            <img
              src={urbanoLogoLight}
              alt=""
              className="site-header__logo-img site-header__logo-img--light"
              draggable={false}
            />
            <img
              src={urbanoLogoDark}
              alt="Urbano Engenharia"
              className="site-header__logo-img site-header__logo-img--dark"
              draggable={false}
            />
          </span>
        </Link>

        <nav className="site-header__nav" aria-label="Principal">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={[
                "site-header__nav-link",
                isActive(item.to) ? "is-active" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="site-header__cta"
        >
          <span className="hidden sm:inline">Fale com a Urbano</span>
          <span className="sm:hidden">Contato</span>
        </a>
      </div>
    </header>
  );
}
