const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const Fa = require("react-icons/fa");
const Si = require("react-icons/si");

const INK = "141B2E", INK2 = "1E2A42", PAPER = "F4F6F8", WHITE = "FFFFFF";
const SLATE = "5B6878", SLATE2 = "8A95A5", CORAL = "FF5A3C", TEAL = "1FB6A6", GOLD = "F3B229", LINE = "DDE3EA";
const F_AW = "5E79B8", F_CO = "9AA6C9", F_CV = "2BB8A6"; // funnel phase colors (3)
const HEAD_FONT = "Georgia", BODY_FONT = "Calibri";
const W = 13.333, H = 7.5;

let pres = new pptxgen();
pres.defineLayout({ name: "WIDE", width: W, height: H });
pres.layout = "WIDE";
pres.author = "Relive";
pres.title = "Piano Media Online Full-Funnel 2026/27 — Gruppo Acentro";

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color, size: String(size) }));
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}
const mkShadow = () => ({ type: "outer", color: "000000", blur: 7, offset: 3, angle: 135, opacity: 0.16 });
function pageNum(s, n) { s.addText(String(n).padStart(2, "0"), { x: W - 0.9, y: H - 0.5, w: 0.5, h: 0.3, fontFace: BODY_FONT, fontSize: 9, color: SLATE2, align: "right" }); }
function kicker(s, t, color = CORAL, x = 0.7, y = 0.55) { s.addText(t.toUpperCase(), { x, y, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color, charSpacing: 3, margin: 0 }); }
function title(s, t, y = 0.9, color = INK, x = 0.7, w = 11.9) { s.addText(t, { x, y, w, h: 0.9, fontFace: HEAD_FONT, fontSize: 29, bold: true, color, margin: 0, lineSpacing: 31 }); }

(async () => {
let s;
let PGN = 1;

function specCard(s, x, y, w, h, accent, role, rows) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.12, fill: { color: accent } });
  s.addText(role, { x: x + 0.3, y: y + 0.32, w: w - 0.55, h: 1.05, fontFace: BODY_FONT, fontSize: 12, color: SLATE, margin: 0, lineSpacing: 16 });
  let ry = y + 1.5;
  for (const [lab, val] of rows) {
    s.addText(lab, { x: x + 0.3, y: ry, w: 1.8, h: 0.55, fontFace: BODY_FONT, fontSize: 10.5, bold: true, color: INK, margin: 0, valign: "top" });
    s.addText(val, { x: x + 2.1, y: ry, w: w - 2.4, h: 0.6, fontFace: BODY_FONT, fontSize: 10.5, color: SLATE, margin: 0, valign: "top", lineSpacing: 13 });
    ry += 0.62;
  }
}
function invCard(s, x, y, w, h, accent, items) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: "EDF0F4" } });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.12, h, fill: { color: accent } });
  s.addText("INVENTORY · BOZZA", { x: x + 0.3, y: y + 0.16, w: w - 0.6, h: 0.3, fontFace: BODY_FONT, fontSize: 10, bold: true, color: accent, charSpacing: 1, margin: 0 });
  s.addText(items, { x: x + 0.3, y: y + 0.52, w: w - 0.55, h: h - 0.68, fontFace: BODY_FONT, fontSize: 10.5, color: INK, margin: 0, lineSpacing: 15 });
}

async function logoWall(s, accent, items, moreText) {
  const bx = 6.4, by = 5.55, bw = 6.25, bh = 1.4;
  s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: "EDF0F4" } });
  s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: 0.12, h: bh, fill: { color: accent } });
  s.addText("INVENTORY · BOZZA", { x: bx + 0.3, y: by + 0.07, w: 4, h: 0.26, fontFace: BODY_FONT, fontSize: 9.5, bold: true, color: accent, charSpacing: 1, margin: 0 });
  const ncol = items.length > 6 ? 4 : 3;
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
  }
  s.addText(moreText, { x: bx + 0.3, y: 6.77, w: bw - 0.5, h: 0.16, fontFace: BODY_FONT, fontSize: 7.5, italic: true, color: SLATE, margin: 0 });
}

// 1 — COVER
s = pres.addSlide();
s.background = { color: INK };
s.addShape(pres.shapes.OVAL, { x: 9.7, y: -2.3, w: 6.2, h: 6.2, fill: { color: INK2 } });
s.addShape(pres.shapes.OVAL, { x: 11.2, y: 3.6, w: 4.2, h: 4.2, fill: { color: CORAL, transparency: 78 } });
s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: H, fill: { color: CORAL } });
s.addText("GRUPPO ACENTRO", { x: 0.9, y: 1.45, w: 9, h: 0.4, fontFace: BODY_FONT, fontSize: 14, bold: true, color: TEAL, charSpacing: 4, margin: 0 });
s.addText("Piano Media Online\nFull-Funnel 2026/27", { x: 0.85, y: 1.95, w: 10.5, h: 2.1, fontFace: HEAD_FONT, fontSize: 44, bold: true, color: WHITE, lineSpacing: 48, margin: 0 });
s.addText("Generare e misurare la domanda — e costruire la base dati che l'offline non dà.", { x: 0.9, y: 4.05, w: 9.8, h: 0.6, fontFace: BODY_FONT, fontSize: 16, italic: true, color: "C7D0DE", margin: 0 });
const pills = [["€100K", "budget media · lug 2026–giu 2027"], ["FULL-FUNNEL", "lead nuovo + usato/km0"], ["DATA-DRIVEN", "tracciamento end-to-end"]];
let px = 0.9;
for (const [a, b] of pills) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: 5.1, w: 3.65, h: 1.05, fill: { color: INK2 }, line: { color: "33415C", width: 1 }, rectRadius: 0.1 });
  s.addText(a, { x: px + 0.05, y: 5.23, w: 3.55, h: 0.45, fontFace: HEAD_FONT, fontSize: 20, bold: true, color: CORAL, align: "center", margin: 0 });
  s.addText(b, { x: px + 0.05, y: 5.69, w: 3.55, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, color: "AEB9C9", align: "center", margin: 0 });
  px += 3.85;
}
s.addText("Preparato da Relive  ·  Contenuti & piano editoriale: Laycon  ·  Giugno 2026", { x: 0.9, y: 6.72, w: 11.5, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, color: SLATE2, margin: 0 });

