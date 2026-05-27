import React, { useCallback, useLayoutEffect, useRef } from "react";

export default function ImageCompare({
  beforeSrc,
  afterSrc,
  beforeAlt = "Antes",
  afterAlt = "Depois",
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const afterRef = useRef<HTMLImageElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const setPosition = useCallback((percent: number) => {
    const p = Math.max(0, Math.min(100, percent));
    const after = afterRef.current;
    const slider = sliderRef.current;

    if (after) {
      after.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    }
    if (slider) {
      slider.style.left = `${p}%`;
    }
  }, []);

  const moveFromClientX = useCallback(
    (clientX: number) => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0) return;

      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      setPosition((x / rect.width) * 100);
    },
    [setPosition],
  );

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    setPosition(50);

    const onPointerDown = (e: PointerEvent) => {
      draggingRef.current = true;
      wrapper.setPointerCapture(e.pointerId);
      moveFromClientX(e.clientX);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      moveFromClientX(e.clientX);
    };

    const onPointerUp = (e: PointerEvent) => {
      draggingRef.current = false;
      if (wrapper.hasPointerCapture(e.pointerId)) {
        wrapper.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.buttons === 0 && !draggingRef.current) {
        moveFromClientX(e.clientX);
      }
    };

    wrapper.addEventListener("pointerdown", onPointerDown);
    wrapper.addEventListener("pointermove", onPointerMove);
    wrapper.addEventListener("pointerup", onPointerUp);
    wrapper.addEventListener("pointercancel", onPointerUp);
    wrapper.addEventListener("pointerenter", onPointerEnter);

    return () => {
      wrapper.removeEventListener("pointerdown", onPointerDown);
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerup", onPointerUp);
      wrapper.removeEventListener("pointercancel", onPointerUp);
      wrapper.removeEventListener("pointerenter", onPointerEnter);
    };
  }, [beforeSrc, afterSrc, moveFromClientX, setPosition]);

  return (
    <div className="img-compare">
      <div
        ref={wrapperRef}
        className="img-compare__wrapper"
        role="slider"
        aria-label="Comparar antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={50}
        tabIndex={0}
      >
        <img
          src={beforeSrc}
          alt={beforeAlt}
          className="img-compare__img img-compare__img--before"
          draggable={false}
          loading="eager"
        />
        <img
          ref={afterRef}
          src={afterSrc}
          alt={afterAlt}
          className="img-compare__img img-compare__img--after"
          draggable={false}
          loading="eager"
        />
        <div ref={sliderRef} className="img-compare__slider" aria-hidden="true">
          <span className="img-compare__handle" />
        </div>
      </div>
    </div>
  );
}
