import React, { useMemo } from "react";
import HeroScrollCover from "../components/HeroScrollCover";
import GlowCard from "../components/GlowCard";
import ImageCompare from "../components/ImageCompare";
import FaqAccordion from "../components/FaqAccordion";
import PortfolioPreviewGrid from "../components/PortfolioPreviewGrid";
import ImmersivePortfolioScroll from "../components/ImmersivePortfolioScroll";
import LocationMap from "../components/LocationMap";
import InstagramReelsSection from "../components/InstagramReelsSection";
import {
  projectsProntas,
  heroCoverImage,
  obrasProducaoImages,
  allProntasImages,
  immersiveCarouselImages,
  teamPhotoUrl,
} from "../data/portfolioImages";
import { instagramReels } from "../data/instagramVideos";
import { urbanoWordmarkIcon } from "../utils/assetUrls";

const whatsappHref = `https://wa.me/554430376009?text=${encodeURIComponent(
  "Olá! Quero conversar sobre minha obra com a Urbano Engenharia.",
)}`;

const stats = [
  {
    value: "2014",
    label: "Desde",
    sub: "Atuação consistente no mercado",
    icon: "bi-calendar-check",
  },
  {
    value: "+150",
    label: "Obras",
    sub: "Executadas com qualidade",
    icon: "bi-building",
  },
  {
    value: "+30k",
    label: "m²",
    sub: "Construídos com método",
    icon: "bi-rulers",
  },
  {
    value: "MR",
    label: "Maringá",
    sub: "e região — presença premium",
    icon: "bi-geo-alt",
  },
];

const diferenciais = [
  {
    title: "Padrão Urbano de Qualidade",
    desc: "Critérios técnicos e de acabamento em cada etapa da obra.",
    icon: "bi-award",
  },
  {
    title: "Gestão técnica da obra",
    desc: "Controle, acompanhamento e decisões com base em engenharia.",
    icon: "bi-clipboard-data",
  },
  {
    title: "Planejamento detalhado",
    desc: "Cronogramas e orçamentos que dão previsibilidade.",
    icon: "bi-diagram-3",
  },
  {
    title: "Transparência no processo",
    desc: "Comunicação clara e alinhamento constante com a família.",
    icon: "bi-eye",
  },
  {
    title: "Alto padrão comprovado",
    desc: "Experiência prática em residências médio e alto padrão.",
    icon: "bi-gem",
  },
  {
    title: "Cuidado estrutural",
    desc: "Atenção à parte técnica e estrutural do projeto.",
    icon: "bi-shield-check",
  },
];

const timeline = [
  {
    n: "01",
    t: "Primeiro contato",
    d: "Alinhamento das necessidades, perfil da família e objetivos da obra.",
    icon: "bi-chat-dots",
  },
  {
    n: "02",
    t: "Projetos e terreno",
    d: "Orientação para organizar terreno e projeto com parceiros quando necessário.",
    icon: "bi-map",
  },
  {
    n: "03",
    t: "Financiamento",
    d: "Estruture o financiamento para construção junto ao planejamento.",
    icon: "bi-bank",
  },
  {
    n: "04",
    t: "Planejamento de obra",
    d: "Cronograma, orçamentos e organização para execução com previsibilidade.",
    icon: "bi-calendar3",
  },
  {
    n: "05",
    t: "Construção",
    d: "Obra conduzida com controle e atenção técnica no padrão Urbano.",
    icon: "bi-hammer",
  },
  {
    n: "06",
    t: "Entrega",
    d: "Entrega das chaves — o cenário dos próximos capítulos da família.",
    icon: "bi-key",
  },
];

