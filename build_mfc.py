from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

# ---------- palette ----------
INK = "141B2E"; INK2 = "1E2A42"; CORAL = "FF5A3C"; TEAL = "1FB6A6"; GOLD = "F3B229"
F_AW = "9AA6C9"; F_CO = "5E79B8"; F_CV = "2BB8A6"; F_RE = "FF7A52"
AW_BG = "EAEDF5"; CO_BG = "E7ECF5"; CV_BG = "E2F4F1"; RE_BG = "FDECE6"
GREY = "5B6878"; LIGHT = "F4F6F8"; WHITE = "FFFFFF"; LINE = "D5DBE3"
BLUE_IN = "0000CC"  # input font

FONT = "Arial"
thin = Side(style="thin", color=LINE)
border = Border(left=thin, right=thin, top=thin, bottom=thin)

# ---------- flighting weights ----------
wA = [1.05, 0.90, 1.05, 1.00, 1.05, 1.05, 0.90, 0.75, 1.10, 1.00, 1.15, 1.00]   # always-on
wB = [1.20, 0.60, 1.20, 1.00, 1.15, 1.10, 0.70, 0.40, 1.25, 0.90, 1.30, 0.80]   # flighted upper

def distribute(annual, w):
    tot = sum(w)
    raw = [annual * x / tot for x in w]
    vals = [int(round(r / 50.0)) * 50 for r in raw]
    diff = annual - sum(vals)
    # apply remainder to the highest-weight month
    idx = max(range(12), key=lambda i: w[i])
    vals[idx] += diff
    return vals

# ---------- channels: (phase, channel, platform, annual, pattern, kpi) ----------
channels = [
    ("AWARENESS", "Connected TV (CTV / OTT)", "Samsung/LG/YouTube TV, DV360", 8000, wB, "Completed views, reach incrementale"),
    ("AWARENESS", "Digital Audio (streaming/podcast)", "Spotify, DAX, podcast network", 5000, wB, "Ascolti completati, reach"),
    ("AWARENESS", "YouTube / Demand Gen — video", "Google Ads", 6000, wB, "Views, VTR, copertura"),
    ("AWARENESS", "Meta Reach & Video (Advantage+)", "Meta", 5000, wB, "CPM, reach, video views"),
    ("CONSIDERATION", "Google Search non-brand", "Google Ads", 13000, wA, "CTR, sessioni qualif., CPC"),
    ("CONSIDERATION", "Meta Traffic & Engagement", "Meta", 8000, wB, "Landing views, CPC"),
    ("CONSIDERATION", "Google Demand Gen (discovery)", "Google Ads", 7000, wB, "Click, sessioni engaged"),
    ("CONVERSION", "Google Performance Max (usato/km0)", "Google Ads", 13000, wA, "Lead/ordini, ROAS, CPA"),
    ("CONVERSION", "Meta Advantage+ Lead (test drive)", "Meta", 11000, wA, "Lead, CPL"),
    ("CONVERSION", "Google Search brand + alta intenzione", "Google Ads", 7000, wA, "Lead, CPA, quota impr."),
    ("CONVERSION", "Meta Advantage+ Catalog/DPA (retarget. usato)", "Meta", 7000, wA, "Lead catalogo, CPA"),
    ("RETENTION", "Retargeting cross-funnel + RLSA", "Google / Meta", 6000, wA, "Return rate, conv. assistite"),
    ("RETENTION", "Email/CRM automation + remarketing officina", "CRM / Email", 4000, wA, "Ripetuto, prenotazioni service"),
]

phase_meta = {
    "AWARENESS": (F_AW, AW_BG, "Farsi scoprire dal pubblico giusto"),
    "CONSIDERATION": (F_CO, CO_BG, "Entrare nel set di scelta"),
    "CONVERSION": (F_CV, CV_BG, "Generare lead e vendite"),
    "RETENTION": (F_RE, RE_BG, "Recuperare e fidelizzare"),
}
months = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"]

wb = Workbook()

