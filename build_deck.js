const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const Fa = require("react-icons/fa");

// ---------- Palette ----------
const INK = "141B2E";       // deep navy (dominant dark)
const INK2 = "1E2A42";      // panel dark
const PAPER = "F4F6F8";     // light bg
const WHITE = "FFFFFF";
const SLATE = "5B6878";     // muted text
const SLATE2 = "8A95A5";    // lighter muted
const CORAL = "FF5A3C";     // primary accent
const TEAL = "1FB6A6";      // secondary accent (data)
const GOLD = "F3B229";      // tertiary accent
const LINE = "DDE3EA";

// funnel tints (light to strong)
const F_AW = "9AA6C9";
const F_CO = "5E79B8";
const F_CV = "2BB8A6";
const F_RE = "FF7A52";

const HEAD_FONT = "Georgia";
const BODY_FONT = "Calibri";

const W = 13.333, H = 7.5;

let pres = new pptxgen();
pres.defineLayout({ name: "WIDE", width: W, height: H });
pres.layout = "WIDE";
pres.author = "Relive";
pres.title = "Piano Media Online Full-Funnel 2026 — Gruppo Acentro";

// ---------- icon helper ----------
async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(
    React.createElement(Comp, { color, size: String(size) })
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}
const mkShadow = () => ({ type: "outer", color: "000000", blur: 7, offset: 3, angle: 135, opacity: 0.16 });

// ---------- generic helpers ----------
function pageNum(slide, n) {
  slide.addText(String(n).padStart(2, "0"), { x: W - 0.9, y: H - 0.5, w: 0.5, h: 0.3, fontFace: BODY_FONT, fontSize: 9, color: SLATE2, align: "right" });
}
function kicker(slide, text, color = CORAL, x = 0.7, y = 0.55) {
  slide.addText(text.toUpperCase(), { x, y, w: 9, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color, charSpacing: 3, margin: 0 });
}
function title(slide, text, y = 0.9, color = INK, x = 0.7, w = 11.9) {
  slide.addText(text, { x, y, w, h: 0.9, fontFace: HEAD_FONT, fontSize: 30, bold: true, color, margin: 0, lineSpacing: 32 });
}

(async () => {
// ============================================================
// SLIDE 1 — COVER
// ============================================================
let s = pres.addSlide();
s.background = { color: INK };
s.addShape(pres.shapes.OVAL, { x: 9.7, y: -2.3, w: 6.2, h: 6.2, fill: { color: INK2 } });
s.addShape(pres.shapes.OVAL, { x: 11.2, y: 3.6, w: 4.2, h: 4.2, fill: { color: CORAL, transparency: 78 } });
s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: H, fill: { color: CORAL } });

s.addText("GRUPPO ACENTRO", { x: 0.9, y: 1.5, w: 9, h: 0.4, fontFace: BODY_FONT, fontSize: 14, bold: true, color: TEAL, charSpacing: 4, margin: 0 });
s.addText("Piano Media Online\nFull-Funnel 2026", { x: 0.85, y: 2.0, w: 10.5, h: 2.1, fontFace: HEAD_FONT, fontSize: 46, bold: true, color: WHITE, lineSpacing: 50, margin: 0 });
s.addText("Dall'awareness offline a un sistema digitale che genera e misura la domanda.", { x: 0.9, y: 4.15, w: 9.6, h: 0.6, fontFace: BODY_FONT, fontSize: 16, italic: true, color: "C7D0DE", margin: 0 });

const pills = [
  ["€100K", "budget media · 12 mesi"],
  ["FULL-FUNNEL", "lead nuovo + usato/km0"],
  ["DATA-DRIVEN", "tracciamento & ottimizzazione"],
];
let px = 0.9;
pills.forEach(([a, b]) => {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px, y: 5.15, w: 3.65, h: 1.05, fill: { color: INK2 }, line: { color: "33415C", width: 1 }, rectRadius: 0.1 });
  s.addText(a, { x: px + 0.05, y: 5.28, w: 3.55, h: 0.45, fontFace: HEAD_FONT, fontSize: 21, bold: true, color: CORAL, align: "center", margin: 0 });
  s.addText(b, { x: px + 0.05, y: 5.74, w: 3.55, h: 0.35, fontFace: BODY_FONT, fontSize: 11, color: "AEB9C9", align: "center", margin: 0 });
  px += 3.85;
});
s.addText("Preparato da Relive  ·  Contenuti & piano editoriale: Laycon  ·  Giugno 2026", { x: 0.9, y: 6.75, w: 11.5, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, color: SLATE2, margin: 0 });

// ============================================================
// SLIDE 2 — PUNTO DI PARTENZA
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Punto di partenza");
title(s, "Oggi il budget costruisce notorietà, ma non cattura né misura la domanda");