const faqItems = [
  {
    q: "A Urbano constrói apenas em Maringá?",
    a: "Atendemos Maringá e região. Em projetos específicos, avaliamos localidades próximas.",
  },
  {
    q: "Vocês ajudam com projeto e terreno?",
    a: "Sim. Entendemos o cenário e, quando necessário, orientamos e conectamos parceiros para apoiar as etapas iniciais.",
  },
  {
    q: "Vocês trabalham com financiamento para construção?",
    a: "Sim. A Urbano ajuda você a entender e estruturar o financiamento alinhado às etapas de liberação.",
  },
  {
    q: "Como funciona o orçamento da obra?",
    a: "Começamos com diagnóstico e planejamento detalhado. Assim, definimos uma proposta que organiza custos por etapa e premissas do projeto.",
  },
  {
    q: "A Urbano faz somente execução ou também planejamento?",
    a: "Fazemos planejamento e condução técnica do início ao fim, com transparência e método para dar previsibilidade.",
  },
  {
    q: "Qual o perfil de obra atendido?",
    a: "Projetos de casas médio e alto padrão, com foco em qualidade técnica, acabamento e experiência de ponta a ponta.",
  },
  {
    q: "Como começo uma conversa com a equipe?",
    a: "Clique em ‘Fale com a Urbano’ no site ou fale diretamente pelo WhatsApp. Nosso time inicia com um alinhamento inicial.",
  },
];

