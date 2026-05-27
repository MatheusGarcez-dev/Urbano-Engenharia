import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const JOBS = [
  {
    sourceDir: path.resolve("imagens-portfolio", "obras-prontas"),
    targetDir: path.resolve("imagens-portfolio", "obras-prontas-otimizado"),
    maxSide: 1600,
    quality: 64,
  },
  {
    sourceDir: path.resolve("imagens-portfolio", "obras-producao"),
    targetDir: path.resolve("imagens-portfolio", "obras-producao-otimizado"),
    maxSide: 1600,
    quality: 64,
  },
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.webp$/i.test(entry.name)) out.push(full);
  }
  return out;
}

for (const job of JOBS) {
  if (!fs.existsSync(job.sourceDir)) {
    console.warn("Pasta não encontrada, ignorando:", job.sourceDir);
    continue;
  }

  const files = walk(job.sourceDir);
  let converted = 0;
  let skipped = 0;
  let failed = 0;

  console.log(`\nOtimizando ${files.length} imagens: ${job.sourceDir}`);

  for (const input of files) {
    try {
      const rel = path.relative(job.sourceDir, input);
      const output = path.join(job.targetDir, rel);
      fs.mkdirSync(path.dirname(output), { recursive: true });

      const before = fs.statSync(input).size;
      const image = sharp(input);
      const meta = await image.metadata();

      const width = meta.width ?? job.maxSide;
      const height = meta.height ?? job.maxSide;
      const bigger = Math.max(width, height);

      const resized = image.resize({
        width: width >= height && bigger > job.maxSide ? job.maxSide : undefined,
        height: height > width && bigger > job.maxSide ? job.maxSide : undefined,
        fit: "inside",
        withoutEnlargement: true,
      });

      await resized
        .webp({
          quality: job.quality,
          effort: 6,
        })
        .toFile(output);

      const after = fs.statSync(output).size;

      if (after >= before * 0.99) skipped++;
      else converted++;
    } catch (err) {
      failed++;
      console.error("Falha ao otimizar:", input);
      console.error(err);
    }
  }

  console.log(
    `Concluído ${path.basename(job.targetDir)}: convertidas=${converted}, sem ganho relevante=${skipped}, falhas=${failed}`,
  );
}