const startCards = [
  [Fa.FaTv, CORAL, "~100%", "del budget in media offline regionali (stampa, OOH, radio)"],
  [Fa.FaBullhorn, CORAL, "€25K/anno", "su Meta, ma con un solo obiettivo: awareness"],
  [Fa.FaProjectDiagram, SLATE, "5 domini", "scollegati: brand equity e dato frammentati"],
  [Fa.FaChartLine, SLATE, "0 ottimizz.", "sulle conversioni reali: nessun import vendite"],
];
let cx = 0.7;
for (const [Ic, col, big, desc] of startCards) {
  s.addShape(pres.shapes.RECTANGLE, { x: cx, y: 2.15, w: 2.95, h: 3.0, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: cx, y: 2.15, w: 2.95, h: 0.12, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#" + col, 256), x: cx + 0.28, y: 2.5, w: 0.6, h: 0.6 });
  s.addText(big, { x: cx + 0.28, y: 3.25, w: 2.4, h: 0.65, fontFace: HEAD_FONT, fontSize: 28, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: cx + 0.28, y: 3.95, w: 2.45, h: 1.05, fontFace: BODY_FONT, fontSize: 12.5, color: SLATE, margin: 0, lineSpacing: 16 });
  cx += 3.1;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 5.5, w: 11.95, h: 1.2, fill: { color: "FDEEEA" }, line: { color: CORAL, width: 1 }, rectRadius: 0.08 });
s.addText([
  { text: "La conseguenza:  ", options: { bold: true, color: CORAL } },
  { text: "si genera conversazione (le campagne premiate ai Mediastars lo dimostrano), ma il funnel \"perde\" l'utente su siti-silo non tracciati. Awareness alta, conversione e misurazione assenti.", options: { color: INK } },
], { x: 1.0, y: 5.62, w: 11.4, h: 1.0, fontFace: BODY_FONT, fontSize: 13.5, valign: "middle", margin: 0, lineSpacing: 18 });
pageNum(s, 2);

// ============================================================
// SLIDE 3 — OBIETTIVI
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "La sfida");
title(s, "Da \"solo awareness\" a un funnel che porta lead e vendite — e li misura");

s.addText("Trasformiamo €100K/anno in un sistema sempre-attivo con due motori di conversione prioritari e un layer di dato che alimenta l'ottimizzazione.", { x: 0.7, y: 1.85, w: 11.9, h: 0.7, fontFace: BODY_FONT, fontSize: 14.5, color: SLATE, margin: 0, lineSpacing: 19 });

const objs = [
  [Fa.FaCarSide, CORAL, "Obiettivo 1 · Nuovo", "Lead test drive & preventivo", "Contatti qualificati per la rete vendita sulla gamma (Stellantis, MG, Leapmotor…).", "KPI: Cost per Lead · Lead → appuntamento"],
  [Fa.FaShoppingCart, TEAL, "Obiettivo 2 · Usato & Km0", "Richieste e vendite acentro-web", "Domanda a valle su inventario usato/km0/aziendale, dove c'è margine e disponibilità.", "KPI: Cost per Lead/ordine · ROAS"],
];
let ox = 0.7;
for (const [Ic, col, tag, h2, bodyt, kpi] of objs) {
  s.addShape(pres.shapes.RECTANGLE, { x: ox, y: 2.75, w: 5.9, h: 3.2, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: ox, y: 2.75, w: 0.14, h: 3.2, fill: { color: col } });
  s.addShape(pres.shapes.OVAL, { x: ox + 0.4, y: 3.1, w: 0.95, h: 0.95, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: ox + 0.62, y: 3.32, w: 0.51, h: 0.51 });
  s.addText(tag.toUpperCase(), { x: ox + 1.55, y: 3.18, w: 4.2, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color: col, charSpacing: 2, margin: 0 });
  s.addText(h2, { x: ox + 1.55, y: 3.46, w: 4.25, h: 0.5, fontFace: HEAD_FONT, fontSize: 18, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: ox + 0.42, y: 4.3, w: 5.2, h: 1.0, fontFace: BODY_FONT, fontSize: 13, color: SLATE, margin: 0, lineSpacing: 17 });
  s.addText(kpi, { x: ox + 0.42, y: 5.4, w: 5.25, h: 0.4, fontFace: BODY_FONT, fontSize: 11.5, bold: true, color: col, margin: 0 });
  ox += 6.15;
}
s.addText([
  { text: "North-star metric:  ", options: { bold: true, color: INK } },
  { text: "Cost per Lead Qualificato e ROAS sull'usato — ottimizzati su conversioni reali, non solo su click.", options: { color: SLATE } },
], { x: 0.7, y: 6.25, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 12.5, margin: 0 });
pageNum(s, 3);

