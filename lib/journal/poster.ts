import type { JournalStory } from "./content";
import { formats, type Format } from "./model";

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error("The approved source image could not be loaded."));
    img.src = src;
  });
function lines(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const result: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > width) {
      result.push(line);
      line = word;
    } else line = next;
  }
  if (line) result.push(line);
  return result;
}
export async function drawPoster(
  canvas: HTMLCanvasElement,
  story: JournalStory,
  format: Format,
) {
  await document.fonts.ready;
  const { width: w, height: h } = formats[format];
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas export is not supported by this browser.");
  const [photo, logo] = await Promise.all([
    loadImage(story.hero.src),
    loadImage("/images/apex-logo-horizontal.svg"),
  ]);
  const css = getComputedStyle(document.body),
    display = css.getPropertyValue("--font-apex-display").trim() || "Georgia",
    sans = css.getPropertyValue("--font-geist-sans").trim() || "Arial";
  const landscape = format === "landscape",
    pad = landscape ? 48 : 64,
    scale = w / 1080;
  ctx.fillStyle = "#203b33";
  ctx.fillRect(0, 0, w, h);
  const brandW = landscape ? 210 : 250 * scale;
  ctx.drawImage(logo, pad, 32 * scale, brandW, (brandW * 512) / 1384);
  ctx.fillStyle = "#e7d7b5";
  ctx.font = `500 ${landscape ? 20 : 25 * scale}px ${sans}`;
  ctx.textAlign = "right";
  ctx.fillText("JOURNAL", w - pad, landscape ? 70 : 85 * scale);
  ctx.textAlign = "left";
  const px = landscape ? w * 0.51 : pad,
    py = landscape ? 132 : 150 * scale,
    pw = landscape ? w * 0.49 - pad : w - pad * 2,
    ph = landscape ? h - 212 : Math.min(h * 0.48, h - 510 * scale);
  // Contain the full source frame. A crop must never obscure the window geometry.
  ctx.fillStyle = "#ece5d9";
  ctx.fillRect(px, py, pw, ph);
  const ratio = Math.min(pw / photo.width, ph / photo.height),
    iw = photo.width * ratio,
    ih = photo.height * ratio;
  ctx.drawImage(photo, px + (pw - iw) / 2, py + (ph - ih) / 2, iw, ih);
  const tx = pad,
    ty = landscape ? 170 : py + ph + 48 * scale,
    tw = landscape ? w * 0.45 - pad : w - pad * 2;
  ctx.fillStyle = "#e7d7b5";
  ctx.font = `500 ${landscape ? 16 : 20 * scale}px ${sans}`;
  ctx.fillText("THE ART OF DRESSING", tx, ty);
  let size = landscape ? 53 : 70 * scale;
  const maxHeight = landscape ? 220 : h - ty - 155 * scale;
  let titleLines: string[] = [];
  do {
    ctx.font = `400 ${size}px ${display}`;
    titleLines = lines(ctx, story.posterTitle, tw);
    if (titleLines.length * size * 1.08 <= maxHeight) break;
    size -= 2;
  } while (size > 30);
  ctx.fillStyle = "#fffaf1";
  titleLines.forEach((line, i) =>
    ctx.fillText(line, tx, ty + size + 12 * scale + i * size * 1.08),
  );
  ctx.fillStyle = "#e7d7b5";
  ctx.font = `400 ${landscape ? 16 : 19 * scale}px ${sans}`;
  const label =
    story.hero.kind === "concept"
      ? "AI-generated concept. Not an Apex installation."
      : story.hero.caption;
  const ly = h - 72 * scale;
  lines(ctx, label, w - pad * 2).forEach((line, i) =>
    ctx.fillText(line, pad, ly + i * 24 * scale),
  );
  ctx.fillStyle = "#fffaf1";
  ctx.font = `500 ${landscape ? 16 : 19 * scale}px ${sans}`;
  ctx.fillText("apexcurtains.com/advice", pad, h - 30 * scale);
  return canvas;
}
export async function posterBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Creative export failed."))),
      "image/jpeg",
      0.94,
    ),
  );
}
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function downloadJSON(value: unknown, name: string) {
  downloadBlob(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
    name,
  );
}