// 2 — PUNTO DI PARTENZA
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Punto di partenza");
title(s, "Oggi il budget costruisce notorietà, ma non cattura né misura la domanda");
const startCards = [
  [Fa.FaTv, CORAL, "~100%", "del budget in media offline regionali (stampa, OOH, radio)"],
  [Fa.FaBullhorn, CORAL, "€25K/anno", "su Meta, ma con un solo obiettivo: awareness"],
  [Fa.FaProjectDiagram, SLATE, "5 domini", "scollegati: brand equity e dato frammentati"],
  [Fa.FaChartLine, SLATE, "0 dati", "proprietari riutilizzabili: l'offline non restituisce dato"],
];
let cx = 0.7;
for (const [Ic, col, big, desc] of startCards) {
  s.addShape(pres.shapes.RECTANGLE, { x: cx, y: 2.35, w: 2.95, h: 3.95, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: cx, y: 2.35, w: 2.95, h: 0.12, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#" + col, 256), x: cx + 0.28, y: 2.85, w: 0.62, h: 0.62 });
  s.addText(big, { x: cx + 0.28, y: 3.7, w: 2.4, h: 0.65, fontFace: HEAD_FONT, fontSize: 28, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: cx + 0.28, y: 4.5, w: 2.45, h: 1.4, fontFace: BODY_FONT, fontSize: 12.5, color: SLATE, margin: 0, lineSpacing: 16 });
  cx += 3.1;
}
pageNum(s, ++PGN);

// 3 — OBIETTIVI
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "La sfida & gli obiettivi");
title(s, "Da \"solo awareness\" a un sistema che genera lead, vendite e dati");
const objs = [
  [Fa.FaCarSide, CORAL, "Obiettivo 1 · Nuovo", "Lead test drive & preventivo", "Contatti qualificati per la rete vendita sulla gamma (Stellantis, MG, Leapmotor…).", "KPI: CPL · Lead → appuntamento"],
  [Fa.FaShoppingCart, TEAL, "Obiettivo 2 · Usato & Km0", "Richieste e vendite acentro-web", "Domanda a valle su inventario usato/km0/aziendale, dove c'è margine e disponibilità.", "KPI: CPL/ordine · ROAS"],
];
let ox = 0.7;
for (const [Ic, col, tag, h2, bodyt, kpi] of objs) {
  s.addShape(pres.shapes.RECTANGLE, { x: ox, y: 2.45, w: 5.9, h: 2.75, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: ox, y: 2.45, w: 0.14, h: 2.75, fill: { color: col } });
  s.addShape(pres.shapes.OVAL, { x: ox + 0.4, y: 2.78, w: 0.92, h: 0.92, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: ox + 0.61, y: 2.99, w: 0.5, h: 0.5 });
  s.addText(tag.toUpperCase(), { x: ox + 1.52, y: 2.85, w: 4.2, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color: col, charSpacing: 2, margin: 0 });
  s.addText(h2, { x: ox + 1.52, y: 3.12, w: 4.25, h: 0.5, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: ox + 0.42, y: 3.95, w: 5.2, h: 0.85, fontFace: BODY_FONT, fontSize: 12.5, color: SLATE, margin: 0, lineSpacing: 16 });
  s.addText(kpi, { x: ox + 0.42, y: 4.78, w: 5.25, h: 0.35, fontFace: BODY_FONT, fontSize: 11.5, bold: true, color: col, margin: 0 });
  ox += 6.15;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 5.5, w: 11.95, h: 1.2, fill: { color: "E2F4F1" }, line: { color: TEAL, width: 1 }, rectRadius: 0.08 });
s.addImage({ data: await icon(Fa.FaDatabase, "#1FB6A6", 256), x: 1.0, y: 5.85, w: 0.5, h: 0.5 });
s.addText([
  { text: "Obiettivo abilitante · Dato:  ", options: { bold: true, color: "0E7E70" } },
  { text: "costruire la base dati primaria (1st-party) e l'infrastruttura di misurazione che ottimizza sul valore reale — vendite e margine — non solo sul lead online.", options: { color: INK } },
], { x: 1.65, y: 5.62, w: 10.8, h: 1.0, fontFace: BODY_FONT, fontSize: 13, valign: "middle", margin: 0, lineSpacing: 17 });
pageNum(s, ++PGN);

// 4 — APPROCCIO / PRINCIPI
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Approccio strategico", TEAL);
title(s, "Quattro principi guida del piano");
const princ = [
  [Fa.FaFilter, "Awareness che genera dati", "L'alto funnel (CTV, Audio, video) non fa solo notorietà: costruisce il pool di pubblico e dati primari che alimenta misurazione e retargeting."],
  [Fa.FaDatabase, "Prima il dato, poi la spesa", "Il tracciamento end-to-end si attiva prima di scalare il budget: ogni euro è misurabile e attribuibile."],
  [Fa.FaSyncAlt, "Sempre-attivo + picchi", "Base always-on su intento e retargeting (12 mesi), con flight stagionali sui momenti caldi del mercato auto."],
  [Fa.FaBullseye, "Ottimizzare su vendite reali", "Import di lead e vendite dal CRM verso gli algoritmi: si ottimizza sul margine, non sul click."],
];
for (let i = 0; i < princ.length; i++) {
  const [Ic, h2, bodyt] = princ[i];
  const col = i % 2 === 0 ? 0.7 : 6.85;
  const row = i < 2 ? 2.05 : 4.5;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 5.78, h: 2.2, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.OVAL, { x: col + 0.35, y: row + 0.4, w: 0.95, h: 0.95, fill: { color: i % 2 === 0 ? CORAL : TEAL } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: col + 0.57, y: row + 0.62, w: 0.51, h: 0.51 });
  s.addText(`0${i + 1}`, { x: col + 4.85, y: row + 0.25, w: 0.8, h: 0.6, fontFace: HEAD_FONT, fontSize: 30, bold: true, color: LINE, align: "right", margin: 0 });
  s.addText(h2, { x: col + 1.5, y: row + 0.42, w: 3.4, h: 0.7, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: INK, margin: 0, valign: "middle", lineSpacing: 18 });
  s.addText(bodyt, { x: col + 0.4, y: row + 1.36, w: 5.2, h: 0.78, fontFace: BODY_FONT, fontSize: 11.5, color: SLATE, margin: 0, lineSpacing: 15 });
}
pageNum(s, ++PGN);