# ============================================================
# SHEET 1 — MFC
# ============================================================
ws = wb.active
ws.title = "MFC 2026"
ws.sheet_view.showGridLines = False
# columns: A Fase, B Canale, C Piattaforma, D-O months, P Annuo, Q %, R KPI
ncols = 18
ws.column_dimensions["A"].width = 15
ws.column_dimensions["B"].width = 40
ws.column_dimensions["C"].width = 24
for c in range(4, 16):
    ws.column_dimensions[get_column_letter(c)].width = 7.5
ws.column_dimensions["P"].width = 11
ws.column_dimensions["Q"].width = 7.5
ws.column_dimensions["R"].width = 30

def style_cell(cell, *, font_color="000000", bold=False, size=10, fill=None,
               align="center", italic=False, num=None, border_on=True, wrap=False):
    cell.font = Font(name=FONT, size=size, bold=bold, color=font_color, italic=italic)
    cell.alignment = Alignment(horizontal=align, vertical="center", wrap_text=wrap)
    if fill:
        cell.fill = PatternFill("solid", fgColor=fill)
    if border_on:
        cell.border = border
    if num:
        cell.number_format = num

# Title rows
ws.merge_cells("A1:R1")
c = ws["A1"]; c.value = "GRUPPO ACENTRO  ·  MEDIA FLOW CHART 2026"
c.font = Font(name=FONT, size=16, bold=True, color=INK); c.alignment = Alignment(horizontal="left", vertical="center")
ws.merge_cells("A2:R2")
c = ws["A2"]; c.value = "Piano Media Online Full-Funnel  ·  budget media €100.000  ·  12 mesi  ·  valori in €  ·  celle blu = input pianificazione"
c.font = Font(name=FONT, size=10, italic=True, color=GREY); c.alignment = Alignment(horizontal="left", vertical="center")
ws.row_dimensions[1].height = 24

EUR = '€#,##0;€(#,##0);"–"'
PCT = '0.0%'

# Header row 4
hdr = ["Fase", "Canale", "Piattaforma"] + months + ["Annuo €", "%", "KPI principali"]
for j, h in enumerate(hdr, start=1):
    cell = ws.cell(row=4, column=j, value=h)
    al = "left" if j in (2, 3, 18) else "center"
    style_cell(cell, font_color=WHITE, bold=True, size=10, fill=INK, align=al, wrap=True)
ws.row_dimensions[4].height = 30

