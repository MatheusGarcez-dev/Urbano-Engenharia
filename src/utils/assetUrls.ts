type AssetMap = Record<string, string>;

const topLevelAssets = import.meta.glob(
  "../../imagens-portfolio/*.{webp,ico}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as AssetMap;

function byFileName(fileName: string) {
  const entries = Object.entries(topLevelAssets);

  const base = fileName.replace(/\.[^.]+$/, "");
  const webpLower = `/${base}.webp`.toLowerCase();

  const webp = entries.find(([k]) => k.toLowerCase().endsWith(webpLower))?.[1];
  if (webp) return webp;

  // fallback: match exato no formato solicitado (caso webp não exista)
  const exact = entries.find(([k]) =>
    k.toLowerCase().endsWith(`/${fileName.toLowerCase()}`),
  )?.[1];
  return exact;
}

export const urbanoLogoDark = byFileName("Logo-branca-icon-amarelo.png");
export const urbanoLogoLight = byFileName("Logo-preta-icon-amarelo.png");
export const urbanoWordmarkIcon = byFileName("Logo-icon-amarelo.png");
export const elementoAmareloFundoBranco = byFileName(
  "elemento-amarelo-fundo-branco.png",
);
export const elementoBrancoFundoAmarelo = byFileName(
  "elemento-branco-fundo-amarelo.png",
);