// 5 — FUNNEL & CANALI (dark, 3 tiers)
s = pres.addSlide(); s.background = { color: INK };
kicker(s, "Architettura del funnel", TEAL);
title(s, "Tre fasi, un ruolo e i suoi canali", 0.9, WHITE);
const tiers = [
  [F_AW, "AWARENESS", "Farsi scoprire e raccogliere dati", "CTV / OTT · Digital Audio · YouTube / Demand Gen", "€42K"],
  [F_CO, "CONSIDERATION", "Qualificare l'intenzione (ponte snello)", "Google Search non-brand · Google Demand Gen", "€14K"],
  [F_CV, "CONVERSION", "Generare lead e vendite + retargeting", "Performance Max · Meta Lead & Catalog · Search brand · Retargeting/RLSA", "€44K"],
];
let ty = 2.15;
const fullW = 9.4, minW = 6.0;
for (let i = 0; i < tiers.length; i++) {
  const [col, name, role, chans, amt] = tiers[i];
  const w = fullW - i * ((fullW - minW) / 2);
  const x = 0.7 + (fullW - w) / 2;
  s.addShape(pres.shapes.RECTANGLE, { x, y: ty, w, h: 1.2, fill: { color: col } });
  s.addText(name, { x: x + 0.3, y: ty + 0.16, w: w - 0.6, h: 0.45, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText(role, { x: x + 0.3, y: ty + 0.66, w: w - 0.6, h: 0.4, fontFace: BODY_FONT, fontSize: 12, italic: true, color: INK2, margin: 0 });
  s.addText(amt, { x: 10.55, y: ty + 0.14, w: 2.1, h: 0.5, fontFace: HEAD_FONT, fontSize: 24, bold: true, color: col, align: "left", margin: 0 });
  s.addText(chans, { x: 10.55, y: ty + 0.66, w: 2.6, h: 0.5, fontFace: BODY_FONT, fontSize: 8.5, color: "AEB9C9", margin: 0, lineSpacing: 10 });
  if (i < 2) s.addShape(pres.shapes.RECTANGLE, { x: 5.4, y: ty + 1.2, w: 0.02, h: 0.3, fill: { color: SLATE2 } });
  ty += 1.5;
}
s.addText("Awareness video-centrica e robusta (42%) come motore di reach e di raccolta dati; conversione sempre-attiva (44%) per raccogliere la domanda 12 mesi su 12.", { x: 0.7, y: 6.95, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 11.5, italic: true, color: "AEB9C9", margin: 0 });
pageNum(s, ++PGN);

// 6 — ALLOCAZIONE DOUGHNUT (3 phases)
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Allocazione budget");
title(s, "€100.000 distribuiti per fase del funnel");
s.addChart(pres.charts.DOUGHNUT, [{ name: "Budget", labels: ["Awareness", "Consideration", "Conversion"], values: [42, 14, 44] }], {
  x: 0.5, y: 2.0, w: 5.6, h: 4.4, holeSize: 58, chartColors: [F_AW, F_CO, F_CV], showLegend: false, showValue: false, showTitle: false, dataBorder: { pct: 0, color: PAPER },
});
s.addText("€100K", { x: 1.75, y: 3.75, w: 3.1, h: 0.6, fontFace: HEAD_FONT, fontSize: 30, bold: true, color: INK, align: "center", margin: 0 });
s.addText("media / 12 mesi", { x: 1.75, y: 4.35, w: 3.1, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: SLATE, align: "center", margin: 0 });
const legend = [
  [F_AW, "Awareness", "€42.000", "42%", "CTV/OTT, Digital Audio, YouTube/Demand Gen"],
  [F_CO, "Consideration", "€14.000", "14%", "Search non-brand, Demand Gen (ponte snello)"],
  [F_CV, "Conversion", "€44.000", "44%", "PMax, Meta Lead & Catalog, Search brand, Retargeting/RLSA"],
];
let ly = 2.35;
for (const [col, name, amt, pct, desc] of legend) {
  s.addShape(pres.shapes.RECTANGLE, { x: 6.55, y: ly, w: 6.1, h: 1.25, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.55, y: ly, w: 0.12, h: 1.25, fill: { color: col } });
  s.addText(name, { x: 6.85, y: ly + 0.16, w: 3.2, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: 6.85, y: ly + 0.62, w: 4.6, h: 0.55, fontFace: BODY_FONT, fontSize: 10.5, color: SLATE, margin: 0, lineSpacing: 13 });
  s.addText(amt, { x: 10.9, y: ly + 0.2, w: 1.65, h: 0.4, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: col, align: "right", margin: 0 });
  s.addText(pct, { x: 10.9, y: ly + 0.66, w: 1.65, h: 0.35, fontFace: BODY_FONT, fontSize: 11, bold: true, color: SLATE2, align: "right", margin: 0 });
  ly += 1.4;
}
pageNum(s, ++PGN);

// 7 — PERCHÉ 42% AWARENESS (strategic data slide)
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Razionale strategico", TEAL);
title(s, "Perché un'awareness al 42%: è il motore di raccolta dati");
s.addText("L'offline già copre la notorietà ma non restituisce dato. L'alto funnel digitale fa entrambe le cose: genera reach incrementale e costruisce il patrimonio informativo su cui gira tutto il resto del piano.", { x: 0.7, y: 1.85, w: 11.9, h: 0.7, fontFace: BODY_FONT, fontSize: 14, color: SLATE, margin: 0, lineSpacing: 19 });
const why = [
  [Fa.FaSatelliteDish, "Reach incrementale", "CTV/OTT e Audio estendono la copertura oltre TV e radio lineari, con targeting e frequenza controllati."],
  [Fa.FaUsers, "Pool 1st-party", "Ogni esposizione e visita alimenta un pubblico proprietario: base per retargeting, lookalike e modeling."],
  [Fa.FaRulerCombined, "Misurabile", "A differenza di TV/radio, ogni contatto è tracciato: completion rate, reach netta, contributo alle conversioni."],
  [Fa.FaSeedling, "Alimenta il basso funnel", "Più pubblico qualificato in cima = retargeting e conversione più efficienti e CPA in calo nel tempo."],
];
let wi = 0;
for (const [Ic, h2, bodyt] of why) {
  const col = 0.7 + (wi % 2) * 6.12;
  const row = wi < 2 ? 2.7 : 4.6;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 5.85, h: 1.7, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.OVAL, { x: col + 0.32, y: row + 0.45, w: 0.8, h: 0.8, fill: { color: TEAL } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: col + 0.5, y: row + 0.63, w: 0.44, h: 0.44 });
  s.addText(h2, { x: col + 1.3, y: row + 0.3, w: 4.4, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: col + 1.3, y: row + 0.74, w: 4.4, h: 0.85, fontFace: BODY_FONT, fontSize: 11.5, color: SLATE, margin: 0, lineSpacing: 15 });
  wi++;
}
pageNum(s, ++PGN);

// 8 — DETTAGLIO CANALI (table)
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Dettaglio canali");
title(s, "Allocazione per canale, fase e KPI di riferimento");
const hdr = (t) => ({ text: t, options: { fill: { color: INK }, color: WHITE, bold: true, fontSize: 11.5, align: "left", valign: "middle", fontFace: BODY_FONT } });
const rows = [
  ["Connected TV (CTV / OTT)", "Awareness", "€27.570", "Completed views, reach incrementale"],
  ["Digital Audio (streaming / podcast)", "Awareness", "€6.570", "Ascolti completati, reach"],
  ["YouTube / Google Demand Gen — video", "Awareness", "€7.860", "Views, VTR, copertura"],
  ["Google Search non-brand (modelli, km0, usato, NLT)", "Consideration", "€9.090", "CTR, sessioni qualif., CPC"],
  ["Google Demand Gen (discovery)", "Consideration", "€4.910", "Click, sessioni engaged"],
  ["Google Performance Max (usato/km0 → acentro-web)", "Conversion", "€13.000", "Lead/ordini, ROAS, CPA"],
  ["Meta Advantage+ Lead (test drive nuovo)", "Conversion", "€11.000", "Lead, CPL"],
  ["Google Search brand + alta intenzione", "Conversion", "€7.000", "Lead, CPA, quota impression"],
  ["Meta Advantage+ Catalog/DPA (retargeting usato)", "Conversion", "€7.000", "Lead catalogo, CPA"],
  ["Retargeting cross-funnel + RLSA", "Conversion", "€6.000", "Return rate, conv. assistite, ROAS"],
];
const phaseColor = { "Awareness": F_AW, "Consideration": "7184BC", "Conversion": F_CV };
const bodyRows = rows.map((r, i) => {
  const bg = i % 2 === 0 ? WHITE : "ECEFF3";
  return [
    { text: r[0], options: { fill: { color: bg }, color: INK, fontSize: 10.5, fontFace: BODY_FONT, valign: "middle" } },
    { text: r[1], options: { fill: { color: bg }, color: phaseColor[r[1]], bold: true, fontSize: 10, fontFace: BODY_FONT, valign: "middle" } },
    { text: r[2], options: { fill: { color: bg }, color: INK, bold: true, fontSize: 11, fontFace: BODY_FONT, align: "right", valign: "middle" } },
    { text: r[3], options: { fill: { color: bg }, color: SLATE, fontSize: 9.5, fontFace: BODY_FONT, valign: "middle" } },
  ];
});
const totalRow = [
  { text: "TOTALE MEDIA · LUG 2026 – GIU 2027", options: { fill: { color: INK2 }, color: WHITE, bold: true, fontSize: 11, fontFace: BODY_FONT, valign: "middle" } },
  { text: "", options: { fill: { color: INK2 } } },
  { text: "€100.000", options: { fill: { color: INK2 }, color: GOLD, bold: true, fontSize: 12, fontFace: BODY_FONT, align: "right", valign: "middle" } },
  { text: "Awareness 42% · Consid. 14% · Conv. 44%", options: { fill: { color: INK2 }, color: WHITE, fontSize: 9.5, fontFace: BODY_FONT, valign: "middle" } },
];
s.addTable([[hdr("Canale"), hdr("Fase"), hdr("Budget"), hdr("KPI principali")], ...bodyRows, totalRow], {
  x: 0.7, y: 1.85, w: 11.95, colW: [5.35, 1.95, 1.55, 3.1], rowH: 0.37, border: { type: "solid", pt: 0.5, color: LINE }, valign: "middle",
});
s.addText("Riserva di flessibilità ~10%: il budget si ribilancia ogni trimestre verso i canali con CPA migliore.", { x: 0.7, y: 7.05, w: 11.9, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, italic: true, color: SLATE, margin: 0 });
pageNum(s, ++PGN);

// 8b — PRODOTTO · CONNECTED TV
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
await logoWall(s, CORAL,
  [{ comp: Si.SiNetflix, color: "E50914", name: "Netflix" },
   { mono: "D+", color: "113CCF", name: "Disney+" },
   { mono: "PV", color: "1399FF", name: "Prime Video" },
   { comp: Si.SiSamsung, color: "1428A0", name: "Samsung TV+" },
   { comp: Si.SiDazn, color: "111111", name: "DAZN" },
   { comp: Si.SiYoutubetv, color: "FF0000", name: "YouTube TV" },
   { comp: Si.SiRakuten, color: "BF0000", name: "Rakuten TV" },
   { comp: Si.SiSky, color: "0072C9", name: "NOW · Sky" }],
  "+ LG Channels · Pluto TV · RaiPlay · Discovery+   ·   programmatic: DV360, The Trade Desk, Amazon DSP");
s.addText("Mockup e loghi esemplificativi · inventory da confermare in fase di planning.", { x: 0.7, y: 7.06, w: 11, h: 0.28, fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: SLATE2, margin: 0 });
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
await logoWall(s, TEAL,
  [{ comp: Si.SiSpotify, color: "1DB954", name: "Spotify" },
   { comp: Si.SiYoutubemusic, color: "FF0000", name: "YouTube Music" },
   { comp: Si.SiSpreaker, color: "E8772E", name: "Spreaker" },
   { mono: "AM", color: "00A8E1", name: "Amazon Music" },
   { mono: "RTL", color: "E2001A", name: "RTL 102.5" },
   { mono: "RDS", color: "1D4E9E", name: "RDS" }],
  "+ DAX / Global · network podcast · Apple Podcasts");
s.addText("Mockup e loghi esemplificativi · inventory da confermare in fase di planning.", { x: 0.7, y: 7.06, w: 11, h: 0.28, fontFace: BODY_FONT, fontSize: 8.5, italic: true, color: SLATE2, margin: 0 });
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
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 10.62, y: 5.0, w: 1.05, h: 0.25, fill: { color: "0A0E17" }, rectRadius: 0.04 });
s.addText("Scopri ›", { x: 10.62, y: 5.0, w: 1.05, h: 0.25, fontFace: BODY_FONT, fontSize: 8, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
invCard(s, 6.4, 5.6, 6.25, 1.1, GOLD,
  "YouTube In-feed · YouTube In-stream · YouTube Shorts · Google Discover · Gmail Promozioni · Watch Next");
s.addText("Mockup e inventory esemplificativi, da confermare in fase di planning.", { x: 0.7, y: 6.85, w: 11, h: 0.3, fontFace: BODY_FONT, fontSize: 9, italic: true, color: SLATE2, margin: 0 });
pageNum(s, ++PGN);

// 9 — STIME PERFORMANCE
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Stime di performance", TEAL);
title(s, "Cosa aspettarsi nei 12 mesi (range direzionali)");
const perf = [
  [Fa.FaEye, "8–12 mln", "Impression totali (tutti i canali)"],
  [Fa.FaFilm, "2–3 mln", "Reach video/audio premium (CTV·Audio·YT)"],
  [Fa.FaMousePointer, "50–80K", "Sessioni qualificate ai siti"],
  [Fa.FaCarSide, "750–1.250", "Lead nuovo (test drive / preventivo)"],
  [Fa.FaShoppingCart, "1.000–2.000", "Lead & ordini usato / km0"],
  [Fa.FaUsers, "Pool 1st-party", "Pubblico in-market profilato per retargeting & modeling"],
];
let i = 0;
for (const [Ic, big, desc] of perf) {
  const col = 0.7 + (i % 3) * 4.08;
  const row = i < 3 ? 2.0 : 4.25;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 3.85, h: 1.95, fill: { color: WHITE }, shadow: mkShadow() });
  s.addImage({ data: await icon(Ic, "#" + (i < 3 ? CORAL : TEAL), 256), x: col + 0.3, y: row + 0.28, w: 0.5, h: 0.5 });
  s.addText(big, { x: col + 0.28, y: row + 0.82, w: 3.4, h: 0.55, fontFace: HEAD_FONT, fontSize: 22, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: col + 0.3, y: row + 1.34, w: 3.4, h: 0.55, fontFace: BODY_FONT, fontSize: 11, color: SLATE, margin: 0, lineSpacing: 14 });
  i++;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 6.35, w: 11.95, h: 0.72, fill: { color: "FFF6E6" }, line: { color: GOLD, width: 1 }, rectRadius: 0.06 });
