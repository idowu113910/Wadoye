// Run from the project folder:  node convert-images.mjs
import sharp from "sharp";
import { existsSync, statSync } from "node:fs";

const folder = "src/assets";

// [file name, largest width needed in pixels, file type, animated?]
// File type and animated? are optional: they default to "svg" and false.
const files = [
  // Services page and cards
  ["Air freight", 1400],
  ["Sea freight", 1400],
  ["Aviation support", 1400],
  ["pick", 1400],
  ["ex", 1400],
  ["aircard", 1400],
  ["seacard", 1400],
  ["ex card", 1400],
  ["haulage card", 1400],

  // Home page
  ["Wadoye image", 1600],
  ["Dun", 400],
  ["FDB", 400],
  ["IATA", 400],
  ["Elite", 400],
  ["Cert", 400],
  ["code", 400],
  ["BIFA", 400],

  // Services page: the animated cargo picture (keeps every frame)
  ["cargo", 1200, "gif", true],
];

for (const [name, width, ext = "svg", animated = false] of files) {
  const input = `${folder}/${name}.${ext}`;
  const output = `${folder}/${name}.webp`;

  if (!existsSync(input)) {
    console.log(`SKIP  ${input} (not found)`);
    continue;
  }

  try {
    if (animated) {
      // Animated pictures: keep all the frames and only set the width.
      // (Setting a height as well would squash the frames together.)
      await sharp(input, { animated: true, limitInputPixels: false })
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 70, effort: 4 })
        .toFile(output);
    } else {
      await sharp(input, { density: 144, unlimited: true })
        .resize({
          width,
          height: width,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 85 })
        .toFile(output);
    }

    const size = statSync(output).size;
    const label =
      size > 1024 * 1024
        ? `${(size / 1024 / 1024).toFixed(1)} MB`
        : `${Math.round(size / 1024)} KB`;
    console.log(`DONE  ${output} (${label})`);
  } catch (error) {
    console.log(`FAIL  ${input}  ${error.message}`);
  }
}
