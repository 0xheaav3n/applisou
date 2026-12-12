// Generates PWA icons from an original SVG (the companion's leaf emblem). Run: npm run icons
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#2f5d46"/>
  <g transform="translate(${pad} ${pad}) scale(${(512 - pad * 2) / 512})">
    <circle cx="256" cy="300" r="150" fill="#6fa07c"/>
    <ellipse cx="256" cy="330" rx="92" ry="80" fill="#a9cf9f"/>
    <path d="M256 150c-8-46 18-84 64-96-4 50-26 84-64 96Z" fill="#a9cf9f"/>
    <path d="M256 152c4-40-16-70-52-82 0 40 18 70 52 82Z" fill="#8dbb88"/>
    <path d="M256 150v-10" stroke="#1f3f30" stroke-width="10" stroke-linecap="round"/>
    <circle cx="206" cy="282" r="17" fill="#263048"/>
    <circle cx="306" cy="282" r="17" fill="#263048"/>
    <circle cx="212" cy="276" r="5" fill="#fff"/>
    <circle cx="312" cy="276" r="5" fill="#fff"/>
    <path d="M232 322c14 14 34 14 48 0" stroke="#263048" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cx="178" cy="318" r="13" fill="#e08a52" opacity=".55"/>
    <circle cx="334" cy="318" r="13" fill="#e08a52" opacity=".55"/>
  </g>
</svg>`;

await mkdir("public/icons", { recursive: true });
await writeFile("public/icons/icon.svg", svg(0));
const out = [
  ["icon-192.png", 192, 0],
  ["icon-512.png", 512, 0],
  ["icon-maskable-512.png", 512, 60],
  ["apple-touch-icon.png", 180, 20],
  ["favicon-32.png", 32, 0],
];
for (const [name, size, pad] of out) {
  await sharp(Buffer.from(svg(pad))).resize(size, size).png().toFile(`public/icons/${name}`);
}
await sharp(Buffer.from(svg(0))).resize(48, 48).png().toFile("src/app/icon.png");
console.log("icons generated");
