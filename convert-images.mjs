// Run from the project folder:  node convert-images.mjs
import sharp from "sharp";
import { existsSync, statSync } from "node:fs";

const folder = "src/assets";

// [file name, largest width needed in pixels]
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
];

for (const [name, width] of files) {
  const input = `${folder}/${name}.svg`;
  const output = `${folder}/${name}.webp`;

  if (!existsSync(input)) {
    console.log(`SKIP  ${input} (not found)`);
    continue;
  }

  try {
    await sharp(input, { density: 144, unlimited: true })
      .resize({
        width,
        height: width,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toFile(output);

    const kb = Math.round(statSync(output).size / 1024);
    console.log(`DONE  ${output} (${kb} KB)`);
  } catch (error) {
    console.log(`FAIL  ${input}  ${error.message}`);
  }
}
