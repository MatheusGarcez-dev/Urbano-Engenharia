import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT_DIR = path.resolve("imagens-portfolio");
const INPUT_EXTS = new Set([".png", ".jpg", ".jpeg"]);

function walk(dir) {
  const out = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function withExt(filePath, newExt) {
  const dir = path.dirname(filePath);
  const base = path.basename(filePath, path.extname(filePath));
  return path.join(dir, `${base}${newExt}`);
}

const files = walk(ROOT_DIR).filter((p) => INPUT_EXTS.has(path.extname(p).toLowerCase()));

console.log(`Convertendo ${files.length} imagens em: ${ROOT_DIR}`);

let converted = 0;
let skipped = 0;
let failed = 0;

for (let i = 0; i < files.length; i++) {
  const inputPath = files[i];
  const outputPath = withExt(inputPath, ".webp");

  if (fs.existsSync(outputPath)) {
    skipped++;
    continue;
  }

  try {
    const ext = path.extname(inputPath).toLowerCase();
    const img = sharp(inputPath);

    if (ext === ".png") {
      await img.webp({ quality: 82, effort: 4 }).toFile(outputPath);
    } else {
      await img.webp({ quality: 80, effort: 4 }).toFile(outputPath);
    }

    converted++;
    if ((i + 1) % 5 === 0 || i === files.length - 1) {
      console.log(`Progresso: ${i + 1}/${files.length} (convertidas ${converted}, puladas ${skipped})`);
    }
  } catch (err) {
    failed++;
    console.error(`Falha ao converter: ${inputPath}`);
    console.error(err);
  }
}

console.log(`Finalizado. convertidas=${converted}, puladas=${skipped}, falhas=${failed}`);