// ============================================================
// SLIDE 4 — APPROCCIO / PRINCIPI
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Approccio strategico", TEAL);
title(s, "Quattro principi guida del piano");
const princ = [
  [Fa.FaFilter, "Full-funnel ribilanciato", "L'awareness è già coperta dall'offline regionale. Online pesiamo su consideration e conversione, dove oggi c'è il vuoto."],
  [Fa.FaDatabase, "Prima il dato, poi la spesa", "Il tracciamento si attiva prima di scalare il budget: ogni euro investito è misurabile e attribuibile."],
  [Fa.FaSyncAlt, "Sempre-attivo + picchi", "Una base always-on su intento e retargeting, con flight stagionali sui momenti caldi del mercato auto."],
  [Fa.FaBullseye, "Ottimizzare su vendite reali", "Importiamo i dati di lead e vendita dal CRM verso gli algoritmi: si ottimizza sul margine, non sul click."],
];
for (let i = 0; i < princ.length; i++) {
  const [Ic, h2, bodyt] = princ[i];
  const col = i % 2 === 0 ? 0.7 : 6.85;
  const row = i < 2 ? 2.05 : 4.5;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 5.78, h: 2.2, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.OVAL, { x: col + 0.35, y: row + 0.4, w: 0.95, h: 0.95, fill: { color: i % 2 === 0 ? CORAL : TEAL } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: col + 0.57, y: row + 0.62, w: 0.51, h: 0.51 });
  s.addText(`0${i + 1}`, { x: col + 4.85, y: row + 0.25, w: 0.8, h: 0.6, fontFace: HEAD_FONT, fontSize: 30, bold: true, color: LINE, align: "right", margin: 0 });
  s.addText(h2, { x: col + 1.5, y: row + 0.42, w: 3.4, h: 0.7, fontFace: HEAD_FONT, fontSize: 16.5, bold: true, color: INK, margin: 0, valign: "middle", lineSpacing: 18 });
  s.addText(bodyt, { x: col + 0.4, y: row + 1.4, w: 5.2, h: 0.75, fontFace: BODY_FONT, fontSize: 12, color: SLATE, margin: 0, lineSpacing: 15.5 });
}
pageNum(s, 4);

// ============================================================
// SLIDE 5 — FUNNEL & RUOLO CANALI
// ============================================================
s = pres.addSlide();
s.background = { color: INK };
kicker(s, "Architettura del funnel", TEAL);
title(s, "Ogni fase, un ruolo e i suoi canali", 0.9, WHITE);

const tiers = [
  [F_AW, "AWARENESS", "Farsi scoprire dal pubblico giusto", "CTV · Digital Audio · YouTube/Demand Gen · Meta Reach", "€24K"],
  [F_CO, "CONSIDERATION", "Entrare nel set di scelta", "Google Search non-brand · Meta Traffic · Demand Gen", "€28K"],
  [F_CV, "CONVERSION", "Generare lead e vendite", "Performance Max · Meta Advantage+ Lead & Catalog · Search brand", "€38K"],
  [F_RE, "RETENTION", "Recuperare e fidelizzare", "Retargeting cross-funnel · CRM/email · remarketing officina", "€10K"],
];
let ty = 1.95;
const fullW = 9.6, minW = 5.4;
for (let i = 0; i < tiers.length; i++) {
  const [col, name, role, chans, amt] = tiers[i];
  const w = fullW - i * ((fullW - minW) / 3);
  const x = 0.7 + (fullW - w) / 2;
  s.addShape(pres.shapes.RECTANGLE, { x, y: ty, w, h: 1.05, fill: { color: col } });
  s.addText(name, { x: x + 0.3, y: ty + 0.12, w: w - 0.6, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: INK, margin: 0 });
  s.addText(role, { x: x + 0.3, y: ty + 0.56, w: w - 0.6, h: 0.4, fontFace: BODY_FONT, fontSize: 11.5, italic: true, color: INK2, margin: 0 });
  s.addText(amt, { x: 10.65, y: ty + 0.1, w: 2.0, h: 0.5, fontFace: HEAD_FONT, fontSize: 22, bold: true, color: col, align: "left", margin: 0 });
  s.addText(chans, { x: 10.65, y: ty + 0.58, w: 2.5, h: 0.45, fontFace: BODY_FONT, fontSize: 8.5, color: "AEB9C9", margin: 0, lineSpacing: 10 });
  if (i < 3) s.addShape(pres.shapes.RECTANGLE, { x: 5.5, y: ty + 1.05, w: 0.02, h: 0.25, fill: { color: SLATE2 } });
  ty += 1.3;
}
s.addText("Awareness rafforzata con CTV e Digital Audio; il 66% del budget lavora comunque su consideration e conversione.", { x: 0.7, y: 6.95, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 12, italic: true, color: "AEB9C9", margin: 0 });
pageNum(s, 5);

// ============================================================
// SLIDE 6 — ALLOCAZIONE BUDGET (doughnut)
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Allocazione budget");
title(s, "€100.000 distribuiti per fase del funnel");

