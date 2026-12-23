/**
 * Turns a souvenir postcard into a PNG, in the browser and offline: the landscape and Come Back are the very
 * drawings on screen (their SVG is read back and painted on a canvas), the text is set with the app's fonts.
 * Nothing is uploaded anywhere: the image is handed to the system share sheet, or downloaded.
 */
import { shortPlace } from "@/content";
import { souvenirDate, type SouvenirInfo } from "@/components/SouvenirCard";

const W = 1080;
const H = 1350;
const PAD = 48;
const PHOTO = { x: PAD, y: PAD, w: W - PAD * 2, h: 1080 };

const css = (name: string, fallback: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

/** Copies the styles that CSS classes give to an SVG (visibility, opacity, static transforms) onto a clone. */
function inlineStyles(live: Element, clone: Element) {
  const cs = getComputedStyle(live);
  const st = (clone as SVGElement).style;
  if (st) {
    st.removeProperty("transform");
    if (cs.display === "none") st.display = "none";
    if (cs.visibility === "hidden") st.visibility = "hidden";
    if (cs.opacity !== "1") st.opacity = cs.opacity;
    if (live.getAttribute("class") && !live.hasAttribute("transform") && cs.transform !== "none") {
      st.transform = cs.transform;
      st.transformOrigin = cs.transformOrigin;
      st.transformBox = cs.transformBox;
    }
    if (cs.mixBlendMode !== "normal") st.mixBlendMode = cs.mixBlendMode;
  }
  for (let i = 0; i < live.children.length; i++) if (clone.children[i]) inlineStyles(live.children[i], clone.children[i]);
}

/** An on-screen SVG as an image of the given size (its own preserveAspectRatio decides the crop). */
async function svgImage(svg: SVGSVGElement, w: number, h: number): Promise<HTMLImageElement> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  inlineStyles(svg, clone);
  clone.removeAttribute("style");
  clone.removeAttribute("class");
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.style.color = getComputedStyle(svg).color;
  const text = new XMLSerializer().serializeToString(clone).replaceAll("var(--font-display)", "Georgia, serif");
  const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return img;
  } finally {
    // the decoded image stays usable after the URL is released
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Largest font size (down to `min`) at which the text fits the width. */
function fit(ctx: CanvasRenderingContext2D, text: string, font: (px: number) => string, max: number, min: number, width: number) {
  let px = max;
  for (; px > min; px -= 2) {
    ctx.font = font(px);
    if (ctx.measureText(text).width <= width) break;
  }
  ctx.font = font(px);
  return px;
}

export async function souvenirPng(card: HTMLElement, info: SouvenirInfo): Promise<Blob> {
  const sceneSvg = card.querySelector<SVGSVGElement>("[data-souvenir-scene] svg");
  const horseSvg = card.querySelector<SVGSVGElement>("[data-souvenir-horse] svg");
  if (!sceneSvg || !horseSvg) throw new Error("souvenir drawings not found");
  const display = css("--font-display", "Georgia, serif");
  const sans = css("--font-sans", "system-ui, sans-serif");
  await Promise.all([document.fonts.load(`italic 44px ${display}`), document.fonts.load(`700 84px ${display}`), document.fonts.load(`800 30px ${sans}`)]).catch(() => undefined);
  const [scene, horse] = await Promise.all([svgImage(sceneSvg, PHOTO.w, PHOTO.h), svgImage(horseSvg, 440, 440)]);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");

  // the card
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(0, 0, W, H);

  // the photo: landscape, a dark foot for the text, Come Back standing in it
  ctx.save();
  roundRect(ctx, PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h, 18);
  ctx.clip();
  ctx.drawImage(scene, PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h);
  const foot = ctx.createLinearGradient(0, PHOTO.y + PHOTO.h * 0.5, 0, PHOTO.y + PHOTO.h);
  foot.addColorStop(0, "rgba(20,22,30,0)");
  foot.addColorStop(1, "rgba(20,22,30,0.78)");
  ctx.fillStyle = foot;
  ctx.fillRect(PHOTO.x, PHOTO.y + PHOTO.h * 0.5, PHOTO.w, PHOTO.h * 0.5);
  const hw = PHOTO.w * 0.42;
  ctx.drawImage(horse, PHOTO.x + PHOTO.w * 0.98 - hw, PHOTO.y + PHOTO.h * 1.02 - hw, hw, hw);
  ctx.restore();

  // greetings, over a soft dark pool so they stay readable on bright skies
  const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  pool.addColorStop(0, "rgba(22,24,30,0.9)");
  pool.addColorStop(0.6, "rgba(22,24,30,0.76)");
  pool.addColorStop(1, "rgba(22,24,30,0)");
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h, 18);
  ctx.clip();
  ctx.translate(PHOTO.x + PHOTO.w * 0.3, PHOTO.y + PHOTO.h - 130);
  ctx.scale(PHOTO.w * 0.44, 210);
  ctx.fillStyle = pool;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  const tx = PHOTO.x + 40;
  const tw = PHOTO.w * 0.56 - 40;
  ctx.textBaseline = "alphabetic";
  const place = shortPlace(info.world.region);
  ctx.fillStyle = "#fffdf6";
  // a long name ("La Chapelle-des-Fougeretz") goes on two lines, cut after a hyphen or a space near its middle
  ctx.font = `700 64px ${display}`;
  let lines = [place];
  if (ctx.measureText(place).width > tw) {
    const cuts = [...place.matchAll(/[- ]/g)].map((m) => m.index!);
    const cut = cuts.sort((a, b) => Math.abs(a - place.length / 2) - Math.abs(b - place.length / 2))[0];
    if (cut !== undefined) lines = [place.slice(0, cut + (place[cut] === "-" ? 1 : 0)), place.slice(cut + 1)];
  }
  const longest = lines.reduce((a, b) => (a.length >= b.length ? a : b));
  const px = fit(ctx, longest, (n) => `700 ${n}px ${display}`, 92, 40, tw);
  lines.forEach((l, i) => ctx.fillText(l, tx, PHOTO.y + PHOTO.h - 44 - (lines.length - 1 - i) * px * 1.08));
  ctx.font = `italic 400 44px ${display}`;
  ctx.fillStyle = "#fffdf6";
  ctx.fillText("Greetings from", tx, PHOTO.y + PHOTO.h - 44 - (lines.length - 1) * px * 1.08 - px * 1.05);

  // the stamp
  ctx.save();
  ctx.translate(W - PAD - 118, PAD + 96);
  ctx.rotate((6 * Math.PI) / 180);
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(-66, -80, 132, 160);
  ctx.setLineDash([10, 7]);
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#e6d8bf";
  ctx.strokeRect(-66, -80, 132, 160);
  ctx.setLineDash([]);
  ctx.fillStyle = css("--color-orange", "#E8743B");
  ctx.fillRect(-56, -70, 112, 140);
  ctx.fillStyle = "#fffdf6";
  ctx.textAlign = "center";
  ctx.font = `800 19px ${sans}`;
  ctx.fillText("ÉTAPE", 0, -26);
  ctx.font = `900 64px ${sans}`;
  ctx.fillText(String(info.world.index), 0, 40);
  ctx.restore();

  // the back of the card
  ctx.textAlign = "left";
  ctx.fillStyle = "#3b372f";
  const when = souvenirDate(info.date);
  fit(ctx, `${info.name} et toi${when ? `, le ${when}` : ""}`, (n) => `italic 400 ${n}px ${display}`, 42, 28, PHOTO.w - 260);
  ctx.fillText(`${info.name} et toi${when ? `, le ${when}` : ""}`, PAD + 8, PHOTO.y + PHOTO.h + 82);
  ctx.fillStyle = "#6f6a5f";
  ctx.font = `700 28px ${sans}`;
  ctx.fillText(`${info.world.name} · ${info.world.country}`, PAD + 8, PHOTO.y + PHOTO.h + 138);
  ctx.textAlign = "right";
  ctx.font = `800 26px ${sans}`;
  ctx.fillText(`NIVEAU ${info.world.cefr}`.toUpperCase(), W - PAD - 8, PHOTO.y + PHOTO.h + 80);
  ctx.fillText("THE ENGLISH ODYSSEY", W - PAD - 8, PHOTO.y + PHOTO.h + 138);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("export failed"))), "image/png"));
}

/** Whether this device can hand an image to the system share sheet. */
export function canShareImages(): boolean {
  if (typeof navigator === "undefined" || !navigator.canShare || typeof File === "undefined") return false;
  try {
    return navigator.canShare({ files: [new File([new Blob()], "x.png", { type: "image/png" })] });
  } catch {
    return false;
  }
}

/** Shares the image when the device can, otherwise downloads it. "cancelled" when the share sheet was closed. */
export async function shareOrSave(blob: Blob, filename: string, text: string, prefer: "share" | "save"): Promise<"shared" | "saved" | "cancelled"> {
  const file = new File([blob], filename, { type: "image/png" });
  if (prefer === "share" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text });
      return "shared";
    } catch (e) {
      if ((e as Error).name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return "saved";
}