export default function HomePage() {
  const gridItems = useMemo(
    () =>
      projectsProntas.map((p) => ({
        slug: p.slug,
        title: p.title,
        imageSrc: p.images[0] ?? "",
      })),
    [],
  );

  const imgProducao = obrasProducaoImages[0] ?? "";
  const imgPronta =
    projectsProntas.find((p) => p.images[0])?.images[0] ?? allProntasImages[0] ?? "";
  /* base = direita (depois), clip = esquerda (antes) */
  const compareBefore = imgPronta;
  const compareAfter = imgProducao;

  return (
    <div className="-mt-0">
      <HeroScrollCover imageSrc={heroCoverImage}>
        <div className="hero-cover__copy text-white">
          <div
            data-hero-reveal
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-2 text-[12px] text-white/90 font-semibold uppercase tracking-[0.14em]"
          >
            <img src={urbanoWordmarkIcon} alt="" className="w-5 h-5" draggable={false} />
            Padrão Urbano de Qualidade
          </div>

          <h1
            data-hero-reveal
            className="mt-6 text-[36px] sm:text-[56px] font-bold leading-[1.02] tracking-[-0.02em] max-w-[720px]"
          >
            Construímos casas de alto padrão com método, excelência e{" "}
            <span className="text-[var(--u-yellow)]">previsibilidade</span>.
          </h1>

          <p
            data-hero-reveal
            className="mt-5 text-white/80 max-w-[560px] text-[17px] leading-relaxed"
          >
            Da primeira conversa à entrega das chaves, conduzimos sua obra com o
            Padrão Urbano de Qualidade.
          </p>

          <div
            className="mt-8 flex flex-col sm:flex-row gap-3"
            data-hero-actions
            aria-hidden="true"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[var(--u-yellow)] px-7 py-3.5 text-[var(--u-ink)] font-semibold hover:shadow-glow transition"
            >
              Fale com a Urbano
              <i className="bi bi-arrow-right ml-2" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-sm px-7 py-3.5 text-white font-semibold hover:bg-white/10 transition"
            >
              Ver portfólio
            </a>
          </div>
        </div>
      </HeroScrollCover>

      <section className="u-section py-20 u-section-divider overflow-hidden">
        <div className="mx-auto max-w-[1180px] px-4">
          <p
            className="text-center text-xs uppercase tracking-[0.22em] font-semibold text-white/50 mb-10"
            data-reveal
          >
            Números que constroem confiança
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((it) => (
              <div key={it.label} data-reveal>
                <GlowCard theme="dark" className="p-6 h-full">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50 font-semibold">
                        {it.label}
                      </p>
                      <p className="mt-2 text-[36px] sm:text-[42px] font-black leading-none tracking-tight text-[var(--u-yellow)]">
                        {it.value}
                      </p>
                      <p className="mt-3 text-white/65 text-sm leading-relaxed">
                        {it.sub}
                      </p>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(242,218,42,0.12)] border border-[rgba(242,218,42,0.2)] text-[var(--u-yellow)] text-xl">
                      <i className={`bi ${it.icon}`} />
                    </span>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="u-section py-20 u-section-divider">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
                Quem somos
              </p>
              <h2
                className="mt-3 text-[32px] sm:text-[42px] font-bold leading-tight tracking-[-0.02em] text-white"
                data-reveal
              >
                Construímos com método, transparência e{" "}
                <span className="text-[var(--u-yellow)]">excelência</span>.
              </h2>
              <p
                className="mt-5 text-[16px] leading-relaxed text-white/70"
                data-reveal
              >
                Desde 2014, a Urbano Engenharia atua na construção de casas médio
                e alto padrão. Nosso foco é entregar previsibilidade, cuidado técnico
                e uma experiência completa do início ao fim.
              </p>
              <blockquote
                className="mt-8 border-l-4 border-[var(--u-yellow)] pl-5 text-[17px] font-medium text-white/90 italic"
                data-reveal
              >
                Construímos os lugares onde a família vai viver suas melhores
                histórias.
              </blockquote>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: "bi-clock-history", t: "Desde 2014", d: "História sólida no mercado" },
                { icon: "bi-house-heart", t: "Alto padrão", d: "Casas médio e alto padrão" },
                { icon: "bi-patch-check", t: "Método", d: "Transparência e excelência" },
                { icon: "bi-arrow-repeat", t: "Ponta a ponta", d: "Do início à entrega" },
              ].map((item) => (
                <div key={item.t} data-reveal>
                  <GlowCard theme="dark" className="p-5 h-full">
                    <i className={`bi ${item.icon} text-2xl text-[var(--u-yellow)]`} />
                    <p className="mt-3 font-semibold text-white">{item.t}</p>
                    <p className="mt-1 text-sm text-white/60">{item.d}</p>
                  </GlowCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="advantages-section u-section py-20 u-section-divider">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="advantages-section__header" data-reveal>
            <p className="advantages-section__eyebrow">Vantagens</p>
            <h2 className="advantages-section__title">
              Vantagens de construir com a Urbano Engenharia
            </h2>
          </div>

          <div className="advantages-layout">
            <div className="advantages-grid">
              {diferenciais.map((d, i) => (
                <div key={d.title} data-reveal className="advantages-card">
                  <GlowCard theme="dark" borderRadius={20} className="advantages-card__glow h-full">
                    <article className="advantages-card__body">
                      <span className="advantages-card__index" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="advantages-card__icon">
                        <i className={`bi ${d.icon}`} aria-hidden="true" />
                      </span>
                      <h3 className="advantages-card__title">{d.title}</h3>
                      <p className="advantages-card__desc">{d.desc}</p>
                    </article>
                  </GlowCard>
                </div>
              ))}
            </div>

            <aside className="advantages-aside">
              <div data-reveal className="advantages-aside__vision">
                <GlowCard theme="dark" borderRadius={20} className="advantages-aside__glow h-full">
                  <div className="advantages-aside__vision-body">
                    <p className="advantages-aside__label">Visão completa</p>
                    <p className="advantages-aside__text">
                      Terreno, projeto, financiamento, planejamento, execução e
                      entrega sob um único padrão de qualidade.
                    </p>
                  </div>
                </GlowCard>
              </div>

              <div data-reveal className="advantages-aside__compare">
                <GlowCard theme="dark" borderRadius={20} className="advantages-aside__glow h-full">
                  <div className="advantages-aside__compare-body">
                    <p className="advantages-aside__label">Antes & Depois</p>
                    {compareBefore && compareAfter ? (
                      <div className="advantages-aside__compare-media">
                        <ImageCompare
                          beforeSrc={compareBefore}
                          afterSrc={compareAfter}
                        />
                      </div>
                    ) : null}
                    <div className="advantages-aside__compare-labels">
                      <span>Antes · Obra</span>
                      <span>Depois · Entrega</span>
                    </div>
                  </div>
                </GlowCard>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="metodo" className="u-section py-20 u-section-divider">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="max-w-[720px] mb-12">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
              Como funciona
            </p>
            <h2
              className="mt-3 text-[32px] sm:text-[42px] font-bold leading-tight text-white"
              data-reveal
            >
              Do primeiro contato à entrega das chaves
            </h2>
            <p
              className="mt-4 text-[16px] text-white/65 leading-relaxed"
              data-reveal
            >
              Conduzimos todo o processo com método, transparência e excelência —
              para você ter previsibilidade em cada etapa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {timeline.map((s) => (
              <div key={s.t} data-reveal>
                <GlowCard theme="dark" className="p-6">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(242,218,42,0.12)] text-[var(--u-yellow)] text-xl mb-4">
                    <i className={`bi ${s.icon}`} />
                  </span>
                  <h3 className="text-[18px] font-bold text-white">{s.t}</h3>
                  <p className="mt-2 text-[15px] text-white/60 leading-relaxed">
                    {s.d}
                  </p>
                </GlowCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfólio grade — imagem-4 */}
      <PortfolioPreviewGrid items={gridItems} />

      {/* Scroll horizontal imersivo */}
      <ImmersivePortfolioScroll images={immersiveCarouselImages} />

      <section className="u-section py-16 u-section-divider">
        <div className="mx-auto max-w-[1180px] px-4">
          <GlowCard theme="dark" className="p-8 sm:p-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/55">
                  Vamos conversar sobre sua obra?
                </p>
                <h3 className="mt-3 text-[26px] sm:text-[30px] font-bold text-white">
                  Método, planejamento e equipe preparada
                </h3>
                <p className="mt-2 text-white/70 max-w-[520px] leading-relaxed">
                  Construir com alto padrão exige responsabilidade em cada etapa.
                </p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[var(--u-yellow)] text-[var(--u-ink)] px-8 py-3.5 font-semibold hover:shadow-glow transition shrink-0"
              >
                Fale com um especialista
                <i className="bi bi-arrow-right ml-2" />
              </a>
            </div>
          </GlowCard>
        </div>
      </section>

      <InstagramReelsSection reels={instagramReels} />

      <section id="faq" className="u-section py-20 u-section-divider text-white">
        <div className="mx-auto max-w-[1180px] px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/55">
                Dúvidas frequentes
              </p>
              <h2 className="mt-3 text-[32px] sm:text-[40px] font-bold leading-tight mb-8">
                Ainda tem dúvidas?
              </h2>
              <FaqAccordion items={faqItems} />
            </div>
            <div className="lg:col-span-6 lg:sticky lg:top-28" data-reveal>
              <div className="rounded-[28px] overflow-hidden border border-white/10 aspect-[4/5] max-h-[640px] relative">
                {teamPhotoUrl ? (
                  <img
                    src={teamPhotoUrl}
                    alt="Equipe Urbano Engenharia"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--u-ink)] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[var(--u-yellow)] text-xs uppercase tracking-[0.2em] font-semibold">
                    Nossa equipe
                  </p>
                  <p className="mt-2 text-white text-xl font-semibold">
                    Pessoas preparadas para conduzir sua obra
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationMap />

      <section className="u-section py-20">
        <div className="mx-auto max-w-[1180px] px-4">
          <GlowCard theme="dark" className="p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
                  Sua casa começa muito antes da obra
                </p>
                <h2 className="mt-3 text-[28px] sm:text-[40px] font-bold leading-tight text-white">
                  Boas decisões, planejamento correto e equipe preparada
                </h2>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--u-yellow)] text-[var(--u-ink)] px-8 py-4 font-semibold hover:shadow-glow transition w-full sm:w-auto"
                >
                  Quero construir com a Urbano
                  <i className="bi bi-arrow-right ml-2" />
                </a>
              </div>
            </div>
          </GlowCard>
        </div>
      </section>
    </div>
  );
}