s.addChart(pres.charts.DOUGHNUT, [{
  name: "Budget", labels: ["Awareness", "Consideration", "Conversion", "Retention"], values: [24, 28, 38, 10]
}], {
  x: 0.5, y: 1.95, w: 5.6, h: 4.6, holeSize: 58,
  chartColors: [F_AW, F_CO, F_CV, F_RE],
  showLegend: false, showValue: false, showTitle: false,
  dataBorder: { pct: 0, color: PAPER },
});
s.addText("€100K", { x: 1.75, y: 3.75, w: 3.1, h: 0.6, fontFace: HEAD_FONT, fontSize: 30, bold: true, color: INK, align: "center", margin: 0 });
s.addText("media / anno", { x: 1.75, y: 4.35, w: 3.1, h: 0.3, fontFace: BODY_FONT, fontSize: 11, color: SLATE, align: "center", margin: 0 });

const legend = [
  [F_AW, "Awareness", "€24.000", "24%", "CTV, Digital Audio, YouTube, Meta"],
  [F_CO, "Consideration", "€28.000", "28%", "Search non-brand, traffic, discovery"],
  [F_CV, "Conversion", "€38.000", "38%", "PMax, Meta Lead & Catalog, Search brand"],
  [F_RE, "Retention", "€10.000", "10%", "Retargeting, CRM/email, officina"],
];
let ly = 2.1;
for (const [col, name, amt, pct, desc] of legend) {
  s.addShape(pres.shapes.RECTANGLE, { x: 6.55, y: ly, w: 6.1, h: 1.0, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.55, y: ly, w: 0.12, h: 1.0, fill: { color: col } });
  s.addText(name, { x: 6.85, y: ly + 0.12, w: 3.0, h: 0.35, fontFace: HEAD_FONT, fontSize: 15, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: 6.85, y: ly + 0.5, w: 4.5, h: 0.42, fontFace: BODY_FONT, fontSize: 10.5, color: SLATE, margin: 0, lineSpacing: 12.5 });
  s.addText(amt, { x: 10.9, y: ly + 0.14, w: 1.65, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: col, align: "right", margin: 0 });
  s.addText(pct, { x: 10.9, y: ly + 0.55, w: 1.65, h: 0.35, fontFace: BODY_FONT, fontSize: 11, bold: true, color: SLATE2, align: "right", margin: 0 });
  ly += 1.12;
}
pageNum(s, 6);

// ============================================================
// SLIDE 7 — DETTAGLIO CANALI (table)
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Dettaglio canali");
title(s, "Allocazione per canale, fase e KPI di riferimento");

const hdr = (t) => ({ text: t, options: { fill: { color: INK }, color: WHITE, bold: true, fontSize: 11.5, align: "left", valign: "middle", fontFace: BODY_FONT } });
const rows = [
  ["Connected TV (CTV / OTT)", "Awareness", "€8.000", "Completed views, reach incrementale"],
  ["Digital Audio (streaming / podcast)", "Awareness", "€5.000", "Ascolti completati, reach"],
  ["YouTube / Google Demand Gen — video", "Awareness", "€6.000", "Views, VTR, copertura"],
  ["Meta Reach & Video (Advantage+)", "Awareness", "€5.000", "CPM, reach, video views"],
  ["Google Search non-brand (modelli, km0, usato, NLT)", "Consideration", "€13.000", "CTR, sessioni qualif., CPC"],
  ["Meta Traffic & Engagement (gamma + contenuti Laycon)", "Consideration", "€8.000", "Landing views, CPC"],
  ["Google Demand Gen (discovery — elettrico/ibrido)", "Consideration", "€7.000", "Click, sessioni engaged"],
  ["Google Performance Max (feed usato/km0 → acentro-web)", "Conversion", "€13.000", "Lead/ordini, ROAS, CPA"],
  ["Meta Advantage+ Lead (test drive nuovo)", "Conversion", "€11.000", "Lead, CPL"],
  ["Google Search brand + alta intenzione", "Conversion", "€7.000", "Lead, CPA, quota impression"],
  ["Meta Advantage+ Catalog/DPA (retargeting usato)", "Conversion", "€7.000", "Lead catalogo, CPA"],
  ["Retargeting cross-funnel + RLSA", "Retention", "€6.000", "Return rate, conv. assistite"],
  ["Email/CRM automation + remarketing officina", "Retention", "€4.000", "Ripetuto, prenotazioni service"],
];
const phaseColor = { "Awareness": F_AW, "Consideration": F_CO, "Conversion": F_CV, "Retention": F_RE };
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
  { text: "TOTALE MEDIA / 12 MESI", options: { fill: { color: INK2 }, color: WHITE, bold: true, fontSize: 11, fontFace: BODY_FONT, valign: "middle" } },
  { text: "", options: { fill: { color: INK2 } } },
  { text: "€100.000", options: { fill: { color: INK2 }, color: GOLD, bold: true, fontSize: 12, fontFace: BODY_FONT, align: "right", valign: "middle" } },
  { text: "100%", options: { fill: { color: INK2 }, color: WHITE, fontSize: 10.5, fontFace: BODY_FONT, valign: "middle" } },
];
s.addTable([[hdr("Canale"), hdr("Fase"), hdr("Budget"), hdr("KPI principali")], ...bodyRows, totalRow], {
  x: 0.7, y: 1.8, w: 11.95, colW: [5.35, 1.95, 1.55, 3.1],
  rowH: 0.31, border: { type: "solid", pt: 0.5, color: LINE }, valign: "middle",
});
s.addText("Riserva di flessibilità ~10%: il budget si ribilancia ogni trimestre verso i canali con CPA migliore.", { x: 0.7, y: 7.0, w: 11.9, h: 0.35, fontFace: BODY_FONT, fontSize: 10.5, italic: true, color: SLATE, margin: 0 });
pageNum(s, 7);

