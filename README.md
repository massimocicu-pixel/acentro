# Gruppo Acentro — Piano Media Online Full-Funnel 2026/27

Materiali di progetto: piano media digitale full-funnel per Gruppo Acentro (concessionaria multi-brand, Sardegna), anno fiscale luglio 2026 – giugno 2027, budget media €100.000.

## Deliverable

| File | Descrizione |
|------|-------------|
| `Acentro_Piano_Media_FullFunnel_2026-27.pptx` | Deck di presentazione (21 slide): contesto, obiettivi, funnel 42/14/44, slide-prodotto CTV/Audio/Demand Gen con mockup e inventory, sezione tracciamenti end-to-end, roadmap Fase 0, one-pager tecnico, governance. |
| `Acentro_MFC_Piano_Media_2026_27.xlsx` | Media Flow Chart: allocazione mensile per canale, subtotali per fase, sintesi funnel, benchmark di costo, note & assumptions, scheda Strategia. |
| `higgsfield_assets/` | Asset video/immagine (Higgsfield): HERO 16:9, bande cinematiche 21:9 e 16:9 (loop seamless, muti), foto dettaglio e concessionaria. mp4 + webm + jpeg. Solo brand Acentro (Fiat 500e, MG4, Jeep Avenger). |

## Sorgenti (rigenerazione)

Gli output sono generati da script:

```bash
# Deck PowerPoint (richiede: npm i pptxgenjs react-icons react react-dom sharp)
node build_deck2.js

# Media Flow Chart Excel (richiede: pip install openpyxl)
python3 build_mfc.py
# poi le revisioni: edit_mfc.py, edit_logos.py, edit_logos2.py
```

- `build_deck2.js` — build corrente del deck 2026/27 (versione precedente: `build_deck.js`).
- `build_mfc.py` — build dell'MFC; `edit_*.py` applicano le revisioni successive.

## Note

- I frame di QA (`*.jpg`), i PDF di render e `node_modules/` sono esclusi via `.gitignore` (rigenerabili).
- Gli asset Higgsfield con modelli auto reali vanno validati per badge/proporzioni prima dell'uso cliente.
- Benchmark e stime sono direzionali, da ricalibrare con gli storici del cliente.
