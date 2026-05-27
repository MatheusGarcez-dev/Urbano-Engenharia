import React, { useEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HomePage from "./pages/HomePage";
import PortfolioPage from "./pages/PortfolioPage";
import BlogPage from "./pages/BlogPage";
import ProjectPage from "./pages/ProjectPage";
import BlogPostPage from "./pages/BlogPostPage";
import Layout from "./layout/Layout";

gsap.registerPlugin(ScrollTrigger);

function ScrollEffectsBootstrap() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenisRef.current = lenis;
    const onScroll = () => ScrollTrigger.update();

    lenis.on("scroll", onScroll);
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Ao trocar de rota, sempre força o topo (inclusive com Lenis ativo).
    const resetToTop = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    resetToTop();
    requestAnimationFrame(() => resetToTop());
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    // garante que animações por rota re-renderizam corretamente
    ScrollTrigger.refresh();
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollEffectsBootstrap />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/blog" element={<BlogPage />} />

          {/* Rotas internas (não aparecem no menu) */}
          <Route path="/portfolio/:slug" element={<ProjectPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </>
  );
}

