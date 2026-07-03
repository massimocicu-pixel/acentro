f = "build_deck2.js"
src = open(f, encoding="utf-8").read()

old_fn = '''  const cols = [6.62, 8.57, 10.52], rowY = [5.92, 6.34], cw = 1.88, ch = 0.4;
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
  }'''

new_fn = '''  const ncol = items.length > 6 ? 4 : 3;
  const gap = 0.08, x0 = 6.62, avail = 5.9, ch = 0.4;
  const cw = (avail - gap * (ncol - 1)) / ncol;
  const rowY = [5.92, 6.34];
  const nameFs = ncol === 4 ? 7.5 : 8.5;
  const monoFs = ncol === 4 ? 7 : 6.5;
  for (let k = 0; k < items.length && k < 8; k++) {
    const it = items[k];
    const col = k % ncol, row = Math.floor(k / ncol);
    const x = x0 + col * (cw + gap), y = rowY[row];
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: cw, h: ch, fill: { color: WHITE }, line: { color: LINE, width: 1 }, rectRadius: 0.05 });
    if (it.comp) {
      s.addImage({ data: await icon(it.comp, "#" + it.color, 256), x: x + 0.1, y: y + 0.08, w: 0.24, h: 0.24 });
    } else {
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.09, y: y + 0.06, w: 0.28, h: 0.28, fill: { color: it.color }, rectRadius: 0.04 });
      s.addText(it.mono, { x: x + 0.09, y: y + 0.06, w: 0.28, h: 0.28, fontFace: BODY_FONT, fontSize: monoFs, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
    }
    s.addText(it.name, { x: x + 0.4, y: y, w: cw - 0.46, h: ch, fontFace: BODY_FONT, fontSize: nameFs, bold: true, color: INK, valign: "middle", margin: 0 });
  }'''
assert old_fn in src, "logoWall loop not found"
src = src.replace(old_fn, new_fn, 1)

ctv_old = '''await logoWall(s, CORAL,
  [{ comp: Si.SiSamsung, color: "1428A0", name: "Samsung TV+" },
   { comp: Si.SiLg, color: "A50034", name: "LG Channels" },
   { comp: Si.SiRakuten, color: "BF0000", name: "Rakuten TV" },
   { comp: Si.SiDazn, color: "111111", name: "DAZN" },
   { comp: Si.SiYoutubetv, color: "FF0000", name: "YouTube TV" },
   { comp: Si.SiSky, color: "0072C9", name: "NOW · Sky" }],
  "+ Pluto TV · RaiPlay · Discovery+   ·   programmatic: DV360, The Trade Desk, Samsung Ads");'''
ctv_new = '''await logoWall(s, CORAL,
  [{ comp: Si.SiNetflix, color: "E50914", name: "Netflix" },
   { mono: "D+", color: "113CCF", name: "Disney+" },
   { mono: "PV", color: "1399FF", name: "Prime Video" },
   { comp: Si.SiSamsung, color: "1428A0", name: "Samsung TV+" },
   { comp: Si.SiDazn, color: "111111", name: "DAZN" },
   { comp: Si.SiYoutubetv, color: "FF0000", name: "YouTube TV" },
   { comp: Si.SiRakuten, color: "BF0000", name: "Rakuten TV" },
   { comp: Si.SiSky, color: "0072C9", name: "NOW · Sky" }],
  "+ LG Channels · Pluto TV · RaiPlay · Discovery+   ·   programmatic: DV360, The Trade Desk, Amazon DSP");'''
assert ctv_old in src, "CTV logoWall call not found"
src = src.replace(ctv_old, ctv_new, 1)

open(f, "w", encoding="utf-8").write(src)
print("CTV logo wall expanded to 8 (SVOD added)")
