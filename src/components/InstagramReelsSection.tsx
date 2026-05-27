import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { InstagramReel } from "../data/instagramVideos";

const INSTAGRAM_URL = "https://www.instagram.com/urbanoeng/";
const CARD_GAP = 16;

function getVisibleCount(viewportWidth: number) {
  if (viewportWidth < 640) return 1;
  if (viewportWidth < 900) return 2;
  return 3;
}

export default function InstagramReelsSection({
  reels,
}: {
  reels: InstagramReel[];
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const pauseHideTimeoutRef = useRef<number | null>(null);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [pauseVisibleId, setPauseVisibleId] = useState<string | null>(null);
  const [cardWidth, setCardWidth] = useState(0);
  const [offsetPx, setOffsetPx] = useState(0);
  const step = cardWidth > 0 ? cardWidth + CARD_GAP : 0;

  const getCenterIndex = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport || cardWidth <= 0 || step <= 0) return 0;

    const viewportCenter = offsetPx + viewport.clientWidth / 2;
    return Math.min(
      reels.length - 1,
      Math.max(0, Math.round((viewportCenter - cardWidth / 2) / step)),
    );
  }, [offsetPx, cardWidth, step, reels.length]);

  const centerIndex = getCenterIndex();
  const canPrev = centerIndex > 0;
  const canNext = centerIndex < reels.length - 1;

  const pauseAll = useCallback(() => {
    if (pauseHideTimeoutRef.current) {
      window.clearTimeout(pauseHideTimeoutRef.current);
      pauseHideTimeoutRef.current = null;
    }

    videoRefs.current.forEach((video) => {
      video.pause();
      video.currentTime = 0;
    });
    setPlayingId(null);
    setPauseVisibleId(null);
  }, []);

  const showPauseTemporarily = useCallback((reelId: string) => {
    if (pauseHideTimeoutRef.current) {
      window.clearTimeout(pauseHideTimeoutRef.current);
    }

    setPauseVisibleId(reelId);
    pauseHideTimeoutRef.current = window.setTimeout(() => {
      setPauseVisibleId((current) => (current === reelId ? null : current));
      pauseHideTimeoutRef.current = null;
    }, 3000);
  }, []);

  const clampOffset = useCallback(
    (ideal: number) => {
      const viewport = viewportRef.current;
      if (!viewport || step <= 0) return 0;

      const trackWidth = reels.length * step - CARD_GAP;
      const maxOffset = Math.max(0, trackWidth - viewport.clientWidth);
      return Math.max(0, Math.min(ideal, maxOffset));
    },
    [reels.length, step],
  );

  const focusToIndex = useCallback(
    (index: number) => {
      const viewport = viewportRef.current;
      if (!viewport || cardWidth <= 0) return;

      const target = Math.max(0, Math.min(index, reels.length - 1));
      const ideal =
        target * step - (viewport.clientWidth - cardWidth) / 2;

      setOffsetPx(clampOffset(ideal));
    },
    [cardWidth, clampOffset, reels.length, step],
  );

  const updateLayout = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const count = getVisibleCount(viewport.clientWidth);
    const width = Math.floor(
      (viewport.clientWidth - CARD_GAP * (count - 1)) / count,
    );

    setCardWidth(width);
  }, []);

  useLayoutEffect(() => {
    updateLayout();
    const viewport = viewportRef.current;
    if (!viewport) return;

    const ro = new ResizeObserver(() => {
      updateLayout();
      setOffsetPx((prev) => clampOffset(prev));
    });
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [clampOffset, updateLayout, reels.length]);

  const goPrev = () => {
    if (!canPrev) return;
    pauseAll();
    focusToIndex(centerIndex - 1);
  };

  const goNext = () => {
    if (!canNext) return;
    pauseAll();
    focusToIndex(centerIndex + 1);
  };

  const togglePlay = (reel: InstagramReel, index: number) => {
    const video = videoRefs.current.get(reel.id);

    if (playingId === reel.id) {
      video?.pause();
      setPlayingId(null);
      setPauseVisibleId(null);
      return;
    }

    pauseAll();
    focusToIndex(index);
    setPlayingId(reel.id);
    showPauseTemporarily(reel.id);

    requestAnimationFrame(() => {
      const v = videoRefs.current.get(reel.id);
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => undefined);
    });
  };

  useEffect(() => {
    return () => {
      if (pauseHideTimeoutRef.current) {
        window.clearTimeout(pauseHideTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (reels.length === 0) return;
    const leader = Math.max(0, reels.findIndex((r) => r.recommended));
    pauseAll();
    const t = window.setTimeout(() => focusToIndex(leader), 80);
    return () => window.clearTimeout(t);
  }, [reels, pauseAll, focusToIndex]);

  if (reels.length === 0) return null;

  return (
    <section className="reels-section u-section py-20 u-section-divider">
      <div className="mx-auto max-w-[1180px] px-4">
        <header className="reels-section__header" data-reveal>
          <p className="reels-section__eyebrow">Conteúdo em destaque</p>
          <h2 className="reels-section__title">
            Histórias que já começaram com a Urbano
          </h2>
          <p className="reels-section__desc">
            Bastidores, entregas e o dia a dia das obras — direto do nosso
            Instagram.
          </p>
        </header>

        <div className="reels-carousel" data-reveal>
          <button
            type="button"
            className="reels-carousel__nav reels-carousel__nav--prev"
            onClick={goPrev}
            disabled={!canPrev}
            aria-label="Vídeo anterior"
          >
            <i className="bi bi-chevron-left" />
          </button>

          <div ref={viewportRef} className="reels-carousel__viewport">
            <div
              className="reels-carousel__track"
              style={{ transform: `translate3d(-${offsetPx}px, 0, 0)` }}
            >
              {reels.map((reel, index) => {
                const isCenter = index === centerIndex;
                const isPlaying = playingId === reel.id;
                // Regra de seleção:
                // - se algum vídeo estiver tocando, o selecionado é somente ele (mesmo sendo lateral)
                // - se nada estiver tocando, seleciona o card que está no centro do viewport
                const isSelected = isPlaying || (playingId === null && isCenter);
                const showPause = isPlaying && pauseVisibleId === reel.id;

                return (
                  <article
                    key={reel.id}
                    data-reel-index={index}
                    style={
                      cardWidth > 0
                        ? { width: cardWidth, flex: `0 0 ${cardWidth}px` }
                        : undefined
                    }
                    className={[
                      "reels-carousel__card",
                      isSelected ? "is-active" : "",
                      reel.recommended ? "is-recommended" : "",
                      isPlaying ? "is-playing" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onMouseEnter={() => {
                      if (isPlaying && isSelected) {
                        showPauseTemporarily(reel.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (isPlaying) {
                        setPauseVisibleId(null);
                      }
                    }}
                  >
                    {reel.recommended ? (
                      <span className="reels-carousel__badge">Recomendado</span>
                    ) : null}

                    <div className="reels-carousel__media">
                      <img
                        src={reel.coverSrc}
                        alt=""
                        className="reels-carousel__cover"
                        loading="lazy"
                        draggable={false}
                        aria-hidden={isPlaying}
                      />

                      <video
                        ref={(node) => {
                          if (node) videoRefs.current.set(reel.id, node);
                          else videoRefs.current.delete(reel.id);
                        }}
                        className="reels-carousel__video"
                        src={reel.videoSrc}
                        poster={reel.coverSrc}
                        playsInline
                        preload="metadata"
                        loop
                        onEnded={() => {
                          if (playingId === reel.id) setPlayingId(null);
                        }}
                      />

                      <div className="reels-carousel__shade" aria-hidden="true" />

                      {!isPlaying ? (
                        <button
                          type="button"
                          className="reels-carousel__play"
                          onClick={() => togglePlay(reel, index)}
                          aria-label={`Assistir ${reel.title}`}
                        >
                          <i className="bi bi-play-fill" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          className={[
                            "reels-carousel__pause",
                            showPause ? "is-visible" : "",
                          ]
                            .filter(Boolean)
                            .join(" ")}
                          onClick={() => togglePlay(reel, index)}
                          aria-label={`Pausar ${reel.title}`}
                        >
                          <i className="bi bi-pause-fill" aria-hidden="true" />
                        </button>
                      )}

                      <div className="reels-carousel__caption">
                        <p className="reels-carousel__card-title">{reel.title}</p>
                        <p className="reels-carousel__card-sub">{reel.subtitle}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="reels-carousel__nav reels-carousel__nav--next"
            onClick={goNext}
            disabled={!canNext}
            aria-label="Próximo vídeo"
          >
            <i className="bi bi-chevron-right" />
          </button>
        </div>

        <div className="reels-section__cta" data-reveal>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="reels-section__cta-btn"
          >
            <i className="bi bi-instagram" />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
