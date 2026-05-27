import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

export type FaqItem = { q: string; a: string };

function FaqItemRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const answer = answerRef.current;
    const inner = innerRef.current;
    if (!answer || !inner) return;

    if (isOpen) {
      gsap.set(answer, { height: "auto", opacity: 1 });
      const h = inner.offsetHeight;
      gsap.fromTo(
        answer,
        { height: 0, opacity: 0 },
        { height: h, opacity: 1, duration: 0.4, ease: "power2.out" },
      );
    } else {
      gsap.to(answer, {
        height: 0,
        opacity: 0,
        duration: 0.32,
        ease: "power2.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div
      className={[
        "rounded-2xl border overflow-hidden transition-colors duration-300",
        isOpen
          ? "border-[rgba(242,218,42,0.35)] bg-[rgba(242,218,42,0.06)]"
          : "border-white/10 bg-[rgba(255,255,255,0.03)]",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-white font-semibold text-[15px] pr-4">{item.q}</span>
        <span
          className={[
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
            isOpen
              ? "border-[var(--u-yellow)] bg-[var(--u-yellow)] text-[var(--u-ink)] rotate-180"
              : "border-white/20 text-white/70",
          ].join(" ")}
        >
          <i className="bi bi-chevron-down text-sm" />
        </span>
      </button>

      <div ref={answerRef} className="overflow-hidden h-0 opacity-0">
        <div ref={innerRef} className="px-5 pb-5 pt-0">
          <p className="text-white/75 text-sm leading-relaxed">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const safeItems = useMemo(() => items ?? [], [items]);

  return (
    <div className="space-y-3">
      {safeItems.map((it, idx) => (
        <FaqItemRow
          key={it.q}
          item={it}
          isOpen={open === idx}
          onToggle={() => setOpen(open === idx ? null : idx)}
        />
      ))}
    </div>
  );
}
