# JOSAS — Landing Immobiliare Commerciale

Landing React/Vite per acquisizione lead Commercial Real Estate Josas (proprietari, aziende/brand, investitori).

**Repo:** https://github.com/Luca-Coding/JOSAS-Landing-Commerciale (privato — *JOSAS - Landing Commerciale*)  
**Documentazione completa:** [DOCUMENTAZIONE.md](./DOCUMENTAZIONE.md)  
**Upload WordPress:** [WORDPRESS-UPLOAD.md](./WORDPRESS-UPLOAD.md)  
**Anteprima:** https://josas-commerciale-preview.netlify.app/

## Avvio rapido

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera dist/ da caricare su WP o Netlify
npm run preview  # anteprima build locale
```

## Cosa c’è in questo repo

- Sorgenti TypeScript/React (`src/`)
- Asset pubblici (`public/hero`, loghi, `grazie.html`)
- Config Vite + Tailwind
- Documentazione operativa e di prodotto

`dist/` e `node_modules/` non sono versionati: si ricostruiscono con `npm run build` / `npm install`.

## Form lead

Invio a Elementor Pro sulla pagina `/agenzia-immobiliare-commerciale/` (post `5690`, form `9d10411`). Variabili opzionali in `.env` (vedi `.env.example`).
