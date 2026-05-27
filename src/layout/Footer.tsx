import React from "react";
import SocialLinks from "./SocialLinks";
import { Link } from "react-router-dom";
import { urbanoLogoDark } from "../utils/assetUrls";

export default function Footer() {
  return (
    <footer className="bg-[var(--u-ink)] text-white border-t border-white/5">
      <div className="mx-auto max-w-[1180px] px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <img
              src={urbanoLogoDark}
              alt="Urbano Engenharia"
              className="h-9 w-auto mb-4"
              draggable={false}
            />
            <p className="text-white/70 text-[15px] leading-relaxed max-w-[320px]">
              Construímos os lugares onde a família vai viver suas melhores
              histórias.
            </p>
            <div className="mt-6">
              <SocialLinks variant="minimal" />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <p className="text-white font-semibold text-sm mb-3">Contato</p>
                <div className="text-white/65 text-sm space-y-2 leading-relaxed">
                  <a
                    href="https://wa.me/554430376009"
                    className="block hover:text-[var(--u-yellow)] transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    (44) 3037-6009
                  </a>
                  <a
                    href="mailto:contato@urbanoeng.com"
                    className="block hover:text-[var(--u-yellow)] transition"
                  >
                    contato@urbanoeng.com
                  </a>
                  <p>Av. Mauá 1448, sala 307</p>
                  <p>Maringá / PR</p>
                </div>
              </div>

              <div>
                <p className="text-white font-semibold text-sm mb-3">Navegação</p>
                <nav className="text-white/65 text-sm flex flex-col gap-2">
                  <Link className="hover:text-white transition" to="/">
                    Início
                  </Link>
                  <a className="hover:text-white transition" href="/#sobre">
                    Sobre
                  </a>
                  <a className="hover:text-white transition" href="/#metodo">
                    Método
                  </a>
                  <Link className="hover:text-white transition" to="/portfolio">
                    Portfólio
                  </Link>
                </nav>
              </div>

              <div>
                <p className="text-white font-semibold text-sm mb-3">Conteúdo</p>
                <nav className="text-white/65 text-sm flex flex-col gap-2">
                  <Link className="hover:text-white transition" to="/blog">
                    Blog
                  </Link>
                  <a className="hover:text-white transition" href="/#localizacao">
                    Localização
                  </a>
                  <a className="hover:text-white transition" href="/#faq">
                    Dúvidas frequentes
                  </a>
                </nav>
              </div>
            </div>

            <p className="mt-8 text-white/50 text-xs">
              Eng. José Vinícius · Responsável Técnico
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-white/45 text-xs">
          <span>
            © {new Date().getFullYear()} Urbano Engenharia. Todos os direitos
            reservados.
          </span>
          <span>Brand kit · Maringá / PR</span>
        </div>
      </div>
    </footer>
  );
}
