$ErrorActionPreference = "Stop"

$ffmpeg = "C:\Users\mathe\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-8.1.1-full_build\bin\ffmpeg.exe"
$dir = Join-Path $PSScriptRoot "..\imagens-portfolio\conteudo-instagram" | Resolve-Path

Set-Location $dir

function Compress-Video($name, $vf) {
  $input = Join-Path $dir $name
  $temp = Join-Path $dir ($name -replace '\.mp4$', '.tmp.mp4')
  $before = (Get-Item $input).Length

  Write-Host "`n[$name] comprimindo... ($([math]::Round($before/1MB,2)) MB)"

  $args = @(
    "-hide_banner", "-loglevel", "error", "-y",
    "-i", $input,
    "-vf", $vf,
    "-c:v", "libx264",
    "-crf", "28",
    "-preset", "medium",
    "-maxrate", "900k",
    "-bufsize", "1800k",
    "-c:a", "aac",
    "-b:a", "64k",
    "-ac", "2",
    "-movflags", "+faststart",
    $temp
  )

  & $ffmpeg @args
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg falhou em $name" }

  $after = (Get-Item $temp).Length
  Move-Item -Force $temp $input

  $pct = [math]::Round((1 - $after / $before) * 100, 1)
  Write-Host "[$name] ok: $([math]::Round($after/1MB,2)) MB (-$pct%)"
}

# video-1 já é 360x640 — só reencode
Compress-Video "video-1.mp4" "scale=360:640:flags=lanczos"

# 720p -> 540p para carrossel (menos pixels, mesma proporção)
Compress-Video "video-2.mp4" "scale=540:960:flags=lanczos"
Compress-Video "video-3.mp4" "scale=540:960:flags=lanczos"
Compress-Video "video-4.mp4" "scale=540:960:flags=lanczos"

Write-Host "`nConcluído."