// ============================================================
// SLIDE 8 — STIME PERFORMANCE
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Stime di performance", TEAL);
title(s, "Cosa aspettarsi nei 12 mesi (range direzionali)");

const perf = [
  [Fa.FaEye, "8–12 mln", "Impression / copertura netta annua"],
  [Fa.FaMousePointer, "80–120K", "Sessioni qualificate verso i siti"],
  [Fa.FaCarSide, "700–1.200", "Lead nuovo (test drive / preventivo)"],
  [Fa.FaShoppingCart, "900–1.800", "Lead & ordini usato / km0"],
  [Fa.FaEuroSign, "€30–45", "CPL medio ponderato anno 1 (target €20–30 a regime)"],
  [Fa.FaChartLine, "Misurabile", "ROAS usato/km0 via import vendite dal CRM"],
];
let i = 0;
for (const [Ic, big, desc] of perf) {
  const col = 0.7 + (i % 3) * 4.08;
  const row = i < 3 ? 2.0 : 4.25;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 3.85, h: 1.95, fill: { color: WHITE }, shadow: mkShadow() });
  s.addImage({ data: await icon(Ic, "#" + (i < 3 ? CORAL : TEAL), 256), x: col + 0.3, y: row + 0.28, w: 0.5, h: 0.5 });
  s.addText(big, { x: col + 0.28, y: row + 0.82, w: 3.3, h: 0.55, fontFace: HEAD_FONT, fontSize: 24, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: col + 0.3, y: row + 1.36, w: 3.4, h: 0.5, fontFace: BODY_FONT, fontSize: 11, color: SLATE, margin: 0, lineSpacing: 14 });
  i++;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 6.35, w: 11.95, h: 0.72, fill: { color: "FFF6E6" }, line: { color: GOLD, width: 1 }, rectRadius: 0.06 });
s.addText([
  { text: "Nota metodologica: ", options: { bold: true, color: "9A6B00" } },
  { text: "stime su benchmark di settore (automotive, scala regionale). Da ricalibrare con gli storici Meta/Google del cliente e i tassi lead→vendita della rete una volta attivo il tracciamento.", options: { color: "5C4A1F" } },
], { x: 0.95, y: 6.45, w: 11.5, h: 0.52, fontFace: BODY_FONT, fontSize: 10.5, valign: "middle", margin: 0, lineSpacing: 13 });
pageNum(s, 8);

// ============================================================
// SLIDE 9 — CALENDARIO / STAGIONALITÀ
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Phasing annuale");
title(s, "Base sempre-attiva, pressione sui picchi del mercato auto");

s.addChart(pres.charts.BAR, [{
  name: "Spesa mensile (€)",
  labels: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
  values: [9500, 7500, 9500, 8000, 9000, 9000, 7000, 5500, 9500, 8000, 10000, 8000],
}], {
  x: 0.6, y: 1.9, w: 12.1, h: 3.5, barDir: "col",
  chartColors: [F_CV],
  chartArea: { fill: { color: PAPER } },
  catAxisLabelColor: SLATE, valAxisLabelColor: SLATE2, catAxisLabelFontFace: BODY_FONT, valAxisLabelFontFace: BODY_FONT,
  catAxisLabelFontSize: 11, valAxisLabelFontSize: 9,
  valGridLine: { color: LINE, size: 0.5 }, catGridLine: { style: "none" },
  showValue: false, showLegend: false, valAxisMaxVal: 11000, valAxisMinVal: 0,
});
const flights = [
  [CORAL, "Picchi", "Gennaio, Marzo, Maggio-Giugno, Settembre, Novembre — saldi, incentivi, rientro e fine anno"],
  [TEAL, "Base always-on", "Search brand, retargeting e Performance Max attivi 12 mesi su 12"],
  [GOLD, "Agosto", "Pressione ridotta ma attiva: leva turismo/Sardegna su usato e noleggio"],
];
let fy = 5.65;
for (const [col, h2, desc] of flights) {
  s.addShape(pres.shapes.OVAL, { x: 0.75, y: fy + 0.05, w: 0.2, h: 0.2, fill: { color: col } });
  s.addText([
    { text: h2 + ":  ", options: { bold: true, color: INK } },
    { text: desc, options: { color: SLATE } },
  ], { x: 1.1, y: fy - 0.04, w: 11.5, h: 0.4, fontFace: BODY_FONT, fontSize: 12.5, margin: 0 });
  fy += 0.46;
}
pageNum(s, 9);

