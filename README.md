
# Nefas White (نَفَس) — MENA Wholesale (Preview)

Helseprofil (lys blå + hvit), AR/EN med RTL, B2B fokus, pall/MOQ, prisstige, compliance og “Why switch”-seksjon.

## Hvordan kjøre lokalt (privat)
1) Installer Node 18+
2) I terminal:
```bash
npm install
npm run dev
```
3) Åpne: http://localhost:3000

## Dele privat uten å publisere offisielt
### A) Vercel Preview (anbefalt, gratis)
1. Opprett et GitHub-repo og push hele denne mappen.
2. Gå til https://vercel.com → *Add New Project* → importer repo.
3. Under Project → Settings → **Environment Variables**:
   - Key: `PREVIEW_PASS`  Value: *din-hemmelige-kode*
4. Deploy → Du får en **preview-URL**. Del den som:
   `https://<ditt-prosjektnavn>-<hash>.vercel.app/?pw=<din-hemmelige-kode>`
   (Dette beskytter med et enkelt passord via `middleware.ts`.)

### B) Netlify Deploy Preview
Lignende oppsett. Legg `PREVIEW_PASS` som env variable og behold `middleware.ts`.

### C) Midlertidig deling av lokal server (ngrok)
```bash
ngrok http 3000
```
Del lenken; steng når du er ferdig.

## Hvor endrer jeg innhold?
- **Logo:** `public/logo.png`
- **Produktbilder (transparente PNG):** `public/cans/*.png`
- **Hovedside:** `app/page.tsx` (hele siden i én fil for enkelhet)
- **Farger/tema:** Tailwind-klasser i `app/page.tsx`

## Skjemasending (senere)
Per nå viser skjema kun en bekreftelses-melding. For e-post/CRM, legg til en server action eller form‑handler og koble til `nefaswhite@gmail.com`.

## Data (hardkodet nå — kobles til CMS senere)
- Pall: 8,640 bokser (72 kartonger × 120)
- MOQ: 2,880 pr smak (3 smaker pr pall)
- Engrospris-stige (USD/boks): 3.50 → 3.25 → 3.10 → 3.00
- MSRP Egypt (EGP): 399 / 449 / 499

Lykke til! — og gi beskjed om du vil ha CMS, pris-matriser per land, eller B2B‑innlogging.
