import React from "react";

const links = [
  {
    href: "https://www.instagram.com/urbanoeng/",
    label: "Instagram",
    social: "instagram",
    iconClass: "bi bi-instagram",
  },
  {
    href: "https://www.linkedin.com/company/urbano-engenharia/",
    label: "LinkedIn",
    social: "linkedin",
    iconClass: "bi bi-linkedin",
  },
  {
    href: "https://www.youtube.com/@urbanoeng",
    label: "YouTube",
    social: "youtube",
    iconClass: "bi bi-youtube",
  },
  {
    href: "https://www.threads.com/@urbanoeng",
    label: "Threads",
    social: "threads",
    iconClass: "bi bi-threads",
  },
  {
    href: "https://wa.me/554430376009",
    label: "WhatsApp",
    social: "whatsapp",
    iconClass: "bi bi-whatsapp",
  },
  {
    href: "mailto:contato@urbanoeng.com",
    label: "E-mail",
    social: "email",
    iconClass: "bi bi-envelope",
  },
];

export default function SocialLinks({
  variant = "minimal",
}: {
  variant?: "pill" | "minimal";
}) {
  if (variant === "minimal") {
    return (
      <ul className="social-minimal" aria-label="Redes sociais">
        {links.map((l) => (
          <li key={l.social}>
            <a
              href={l.href}
              aria-label={l.label}
              data-social={l.social}
              className="social-minimal-link"
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              title={l.label}
            >
              <i className={l.iconClass} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="example-1" aria-label="Redes sociais">
      {links.map((l) => (
        <li key={l.social} className="icon-content">
          <a
            href={l.href}
            aria-label={l.label}
            data-social={l.social}
            className="link"
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            <i className={l.iconClass} aria-hidden="true" />
          </a>
          <div className="tooltip">{l.label}</div>
        </li>
      ))}
    </ul>
  );
}