# Body
r = 5
phase_rows = {}  # phase -> list of row indices
phase_first = {}
for ph in ["AWARENESS", "CONSIDERATION", "CONVERSION", "RETENTION"]:
    rows_here = []
    chs = [x for x in channels if x[0] == ph]
    pcolor, pbg, prole = phase_meta[ph]
    start = r
    for (_, name, plat, annual, w, kpi) in chs:
        vals = distribute(annual, w)
        # Fase (col A) left blank here, merged later
        style_cell(ws.cell(row=r, column=1, value=""), fill=pbg)
        style_cell(ws.cell(row=r, column=2, value=name), align="left", fill=WHITE, size=9.5)
        style_cell(ws.cell(row=r, column=3, value=plat), align="left", fill=WHITE, size=9, font_color=GREY)
        for m in range(12):
            cell = ws.cell(row=r, column=4 + m, value=vals[m])
            style_cell(cell, fill=WHITE, num=EUR, font_color=BLUE_IN, size=9)
        # Annuo = SUM(D:O)
        acell = ws.cell(row=r, column=16, value=f"=SUM(D{r}:O{r})")
        style_cell(acell, fill=WHITE, num=EUR, bold=True, size=9.5)
        pcell = ws.cell(row=r, column=17, value=f"=P{r}/$P${5+len(channels)+4}")  # placeholder, fixed below
        style_cell(pcell, fill=WHITE, num=PCT, size=9, font_color=GREY)
        style_cell(ws.cell(row=r, column=18, value=kpi), align="left", fill=WHITE, size=8.5, font_color=GREY, wrap=True)
        rows_here.append(r)
        r += 1
    # merge phase label
    ws.merge_cells(start_row=start, start_column=1, end_row=r-1, end_column=1)
    pc = ws.cell(row=start, column=1, value=ph)
    pc.font = Font(name=FONT, size=10, bold=True, color=WHITE)
    pc.alignment = Alignment(horizontal="center", vertical="center", text_rotation=90, wrap_text=True)
    pc.fill = PatternFill("solid", fgColor=pcolor)
    pc.border = border
    # subtotal row
    style_cell(ws.cell(row=r, column=1, value=""), fill=pbg)
    sc = ws.cell(row=r, column=2, value=f"Subtotale {ph.title()}")
    style_cell(sc, align="left", bold=True, fill=pbg, size=9.5, font_color=INK)
    style_cell(ws.cell(row=r, column=3, value=""), fill=pbg)
    for m in range(12):
        col = get_column_letter(4 + m)
        cell = ws.cell(row=r, column=4 + m, value=f"=SUM({col}{start}:{col}{r-1})")
        style_cell(cell, fill=pbg, num=EUR, bold=True, size=9)
    style_cell(ws.cell(row=r, column=16, value=f"=SUM(P{start}:P{r-1})"), fill=pbg, num=EUR, bold=True, size=9.5)
    style_cell(ws.cell(row=r, column=17, value=f"=SUM(Q{start}:Q{r-1})"), fill=pbg, num=PCT, bold=True, size=9, font_color=INK)
    style_cell(ws.cell(row=r, column=18, value=prole), align="left", italic=True, fill=pbg, size=8.5, font_color=GREY)
    phase_rows[ph] = (start, r-1, r)  # first ch, last ch, subtotal row
    r += 1

# Grand total row
total_row = r
style_cell(ws.cell(row=r, column=1, value=""), fill=INK)
tc = ws.cell(row=r, column=2, value="TOTALE GENERALE")
style_cell(tc, align="left", bold=True, fill=INK, font_color=WHITE, size=10.5)
style_cell(ws.cell(row=r, column=3, value=""), fill=INK)
sub_rows = [phase_rows[p][2] for p in phase_rows]
for m in range(12):
    col = get_column_letter(4 + m)
    refs = "+".join(f"{col}{sr}" for sr in sub_rows)
    cell = ws.cell(row=r, column=4 + m, value=f"={refs}")
    style_cell(cell, fill=INK, num=EUR, bold=True, font_color=GOLD, size=9)
style_cell(ws.cell(row=r, column=16, value=f"=SUM(D{r}:O{r})"), fill=INK, num=EUR, bold=True, font_color=GOLD, size=10.5)
style_cell(ws.cell(row=r, column=17, value=f"=P{r}/P{r}"), fill=INK, num=PCT, bold=True, font_color=WHITE, size=9)
style_cell(ws.cell(row=r, column=18, value=""), fill=INK)

# fix % denominator references to grand total Annuo (P{total_row})
for rr in range(5, total_row):
    cc = ws.cell(row=rr, column=17)
    if cc.value and isinstance(cc.value, str) and cc.value.startswith("=P") and "$P$" in cc.value:
        cc.value = f"=P{rr}/$P${total_row}"

# % of month row
pmr = total_row + 1
style_cell(ws.cell(row=pmr, column=1, value=""), fill=LIGHT, border_on=False)
style_cell(ws.cell(row=pmr, column=2, value="% sul mese"), align="left", italic=True, fill=LIGHT, size=8.5, font_color=GREY)
style_cell(ws.cell(row=pmr, column=3, value=""), fill=LIGHT, border_on=False)
for m in range(12):
    col = get_column_letter(4 + m)
    cell = ws.cell(row=pmr, column=4 + m, value=f"={col}{total_row}/$P${total_row}")
    style_cell(cell, fill=LIGHT, num=PCT, italic=True, size=8, font_color=GREY)