s.addText([
  { text: "Nota: ", options: { bold: true, color: "9A6B00" } },
  { text: "range direzionali da benchmark di settore. CPL medio ponderato atteso €30–45 (anno 1) → €20–30 a regime; ROAS usato/km0 misurato via import vendite dal CRM. Da ricalibrare con gli storici del cliente.", options: { color: "5C4A1F" } },
], { x: 0.95, y: 6.45, w: 11.5, h: 0.52, fontFace: BODY_FONT, fontSize: 10.5, valign: "middle", margin: 0, lineSpacing: 13 });
pageNum(s, ++PGN);

// 10 — CALENDARIO FISCALE
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Phasing · anno fiscale lug 2026 – giu 2027");
title(s, "Base sempre-attiva, pressione sui picchi del mercato auto");
s.addChart(pres.charts.BAR, [{
  name: "Spesa mensile (€)",
  labels: ["Lug", "Ago", "Set", "Ott", "Nov", "Dic", "Gen", "Feb", "Mar", "Apr", "Mag", "Giu"],
  values: [6900, 5200, 9800, 8150, 10350, 7850, 9300, 6500, 9300, 8550, 9200, 8900],
}], {
  x: 0.6, y: 1.9, w: 12.1, h: 3.5, barDir: "col", chartColors: [F_CV], chartArea: { fill: { color: PAPER } },
  catAxisLabelColor: SLATE, valAxisLabelColor: SLATE2, catAxisLabelFontFace: BODY_FONT, valAxisLabelFontFace: BODY_FONT,
  catAxisLabelFontSize: 11, valAxisLabelFontSize: 9, valGridLine: { color: LINE, size: 0.5 }, catGridLine: { style: "none" },
  showValue: false, showLegend: false, valAxisMaxVal: 11000, valAxisMinVal: 0,
});
const flights = [
  [CORAL, "Picchi", "Settembre, Novembre, Gennaio, Marzo, Maggio-Giugno — rientro, fine anno, saldi e incentivi"],
  [TEAL, "Base always-on", "Search brand, retargeting e Performance Max attivi 12 mesi su 12"],
  [GOLD, "Agosto", "Pressione ridotta ma attiva: leva turismo/Sardegna su usato e noleggio"],
];
let fy = 5.65;
for (const [col, h2, desc] of flights) {
  s.addShape(pres.shapes.OVAL, { x: 0.75, y: fy + 0.05, w: 0.2, h: 0.2, fill: { color: col } });
  s.addText([{ text: h2 + ":  ", options: { bold: true, color: INK } }, { text: desc, options: { color: SLATE } }], { x: 1.1, y: fy - 0.04, w: 11.5, h: 0.4, fontFace: BODY_FONT, fontSize: 12.5, margin: 0 });
  fy += 0.46;
}
pageNum(s, ++PGN);

