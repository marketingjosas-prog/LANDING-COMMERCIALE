# JOSAS — Landing Immobiliare Commerciale

Documentazione completa del progetto: struttura, copy, design, build, deploy e storico interventi.

**Repo GitHub (privato):** [JOSAS - Landing Commerciale](https://github.com/Luca-Coding/JOSAS-Landing-Commerciale) (`JOSAS-Landing-Commerciale`)  
**Anteprima Netlify:** https://josas-commerciale-preview.netlify.app/  
**Pagina da sostituire:** https://soluzioni.josasimmobiliare.com/agenzia-immobiliare-commerciale/  
**Cartella locale:** `C:\Users\luket\Desktop\JOSAS\LANDING NUOVE\COMMERCIALE\Vendita Immobili`

---

## 1. Obiettivo del progetto

Landing page statica per **acquisizione lead** sul Commercial Real Estate Josas.

Non è una landing “solo vendita casa”: parla a **proprietà, aziende/brand e investitori**, con obiettivi multipli (vendere, acquistare, affittare, cedere/acquistare attività).

Fonti di verità copy e positioning:

- Company Profile commerciale 2026 (`Company_Commerciale05.pdf`)
- Pagina live Elementor da sostituire
- Brand: navy `#031c42` / `#1D3258`, oro `#A8834C`, tipografia Montserrat

---

## 2. Stack tecnico

| Tecnologia | Uso |
|---|---|
| Vite 6 | Build e dev server |
| React 19 + TypeScript | UI |
| Tailwind CSS 4 | Stili |
| Motion | Animazioni form |
| Lucide React | Icone |
| Netlify | Anteprima pubblica |
| Elementor Pro (WP) | Destinazione lead del form |

- `base: './'` → path relativi, pubblicabile in root o sottocartella WordPress
- Produzione = solo file statici in `dist/` (niente Node sul server)

### Script npm

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # genera dist/
npm run preview   # http://localhost:4173
```

---

## 3. Struttura cartelle

```
Vendita Immobili/
├── public/                 # asset statici copiati in dist/
│   ├── hero/
│   │   ├── hero-bg.webp          # hero desktop (focus vetrina/negozio)
│   │   └── hero-bg-mobile.webp   # hero mobile (crop dedicato)
│   ├── grazie.html
│   ├── favicon.svg
│   └── logo-*.svg
├── src/
│   ├── App.tsx             # ordine sezioni
│   ├── main.tsx
│   ├── index.css           # satin-glass-card e utility
│   ├── types.ts
│   ├── lib/elementorForm.ts
│   ├── hooks/useInfiniteCarousel.ts
│   ├── data/clientLogos.ts
│   ├── assets/
│   │   ├── agenti/         # foto consulenti Retail Dept.
│   │   ├── stock/          # foto sezioni narrative / processo
│   │   └── hero/           # loghi trust (immobiliare.it, Google, Confindustria)
│   └── components/         # sezioni UI (vedi sotto)
├── dist/                   # build produzione (non versionata)
├── WORDPRESS-UPLOAD.md
├── DOCUMENTAZIONE.md       # questo file
├── README.md
└── package.json
```

---

## 4. Mappa sezioni (ordine pagina)

| # | Componente | ID / note |
|---|---|---|
| 1 | `Header` | CTA → scroll a `#valutazione-form` |
| 2 | `Hero` + `ValuationForm` | H1 claim + form consulenza |
| 3 | `ValuePropBar` | Fascia oro trust |
| 4 | `LogoMarquee` | Brand clienti in loop |
| 5 | `ProcessSection` | Metodo in 5 fasi (carousel) |
| 6 | `VisibilityBanner` | Claim visibilità |
| 7 | `StorySection` | Chi siamo + A chi ci rivolgiamo |
| 8 | `ClaimsSection` | KPI + claim track record |
| 9 | `MarketDataTableSection` | 4 specializzazioni |
| 10 | `MethodComparisonSection` | Josas vs agenzia tradizionale |
| 11 | `ConsultantsSection` | Carousel agenti Retail Dept. |
| 12 | `FaqSection` | 10 FAQ (2 colonne desktop / carousel mobile) |
| 13 | `Footer` | Contatti + privacy |

---

## 5. Copy e positioning (stato attuale)

### Target (Company Profile)

1. **Proprietari** — valutazione, posizionamento, promozione, interlocutori, tutela asset  
2. **Aziende e Brand** — ricerca location, sviluppo rete, rinegoziazione  
3. **Investitori** — scouting, analisi opportunità, trattativa, due diligence  

### Specializzazioni (macro-aree)

Retail · Capital Market · Corporate · Hospitality  

*(Niente verticali Luxury / Food / GDO / Mass Market in pagina.)*

### Metodo ufficiale (5 fasi)

1. Analisi del cliente  
2. Analisi di mercato e flussi  
3. Strategia e ricerca  
4. Trattativa e verifica  
5. Closing e follow-up  

### Hero

- **H1:** «Ogni asset commerciale ha un potenziale. Noi lo trasformiamo in valore.»  
- **Sottotitolo / fascia oro:** «Da più di 20 anni…»  
- Background: foto **focus negozio/vetrina** (desktop + mobile separati)

### KPI (ClaimsSection)

- +841 M€ operazioni gestite  
- +550 clienti  
- 120 gg tempo medio di closing  

### Contatti footer

`Via della Fontanella di Borghese, 35 — 00186 Roma`  
Tel `+39 06 83778299` · `info@josasimmobiliare.com`

### Form — obiettivi

1. Voglio vendere un immobile commerciale  
2. Voglio acquistare un immobile commerciale  
3. Voglio affittare un immobile commerciale  
4. Voglio acquistare un'attività commerciale  
5. Voglio cedere la mia attività commerciale  

Invio → Elementor Pro (post `5690`, form `9d10411`) → redirect `./grazie.html`

---

## 6. Design system (estratto)

| Token | Valore |
|---|---|
| Navy scuro | `#031c42` |
| Navy | `#1D3258` / `#1c3258` |
| Oro | `#A8834C` |
| Testo body | `#44474e` |
| Font | Montserrat (Google Fonts) |

- Card target e blocchi KPI: **sfondo navy**, titoli/testi bianchi, accenti oro  
- Hero bullet box: classe CSS `.satin-glass-card` (vetro satinato opaco)  
- Carousel metodo: titoli con altezza minima fissa per allineamento desktop  

---

## 7. Immagini chiave

| Uso | File | Nota |
|---|---|---|
| Hero desktop | `public/hero/hero-bg.webp` | Focus vetrina/negozio |
| Hero mobile | `public/hero/hero-bg-mobile.webp` | Crop dedicato |
| Chi siamo | `src/assets/stock/story-agenzia.jpg` | Interno centro commerciale |
| A chi ci rivolgiamo | `src/assets/stock/story-clienti.jpg` | Agente + clienti davanti a negozio (contesto commerciale) |
| Consulenti | `src/assets/agenti/*` | PNG/WebP Retail Dept.; Teresa = PNG Photoroom senza ritocco colore |

---

## 8. Deploy e pubblicazione

### Anteprima Netlify

- Site: `josas-commerciale-preview`  
- URL: https://josas-commerciale-preview.netlify.app/  
- Deploy: `npx netlify-cli deploy --dir=dist --prod` (dopo `npm run build`)

### WordPress / hosting

Vedi **`WORDPRESS-UPLOAD.md`**.

Sintesi: `npm run build` → caricare **contenuto** di `dist/` (non `node_modules`, non `src`).

---

## 9. Storico interventi principali

1. **Struttura landing** — sezioni, carousel, form Elementor, trust bar, FAQ  
2. **UI hero** — satin glass, allineamenti, loghi trust  
3. **Consulenti** — foto team, dimensioni card mobile/desktop, PNG Teresa as-is  
4. **Target & copy** — allineamento a Company Profile + pagina live  
5. **Metodo 5 fasi** — rimozione label “FASE”, allineamento card desktop  
6. **Colori** — card target e KPI su navy (contrasto su bianco)  
7. **Claim/KPI** — sezione dedicata senza doppione H1  
8. **Immagini** — solo contesto commerciale (negozi, mall, agent+clienti retail)  
9. **Footer** — indirizzo ufficiale Via della Fontanella di Borghese  

---

## 10. Cosa non versionare / non caricare online

- `node_modules/`  
- `dist/` (rigenerabile; in git è ignorato)  
- `.env` / segreti  
- `.netlify/`  
- screenshot temporanei (`logo-align-check*.png`)  

---

## 11. Checklist post-clone (GitHub Desktop)

1. Clona il repo privato con GitHub Desktop  
2. Nella cartella progetto: `npm install`  
3. `npm run dev` per sviluppare, oppure `npm run build` per produrre `dist/`  
4. Per aggiornare Netlify: build + `netlify deploy --dir=dist --prod`  
5. Per WordPress: carica il contenuto aggiornato di `dist/`  

---

*Ultimo aggiornamento documentazione: settembre 2026.*
