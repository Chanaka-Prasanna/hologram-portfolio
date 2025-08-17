import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const svgPath = path.join(process.cwd(), "public", "logo.svg");
const outDir = path.join(process.cwd(), "public", "icons");
fs.mkdirSync(outDir, { recursive: true });

const svg = fs.readFileSync(svgPath);
const targets = [32, 192, 512];
await Promise.all(
  targets.map(async (size) => {
    const out = path.join(outDir, `icon-${size}.png`);
    await sharp(svg).resize(size, size).png().toFile(out);
    console.log("wrote", out);
  })
);
