import { access, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const assets = [
  "public/amawi-hero-bg.jpeg",
  "public/amamara-asset.png",
  "public/boy-asset.png",
  "public/girl-asset.png",
  "public/ikayi-asset.png",
  "public/contact-asset.png",
];

let converted = 0;
for (const relativePath of assets) {
  const input = path.join(root, relativePath);
  const output = input.replace(/\.(png|jpe?g)$/i, ".webp");

  try {
    await access(input);
  } catch {
    console.warn(`[images] Skipping missing asset: ${relativePath}`);
    continue;
  }

  try {
    const [source, target] = await Promise.all([stat(input), stat(output)]);
    if (target.mtimeMs >= source.mtimeMs && target.size > 0) continue;
  } catch {
    // The WebP does not exist yet; generate it below.
  }

  await mkdir(path.dirname(output), { recursive: true });
  await sharp(input)
    .rotate()
    .webp({ quality: 82, effort: 6, alphaQuality: 90 })
    .toFile(output);

  const [source, target] = await Promise.all([stat(input), stat(output)]);
  const saved = Math.max(0, Math.round((1 - target.size / source.size) * 100));
  console.log(`[images] ${path.basename(input)} → ${path.basename(output)} (${saved}% smaller)`);
  converted += 1;
}

console.log(`[images] WebP optimization ready. Newly converted: ${converted}`);
