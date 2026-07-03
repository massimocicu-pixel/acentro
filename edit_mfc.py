import copy
from openpyxl import load_workbook
from openpyxl.styles import Font, Alignment

F = "Acentro_MFC_Piano_Media_2026_27.xlsx"
wb = load_workbook(F)

# ===================== STRATEGIA =====================
st = wb["Strategia"]

# (4) togliere "& post-vendita" dal sottotitolo
st["B2"] = ("Piano full-funnel · budget media €100.000 · 12 mesi (lug 2026 – giu 2027) · "
            "multi-brand (Stellantis + MG) · nuovo, usato/km0 & NLT")

# (4)+(1) rimuovere l'obiettivo post-vendita/officina e fondere/rafforzare l'obiettivo dato
st["B11"] = ("•  Costruire una base dati primaria (1st-party) e un'infrastruttura di misurazione: l'alto funnel "
             "alimenta la raccolta e l'analisi dei dati che l'offline non restituisce, per ottimizzare sul valore "
             "reale (vendite e margine), non solo sul lead online.")
st["B12"] = None  # l'ex obiettivo misurazione è ora confluito in B11

# (1) rafforzare nel testo AWARENESS il razionale data-building
st["C23"] = ("Copertura video premium e non-skippable. CTV/OTT è il canale primario per estendere la reach oltre la "
             "TV lineare con targeting e misurazione digitali; Digital Audio (Spotify/DAX/podcast) aggiunge frequenza "
             "e attenzione; YouTube/Demand Gen porta views e copertura incrementale. Narrazione centrata su gamma ed "
             "elettrico. Il peso sull'alto funnel è una scelta strategica: costruisce il pool di pubblico e di dati "
             "primari (1st-party) che alimenta misurazione, retargeting e modeling — un patrimonio informativo che "
             "l'offline non genera.")

# ===================== SINTESI & FUNNEL =====================
sf = wb["Sintesi & Funnel"]

# stili di riferimento (dalle righe esistenti dei risultati)
lab_font = copy.copy(sf["A28"].font); lab_align = copy.copy(sf["A28"].alignment)
val_font = copy.copy(sf["E28"].font); val_align = copy.copy(sf["E28"].alignment)
sub_font = Font(name=val_font.name, size=9, italic=True, color="5B6878")

results = [
    ("Impression totali (tutti i canali)", "8–12 mln"),
    ("› di cui video/audio premium (CTV · Audio · YouTube)", "2–3 mln (completed/qualified views)"),
    ("Sessioni qualificate ai siti", "50.000–80.000"),
    ("Lead nuovo (test drive / preventivo)", "750–1.250"),
    ("Lead & ordini usato / km0", "1.000–2.000"),
    ("CPL medio ponderato (anno 1 → a regime)", "€30–45 → €20–30"),
    ("ROAS usato / km0", "misurato via import vendite CRM"),
    ("Pubblico in-market profilato — pool dati 1st-party", "base per retargeting, lookalike & modeling"),
]
existing_merges = {str(m) for m in sf.merged_cells.ranges}
start = 23
for i, (label, val) in enumerate(results):
    r = start + i
    sub = label.startswith("›")
    lc = sf.cell(row=r, column=1, value=label)
    lc.font = sub_font if sub else copy.copy(lab_font)
    lc.alignment = copy.copy(lab_align)
    vc = sf.cell(row=r, column=5, value=val)
    vc.font = copy.copy(sub_font) if sub else copy.copy(val_font)
    vc.alignment = copy.copy(val_align)
    for rng in (f"A{r}:D{r}", f"E{r}:F{r}"):
        if rng not in existing_merges:
            sf.merge_cells(rng)

wb.save(F)
print("SAVED", F)