// ====================== SEZIONE TRACCIAMENTI ======================
// 11 — DIVIDER TRACKING
s = pres.addSlide(); s.background = { color: INK };
s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: H, fill: { color: TEAL } });
s.addShape(pres.shapes.OVAL, { x: 10.2, y: -2.0, w: 5.6, h: 5.6, fill: { color: INK2 } });
s.addText("PARTE 2", { x: 0.9, y: 2.4, w: 6, h: 0.4, fontFace: BODY_FONT, fontSize: 13, bold: true, color: TEAL, charSpacing: 4, margin: 0 });
s.addText("Il layer del dato", { x: 0.85, y: 2.85, w: 11, h: 1.0, fontFace: HEAD_FONT, fontSize: 40, bold: true, color: WHITE, margin: 0 });
s.addText("L'infrastruttura di tracciamento che rende ogni euro misurabile, attribuibile e ottimizzabile — e che trasforma il media in dato proprietario.", { x: 0.9, y: 4.0, w: 9.5, h: 0.8, fontFace: BODY_FONT, fontSize: 15, italic: true, color: "C7D0DE", margin: 0, lineSpacing: 20 });
pageNum(s, ++PGN);

// 12 — IL PROBLEMA
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Il layer del dato · perché", TEAL);
title(s, "Senza tracciamento, ogni euro è speso alla cieca");
const probs = [
  [Fa.FaUnlink, "Dato frammentato", "5 domini senza tracciamento cross-dominio: il percorso utente si spezza."],
  [Fa.FaEyeSlash, "Segnale degradato", "iOS/ITP e cookie banner erodono i dati: gli algoritmi ottimizzano su segnale parziale."],
  [Fa.FaPhoneSlash, "Lead invisibili", "Telefonate e contatti in concessionaria non tracciati: il vero valore non torna."],
  [Fa.FaQuestionCircle, "Nessuna attribuzione", "Impossibile sapere quale canale genera vendite: budget allocato per intuizione."],
];
let i2 = 0;
for (const [Ic, h2, bodyt] of probs) {
  const col = 0.7 + (i2 % 2) * 6.12;
  const row = i2 < 2 ? 2.15 : 4.0;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 5.85, h: 1.65, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 0.12, h: 1.65, fill: { color: CORAL } });
  s.addImage({ data: await icon(Ic, "#FF5A3C", 256), x: col + 0.4, y: row + 0.42, w: 0.6, h: 0.6 });
  s.addText(h2, { x: col + 1.3, y: row + 0.3, w: 4.4, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: col + 1.3, y: row + 0.72, w: 4.45, h: 0.8, fontFace: BODY_FONT, fontSize: 11.5, color: SLATE, margin: 0, lineSpacing: 15 });
  i2++;
}
s.addText("Il media costruisce pubblico e domanda; senza il layer di dato quel valore evapora invece di accumularsi.", { x: 0.7, y: 5.95, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 12, italic: true, color: SLATE, margin: 0 });
pageNum(s, ++PGN);