style_cell(ws.cell(row=pmr, column=16, value=""), fill=LIGHT, border_on=False)
style_cell(ws.cell(row=pmr, column=17, value=""), fill=LIGHT, border_on=False)
style_cell(ws.cell(row=pmr, column=18, value=""), fill=LIGHT, border_on=False)

ws.freeze_panes = "D5"

note_r = pmr + 2
ws.merge_cells(start_row=note_r, start_column=2, end_row=note_r, end_column=18)
nc = ws.cell(row=note_r, column=2, value="Flighting: base sempre-attiva su conversione e brand; picchi stagionali (Gen, Mar, Mag-Giu, Set, Nov) su awareness e upper funnel; Agosto ridotto (leva turismo su usato/NLT). Riserva di flessibilità ~10% ribilanciabile ogni trimestre verso i canali con CPA migliore.")
nc.font = Font(name=FONT, size=9, italic=True, color=GREY); nc.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
ws.row_dimensions[note_r].height = 30

# ============================================================
# SHEET 2 — SINTESI & FUNNEL
# ============================================================
s2 = wb.create_sheet("Sintesi & Funnel")
s2.sheet_view.showGridLines = False
for col, wd in zip("ABCDEF", [16, 30, 13, 9, 22, 22]):
    s2.column_dimensions[col].width = wd

s2.merge_cells("A1:F1")
c = s2["A1"]; c.value = "SINTESI PER FASE DEL FUNNEL"
c.font = Font(name=FONT, size=14, bold=True, color=INK); c.alignment = Alignment(horizontal="left", vertical="center")
ws.row_dimensions[1].height = 22

# phase summary table
hdr2 = ["Fase", "Ruolo", "Budget €", "%", "Obiettivo primario", "Canali chiave"]
for j, h in enumerate(hdr2, start=1):
    cell = s2.cell(row=3, column=j, value=h)
    style_cell(cell, font_color=WHITE, bold=True, fill=INK, align="left" if j in (1,2,5,6) else "center", wrap=True)
s2.row_dimensions[3].height = 28

psum = [
    ("AWARENESS", "Farsi scoprire", "MFC 2026'!P"+str(phase_rows['AWARENESS'][2]), F_AW, AW_BG, "Notorietà gamma & elettrico", "CTV, Digital Audio, YouTube, Meta"),
    ("CONSIDERATION", "Entrare nel set di scelta", "MFC 2026'!P"+str(phase_rows['CONSIDERATION'][2]), F_CO, CO_BG, "Intento & traffico qualificato", "Search non-brand, Meta Traffic, Demand Gen"),
    ("CONVERSION", "Generare lead e vendite", "MFC 2026'!P"+str(phase_rows['CONVERSION'][2]), F_CV, CV_BG, "Lead nuovo + vendite usato/km0", "PMax, Meta Lead & Catalog, Search brand"),
    ("RETENTION", "Recuperare e fidelizzare", "MFC 2026'!P"+str(phase_rows['RETENTION'][2]), F_RE, RE_BG, "Recupero & post-vendita", "Retargeting, RLSA, CRM/email, officina"),
]
rr = 4
for ph, role, ref, pcolor, pbg, obj, chans in psum:
    style_cell(s2.cell(row=rr, column=1, value=ph), bold=True, fill=pcolor, font_color=WHITE, align="left")
    style_cell(s2.cell(row=rr, column=2, value=role), align="left", fill=pbg, size=9.5)
    style_cell(s2.cell(row=rr, column=3, value=f"='{ref}"), num=EUR, bold=True, fill=pbg)
    style_cell(s2.cell(row=rr, column=4, value=f"=C{rr}/$C$8"), num=PCT, fill=pbg, font_color=GREY)
    style_cell(s2.cell(row=rr, column=5, value=obj), align="left", fill=pbg, size=9.5)
    style_cell(s2.cell(row=rr, column=6, value=chans), align="left", fill=pbg, size=9, font_color=GREY, wrap=True)
    rr += 1
