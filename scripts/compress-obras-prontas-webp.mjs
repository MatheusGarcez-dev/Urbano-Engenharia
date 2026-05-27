import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT_DIR = path.resolve("imagens-portfolio", "obras-prontas");
const MAX_SIZE = 1920; // px, lado maior
const QUALITY = 72;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.webp$/i.test(entry.name)) out.push(full);
  }
  return out;
}

if (!fs.existsSync(ROOT_DIR)) {
  console.error("Diretório não encontrado:", ROOT_DIR);
  process.exit(1);
}

const files = walk(ROOT_DIR);

console.log(`Comprimindo ${files.length} imagens WebP em ${ROOT_DIR}`);

let processed = 0;
let skipped = 0;
let failed = 0;

for (const file of files) {
  try {
    const before = fs.statSync(file).size;

    const img = sharp(file);
    const meta = await img.metadata();

    const width = meta.width ?? MAX_SIZE;
    const height = meta.height ?? MAX_SIZE;
    const larger = Math.max(width, height);

    const targetSize = larger > MAX_SIZE ? MAX_SIZE : larger;

    const pipeline = img.resize({
      width: width >= height ? targetSize : undefined,
      height: height > width ? targetSize : undefined,
      fit: "inside",
      withoutEnlargement: true,
    });

    const tmp = `${file}.tmp`;

    await pipeline
      .webp({
        quality: QUALITY,
        effort: 5,
      })
      .toFile(tmp);

    const after = fs.statSync(tmp).size;

    if (after >= before * 0.97) {
      // não vale a pena substituir se quase não reduziu
      fs.unlinkSync(tmp);
      skipped++;
      continue;
    }

    fs.chmodSync(file, 0o666);
    fs.unlinkSync(file);
    fs.renameSync(tmp, file);

    processed++;

    const pct = ((1 - after / before) * 100).toFixed(1);
    console.log(
      `${path.basename(file)}: ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024 / 1024).toFixed(2)}MB (-${pct}%)`,
    );
  } catch (err) {
    failed++;
    console.error("Erro ao comprimir", file, err);
  }
}

console.log(
  `\nConcluído. Otimizadas=${processed}, puladas=${skipped}, falhas=${failed}`,
);

