import React from "react";
import GlowCard from "./GlowCard";

export default function LocationMap() {
  return (
    <section id="localizacao" className="u-section py-20 u-section-divider">
      <div className="mx-auto max-w-[1180px] px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5" data-reveal>
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-white/50">
              Onde estamos
            </p>
            <h2 className="mt-3 text-[30px] sm:text-[38px] font-semibold leading-tight text-white">
              Presença em Maringá e região
            </h2>
            <p className="mt-4 text-[15px] text-white/65 leading-relaxed">
              Av. Mauá 1448, sala 307 — Maringá / PR. Um espaço para conversas
              estratégicas sobre sua obra.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-white/80">
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--u-yellow)]/15 text-[var(--u-yellow)]">
                  <i className="bi bi-geo-alt-fill" />
                </span>
                Maringá e região
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--u-yellow)]/15 text-[var(--u-yellow)]">
                  <i className="bi bi-telephone-fill" />
                </span>
                (44) 3037-6009
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--u-yellow)]/15 text-[var(--u-yellow)]">
                  <i className="bi bi-envelope-fill" />
                </span>
                contato@urbanoeng.com
              </li>
            </ul>
            <p className="mt-6 text-sm text-white/45">
              Eng. José Vinícius · Responsável Técnico
            </p>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <GlowCard theme="dark" className="!p-2 overflow-hidden">
              <div className="w-full aspect-[16/10] rounded-[18px] overflow-hidden border border-white/10">
                <iframe
                  title="Localização Urbano Engenharia"
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Av.%20Mau%C3%A1%201448%20sala%20307%20Maring%C3%A1%20PR&output=embed"
                />
              </div>
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