# total
style_cell(s2.cell(row=8, column=1, value="TOTALE"), bold=True, fill=INK, font_color=WHITE, align="left")
style_cell(s2.cell(row=8, column=2, value=""), fill=INK)
style_cell(s2.cell(row=8, column=3, value="=SUM(C4:C7)"), num=EUR, bold=True, fill=INK, font_color=GOLD)
style_cell(s2.cell(row=8, column=4, value="=C8/C8"), num=PCT, bold=True, fill=INK, font_color=WHITE)
style_cell(s2.cell(row=8, column=5, value=""), fill=INK)
style_cell(s2.cell(row=8, column=6, value=""), fill=INK)

# KPI assumptions block
s2.merge_cells("A10:F10")
c = s2["A10"]; c.value = "BENCHMARK DI COSTO & OUTPUT STIMATO (range direzionali — da validare con storici cliente)"
c.font = Font(name=FONT, size=12, bold=True, color=INK); c.alignment = Alignment(horizontal="left", vertical="center")

khdr = ["Area", "Metrica di costo", "Benchmark", "Note", "", ""]
for j, h in enumerate(khdr[:4], start=1):
    style_cell(s2.cell(row=12, column=j, value=h), font_color=WHITE, bold=True, fill=INK2, align="left" if j in (1,2,4) else "center")
krows = [
    ("CTV / OTT", "CPM", "€25–€40", "Completion rate elevato; reach incrementale vs TV lineare"),
    ("Digital Audio", "CPM", "€12–€22", "Spotify/DAX/podcast; formato non-skippable"),
    ("YouTube / Demand Gen", "CPV / CPM", "€0,02–€0,06 CPV", "Skippable + bumper; ottimo per consideration"),
    ("Meta (awareness)", "CPM", "€4–€7", "Reach & video, scala regionale"),
    ("Google Search non-brand", "CPC", "€0,60–€1,40", "Termini modello/usato/km0/NLT"),
    ("Google Search brand", "CPC", "€0,20–€0,50", "Difesa brand, alta conversione"),
    ("Performance Max", "CPC", "€0,30–€0,60", "Feed usato/km0 → acentro-web"),
    ("Meta Lead (nuovo)", "CPL", "€18–€35", "Test drive / preventivo"),
    ("Meta DPA / usato", "CPL", "€15–€30", "Retargeting catalogo usato"),
]
rr = 13
for area, metr, bm, note in krows:
    bg = WHITE if rr % 2 else LIGHT
    style_cell(s2.cell(row=rr, column=1, value=area), align="left", fill=bg, size=9.5, bold=True)
    style_cell(s2.cell(row=rr, column=2, value=metr), align="left", fill=bg, size=9.5)
    style_cell(s2.cell(row=rr, column=3, value=bm), fill=bg, size=9.5, font_color=CORAL, bold=True)
    style_cell(s2.cell(row=rr, column=4, value=note), align="left", fill=bg, size=9, font_color=GREY, wrap=True)
    style_cell(s2.cell(row=rr, column=5, value=""), fill=bg, border_on=False)
    style_cell(s2.cell(row=rr, column=6, value=""), fill=bg, border_on=False)
    rr += 1

# Estimated annual results
er = rr + 1
s2.merge_cells(f"A{er}:F{er}")
c = s2[f"A{er}"]; c.value = "RISULTATI ANNUI STIMATI (anno 1)"
c.font = Font(name=FONT, size=12, bold=True, color=INK); c.alignment = Alignment(horizontal="left", vertical="center")
res = [
    ("Copertura / impression nette", "8–12 mln"),
    ("Sessioni qualificate ai siti", "80.000–120.000"),
    ("Lead nuovo (test drive / preventivo)", "700–1.200"),
    ("Lead & ordini usato / km0", "900–1.800"),
    ("CPL medio ponderato (anno 1 → a regime)", "€30–45 → €20–30"),
    ("ROAS usato / km0", "misurato via import vendite CRM"),
]
rr = er + 1
for label, val in res:
    style_cell(s2.cell(row=rr, column=1, value=label), align="left", size=10)
    s2.merge_cells(start_row=rr, start_column=1, end_row=rr, end_column=4)
    style_cell(s2.cell(row=rr, column=5, value=val), align="left", bold=True, font_color=TEAL, size=10)
    s2.merge_cells(start_row=rr, start_column=5, end_row=rr, end_column=6)
    rr += 1