// 13 — ARCHITETTURA END-TO-END (flow)
s = pres.addSlide(); s.background = { color: INK };
kicker(s, "Il layer del dato · architettura", TEAL);
title(s, "Tracciamento end-to-end, server-side e first-party", 0.9, WHITE);
const stages = [
  [Fa.FaGlobe, "Fonti", "5 siti · form · configuratore · telefonate · WhatsApp"],
  [Fa.FaCookieBite, "Raccolta", "GTM web + Consent Mode v2 (Iubenda)"],
  [Fa.FaServer, "Server-side", "Server-side GTM · cookie 1st-party, dato durevole"],
  [Fa.FaShareNodes || Fa.FaShareAlt, "Destinazioni", "GA4 · Google Ads (Enhanced) · Meta CAPI · Looker"],
  [Fa.FaDatabase, "CRM / DMS", "Lead + vendite · offline conversion import"],
];
const sw = 2.36, gap = 0.12; let sx = 0.55; const sy = 2.35, sh = 2.5;
for (let k = 0; k < stages.length; k++) {
  const [Ic, h2, bodyt] = stages[k];
  s.addShape(pres.shapes.RECTANGLE, { x: sx, y: sy, w: sw, h: sh, fill: { color: INK2 }, line: { color: "33415C", width: 1 } });
  s.addShape(pres.shapes.RECTANGLE, { x: sx, y: sy, w: sw, h: 0.1, fill: { color: TEAL } });
  s.addShape(pres.shapes.OVAL, { x: sx + sw / 2 - 0.45, y: sy + 0.35, w: 0.9, h: 0.9, fill: { color: TEAL } });
  s.addImage({ data: await icon(Ic, "#0E2230", 256), x: sx + sw / 2 - 0.26, y: sy + 0.54, w: 0.52, h: 0.52 });
  s.addText(`${k + 1}. ${h2}`, { x: sx + 0.15, y: sy + 1.4, w: sw - 0.3, h: 0.4, fontFace: HEAD_FONT, fontSize: 14, bold: true, color: WHITE, align: "center", margin: 0 });
  s.addText(bodyt, { x: sx + 0.15, y: sy + 1.82, w: sw - 0.3, h: 0.62, fontFace: BODY_FONT, fontSize: 9, color: "AEB9C9", align: "center", margin: 0, lineSpacing: 11 });
  if (k < stages.length - 1) s.addText("›", { x: sx + sw - 0.02, y: sy + 0.85, w: 0.16, h: 0.5, fontFace: BODY_FONT, fontSize: 22, bold: true, color: TEAL, align: "center", valign: "middle", margin: 0 });
  sx += sw + gap;
}
// return loop arrow
s.addShape(pres.shapes.RECTANGLE, { x: 1.7, y: 5.35, w: 10.05, h: 0.02, fill: { color: CORAL } });
s.addShape(pres.shapes.RECTANGLE, { x: 1.7, y: 5.0, w: 0.02, h: 0.37, fill: { color: CORAL } });
s.addShape(pres.shapes.RECTANGLE, { x: 11.73, y: 5.0, w: 0.02, h: 0.37, fill: { color: CORAL } });
s.addText("‹  Offline conversion import: lead e vendite reali rientrano negli algoritmi per ottimizzare sul margine", { x: 1.7, y: 5.45, w: 10.1, h: 0.4, fontFace: BODY_FONT, fontSize: 11, italic: true, bold: true, color: CORAL, align: "center", margin: 0 });
s.addText("Pre-requisito abilitante: tassonomia UTM unica e tracciamento cross-dominio sui 5 siti.", { x: 0.7, y: 6.55, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 11, italic: true, color: "AEB9C9", align: "center", margin: 0 });
pageNum(s, ++PGN);

// 14 — EVENTI & CONVERSIONI MAPPATE
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Il layer del dato · misurazione", TEAL);
title(s, "Eventi & conversioni mappate lungo il funnel");
const cols = [
  [CORAL, "Conversioni macro (primarie)", [
    "Lead form nuovo (test drive / preventivo)",
    "Richiesta usato/km0 — acentro-web",
    "Click-to-call (telefonata tracciata)",
    "Contatto WhatsApp",
    "Invio configuratore / quotazione",
  ]],
  [F_AW, "Segnali micro (intermedi)", [
    "Configuratore avviato",
    "Vista scheda veicolo (VDP)",
    "Filtro / ricerca inventario usato",
    "Video view 50% / 75%",
    "Download listino / brochure",
  ]],
  [F_CV, "Conversioni offline (CRM/DMS)", [
    "Lead qualificato dalla rete",
    "Appuntamento fissato",
    "Vendita conclusa (nuovo / usato)",
    "Valore / margine dell'ordine",
    "Re-import verso Google & Meta",
  ]],
];
let ex = 0.7;
for (const [col, h2, items] of cols) {
  s.addShape(pres.shapes.RECTANGLE, { x: ex, y: 2.0, w: 3.92, h: 4.55, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: ex, y: 2.0, w: 3.92, h: 0.72, fill: { color: col } });
  s.addText(h2, { x: ex + 0.25, y: 2.0, w: 3.45, h: 0.72, fontFace: HEAD_FONT, fontSize: 13.5, bold: true, color: col === F_AW ? INK : WHITE, valign: "middle", margin: 0, lineSpacing: 15 });
  let iy = 2.95;
  for (const it of items) {
    s.addShape(pres.shapes.OVAL, { x: ex + 0.28, y: iy + 0.05, w: 0.13, h: 0.13, fill: { color: col } });
    s.addText(it, { x: ex + 0.55, y: iy - 0.05, w: 3.2, h: 0.5, fontFace: BODY_FONT, fontSize: 11, color: INK, margin: 0, lineSpacing: 13.5, valign: "top" });
    iy += 0.68;
  }
  ex += 4.06;
}
pageNum(s, ++PGN);

