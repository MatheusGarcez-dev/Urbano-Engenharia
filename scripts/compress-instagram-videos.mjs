import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, "../imagens-portfolio/conteudo-instagram");

const ffmpeg =
  "C:\\Users\\mathe\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-8.1.1-full_build\\bin\\ffmpeg.exe";

const jobs = [
  {
    name: "video-1.mp4",
    vf: "scale=360:640:flags=lanczos",
    crf: "32",
    maxrate: "320k",
  },
  {
    name: "video-2.mp4",
    vf: "scale=540:960:flags=lanczos",
    crf: "28",
    maxrate: "800k",
  },
  {
    name: "video-3.mp4",
    vf: "scale=540:960:flags=lanczos",
    crf: "28",
    maxrate: "800k",
  },
  {
    name: "video-4.mp4",
    vf: "scale=540:960:flags=lanczos",
    crf: "28",
    maxrate: "800k",
  },
];

function replaceFile(target, temp) {
  try {
    fs.chmodSync(target, 0o666);
    fs.unlinkSync(target);
  } catch {
    /* original pode estar bloqueado */
  }
  fs.renameSync(temp, target);
}

for (const job of jobs) {
  const input = path.join(dir, job.name);
  const temp = path.join(dir, job.name.replace(/\.mp4$/, ".out.mp4"));
  const before = fs.statSync(input).size;

  console.log(`\n[${job.name}] ${(before / 1024 / 1024).toFixed(2)} MB -> comprimindo...`);

  execFileSync(
    ffmpeg,
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-y",
      "-i",
      input,
      "-vf",
      job.vf,
      "-c:v",
      "libx264",
      "-crf",
      job.crf,
      "-preset",
      "medium",
      "-maxrate",
      job.maxrate,
      "-bufsize",
      `${parseInt(job.maxrate, 10) * 2}k`,
      "-c:a",
      "aac",
      "-b:a",
      "48k",
      "-ac",
      "2",
      "-movflags",
      "+faststart",
      temp,
    ],
    { stdio: "inherit" },
  );

  const after = fs.statSync(temp).size;
  replaceFile(input, temp);

  const pct = ((1 - after / before) * 100).toFixed(1);
  console.log(
    `[${job.name}] ${(after / 1024 / 1024).toFixed(2)} MB (-${pct}%)`,
  );
}

// limpa temporários antigos
for (const stale of ["video-1.tmp.mp4"]) {
  const p = path.join(dir, stale);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

console.log("\nConcluído.");
