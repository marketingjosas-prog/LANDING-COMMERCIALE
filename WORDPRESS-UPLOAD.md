# Istruzioni caricamento WordPress — Landing Immobiliare Commerciale

## Progetto

| | |
|---|---|
| Cartella locale | `C:\Users\luket\Desktop\JOSAS\LANDING NUOVE\COMMERCIALE\Vendita Immobili` |
| Repo GitHub (privato) | **JOSAS - Landing Commerciale** → `JOSAS-Landing-Commerciale` |
| Documentazione completa | [DOCUMENTAZIONE.md](./DOCUMENTAZIONE.md) |
| Anteprima Netlify | https://josas-commerciale-preview.netlify.app/ |

## Cosa caricare su WordPress / hosting

| Cosa | Percorso |
|---|---|
| Pacchetto da pubblicare | `...\Vendita Immobili\dist\` |
| Pagina di ringraziamento | `dist\grazie.html` (già inclusa) |

**Caricare il contenuto di `dist/`** (file e sottocartelle al suo interno), non la cartella sorgente e non `node_modules/`.

Path relativi (`base: './'`): funziona in root o in sottocartella WordPress.

## Destinazione consigliata

- Sito: `https://soluzioni.josasimmobiliare.com`
- Pagina Elementor collegata al form: `/agenzia-immobiliare-commerciale/` (post ID `5690`, form ID `9d10411`)
- Endpoint form: `https://soluzioni.josasimmobiliare.com/wp-admin/admin-ajax.php`

## Passi operativi

1. In locale, dalla cartella progetto:
   ```bash
   npm install
   npm run build
   ```
2. Apri la cartella `dist/`.
3. Carica **tutto** il contenuto di `dist/` via FTP/SFTP o File Manager nella directory della pagina (o nella sottocartella scelta).
4. Verifica che siano presenti almeno:
   - `index.html`
   - `grazie.html`
   - cartella `assets/`
   - cartella `hero/` (immagini hero)
   - `favicon.svg` (se presente)
5. Apri la URL pubblica e controlla:
   - Hero + form
   - Invio form → redirect a `grazie.html`
   - Sezione consulenti (foto Teresa / Giorgio)
   - FAQ (5 domande per colonna desktop; carousel su mobile)

## Form (Elementor Pro)

Il form della landing invia già ad Elementor Pro (nessun backend Node in produzione).

Variabili opzionali in `.env` **prima** della build (vedi `.env.example`):

```
VITE_ELEMENTOR_AJAX_URL=https://soluzioni.josasimmobiliare.com/wp-admin/admin-ajax.php
VITE_THANK_YOU_URL=./grazie.html
```

Poi di nuovo: `npm run build`.

## Anteprima locale della build

```bash
npm run preview
```

Apre su `http://localhost:4173`.

## Sviluppo

```bash
npm run dev
```

Apre su `http://localhost:3000`.

## Non caricare

- `node_modules/`
- `src/`
- `.env` / file con segreti
- file di test / screenshot temporanei

Solo il contenuto aggiornato di `dist/` dopo ogni `npm run build`.