// 15 — DASHBOARD, ATTRIBUZIONE & LOOP
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Il layer del dato · ottimizzazione", TEAL);
title(s, "Dal dato grezzo alla decisione");
const meas = [
  [Fa.FaSitemap, "Tassonomia UTM", "Naming convention governata su tutto il media: ogni euro classificato e confrontabile."],
  [Fa.FaRandom, "Attribuzione data-driven", "Modello data-driven in GA4/Google Ads: credito reale ai canali che generano valore."],
  [Fa.FaThLarge, "Dashboard unificata", "Looker Studio che unisce GA4, Google Ads, Meta e CRM: KPI in un'unica vista."],
  [Fa.FaFlask, "Test & CRO trimestrale", "Sprint di ottimizzazione: creatività, audience, landing page e ribilanciamento budget."],
];
let my = 1.95, mi = 0;
for (const [Ic, h2, bodyt] of meas) {
  s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: my, w: 7.1, h: 1.12, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.OVAL, { x: 1.0, y: my + 0.26, w: 0.6, h: 0.6, fill: { color: mi < 2 ? CORAL : TEAL } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: 1.14, y: my + 0.4, w: 0.32, h: 0.32 });
  s.addText(h2, { x: 1.8, y: my + 0.18, w: 5.8, h: 0.35, fontFace: HEAD_FONT, fontSize: 14.5, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: 1.8, y: my + 0.55, w: 5.85, h: 0.5, fontFace: BODY_FONT, fontSize: 11, color: SLATE, margin: 0, lineSpacing: 13.5 });
  my += 1.22; mi++;
}
s.addShape(pres.shapes.RECTANGLE, { x: 8.05, y: 1.95, w: 4.6, h: 4.58, fill: { color: INK } });
s.addText("IL LOOP DI OTTIMIZZAZIONE", { x: 8.35, y: 2.2, w: 4.0, h: 0.3, fontFace: BODY_FONT, fontSize: 10.5, bold: true, color: TEAL, charSpacing: 2, margin: 0 });
const loop = ["Spesa media", "Conversioni tracciate", "Import vendite dal CRM", "Algoritmo ottimizza sul margine", "CPA ↓ / ROAS ↑"];
let lpy = 2.7;
loop.forEach((t, k) => {
  s.addShape(pres.shapes.OVAL, { x: 8.4, y: lpy, w: 0.34, h: 0.34, fill: { color: k === loop.length - 1 ? CORAL : TEAL } });
  s.addText(String(k + 1), { x: 8.4, y: lpy, w: 0.34, h: 0.34, fontFace: BODY_FONT, fontSize: 11, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
  s.addText(t, { x: 8.9, y: lpy - 0.04, w: 3.6, h: 0.42, fontFace: BODY_FONT, fontSize: 12, color: WHITE, valign: "middle", margin: 0, bold: k === loop.length - 1 });
  if (k < loop.length - 1) s.addShape(pres.shapes.RECTANGLE, { x: 8.56, y: lpy + 0.34, w: 0.02, h: 0.36, fill: { color: "33415C" } });
  lpy += 0.7;
});
pageNum(s, ++PGN);

// 16 — ROADMAP / FASE 0 TRACKING
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "Roadmap di attivazione");
title(s, "Il dato precede la spesa: si parte dal tracciamento");
// Fase 0 detailed panel
s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 2.0, w: 5.5, h: 4.55, fill: { color: INK } });
s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 2.0, w: 5.5, h: 0.12, fill: { color: CORAL } });
s.addText("FASE 0 · SETUP TRACCIAMENTO", { x: 0.95, y: 2.25, w: 5.0, h: 0.35, fontFace: BODY_FONT, fontSize: 12, bold: true, color: CORAL, charSpacing: 1, margin: 0 });
s.addText("4–6 settimane · prima di scalare la spesa", { x: 0.95, y: 2.6, w: 5.0, h: 0.3, fontFace: BODY_FONT, fontSize: 11, italic: true, color: "AEB9C9", margin: 0 });
const fase0 = [
  "Audit tecnico: tag esistenti, domini, consenso",
  "GTM + Server-side GTM (dominio 1st-party)",
  "GA4 cross-dominio + eventi/conversioni mappati",
  "Consent Mode v2 (Iubenda) + modellazione",
  "Meta CAPI + Google Enhanced Conversions",
  "Call tracking dinamico (DNI)",
  "Connessione CRM/DMS + offline import",
  "Tassonomia UTM + dashboard Looker · QA",
];
let f0y = 3.05;
for (const it of fase0) {
  s.addImage({ data: await icon(Fa.FaCheckCircle, "#1FB6A6", 256), x: 0.97, y: f0y + 0.02, w: 0.22, h: 0.22 });
  s.addText(it, { x: 1.3, y: f0y - 0.04, w: 4.8, h: 0.35, fontFace: BODY_FONT, fontSize: 11, color: "E4E9F0", margin: 0, valign: "middle" });
  f0y += 0.42;
}
// subsequent phases
const phases = [
  [F_CO, "FASE 1 · Lancio always-on", "Mese 2–3", "Search brand, PMax usato, Meta Lead & retargeting. Prime conversioni a sistema."],
  [F_CV, "FASE 2 · Scale & full-funnel", "Mese 4–8", "Apertura awareness (CTV/Audio/video) e consideration; import vendite attivo."],
  [GOLD, "FASE 3 · Ottimizzazione continua", "Mese 9–12", "CRO trimestrale, ribilanciamento budget, test creatività/audience, reportistica."],
];
let phy = 2.0;
for (const [col, h2, when, bodyt] of phases) {
  s.addShape(pres.shapes.RECTANGLE, { x: 6.45, y: phy, w: 6.2, h: 1.42, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.45, y: phy, w: 0.12, h: 1.42, fill: { color: col } });
  s.addText(h2, { x: 6.75, y: phy + 0.15, w: 4.4, h: 0.4, fontFace: HEAD_FONT, fontSize: 14.5, bold: true, color: INK, margin: 0 });
  s.addText(when, { x: 11.0, y: phy + 0.17, w: 1.5, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, bold: true, color: col, align: "right", margin: 0 });
  s.addText(bodyt, { x: 6.75, y: phy + 0.6, w: 5.7, h: 0.75, fontFace: BODY_FONT, fontSize: 11, color: SLATE, margin: 0, lineSpacing: 14.5 });
  phy += 1.56;
}
pageNum(s, ++PGN);