// ============================================================
// SLIDE 10 — DATA LAYER: IL PROBLEMA
// ============================================================
s = pres.addSlide();
s.background = { color: INK };
kicker(s, "Il layer del dato", TEAL);
title(s, "Senza tracciamento, ogni euro è speso alla cieca", 0.9, WHITE);
s.addText("Prima di scalare il budget mettiamo in piedi l'infrastruttura che rende ogni campagna misurabile, attribuibile e ottimizzabile.", { x: 0.7, y: 1.8, w: 11.9, h: 0.6, fontFace: BODY_FONT, fontSize: 14, color: "C7D0DE", margin: 0, lineSpacing: 18 });

const probs = [
  [Fa.FaUnlink, "Dato frammentato", "5 domini senza tracciamento cross-dominio: il percorso utente si spezza."],
  [Fa.FaEyeSlash, "Segnale degradato", "iOS/ITP e cookie banner erodono i dati: gli algoritmi ottimizzano su segnale parziale."],
  [Fa.FaPhoneSlash, "Lead invisibili", "Telefonate e contatti in concessionaria non tracciati: il vero valore non torna."],
  [Fa.FaQuestionCircle, "Nessuna attribuzione", "Impossibile sapere quale canale genera vendite: budget allocato per intuizione."],
];
let i2 = 0;
for (const [Ic, h2, bodyt] of probs) {
  const col = 0.7 + (i2 % 2) * 6.12;
  const row = i2 < 2 ? 2.6 : 4.45;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 5.85, h: 1.65, fill: { color: INK2 }, line: { color: "33415C", width: 1 } });
  s.addImage({ data: await icon(Ic, "#FF7A52", 256), x: col + 0.35, y: row + 0.4, w: 0.6, h: 0.6 });
  s.addText(h2, { x: col + 1.25, y: row + 0.28, w: 4.4, h: 0.4, fontFace: HEAD_FONT, fontSize: 16, bold: true, color: WHITE, margin: 0 });
  s.addText(bodyt, { x: col + 1.25, y: row + 0.72, w: 4.45, h: 0.8, fontFace: BODY_FONT, fontSize: 11.5, color: "AEB9C9", margin: 0, lineSpacing: 15 });
  i2++;
}
pageNum(s, 10);

// ============================================================
// SLIDE 11 — DATA LAYER: ARCHITETTURA
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Il layer del dato", TEAL);
title(s, "L'architettura di tracciamento end-to-end");

