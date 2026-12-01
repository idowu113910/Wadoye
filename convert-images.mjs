// Run from the project folder:  node convert-images.mjs
import sharp from "sharp";
import { existsSync, readdirSync, statSync } from "node:fs";

const folder = "src/assets";

// false: pictures that are already converted (and have not changed since) are skipped.
// true:  convert everything again.
const REDO = false;

if (!existsSync(folder)) {
  console.log(
    `Folder "${folder}" not found. Run this from the project folder (the one that contains src).`,
  );
  process.exit(1);
}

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

  // About page
  ["building image", 1600],
  ["MD", 1100],
  ["Quality Policy", 1400],
  ["force", 1000],
  ["e-member", 1000],
  ["background2", 1600, "png"], // the cubes background of Core Values

  // Contact page
  ["contact us", 1600, "png"],
  ["nigeria  map2", 1400], // two spaces, exactly as the file is named
  ["uk map", 1400],
  ["warehouse map", 1400],
  ["form", 1400],

  // Hero pictures: stills only. The hero videos play the movement, and these are used
  // as the video's poster frame and for the About puzzle pieces. Not animated, so each
  // GIF becomes a single still frame (its first one).
  ["background", 1600, "gif"],
  ["home background", 1600, "gif"],
  ["About Us", 1600, "gif"],

  // Animated picture (keeps every frame)
  ["mission", 1200, "gif", true], // the About page's Mission and Vision background
];

// Capital letters and extra spaces are ignored when matching file names
const norm = (text) => text.toLowerCase().replace(/\s+/g, " ").trim();

// Every file that is really in the folder: normalised name -> real name
const present = readdirSync(folder);
const byName = new Map(present.map((file) => [norm(file), file]));

// Sizes are shown in KB, or in MB once they pass 1 MB
const label = (bytes) =>
  bytes > 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${Math.round(bytes / 1024)} KB`;

for (const [name, width, ext = "svg", animated = false] of files) {
  const actual = byName.get(norm(`${name}.${ext}`));

  if (!actual) {
    // Suggest real files that contain the same first word
    const word = norm(name).split(" ")[0];
    const similar = present.filter((file) => norm(file).includes(word));

    console.log(`SKIP  ${name}.${ext} (not found in ${folder})`);
    if (similar.length) {
      console.log(`      similar files: ${similar.slice(0, 5).join(" | ")}`);
    }
    continue;
  }

  const input = `${folder}/${actual}`;
  const output = `${folder}/${actual.slice(0, actual.lastIndexOf("."))}.webp`;

  // Already converted, and the original has not changed since
  if (
    !REDO &&
    existsSync(output) &&
    statSync(output).mtimeMs >= statSync(input).mtimeMs
  ) {
    console.log(`SKIP  ${actual} (already converted)`);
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
      // The density and unlimited options are only for SVG files
      const options = ext === "svg" ? { density: 144, unlimited: true } : {};

      await sharp(input, options)
        .resize({
          width,
          height: width,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality: 85 })
        .toFile(output);
    }

    console.log(
      `DONE  ${output} (${label(statSync(input).size)} to ${label(statSync(output).size)})`,
    );
  } catch (error) {
    console.log(`FAIL  ${input}  ${error.message}`);
  }
}

// Reminder: big pictures in the folder that are not in the list above
const listed = new Set(
  files.map(([name, , ext = "svg"]) => norm(`${name}.${ext}`)),
);

const big = present
  .filter((file) => /\.(svg|png|jpe?g|gif)$/i.test(file))
  .filter((file) => !listed.has(norm(file)))
  .map((file) => [file, statSync(`${folder}/${file}`).size])
  .filter(([, size]) => size > 150 * 1024)
  .sort((a, b) => b[1] - a[1]);

if (big.length) {
  console.log("\nLarge files that are not in the list (worth converting?):");
  for (const [file, size] of big) {
    console.log(`      ${file}  ${label(size)}`);
  }
}
