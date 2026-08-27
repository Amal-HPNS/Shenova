// Assembles the SHENOVA logo SVG family from the extracted glyph paths
// (scripts/logo-paths.json) plus a hand-built orange "forward motion"
// accent shared between the wordmark and the S-mark for consistency.
const fs = require("fs");
const path = require("path");

const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "logo-paths.json"), "utf8")
);

const COLORS = {
  offwhite: "#F8FAFC",
  blue: "#3157F6",
  orange: "#FF7A00",
  navy: "#081426",
};

const OUT_DIR = path.join(__dirname, "../brand/logo");
fs.mkdirSync(OUT_DIR, { recursive: true });

function write(name, svg) {
  fs.writeFileSync(path.join(OUT_DIR, name), svg.trim() + "\n");
  console.log("wrote", name);
}

// --- Shared "forward motion" chevron: a short tail bar feeding into a
// triangular head, used (at different sizes/positions) on both the
// wordmark and the S-mark so the two clearly belong to the same family.
function chevron(x0, midY, h, w, barW) {
  const x1 = x0;
  const x2 = x0 + barW;
  const x3 = x0 + w;
  const points = [
    [x1, midY - barW * 0.55],
    [x2, midY - barW * 0.55],
    [x2, midY - h],
    [x3, midY],
    [x2, midY + h],
    [x2, midY + barW * 0.55],
    [x1, midY + barW * 0.55],
  ];
  return { points, endX: x3, top: midY - h, bottom: midY + h };
}

function pointsToPath(points) {
  return (
    "M" +
    points.map((p) => p.map((n) => +n.toFixed(2)).join(",")).join("L") +
    "Z"
  );
}

// Wordmark arrow: sits after "OVA", vertically centered on cap height.
const capTop = data.wordmarkBBox.y1;
const capBottom = 0;
const wmMidY = (capTop + capBottom) / 2;
const arrow = chevron(data.fullWidth + 46, wmMidY, 46, 78, 26);
const arrowPath = pointsToPath(arrow.points);

const PAD = 18;
const wmX1 = data.wordmarkBBox.x1 - PAD;
const wmY1 = Math.min(data.wordmarkBBox.y1, arrow.top) - PAD;
const wmX2 = arrow.endX + PAD;
const wmY2 = Math.max(data.wordmarkBBox.y2, arrow.bottom) + PAD;
const wmVB = `${wmX1.toFixed(2)} ${wmY1.toFixed(2)} ${(wmX2 - wmX1).toFixed(2)} ${(wmY2 - wmY1).toFixed(2)}`;

function wordmarkSvg({ shenFill, ovaFill, arrowFill, name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wmVB}" role="img" aria-label="SHENOVA">
  <title>${name}</title>
  <path d="${data.shenPath}" fill="${shenFill}"/>
  <path d="${data.ovaPath}" fill="${ovaFill}"/>
  <path d="${arrowPath}" fill="${arrowFill}"/>
</svg>`;
}

write(
  "wordmark-dark-bg.svg",
  wordmarkSvg({
    shenFill: COLORS.offwhite,
    ovaFill: COLORS.blue,
    arrowFill: COLORS.orange,
    name: "SHENOVA — primary wordmark (dark background)",
  })
);
write(
  "wordmark-light-bg.svg",
  wordmarkSvg({
    shenFill: COLORS.navy,
    ovaFill: COLORS.blue,
    arrowFill: COLORS.orange,
    name: "SHENOVA — wordmark (light background)",
  })
);
write(
  "wordmark-mono-white.svg",
  wordmarkSvg({
    shenFill: COLORS.offwhite,
    ovaFill: COLORS.offwhite,
    arrowFill: COLORS.offwhite,
    name: "SHENOVA — monochrome wordmark",
  })
);

// --- S mark: same glyph outline as the wordmark's S, plus the same
// chevron accent (scaled down), tucked at the bottom-right and angled
// so it clearly reads as a distinct "launch" flick, not a stray dot.
const sBox = data.sBBox;
const sW = sBox.x2 - sBox.x1;
const sMidY = sBox.y2 - sW * 0.14; // near the S's bottom terminal
const sAccent = chevron(sBox.x2 - sW * 0.06, sMidY, sW * 0.26, sW * 0.46, sW * 0.15);
const sAccentPath = pointsToPath(sAccent.points);

const iconPad = sW * 0.16;
const iconX1 = sBox.x1 - iconPad;
const iconY1 = sBox.y1 - iconPad;
const iconX2 = Math.max(sBox.x2, sAccent.endX) + iconPad;
const iconY2 = Math.max(sBox.y2, sAccent.bottom) + iconPad;
const iconVB = `${iconX1.toFixed(2)} ${iconY1.toFixed(2)} ${(iconX2 - iconX1).toFixed(2)} ${(iconY2 - iconY1).toFixed(2)}`;

function iconSvg({ sFill, accentFill, name }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${iconVB}" role="img" aria-label="SHENOVA icon">
  <title>${name}</title>
  <path d="${data.sPath}" fill="${sFill}"/>
  <path d="${sAccentPath}" fill="${accentFill}"/>
</svg>`;
}

write(
  "icon.svg",
  iconSvg({
    sFill: COLORS.blue,
    accentFill: COLORS.orange,
    name: "SHENOVA S-mark",
  })
);
write(
  "icon-mono-white.svg",
  iconSvg({
    sFill: COLORS.offwhite,
    accentFill: COLORS.offwhite,
    name: "SHENOVA S-mark — monochrome",
  })
);

// --- Tile version: rounded-square badge for favicon / app icon / social
// avatar use, where a bare glyph on transparent ground reads too small.
const tileSize = 100;
const cornerRadius = tileSize * 0.24;
const contentScale = 0.56; // fraction of tile the glyph occupies
const glyphW = iconX2 - iconX1;
const glyphH = iconY2 - iconY1;
const scale = (tileSize * contentScale) / Math.max(glyphW, glyphH);
const tx = (tileSize - glyphW * scale) / 2 - iconX1 * scale;
const ty = (tileSize - glyphH * scale) / 2 - iconY1 * scale;

function tileSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tileSize} ${tileSize}" role="img" aria-label="SHENOVA">
  <title>SHENOVA icon tile</title>
  <rect width="${tileSize}" height="${tileSize}" rx="${cornerRadius.toFixed(2)}" fill="${COLORS.blue}"/>
  <g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${scale.toFixed(4)})">
    <path d="${data.sPath}" fill="${COLORS.offwhite}"/>
    <path d="${sAccentPath}" fill="${COLORS.orange}"/>
  </g>
</svg>`;
}

write("icon-tile.svg", tileSvg());

console.log("\nDone. Wordmark viewBox:", wmVB, "\nIcon viewBox:", iconVB);
