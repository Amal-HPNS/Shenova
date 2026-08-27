// One-off tool: extract real glyph outlines from Plus Jakarta Sans ExtraBold
// (static 800 weight) so the SHENOVA wordmark and S-mark are true vector
// paths, not raster text or a live web font dependency.
const fs = require("fs");
const path = require("path");
const opentype = require("opentype.js");
const wawoff2 = require("wawoff2");

async function main() {
  const woff2Path = path.join(
    __dirname,
    "../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2"
  );
  const woff2Buffer = fs.readFileSync(woff2Path);
  const sfntBuffer = await wawoff2.decompress(woff2Buffer);
  const font = opentype.parse(
    sfntBuffer.buffer.slice(
      sfntBuffer.byteOffset,
      sfntBuffer.byteOffset + sfntBuffer.byteLength
    )
  );

  const FONT_SIZE = 200; // arbitrary working size; SVG viewBox normalizes it
  const scale = (1 / font.unitsPerEm) * FONT_SIZE;

  // Build paths glyph-by-glyph via charToGlyph (bypasses the GSUB/ccmp
  // substitution pipeline, which this particular font trips an
  // unsupported-lookup-type bug in inside opentype.js — irrelevant here
  // since plain uppercase Latin needs no ligature substitution anyway).
  function pathFor(str, startX, y) {
    let x = startX;
    const combined = new opentype.Path();
    for (let i = 0; i < str.length; i++) {
      const glyph = font.charToGlyph(str[i]);
      const glyphPath = glyph.getPath(x, y, FONT_SIZE);
      combined.extend(glyphPath);
      x += glyph.advanceWidth * scale;
    }
    combined._endX = x;
    return combined;
  }

  function bbox(...ps) {
    let x1 = Infinity,
      y1 = Infinity,
      x2 = -Infinity,
      y2 = -Infinity;
    for (const p of ps) {
      const b = p.getBoundingBox();
      x1 = Math.min(x1, b.x1);
      y1 = Math.min(y1, b.y1);
      x2 = Math.max(x2, b.x2);
      y2 = Math.max(y2, b.y2);
    }
    return { x1, y1, x2, y2 };
  }

  // --- Wordmark: "SHEN" + "OVA", split so each half can be colored
  // independently, using real advance widths so kerning stays correct.
  const shenPath = pathFor("SHEN", 0, 0);
  const shenWidth = shenPath._endX;
  const ovaPath = pathFor("OVA", shenWidth, 0);
  const fullWidth = ovaPath._endX;

  const wmBox = bbox(shenPath, ovaPath);

  console.log("=== WORDMARK ===");
  console.log("shenWidth:", shenWidth, "fullWidth:", fullWidth);
  console.log("bbox:", wmBox);
  console.log("SHEN_PATH:", shenPath.toPathData(2));
  console.log("OVA_PATH:", ovaPath.toPathData(2));

  // --- Standalone S mark (for the icon), taken from the same face for
  // typographic consistency with the wordmark.
  const sPath = pathFor("S", 0, 0);
  const sBox = sPath.getBoundingBox();
  console.log("\n=== S MARK ===");
  console.log("bbox:", sBox);
  console.log("S_PATH:", sPath.toPathData(2));

  fs.writeFileSync(
    path.join(__dirname, "logo-paths.json"),
    JSON.stringify(
      {
        fontSize: FONT_SIZE,
        shenWidth,
        fullWidth,
        wordmarkBBox: wmBox,
        shenPath: shenPath.toPathData(2),
        ovaPath: ovaPath.toPathData(2),
        sBBox: sBox,
        sPath: sPath.toPathData(2),
      },
      null,
      2
    )
  );
  console.log("\nWritten to scripts/logo-paths.json");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
