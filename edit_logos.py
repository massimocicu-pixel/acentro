f = "build_deck2.js"
src = open(f, encoding="utf-8").read()

# 1) require Simple Icons
src = src.replace(
  'const Fa = require("react-icons/fa");',
  'const Fa = require("react-icons/fa");\nconst Si = require("react-icons/si");', 1)

# 2) append logoWall helper after invCard()
inv_fn = '''function invCard(s, x, y, w, h, accent, items) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: "EDF0F4" } });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.12, h, fill: { color: accent } });
  s.addText("INVENTORY · BOZZA", { x: x + 0.3, y: y + 0.16, w: w - 0.6, h: 0.3, fontFace: BODY_FONT, fontSize: 10, bold: true, color: accent, charSpacing: 1, margin: 0 });
  s.addText(items, { x: x + 0.3, y: y + 0.52, w: w - 0.55, h: h - 0.68, fontFace: BODY_FONT, fontSize: 10.5, color: INK, margin: 0, lineSpacing: 15 });
}'''

logo_fn = inv_fn + '''

async function logoWall(s, accent, items, moreText) {
  const bx = 6.4, by = 5.55, bw = 6.25, bh = 1.4;
  s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: "EDF0F4" } });
  s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: 0.12, h: bh, fill: { color: accent } });
  s.addText("INVENTORY · BOZZA", { x: bx + 0.3, y: by + 0.07, w: 4, h: 0.26, fontFace: BODY_FONT, fontSize: 9.5, bold: true, color: accent, charSpacing: 1, margin: 0 });
  const cols = [6.62, 8.57, 10.52], rowY = [5.92, 6.34], cw = 1.88, ch = 0.4;
  for (let k = 0; k < items.length && k < 6; k++) {
    const it = items[k];
    const x = cols[k % 3], y = rowY[Math.floor(k / 3)];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: cw, h: ch, fill: { color: WHITE }, line: { color: LINE, width: 1 }, rectRadius: 0.05 });
    if (it.comp) {
      s.addImage({ data: await icon(it.comp, "#" + it.color, 256), x: x + 0.14, y: y + 0.08, w: 0.26, h: 0.26 });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.12, y: y + 0.06, w: 0.3, h: 0.28, fill: { color: it.color }, rectRadius: 0.04 });
      s.addText(it.mono, { x: x + 0.12, y: y + 0.06, w: 0.3, h: 0.28, fontFace: BODY_FONT, fontSize: 6.5, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    }
    s.addText(it.name, { x: x + 0.52, y: y, w: cw - 0.58, h: ch, fontFace: BODY_FONT, fontSize: 8.5, bold: true, color: INK, valign: "middle", margin: 0 });
  }
  s.addText(moreText, { x: bx + 0.3, y: 6.77, w: bw - 0.5, h: 0.16, fontFace: BODY_FONT, fontSize: 7.5, italic: true, color: SLATE, margin: 0 });
}'''
assert inv_fn in src, "invCard block not found"
src = src.replace(inv_fn, logo_fn, 1)

# 3) CTV inventory -> logo wall
ctv_old = '''invCard(s, 6.4, 5.6, 6.25, 1.1, CORAL,
  "Samsung TV Plus · LG Channels · Rakuten TV · Pluto TV · DAZN · RaiPlay · Mediaset Infinity · Discovery+ · NOW · YouTube on TV  —  programmatic: DV360, The Trade Desk, Samsung Ads");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });'''
ctv_new = '''await logoWall(s, CORAL,
  [{ comp: Si.SiSamsung, color: "1428A0", name: "Samsung TV+" },
   { comp: Si.SiLg, color: "A50034", name: "LG Channels" },
   { comp: Si.SiRakuten, color: "BF0000", name: "Rakuten TV" },
   { comp: Si.SiDazn, color: "111111", name: "DAZN" },
   { comp: Si.SiYoutubetv, color: "FF0000", name: "YouTube TV" },
   { comp: Si.SiSky, color: "0072C9", name: "NOW · Sky" }],
  "+ Pluto TV · RaiPlay · Discovery+   ·   programmatic: DV360, The Trade Desk, Samsung Ads");
s.addText("Mockup e loghi esemplificativi · inventory da confermare in fase di planning.", { x: 0.7, y: 7.06, w: 11, h: 0.28, fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: SLATE2, margin: 0 });'''
assert ctv_old in src, "CTV inventory not found"
src = src.replace(ctv_old, ctv_new, 1)

# 4) Audio inventory -> logo wall
aud_old = '''invCard(s, 6.4, 5.6, 6.25, 1.1, TEAL,
  "Spotify Ad Studio · DAX (Global) · RTL 102.5 · RDS · Spreaker · network podcast · YouTube Music · Amazon Music");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });'''
aud_new = '''await logoWall(s, TEAL,
  [{ comp: Si.SiSpotify, color: "1DB954", name: "Spotify" },
   { comp: Si.SiYoutubemusic, color: "FF0000", name: "YouTube Music" },
   { comp: Si.SiSpreaker, color: "E8772E", name: "Spreaker" },
   { mono: "AM", color: "00A8E1", name: "Amazon Music" },
   { mono: "RTL", color: "E2001A", name: "RTL 102.5" },
   { mono: "RDS", color: "1D4E9E", name: "RDS" }],
  "+ DAX / Global · network podcast · Apple Podcasts");
s.addText("Mockup e loghi esemplificativi · inventory da confermare in fase di planning.", { x: 0.7, y: 7.06, w: 11, h: 0.28, fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: SLATE2, margin: 0 });'''
assert aud_old in src, "Audio inventory not found"
src = src.replace(aud_old, aud_new, 1)

open(f, "w", encoding="utf-8").write(src)
print("logo walls applied")
