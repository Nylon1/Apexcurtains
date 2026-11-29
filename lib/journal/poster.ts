import type { JournalStory } from "./content";
import { formats, type Format } from "./model";
import { journalVisuals, fabricReference } from "./visuals";
import { creativeConcepts, type CreativeConcept } from "./creative-concepts";
export { creativeConcepts, type CreativeConcept };
const imageCache = new Map<string, Promise<HTMLImageElement>>();
function loadImage(src: string) {
  let promise = imageCache.get(src);
  if (!promise) {
    promise = new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => {
        imageCache.delete(src);
        reject(new Error("The selected creative source could not be loaded."));
      };
      image.src = src;
    });
    if (imageCache.size > 24)
      imageCache.delete(imageCache.keys().next().value!);
    imageCache.set(src, promise);
  }
  return promise;
}
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number) {
  const result: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const pieces: string[] = [];
    if (ctx.measureText(word).width > width) {
      let part = "";
      for (const char of word) {
        if (part && ctx.measureText(part + char).width > width) {
          pieces.push(part);
          part = "";
        }
        part += char;
      }
      if (part) pieces.push(part);
    } else pieces.push(word);
    for (const piece of pieces) {
      const next = line ? `${line} ${piece}` : piece;
      if (line && ctx.measureText(next).width > width) {
        result.push(line);
        line = piece;
      } else line = next;
    }
  }
  if (line) result.push(line);
  return result;
}
type Rect = { x: number; y: number; w: number; h: number };
const pine = "#203b33",
  ivory = "#f7f3eb",
  sand = "#e7d7b5",
  muted = "#536057";
