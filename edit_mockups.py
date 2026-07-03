f = "build_deck2.js"
src = open(f, encoding="utf-8").read()
lines = src.split("\n")
i = next(k for k,l in enumerate(lines) if l.startswith("// 8b — PRODOTTO"))
j = next(k for k,l in enumerate(lines) if l.startswith("// 9 — STIME PERFORMANCE"))

block = r'''// 8b — PRODOTTO · CONNECTED TV
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Awareness · prodotto 01 / 03", CORAL);
title(s, "Connected TV (CTV / OTT)");
specCard(s, 0.7, 1.95, 5.45, 4.75, CORAL,
  "Lo spot video sul grande schermo: porta la notorietà della gamma — con focus elettrico — in ambienti TV premium, ma con targeting e misurazione digitali.",
  [["Formati", 'Video 15" / 20" / 30" non-skippable'],
   ["Ambiente", "Smart TV & OTT · full-screen · big screen"],
   ["Targeting", "Geo Sardegna · in-market auto · demo"],
   ["Misurazione", "Completed views, reach netta, frequenza"],
   ["CPM", "€25–€40"]]);
s.addShape(pres.shapes.RECTANGLE, { x: 6.4, y: 1.95, w: 6.25, h: 3.5, fill: { color: WHITE }, shadow: mkShadow() });
// TV screen 16:9
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.775, y: 2.2, w: 5.5, h: 3.05, fill: { color: "0A0E17" }, rectRadius: 0.06 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.835, y: 2.26, w: 5.38, h: 2.93, fill: { color: F_AW } });
s.addShape(pres.shapes.RECTANGLE, { x: 6.835, y: 4.1, w: 5.38, h: 1.09, fill: { color: INK, transparency: 28 } });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.95, y: 2.4, w: 0.95, h: 0.28, fill: { color: "000000", transparency: 30 }, rectRadius: 0.05 });
s.addText("Annuncio", { x: 6.95, y: 2.4, w: 0.95, h: 0.28, fontFace: BODY_FONT, fontSize: 8, color: WHITE, align: "center", valign: "middle", margin: 0 });
s.addText("0:20", { x: 11.35, y: 2.4, w: 0.78, h: 0.28, fontFace: BODY_FONT, fontSize: 9, color: WHITE, align: "right", valign: "middle", margin: 0 });
s.addText("ACENTRO", { x: 7.05, y: 4.25, w: 3.0, h: 0.4, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: WHITE, margin: 0 });
s.addText("La gamma 100% elettrica", { x: 7.05, y: 4.68, w: 3.3, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: "E4E9F0", margin: 0 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.22, y: 4.42, w: 1.88, h: 0.5, fill: { color: TEAL }, rectRadius: 0.06 });
s.addText("Scopri di più ›", { x: 10.22, y: 4.42, w: 1.88, h: 0.5, fontFace: BODY_FONT, fontSize: 11, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.835, y: 5.07, w: 5.38, h: 0.05, fill: { color: "FFFFFF", transparency: 55 } });
s.addShape(pres.shapes.RECTANGLE, { x: 6.835, y: 5.07, w: 2.15, h: 0.05, fill: { color: TEAL } });
invCard(s, 6.4, 5.6, 6.25, 1.1, CORAL,
  "Samsung TV Plus · LG Channels · Rakuten TV · Pluto TV · DAZN · RaiPlay · Mediaset Infinity · Discovery+ · NOW · YouTube on TV  —  programmatic: DV360, The Trade Desk, Samsung Ads");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });
pageNum(s, ++PGN);

// 8c — PRODOTTO · DIGITAL AUDIO
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Awareness · prodotto 02 / 03", TEAL);
title(s, "Digital Audio (streaming & podcast)");
specCard(s, 0.7, 1.95, 5.45, 4.75, TEAL,
  "Voce e suono nei momenti senza schermo — in auto, in cuffia, durante i podcast: frequenza e attenzione a basso costo per contatto.",
  [["Formati", 'Spot 15" / 30" non-skippable + companion'],
   ["Ambiente", "Streaming musicale & podcast · mobile/in-car"],
   ["Targeting", "Geo · momento d'ascolto · interessi"],
   ["Misurazione", "Ascolti completati (LTR), reach"],
   ["CPM", "€12–€22"]]);
s.addShape(pres.shapes.RECTANGLE, { x: 6.4, y: 1.95, w: 6.25, h: 3.5, fill: { color: WHITE }, shadow: mkShadow() });
// phone (now playing)
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.8, y: 2.0, w: 2.0, h: 3.4, fill: { color: "0A0E17" }, rectRadius: 0.16 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.5, y: 2.08, w: 0.6, h: 0.1, fill: { color: "000000" }, rectRadius: 0.05 });
s.addText("ANNUNCIO", { x: 6.9, y: 2.32, w: 1.8, h: 0.24, fontFace: BODY_FONT, fontSize: 8, bold: true, color: "AEB9C9", align: "center", charSpacing: 1, margin: 0 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.95, y: 2.62, w: 1.7, h: 1.5, fill: { color: F_AW } });
s.addImage({ data: await icon(Fa.FaMusic, "#FFFFFF", 256), x: 7.6, y: 3.27, w: 0.4, h: 0.4 });
s.addText("Acentro", { x: 6.9, y: 4.2, w: 1.8, h: 0.3, fontFace: BODY_FONT, fontSize: 12, bold: true, color: WHITE, align: "center", margin: 0 });
s.addText("Annuncio · Spotify", { x: 6.9, y: 4.48, w: 1.8, h: 0.25, fontFace: BODY_FONT, fontSize: 8, color: "AEB9C9", align: "center", margin: 0 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.95, y: 4.78, w: 1.7, h: 0.045, fill: { color: "33415C" } });
s.addShape(pres.shapes.RECTANGLE, { x: 6.95, y: 4.78, w: 0.55, h: 0.045, fill: { color: TEAL } });
s.addImage({ data: await icon(Fa.FaStepBackward, "#FFFFFF", 256), x: 7.12, y: 4.97, w: 0.26, h: 0.26 });
s.addShape(pres.shapes.OVAL, { x: 7.55, y: 4.86, w: 0.5, h: 0.5, fill: { color: WHITE } });
s.addImage({ data: await icon(Fa.FaPlay, "#0A0E17", 256), x: 7.68, y: 4.98, w: 0.26, h: 0.26 });
s.addImage({ data: await icon(Fa.FaStepForward, "#FFFFFF", 256), x: 8.22, y: 4.97, w: 0.26, h: 0.26 });
// companion banner
s.addText("Companion banner", { x: 9.2, y: 2.12, w: 3.3, h: 0.25, fontFace: BODY_FONT, fontSize: 9, color: SLATE, margin: 0 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.2, y: 2.4, w: 3.25, h: 2.5, fill: { color: WHITE }, line: { color: LINE, width: 1 }, rectRadius: 0.05 });
s.addShape(pres.shapes.RECTANGLE, { x: 9.31, y: 2.5, w: 3.03, h: 1.4, fill: { color: F_AW } });
s.addText("ACENTRO", { x: 9.31, y: 2.95, w: 3.03, h: 0.4, fontFace: HEAD_FONT, fontSize: 18, bold: true, color: WHITE, align: "center", margin: 0 });
s.addText("100% elettrica", { x: 9.31, y: 3.36, w: 3.03, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: "E4E9F0", align: "center", margin: 0 });
s.addText("La gamma elettrica, vicino a te.", { x: 9.45, y: 4.06, w: 2.8, h: 0.3, fontFace: BODY_FONT, fontSize: 10, color: INK, margin: 0 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.45, y: 4.42, w: 1.55, h: 0.36, fill: { color: TEAL }, rectRadius: 0.05 });
s.addText("Scopri di più", { x: 9.45, y: 4.42, w: 1.55, h: 0.36, fontFace: BODY_FONT, fontSize: 9, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
s.addText("Companion display · 300×250", { x: 9.2, y: 4.98, w: 3.25, h: 0.28, fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: SLATE2, margin: 0 });
invCard(s, 6.4, 5.6, 6.25, 1.1, TEAL,
  "Spotify Ad Studio · DAX (Global) · RTL 102.5 · RDS · Spreaker · network podcast · YouTube Music · Amazon Music");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });
pageNum(s, ++PGN);

// 8d — PRODOTTO · DEMAND GEN
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Awareness/Consideration · prodotto 03 / 03", GOLD);
title(s, "Google Demand Gen (YouTube & Discovery)");
specCard(s, 0.7, 1.95, 5.45, 4.75, GOLD,
  "Il ponte tra awareness e intento: formati video e visual nelle superfici più viste di Google, con audience lookalike e in-market che agganciano chi è pronto a considerare.",
  [["Formati", "Video in-feed / in-stream · Shorts · immagine"],
   ["Ambiente", "YouTube · Google Discover · Gmail"],
   ["Targeting", "Lookalike & in-market · custom intent"],
   ["Misurazione", "Views, CTR, sessioni engaged"],
   ["CPV / CPM", "€0,02–€0,06 CPV"]]);
s.addShape(pres.shapes.RECTANGLE, { x: 6.4, y: 1.95, w: 6.25, h: 3.5, fill: { color: WHITE }, shadow: mkShadow() });
// YouTube in-feed card
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.7, y: 2.05, w: 3.45, h: 3.3, fill: { color: WHITE }, line: { color: LINE, width: 1 }, rectRadius: 0.05 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y: 2.2, w: 3.15, h: 1.77, fill: { color: F_AW } });
s.addShape(pres.shapes.OVAL, { x: 8.2, y: 2.82, w: 0.55, h: 0.55, fill: { color: "FFFFFF", transparency: 12 } });
s.addImage({ data: await icon(Fa.FaPlay, "#FFFFFF", 256), x: 8.36, y: 2.96, w: 0.26, h: 0.26 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 9.38, y: 3.63, w: 0.52, h: 0.24, fill: { color: "000000", transparency: 25 }, rectRadius: 0.03 });
s.addText("0:15", { x: 9.38, y: 3.63, w: 0.52, h: 0.24, fontFace: BODY_FONT, fontSize: 7, color: WHITE, align: "center", valign: "middle", margin: 0 });
s.addShape(pres.shapes.OVAL, { x: 6.85, y: 4.12, w: 0.5, h: 0.5, fill: { color: CORAL } });
s.addText("A", { x: 6.85, y: 4.12, w: 0.5, h: 0.5, fontFace: HEAD_FONT, fontSize: 14, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
s.addText("Acentro — la gamma 100% elettrica ti aspetta", { x: 7.5, y: 4.08, w: 2.55, h: 0.55, fontFace: BODY_FONT, fontSize: 10, bold: true, color: INK, margin: 0, lineSpacing: 12 });
s.addText("Sponsorizzato · Acentro", { x: 7.5, y: 4.64, w: 2.5, h: 0.25, fontFace: BODY_FONT, fontSize: 8, color: SLATE2, margin: 0 });
s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y: 4.98, w: 3.15, h: 0.36, fill: { color: "EEF1F5" } });
s.addText("Scopri di più  ›", { x: 7.0, y: 4.98, w: 3.0, h: 0.36, fontFace: BODY_FONT, fontSize: 9.5, bold: true, color: "0E7E70", valign: "middle", margin: 0 });
// Shorts phone 9:16
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.45, y: 2.05, w: 1.9, h: 3.4, fill: { color: "0A0E17" }, rectRadius: 0.16 });
s.addShape(pres.shapes.RECTANGLE, { x: 10.55, y: 2.27, w: 1.7, h: 3.0, fill: { color: GOLD } });
s.addText("Shorts", { x: 10.62, y: 2.35, w: 1.2, h: 0.25, fontFace: BODY_FONT, fontSize: 10, bold: true, color: "0A0E17", margin: 0 });
s.addImage({ data: await icon(Fa.FaHeart, "#FFFFFF", 256), x: 11.83, y: 3.3, w: 0.3, h: 0.3 });
s.addImage({ data: await icon(Fa.FaCommentDots, "#FFFFFF", 256), x: 11.83, y: 3.78, w: 0.3, h: 0.3 });
s.addImage({ data: await icon(Fa.FaShare, "#FFFFFF", 256), x: 11.83, y: 4.26, w: 0.3, h: 0.3 });
s.addShape(pres.shapes.OVAL, { x: 11.81, y: 4.72, w: 0.34, h: 0.34, fill: { color: WHITE } });
s.addText("A", { x: 11.81, y: 4.72, w: 0.34, h: 0.34, fontFace: BODY_FONT, fontSize: 9, bold: true, color: "0A0E17", align: "center", valign: "middle", margin: 0 });
s.addText("@acentro", { x: 10.62, y: 4.5, w: 1.1, h: 0.25, fontFace: BODY_FONT, fontSize: 9, bold: true, color: "0A0E17", margin: 0 });
s.addText("La gamma elettrica →", { x: 10.62, y: 4.73, w: 1.15, h: 0.25, fontFace: BODY_FONT, fontSize: 8, color: "0A0E17", margin: 0 });
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.62, y: 5.0, w: 1.45, h: 0.25, fill: { color: "0A0E17" }, rectRadius: 0.04 });
s.addText("Scopri di più", { x: 10.62, y: 5.0, w: 1.45, h: 0.25, fontFace: BODY_FONT, fontSize: 8, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
invCard(s, 6.4, 5.6, 6.25, 1.1, GOLD,
  "YouTube In-feed · YouTube In-stream · YouTube Shorts · Google Discover · Gmail Promozioni · Watch Next");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });
pageNum(s, ++PGN);
'''

new_lines = lines[:i] + block.split("\n") + lines[j:]
open(f, "w", encoding="utf-8").write("\n".join(new_lines))
print("spliced; block lines:", len(block.split(chr(10))))