// 17 — ONE-PAGER FASE 0 (scope operativo tracciamento)
s = pres.addSlide(); s.background = { color: PAPER };
kicker(s, "One-pager tecnico · scope operativo", TEAL);
title(s, "Fase 0 · Setup del tracciamento");
s.addText("4–6 settimane prima di scalare la spesa — cosa implementiamo, chi fa cosa, in che tempi. Go-live tracciamento a chiusura della Fase 0.", { x: 0.7, y: 1.78, w: 11.9, h: 0.5, fontFace: BODY_FONT, fontSize: 12.5, color: SLATE, margin: 0, lineSpacing: 16 });
const opCards = [
  [CORAL, Fa.FaLayerGroup, "Stack tecnico", "GTM + Server-side GTM · GA4 cross-dominio · Meta CAPI · Google Enhanced Conversions · Consent Mode v2 (Iubenda) · Call tracking dinamico (DNI) · Connettore CRM/DMS · Looker Studio"],
  [TEAL, Fa.FaBullseye, "Eventi & conversioni", "Macro: lead form, click-to-call, WhatsApp, configuratore. Micro: VDP, filtri usato, video view. Offline: lead qualificato, appuntamento, vendita + margine."],
  [F_AW, Fa.FaTags, "Tassonomia UTM", "Naming unico cross-dominio su source / medium / campaign / content. Es: google · cpc · usato-km0_fy2627 · pmax-feed"],
  [GOLD, Fa.FaUsersCog, "Owner & dipendenze", "Relive: tag, GA4, CAPI, dashboard. Sviluppo siti Acentro: accessi domini, dataLayer, form. Cliente: accessi Ads/Meta/CRM, export vendite, feed."],
];
for (let k = 0; k < opCards.length; k++) {
  const [col, Ic, h2, bodyt] = opCards[k];
  const x = k % 2 === 0 ? 0.7 : 6.83;
  const y = k < 2 ? 2.45 : 4.3;
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 5.8, h: 1.72, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.12, h: 1.72, fill: { color: col } });
  s.addShape(pres.shapes.OVAL, { x: x + 0.32, y: y + 0.3, w: 0.62, h: 0.62, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: x + 0.47, y: y + 0.45, w: 0.32, h: 0.32 });
  s.addText(h2, { x: x + 1.15, y: y + 0.32, w: 4.5, h: 0.5, fontFace: HEAD_FONT, fontSize: 15, bold: true, color: INK, valign: "middle", margin: 0 });
  s.addText(bodyt, { x: x + 0.35, y: y + 0.98, w: 5.25, h: 0.68, fontFace: BODY_FONT, fontSize: 10, color: SLATE, margin: 0, lineSpacing: 12.5 });
}
// timeline strip
const tl = [
  ["SETT. 1–2", "Audit · GTM + sGTM"],
  ["SETT. 3–4", "GA4, eventi, Consent, CAPI"],
  ["SETT. 5–6", "CRM import, UTM, dashboard, QA"],
];
let tx = 0.7;
for (let k = 0; k < tl.length; k++) {
  const [wk, desc] = tl[k];
  s.addShape(pres.shapes.RECTANGLE, { x: tx, y: 6.32, w: 3.45, h: 0.66, fill: { color: "E6EBF1" } });
  s.addShape(pres.shapes.RECTANGLE, { x: tx, y: 6.32, w: 3.45, h: 0.06, fill: { color: TEAL } });
  s.addText([{ text: wk + "  ", options: { bold: true, color: INK } }, { text: desc, options: { color: SLATE } }], { x: tx + 0.18, y: 6.32, w: 3.15, h: 0.66, fontFace: BODY_FONT, fontSize: 9.5, valign: "middle", margin: 0, lineSpacing: 11 });
  if (k < tl.length - 1) s.addText("›", { x: tx + 3.45, y: 6.32, w: 0.25, h: 0.66, fontFace: BODY_FONT, fontSize: 18, bold: true, color: SLATE2, align: "center", valign: "middle", margin: 0 });
  tx += 3.7;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 11.55, y: 6.32, w: 1.1, h: 0.66, fill: { color: CORAL }, rectRadius: 0.08 });
s.addText("GO-LIVE", { x: 11.55, y: 6.32, w: 1.1, h: 0.66, fontFace: BODY_FONT, fontSize: 9.5, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
pageNum(s, ++PGN);

// 18 — GOVERNANCE & NEXT STEPS (dark)
s = pres.addSlide(); s.background = { color: INK };
s.addShape(pres.shapes.OVAL, { x: 10.4, y: -2.0, w: 5.6, h: 5.6, fill: { color: INK2 } });
s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: H, fill: { color: CORAL } });
kicker(s, "Governance & next steps", TEAL, 0.85, 0.6);
s.addText("Un sistema a tre attori", { x: 0.82, y: 0.95, w: 11, h: 0.8, fontFace: HEAD_FONT, fontSize: 30, bold: true, color: WHITE, margin: 0 });
const roles = [
  [CORAL, Fa.FaChessKnight, "Relive", "Strategia, media e data layer: pianificazione, tracciamento, ottimizzazione, reportistica."],
  [TEAL, Fa.FaPenNib, "Laycon", "Piano editoriale e produzione contenuti: creatività e asset per i canali del funnel."],
  [GOLD, Fa.FaHandshake, "Gruppo Acentro", "CRM/DMS e dati di vendita, rete commerciale, validazione offerte e inventario."],
];
let qx = 0.85;
for (const [col, Ic, h2, bodyt] of roles) {
  s.addShape(pres.shapes.RECTANGLE, { x: qx, y: 2.0, w: 3.85, h: 2.3, fill: { color: INK2 }, line: { color: "33415C", width: 1 } });
  s.addShape(pres.shapes.RECTANGLE, { x: qx, y: 2.0, w: 3.85, h: 0.1, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#" + col, 256), x: qx + 0.3, y: 2.32, w: 0.55, h: 0.55 });
  s.addText(h2, { x: qx + 0.3, y: 3.0, w: 3.3, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: WHITE, margin: 0 });
  s.addText(bodyt, { x: qx + 0.3, y: 3.42, w: 3.35, h: 0.8, fontFace: BODY_FONT, fontSize: 10.5, color: "AEB9C9", margin: 0, lineSpacing: 13.5 });
  qx += 4.06;
}
s.addText("PROSSIMI PASSI", { x: 0.85, y: 4.65, w: 6, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color: CORAL, charSpacing: 2, margin: 0 });
const next = [
  "Validare obiettivi di vendita e accessi a Meta/Google Ads e CRM/DMS",
  "Kick-off Fase 0: audit tecnico e setup del data layer (4–6 settimane)",
  "Approvare feed usato/km0 prioritari e la tassonomia UTM unica",
];
let ny = 5.05;
next.forEach((t, k) => {
  s.addShape(pres.shapes.OVAL, { x: 0.9, y: ny, w: 0.36, h: 0.36, fill: { color: CORAL } });
  s.addText(String(k + 1), { x: 0.9, y: ny, w: 0.36, h: 0.36, fontFace: BODY_FONT, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
  s.addText(t, { x: 1.45, y: ny - 0.02, w: 11, h: 0.42, fontFace: BODY_FONT, fontSize: 13, color: "E4E9F0", valign: "middle", margin: 0 });
  ny += 0.5;
});
s.addText("Relive  ·  Piano Media Online Full-Funnel 2026/27  ·  Gruppo Acentro", { x: 0.85, y: 6.95, w: 11.5, h: 0.3, fontFace: BODY_FONT, fontSize: 10, color: SLATE2, margin: 0 });
pageNum(s, ++PGN);

await pres.writeFile({ fileName: "Acentro_Piano_Media_FullFunnel_2026-27.pptx" });
console.log("DECK2 WRITTEN");
})();