async function studyImage(story: JournalStory, mode: string) {
  const data = journalVisuals[story.id];
  if (data.study) return loadImage(data.study);
  const svg = document.querySelector(`#scene-${story.id}-${mode} svg`);
  if (!svg)
    throw new Error(
      "The styling comparison must be rendered before generating its poster.",
    );
  const clone = svg.cloneNode(true) as SVGElement;
  clone.setAttribute("width", "1000");
  clone.setAttribute("height", "720");
  return loadImage(
    "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(clone)),
  );
}
export async function drawPoster(
  canvas: HTMLCanvasElement,
  story: JournalStory,
  format: Format,
  concept: CreativeConcept = "cover",
) {
  await document.fonts.ready;
  const dims = formats[format],
    scale = dims.width / 1080,
    W = 1080,
    H = dims.height / scale,
    wide = format === "landscape",
    vertical = format === "story" || format === "pin";
  canvas.width = dims.width;
  canvas.height = dims.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas export is not supported.");
  ctx.scale(scale, scale);
  const direction = journalVisuals[story.id];
  if (!direction)
    throw new Error("This article needs reviewed visual direction first.");
  const [hero, logo] = await Promise.all([
    loadImage(story.hero.src),
    loadImage("/images/apex-logo-horizontal.svg"),
  ]);
  const css = getComputedStyle(document.body),
    display = css.getPropertyValue("--font-apex-display").trim() || "Georgia",
    sans = css.getPropertyValue("--font-geist-sans").trim() || "Arial";
  function fill(color: string | CanvasGradient, r: Rect) {
    ctx!.fillStyle = color;
    ctx!.fillRect(r.x, r.y, r.w, r.h);
  }
  function text(
    value: string,
    r: Rect,
    max = 74,
    color = pine,
    serif = true,
    min = 24,
  ) {
    let size = max,
      ls: string[] = [];
    do {
      ctx!.font = `${serif ? 400 : 500} ${size}px ${serif ? display : sans}`;
      ls = wrap(ctx!, value, r.w);
      if (ls.length * size * 1.07 <= r.h) break;
      size -= 2;
    } while (size >= min);
    ctx!.fillStyle = color;
    ctx!.textBaseline = "top";
    ls.forEach((line, i) => ctx!.fillText(line, r.x, r.y + i * size * 1.07));
    return ls.length * size * 1.07;
  }
  function photo(
    img: HTMLImageElement,
    r: Rect,
    mode: "safe" | "detail" = "safe",
    focus: [number, number] = [0.5, 0.5],
  ) {
    ctx!.save();
    ctx!.beginPath();
    ctx!.rect(r.x, r.y, r.w, r.h);
    ctx!.clip();
    fill(pine, r);
    const contain = Math.min(r.w / img.width, r.h / img.height),
      cover = Math.max(r.w / img.width, r.h / img.height);
    const fraction = contain / cover;
    const ratio = mode === "detail" || fraction > 0.73 ? cover : contain;
    const iw = img.width * ratio,
      ih = img.height * ratio;
    ctx!.drawImage(
      img,
      r.x + (r.w - iw) * focus[0],
      r.y + (r.h - ih) * focus[1],
      iw,
      ih,
    );
    ctx!.restore();
  }
  function brand() {
    fill(pine, { x: 0, y: 0, w: W, h: 120 });
    ctx!.drawImage(logo, 42, 19, 225, (225 * 512) / 1384);
    text("JOURNAL", { x: W - 244, y: 43, w: 202, h: 40 }, 31, sand, false);
  }
  function kicker(
    value: string,
    x: number,
    y: number,
    w = W - 96,
    color = muted,
  ) {
    text(value.toUpperCase(), { x, y, w, h: 55 }, 23, color, false, 18);
  }
  function footer(label: string) {
    fill(pine, { x: 0, y: H - 132, w: W, h: 132 });
    text(label, { x: 44, y: H - 107, w: W - 88, h: 57 }, 25, ivory, false, 20);
    text(
      "Read the story  /  apexcurtains.com/advice",
      { x: 44, y: H - 40, w: W - 88, h: 34 },
      24,
      sand,
      false,
      20,
    );
  }
  function scene(img: HTMLImageElement, mode: string, r: Rect) {
    fill("#e8e1d5", r);
    if (direction.study) {
      const index = mode === "open" ? 0 : mode === "day" ? 1 : 2,
        sw = img.width / 3,
        sh = img.height;
      const ratio = Math.min(r.w / sw, r.h / sh),
        w = sw * ratio,
        h = sh * ratio;
      ctx!.drawImage(
        img,
        index * sw,
        0,
        sw,
        sh,
        r.x + (r.w - w) / 2,
        r.y + (r.h - h) / 2,
        w,
        h,
      );
    } else {
      const ratio = Math.min(r.w / img.width, r.h / img.height),
        w = img.width * ratio,
        h = img.height * ratio;
      ctx!.drawImage(img, r.x + (r.w - w) / 2, r.y + (r.h - h) / 2, w, h);
    }
  }
  async function photographicPair(r: Rect) {
    const fraction =
      Math.min(r.w / hero.width, r.h / hero.height) /
      Math.max(r.w / hero.width, r.h / hero.height);
    if (fraction > 0.73) {
      photo(hero, r);
      return heroLabel;
    }
    const detail = await loadImage(direction.detail.src);
    let second: Rect;
    if (r.w / r.h > hero.width / hero.height) {
      const hw = (r.h * hero.width) / hero.height;
      photo(hero, { x: r.x, y: r.y, w: hw, h: r.h });
      second = { x: r.x + hw, y: r.y, w: r.w - hw, h: r.h };
    } else {
      const hh = (r.w * hero.height) / hero.width;
      photo(hero, { x: r.x, y: r.y, w: r.w, h: hh });
      second = { x: r.x, y: r.y + hh, w: r.w, h: r.h - hh };
    }
    photo(detail, second, "detail", direction.detail.focus);
    if (second.w > 350 && second.h > 160) {
      fill(pine, {
        x: second.x + 15,
        y: second.y + 15,
        w: Math.min(second.w - 30, 430),
        h: 44,
      });
      text(
        "SEPARATE APEX DETAIL",
        { x: second.x + 28, y: second.y + 27, w: second.w - 55, h: 30 },
        22,
        ivory,
        false,
        18,
      );
    }
    return story.hero.kind === "concept"
      ? "AI room concept / Separate genuine Apex detail."
      : "Genuine Apex room and detail photographs. Separate views.";
  }
  const heroLabel =
    story.hero.kind === "concept"
      ? "AI-generated architectural concept. Not an Apex installation."
      : story.hero.caption;
  fill(ivory, { x: 0, y: 0, w: W, h: H });
  if (concept === "cover") {
    fill(pine, { x: 0, y: 0, w: W, h: H });
    let coverLabel = heroLabel;
    if (wide) {
      photo(hero, { x: 540, y: 0, w: 540, h: H - 132 });
      kicker(direction.eyebrow, 44, 137, 470, sand);
      text(story.headline, { x: 44, y: 194, w: 460, h: H - 350 }, 78, ivory);
    } else {
      const y = H - (vertical ? 700 : format === "square" ? 540 : 650);
      if (hero.width > hero.height) {
        const ph = (W * hero.height) / hero.width;
        photo(hero, { x: 0, y: 120, w: W, h: ph });
        if (y > 120 + ph + 100) {
          const detail = await loadImage(direction.detail.src);
          photo(
            detail,
            { x: 0, y: 120 + ph, w: W, h: y - 120 - ph + 150 },
            "detail",
            direction.detail.focus,
          );
          coverLabel =
            "AI architectural concept / Genuine Apex detail inset. Separate visual references.";
        }
      } else photo(hero, { x: 0, y: 120, w: W, h: H - 252 });
      const gradient = ctx.createLinearGradient(0, y - 80, 0, H - 132);
      gradient.addColorStop(0, "#203b3300");
      gradient.addColorStop(0.22, "#203b33ef");
      gradient.addColorStop(1, pine);
      fill(gradient, { x: 0, y: y - 80, w: W, h: H - y + 80 });
      kicker(direction.eyebrow, 48, y, 984, sand);
      const used = text(
        story.title,
        { x: 48, y: y + 62, w: 984, h: H - y - 290 },
        112,
        ivory,
      );
      text(
        direction.coverLines.join(" / "),
        { x: 48, y: y + 90 + used, w: 984, h: 105 },
        31,
        sand,
        false,
        26,
      );
    }
    brand();
    footer(coverLabel);
  } else if (concept === "education") {
    const image = await studyImage(story, "open");
    brand();
    kicker("Three decisions before the cloth", 44, 145, wide ? 500 : 992);
    if (wide) {
      scene(image, "open", { x: 0, y: 120, w: 570, h: H - 252 });
      text(story.headline, { x: 615, y: 145, w: 420, h: 96 }, 52);
      direction.lessons.forEach((line, i) => {
        text(
          "0" + (i + 1),
          { x: 615, y: 255 + i * 58, w: 50, h: 45 },
          31,
          "#795b33",
        );
        text(
          line,
          { x: 680, y: 255 + i * 58, w: 355, h: 52 },
          27,
          pine,
          false,
          22,
        );
      });
    } else if (vertical) {
      const used = text(story.headline, { x: 44, y: 192, w: 992, h: 210 }, 98),
        py = 192 + used + 38,
        ph = Math.min(992, H - py - 132 - 290);
      scene(image, "open", { x: 44, y: py, w: 992, h: ph });
      const ly = py + ph + 30,
        space = (H - 153 - ly) / 3;
      direction.lessons.forEach((line, i) => {
        text(
          "0" + (i + 1),
          { x: 44, y: ly + i * space, w: 70, h: 60 },
          48,
          "#795b33",
        );
        text(
          line,
          { x: 145, y: ly + i * space + 5, w: 880, h: space - 8 },
          38,
          pine,
          false,
          28,
        );
      });
    } else {
      const used = text(story.headline, { x: 44, y: 192, w: 992, h: 190 }, 92),
        py = 192 + used + 45,
        ph = Math.min(600, H - py - 165);
      scene(image, "open", { x: 44, y: py, w: 590, h: ph });
      direction.lessons.forEach((line, i) => {
        const y = py + i * (ph / 3);
        text("0" + (i + 1), { x: 680, y, w: 70, h: 65 }, 44, "#795b33");
        text(
          line,
          { x: 680, y: y + 62, w: 355, h: ph / 3 - 70 },
          34,
          pine,
          false,
          26,
        );
      });
      if (H > 1200)
        text(
          "Open position. Evening coverage. A considered curtain brief.",
          { x: 44, y: py + ph + 30, w: 992, h: H - py - ph - 180 },
          40,
        );
    }
    footer(
      "AI-generated styling concept. Three discussion points, not an installation specification.",
    );
  } else if (concept === "comparison") {
    const [open, closed] = await Promise.all([
      studyImage(story, "open"),
      studyImage(story, "evening"),
    ]);
    brand();
    kicker("One setting / Two curtain arrangements", 44, 145, wide ? 340 : 992);
    if (wide) {
      text(story.headline, { x: 44, y: 210, w: 350, h: 200 }, 64);
      scene(open, "open", { x: 425, y: 145, w: 292, h: 250 });
      scene(closed, "evening", { x: 738, y: 145, w: 292, h: 250 });
      text("OPEN", { x: 425, y: 402, w: 292, h: 30 }, 26, pine, false);
      text("CLOSED", { x: 738, y: 402, w: 292, h: 30 }, 26, pine, false);
    } else if (vertical || format === "portrait") {
      const used = text(story.headline, { x: 44, y: 196, w: 992, h: 210 }, 96),
        start = 196 + used + 42,
        space = (H - 155 - start) / 2;
      [
        ["open", open],
        ["evening", closed],
      ].forEach(([mode, img], i) => {
        const y = start + i * space;
        scene(img as HTMLImageElement, mode as string, {
          x: 44,
          y,
          w: 650,
          h: space - 22,
        });
        text(
          i === 0 ? "Open the room." : "Change the enclosure.",
          { x: 730, y: y + 15, w: 300, h: 130 },
          45,
        );
        text(
          i === 0
            ? "See the view and the resting stacks."
            : story.windowId === "apex"
              ? "The upper triangle remains exposed."
              : "Agree the evening coverage before the order.",
          { x: 730, y: y + 165, w: 300, h: space - 180 },
          31,
          pine,
          false,
          24,
        );
      });
    } else {
      const used = text(story.headline, { x: 44, y: 196, w: 992, h: 140 }, 84),
        top = 196 + used + 35;
      scene(open, "open", { x: 44, y: top, w: 480, h: 480 });
      scene(closed, "evening", { x: 556, y: top, w: 480, h: 480 });
      text(
        "OPEN / The resting arrangement",
        { x: 44, y: top + 490, w: 480, h: 65 },
        27,
        pine,
        false,
      );
      text(
        "CLOSED / The evening decision",
        { x: 556, y: top + 490, w: 480, h: 65 },
        27,
        pine,
        false,
      );
    }
    footer(
      "AI styling concepts, not Apex installations or construction drawings.",
    );
  } else if (concept === "detail") {
    const [detail, swatch] = await Promise.all([
      loadImage(direction.detail.src),
      loadImage(fabricReference(direction.texture).image),
    ]);
    brand();
    if (wide) {
      photo(
        detail,
        { x: 0, y: 120, w: 610, h: H - 252 },
        "detail",
        direction.detail.focus,
      );
      kicker("A study in the finish", 650, 150, 390);
      text(direction.detailTitle, { x: 650, y: 202, w: 390, h: 160 }, 56);
      photo(swatch, { x: 650, y: 365, w: 95, h: 65 }, "detail");
      text(
        "Weave, lining and fold depth.",
        { x: 765, y: 365, w: 265, h: 67 },
        25,
        pine,
        false,
        22,
      );
    } else {
      const sy = H - (vertical ? 590 : format === "square" ? 390 : 450),
        tile = vertical ? 180 : format === "square" ? 130 : 160;
      photo(
        detail,
        { x: 0, y: 120, w: W, h: sy - 120 },
        "detail",
        direction.detail.focus,
      );
      fill(ivory, { x: 0, y: sy, w: W, h: H - sy - 132 });
      kicker("A study in the finish", 44, sy + 24);
      const used = text(
        direction.detailTitle,
        { x: 44, y: sy + 78, w: W - 300, h: H - sy - 250 },
        84,
      );
      if (H - 132 - (sy + 78 + used + 35) > 100)
        text(
          "Compare a made-up sample in daylight and lamplight.",
          {
            x: 44,
            y: sy + 78 + used + 35,
            w: W - 330,
            h: H - 132 - sy - 78 - used - 60,
          },
          33,
          pine,
          false,
          26,
        );
      photo(swatch, { x: W - 224, y: sy + 75, w: tile, h: tile }, "detail");
      text(
        "Supplier swatch reference",
        { x: W - 224, y: sy + 85 + tile, w: 180, h: 60 },
        22,
        pine,
        false,
        19,
      );
    }
    footer(
      `Genuine Apex detail crop / ${direction.detail.href?.split("/").at(-1)?.replaceAll("-", " ")}. Supplier swatch, not a fabric identification.`,
    );
  } else {
    let questionLabel = heroLabel;
    brand();
    kicker(
      "A better curtain conversation starts here",
      44,
      146,
      wide ? 495 : 992,
    );
    if (wide) {
      text(direction.question, { x: 44, y: 210, w: 500, h: 220 }, 68);
      questionLabel = await photographicPair({
        x: 580,
        y: 120,
        w: 500,
        h: H - 252,
      });
    } else {
      const used = text(
          direction.question,
          { x: 44, y: 205, w: 992, h: 310 },
          101,
        ),
        py = 205 + used + 38;
      questionLabel = await photographicPair({
        x: 0,
        y: py,
        w: W,
        h: H - py - 132,
      });
      fill(pine, { x: 44, y: H - 221, w: W - 88, h: 64 });
      text(
        "Explore the open, daytime and evening choices.",
        { x: 66, y: H - 204, w: W - 132, h: 39 },
        29,
        ivory,
        false,
        24,
      );
    }
    footer(questionLabel);
  }
  canvas.dataset.concept = concept;
  canvas.dataset.format = format;
  canvas.dataset.article = story.id;
  return canvas;
}
export async function posterBlob(canvas: HTMLCanvasElement) {
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Creative export failed."))),
      "image/jpeg",
      0.93,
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
