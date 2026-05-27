export type Project = {
  slug: string;
  title: string;
  images: string[];
};

function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function stripTrailingParens(name: string) {
  // remove " (1)" / " (12)" / " (A)" etc (quando no final)
  return name.replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function groupProjectsFromMap(map: Record<string, string>): Project[] {
  const entries = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0]));
  const bySlug = new Map<string, { title: string; images: string[] }>();
  const nestedFileBases = new Set<string>();

  for (const [path] of entries) {
    const segments = path.split("/");
    const fileName = segments[segments.length - 1] ?? path;
    const parentDir = segments[segments.length - 2] ?? "";
    const baseName = stripTrailingParens(fileName.replace(/\.[^.]+$/, "")).toLowerCase();

    const isDirectChildOfRoot =
      parentDir.toLowerCase() === "obras-prontas" ||
      parentDir.toLowerCase() === "obras-prontas-otimizado" ||
      parentDir.toLowerCase() === "obras-producao" ||
      parentDir.toLowerCase() === "obras-producao-otimizado";

    if (!isDirectChildOfRoot) {
      nestedFileBases.add(baseName);
    }
  }

  for (const [path, url] of entries) {
    const segments = path.split("/");
    const fileName = segments[segments.length - 1] ?? path;
    const parentDir = segments[segments.length - 2] ?? "";

    // Se as imagens estiverem em uma pasta específica (ex.: obras-prontas/imovel-1/...)
    // usamos o nome da pasta como título do projeto; caso contrário, caímos
    // no comportamento antigo, usando o nome do arquivo.
    const isDirectChildOfRoot =
      parentDir.toLowerCase() === "obras-prontas" ||
      parentDir.toLowerCase() === "obras-prontas-otimizado" ||
      parentDir.toLowerCase() === "obras-producao" ||
      parentDir.toLowerCase() === "obras-producao-otimizado";

    const fileBase = stripTrailingParens(fileName.replace(/\.[^.]+$/, "")).toLowerCase();

    // Evita card duplicado: se o mesmo arquivo já está dentro de pasta de projeto,
    // ignoramos a versão avulsa na raiz.
    if (isDirectChildOfRoot && nestedFileBases.has(fileBase)) {
      continue;
    }

    const rawTitle = isDirectChildOfRoot ? fileName.replace(/\.[^.]+$/, "") : parentDir;

    const title = stripTrailingParens(rawTitle);
    const slug = slugify(title);

    const prev = bySlug.get(slug);
    if (!prev) bySlug.set(slug, { title, images: [url] });
    else prev.images.push(url);
  }

  return Array.from(bySlug.entries())
    .map(([slug, v]) => ({
      slug,
      title: v.title,
      images: v.images,
    }))
    .filter((p) => p.images.length > 0);
}

const obrasProntasOptimizedMap = import.meta.glob(
  "../../imagens-portfolio/obras-prontas-otimizado/**/*.{webp,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const obrasProducaoOptimizedMap = import.meta.glob(
  "../../imagens-portfolio/obras-producao-otimizado/**/*.{webp,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
) as Record<string, string>;

const obrasProntasMap = obrasProntasOptimizedMap;
const obrasProducaoMap = obrasProducaoOptimizedMap;

export const projectsProntas: Project[] = groupProjectsFromMap(obrasProntasMap);

export const obrasProducaoImages: string[] = Object.values(obrasProducaoMap).sort();

export const getProjectBySlug = (slug: string) =>
  projectsProntas.find((p) => p.slug === slug);

function findProntasImageByBaseName(baseName: string): string | undefined {
  const needle = baseName.toLowerCase();
  return Object.entries(obrasProntasMap).find(([path]) => {
    const file = path.split("/").pop()?.toLowerCase() ?? "";
    return file.replace(/\.[^.]+$/, "") === needle;
  })?.[1];
}

export const heroCoverImage =
  findProntasImageByBaseName("croma_221007-003") ??
  projectsProntas[0]?.images?.[0] ??
  "";

/** Todas as imagens avulsas de obras prontas (galeria imersiva) */
export const allProntasImages: string[] = Object.values(obrasProntasMap).sort();

const IMMERSIVE_CAROUSEL_FILENAMES = [
  "1287",
  "13112025-YUK02827",
  "13112025-YUK02839",
  "croma_0403-005",
  "croma_0811-017",
  "croma_221007-003",
  "OURO1-15",
] as const;

/** Galeria imersiva (scroll horizontal) — ordem fixa */
export const immersiveCarouselImages: string[] = IMMERSIVE_CAROUSEL_FILENAMES.map(
  (name) => findProntasImageByBaseName(name) ?? "",
).filter((url) => url.length > 0);

/** Foto da equipe (FAQ) */
export const teamPhotoUrl =
  Object.entries(obrasProntasMap).find(([k]) =>
    k.toLowerCase().includes("urb-3"),
  )?.[1] ?? projectsProntas[0]?.images?.[0] ?? "";

