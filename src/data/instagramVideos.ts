export type InstagramReel = {
  id: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  coverSrc: string;
  recommended?: boolean;
};

const videoMap = import.meta.glob(
  "../../imagens-portfolio/conteudo-instagram/video-*.mp4",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const coverMap = import.meta.glob(
  "../../imagens-portfolio/conteudo-instagram/capa-video-*.{webp,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const REEL_COPY: Record<
  string,
  { title: string; subtitle: string; recommended?: boolean }
> = {
  "1": {
    title: "Padrão Urbano de Qualidade",
    subtitle: "Assista ao Reels",
    recommended: true,
  },
  "2": {
    title: "Gestão técnica da obra",
    subtitle: "Assista ao Reels",
  },
  "3": {
    title: "Entrega e emoção real",
    subtitle: "Assista ao Reels",
  },
  "4": {
    title: "Alto padrão em cada detalhe",
    subtitle: "Assista ao Reels",
  },
};

function reelIdFromPath(path: string) {
  const match = path.match(/video-(\d+)\.mp4$/i);
  return match?.[1] ?? "";
}

export const instagramReels: InstagramReel[] = Object.entries(videoMap)
  .map(([path, videoSrc]) => {
    const id = reelIdFromPath(path);
    const coverSrc =
      Object.entries(coverMap).find(([p]) => p.includes(`capa-video-${id}.`))?.[1] ??
      "";

    const copy = REEL_COPY[id] ?? {
      title: `Obra em destaque ${id}`,
      subtitle: "Assista ao Reels",
    };

    return {
      id,
      title: copy.title,
      subtitle: copy.subtitle,
      videoSrc,
      coverSrc,
      recommended: copy.recommended,
    };
  })
  .filter((r) => r.id && r.videoSrc && r.coverSrc)
  .sort((a, b) => Number(a.id) - Number(b.id));