# ============================================================
# SHEET 3 — ASSUMPTIONS & NOTE
# ============================================================
s3 = wb.create_sheet("Assumptions & Note")
s3.sheet_view.showGridLines = False
s3.column_dimensions["A"].width = 26
s3.column_dimensions["B"].width = 95
s3.merge_cells("A1:B1")
c = s3["A1"]; c.value = "NOTE METODOLOGICHE, GLOSSARIO & ASSUNZIONI"
c.font = Font(name=FONT, size=14, bold=True, color=INK); c.alignment = Alignment(horizontal="left", vertical="center")

notes = [
    ("Budget", "Importi riferiti alla sola spesa media (net media) su 12 mesi. Escludono fee di gestione, produzione creativa/contenuti (Laycon) e tool/licenze (es. server-side tracking, call tracking)."),
    ("Flighting (MFC)", "La distribuzione mensile riflette la stagionalità del mercato auto IT/Sardegna: picchi a Gennaio, Marzo, Maggio-Giugno, Settembre, Novembre; Agosto ridotto. Conversione e brand sempre-attivi 12 mesi."),
    ("CTV / OTT", "Connected TV: spot video su smart TV e ambienti OTT (es. YouTube TV, app streaming, DV360). Estende la copertura video oltre la TV lineare, con targeting e misurazione digitali."),
    ("Digital Audio", "Audio advertising su piattaforme streaming e podcast (Spotify, DAX, network podcast). Formato non-skippable, alta attenzione, ideale per reach e frequency in awareness."),
    ("Performance Max", "Campagna Google automatizzata multi-inventario alimentata dal feed prodotti (usato/km0) verso acentro-web."),
    ("Meta Advantage+", "Suite Meta a ottimizzazione algoritmica: Lead per i contatti nuovo, Catalog/DPA per il retargeting dinamico sull'usato."),
    ("CAPI / sGTM", "Conversions API e Server-side Google Tag Manager: invio server-side delle conversioni per recuperare il segnale perso da iOS/ITP e migliorare l'ottimizzazione."),
    ("Offline conversion import", "Import di lead e vendite dal CRM/DMS verso Google e Meta: gli algoritmi ottimizzano sul valore reale (margine), non solo sul lead online."),
    ("KPI / benchmark", "I benchmark di costo e i risultati stimati sono range direzionali da settore automotive a scala regionale. Vanno ricalibrati con gli storici Meta/Google del cliente e i tassi di conversione lead→vendita della rete una volta attivo il tracciamento."),
    ("Pre-requisito", "Tracciamento cross-dominio e tassonomia UTM unica sui 5 domini (gruppoacentro.it, gruppoacentro-stellantis.it, acentro-web.it, acentrass.it, acentromg.it) prima di scalare la spesa."),
    ("Governance", "Media + data layer: Relive. Piano editoriale & contenuti: Laycon. CRM/DMS, rete vendita e inventario: Gruppo Acentro."),
]
rr = 3
for k, v in notes:
    kc = s3.cell(row=rr, column=1, value=k)
    kc.font = Font(name=FONT, size=10, bold=True, color=INK); kc.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    vc = s3.cell(row=rr, column=2, value=v)
    vc.font = Font(name=FONT, size=10, color="2A2A2A"); vc.alignment = Alignment(horizontal="left", vertical="top", wrap_text=True)
    s3.row_dimensions[rr].height = 42
    rr += 1

wb.save("Acentro_MFC_Piano_Media_2026.xlsx")
print("MFC WRITTEN; total channels:", len(channels), "sum:", sum(c[3] for c in channels))