const arch = [
  [Fa.FaCookieBite, "Consent Mode v2", "Raccolta conforme (Iubenda già presente) con modellazione dei dati post-consenso."],
  [Fa.FaTags, "GTM + Server-side GTM", "Tag manager web e lato server: cookie first-party, dato durevole e pulito."],
  [Fa.FaChartArea, "GA4 cross-dominio", "Un'unica vista sui 5 domini: percorso utente ricucito end-to-end."],
  [Fa.FaExchangeAlt, "Meta CAPI", "Conversions API server-side: recupero del segnale perso da iOS/ITP."],
  [Fa.FaProjectDiagram, "Enhanced + Offline Conv.", "Import lead e vendite dal CRM/DMS: gli algoritmi ottimizzano sul margine reale."],
  [Fa.FaPhoneVolume, "Call tracking dinamico", "Numeri dinamici (DNI): le telefonate diventano conversioni attribuibili."],
];
let i3 = 0;
for (const [Ic, h2, bodyt] of arch) {
  const col = 0.7 + (i3 % 3) * 4.08;
  const row = i3 < 3 ? 1.95 : 4.35;
  s.addShape(pres.shapes.RECTANGLE, { x: col, y: row, w: 3.85, h: 2.15, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.OVAL, { x: col + 0.3, y: row + 0.28, w: 0.78, h: 0.78, fill: { color: TEAL } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: col + 0.48, y: row + 0.46, w: 0.42, h: 0.42 });
  s.addText(h2, { x: col + 0.3, y: row + 1.18, w: 3.4, h: 0.4, fontFace: HEAD_FONT, fontSize: 13.5, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: col + 0.3, y: row + 1.55, w: 3.4, h: 0.55, fontFace: BODY_FONT, fontSize: 10, color: SLATE, margin: 0, lineSpacing: 12.5 });
  i3++;
}
pageNum(s, 11);

// ============================================================
// SLIDE 12 — MISURAZIONE / DASHBOARD
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Misurazione & ottimizzazione", TEAL);
title(s, "Dal dato grezzo alla decisione");

const meas = [
  [Fa.FaSitemap, "Tassonomia UTM", "Naming convention governata su tutto il media: ogni euro classificato e confrontabile."],
  [Fa.FaRandom, "Attribuzione data-driven", "Modello data-driven in GA4/Google Ads: credito reale ai canali che generano valore."],
  [Fa.FaThLarge, "Dashboard unificata", "Looker Studio che unisce GA4, Google Ads, Meta e CRM: KPI in un'unica vista."],
  [Fa.FaFlask, "Test & CRO trimestrale", "Sprint di ottimizzazione: creatività, audience, landing page e ribilanciamento budget."],
];
let my = 1.95;
let mi = 0;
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
pageNum(s, 12);

// ============================================================
// SLIDE 13 — ROADMAP
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Roadmap di attivazione");
title(s, "Quattro fasi nei primi 12 mesi");

const phases = [
  [CORAL, "FASE 0", "Sett. 1–6", "Fondazione dato", "GTM + sGTM, GA4 cross-dominio, CAPI, consent mode, call tracking, dashboard. Nessuna spesa scalata finché non si misura."],
  [F_CO, "FASE 1", "Mese 2–3", "Lancio always-on", "Attivazione Search brand, PMax usato, Meta Lead & retargeting. Prime conversioni a sistema."],
  [F_CV, "FASE 2", "Mese 4–8", "Scale & full-funnel", "Apertura awareness e consideration, import vendite dal CRM, ottimizzazione su CPA reale."],
  [GOLD, "FASE 3", "Mese 9–12", "Ottimizzazione continua", "CRO trimestrale, ribilanciamento budget, test creatività/audience, reportistica direzionale."],
];
const colW2 = 2.95, gap = 0.13;
let phx = 0.7;
for (let k = 0; k < phases.length; k++) {
  const [col, tag, when, h2, bodyt] = phases[k];
  s.addShape(pres.shapes.RECTANGLE, { x: phx, y: 2.15, w: colW2, h: 4.0, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: phx, y: 2.15, w: colW2, h: 0.85, fill: { color: col } });
  s.addText(tag, { x: phx + 0.22, y: 2.28, w: colW2 - 0.4, h: 0.32, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText(when, { x: phx + 0.22, y: 2.62, w: colW2 - 0.4, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color: INK2, margin: 0 });
  s.addText(h2, { x: phx + 0.22, y: 3.2, w: colW2 - 0.4, h: 0.7, fontFace: HEAD_FONT, fontSize: 15, bold: true, color: INK, margin: 0, lineSpacing: 17 });
  s.addText(bodyt, { x: phx + 0.22, y: 3.95, w: colW2 - 0.42, h: 2.0, fontFace: BODY_FONT, fontSize: 11, color: SLATE, margin: 0, lineSpacing: 15 });
  if (k < 3) s.addText("›", { x: phx + colW2 - 0.02, y: 3.7, w: 0.2, h: 0.6, fontFace: BODY_FONT, fontSize: 26, bold: true, color: SLATE2, align: "center", margin: 0 });
  phx += colW2 + gap;
}
s.addText([
  { text: "Principio cardine:  ", options: { bold: true, color: CORAL } },
  { text: "il dato precede la spesa. La Fase 0 è la condizione abilitante di tutto il piano.", options: { color: SLATE } },
], { x: 0.7, y: 6.45, w: 11.9, h: 0.4, fontFace: BODY_FONT, fontSize: 12.5, margin: 0 });
pageNum(s, 13);

// ============================================================
// SLIDE 14 — GOVERNANCE & RUOLI
// ============================================================
s = pres.addSlide();
s.background = { color: PAPER };
kicker(s, "Governance");
title(s, "Chi fa cosa — un sistema a tre attori");

const roles = [
  [CORAL, Fa.FaChessKnight, "Noi (Relive)", "Strategia, pianificazione e gestione media, setup e governo del data layer, ottimizzazione e reportistica."],
  [TEAL, Fa.FaPenNib, "Laycon", "Piano editoriale e produzione contenuti: creatività e asset che alimentano i canali del funnel."],
  [INK2, Fa.FaHandshake, "Gruppo Acentro", "CRM/DMS e dati di vendita, rete commerciale per la gestione lead, validazione offerte e inventario."],
];
let rx = 0.7;
for (const [col, Ic, h2, bodyt] of roles) {
  s.addShape(pres.shapes.RECTANGLE, { x: rx, y: 2.05, w: 3.92, h: 2.9, fill: { color: WHITE }, shadow: mkShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: rx, y: 2.05, w: 3.92, h: 0.14, fill: { color: col } });
  s.addShape(pres.shapes.OVAL, { x: rx + 0.32, y: 2.45, w: 0.95, h: 0.95, fill: { color: col } });
  s.addImage({ data: await icon(Ic, "#FFFFFF", 256), x: rx + 0.54, y: 2.67, w: 0.51, h: 0.51 });
  s.addText(h2, { x: rx + 0.32, y: 3.55, w: 3.3, h: 0.45, fontFace: HEAD_FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText(bodyt, { x: rx + 0.32, y: 4.05, w: 3.35, h: 0.85, fontFace: BODY_FONT, fontSize: 11.5, color: SLATE, margin: 0, lineSpacing: 15 });
  rx += 4.06;
}
s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.7, y: 5.35, w: 11.95, h: 1.35, fill: { color: "FDEEEA" }, line: { color: CORAL, width: 1 }, rectRadius: 0.07 });
s.addImage({ data: await icon(Fa.FaExclamationTriangle, "#FF5A3C", 256), x: 1.05, y: 5.75, w: 0.55, h: 0.55 });
s.addText([
  { text: "Dipendenza critica:  ", options: { bold: true, color: CORAL } },
  { text: "la frammentazione su 5 domini va affrontata. Minimo indispensabile: tracciamento cross-dominio e tassonomia UTM unica. Raccomandato: consolidamento progressivo verso un hub digitale unico, per non disperdere dato e brand equity.", options: { color: INK } },
], { x: 1.8, y: 5.6, w: 10.6, h: 0.95, fontFace: BODY_FONT, fontSize: 12.5, valign: "middle", margin: 0, lineSpacing: 16.5 });
pageNum(s, 14);

// ============================================================
// SLIDE 15 — RIEPILOGO & NEXT STEPS (dark)
// ============================================================
s = pres.addSlide();
s.background = { color: INK };
s.addShape(pres.shapes.OVAL, { x: 10.4, y: -2.0, w: 5.6, h: 5.6, fill: { color: INK2 } });
s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.22, h: H, fill: { color: CORAL } });
kicker(s, "In sintesi", TEAL, 0.85, 0.6);
s.addText("Un sistema, non una campagna", { x: 0.82, y: 0.95, w: 11, h: 0.8, fontFace: HEAD_FONT, fontSize: 32, bold: true, color: WHITE, margin: 0 });

const recap = [
  [Fa.FaCoins, "€100K full-funnel", "Awareness con CTV e Audio; 66% su consideration e conversione (lead + usato/km0)."],
  [Fa.FaDatabase, "Dato prima della spesa", "Tracciamento end-to-end e import vendite: si ottimizza sul margine reale."],
  [Fa.FaChartLine, "Performance misurabile", "CPL e ROAS come bussola, CPA in calo trimestre su trimestre."],
];
let qx = 0.85;
for (const [Ic, h2, bodyt] of recap) {
  s.addShape(pres.shapes.RECTANGLE, { x: qx, y: 2.1, w: 3.85, h: 2.35, fill: { color: INK2 }, line: { color: "33415C", width: 1 } });
  s.addImage({ data: await icon(Ic, "#1FB6A6", 256), x: qx + 0.3, y: 2.4, w: 0.6, h: 0.6 });
  s.addText(h2, { x: qx + 0.3, y: 3.15, w: 3.3, h: 0.6, fontFace: HEAD_FONT, fontSize: 15.5, bold: true, color: WHITE, margin: 0, lineSpacing: 18 });
  s.addText(bodyt, { x: qx + 0.3, y: 3.75, w: 3.35, h: 0.65, fontFace: BODY_FONT, fontSize: 10.5, color: "AEB9C9", margin: 0, lineSpacing: 13.5 });
  qx += 4.06;
}
s.addText("PROSSIMI PASSI", { x: 0.85, y: 4.9, w: 6, h: 0.3, fontFace: BODY_FONT, fontSize: 11, bold: true, color: CORAL, charSpacing: 2, margin: 0 });
const next = [
  "Validare obiettivi di vendita e accessi a Meta/Google Ads e CRM",
  "Kick-off Fase 0: audit tecnico e setup del data layer (4–6 settimane)",
  "Approvare offerte/feed prioritari e definire la tassonomia UTM",
];
let ny = 5.3;
next.forEach((t, k) => {
  s.addShape(pres.shapes.OVAL, { x: 0.9, y: ny, w: 0.36, h: 0.36, fill: { color: CORAL } });
  s.addText(String(k + 1), { x: 0.9, y: ny, w: 0.36, h: 0.36, fontFace: BODY_FONT, fontSize: 13, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
  s.addText(t, { x: 1.45, y: ny - 0.02, w: 11, h: 0.42, fontFace: BODY_FONT, fontSize: 13.5, color: "E4E9F0", valign: "middle", margin: 0 });
  ny += 0.52;
});
s.addText("Relive  ·  Piano Media Online Full-Funnel 2026  ·  Gruppo Acentro", { x: 0.85, y: 7.0, w: 11.5, h: 0.3, fontFace: BODY_FONT, fontSize: 10, color: SLATE2, margin: 0 });

await pres.writeFile({ fileName: "Acentro_Piano_Media_FullFunnel_2026.pptx" });
console.log("DECK WRITTEN");
})();
