# AGENTS.md – FitCheck: Projektregeln für KI-Agenten

Zentrale Anweisungsdatei für alle Coding-Agents in diesem Projekt (GitHub Copilot, Codex, Claude Code …).
Claude Code liest sie über [CLAUDE.md](CLAUDE.md) automatisch ein. Sie fasst die verbindlichen Regeln aus
dem Master-Prompt ([docs/prompts/00_master-prompt.md](docs/prompts/00_master-prompt.md)) zusammen und wird
laufend ergänzt. Wer hier arbeitet (Mensch oder KI), hält sich daran.

## Links

- Repository: https://github.com/ledinams/fitcheck
- Deployte App (Netlify): https://fitcheck-ledinams.netlify.app
- Referenz-Mockup (Figma, Übung 10): [docs/mockup/](docs/mockup/)

## Projekt in einem Satz

FitCheck ist ein digitaler Kleiderschrank mit Outfit-Generator, Community-Bewertungen und Fit-Battles –
ein Prototyp für das Modul Prototyping (ZHAW, HS26). Der Verfasser (Wirtschaftsinformatik, 3. Semester)
muss **jede Zeile Code verstehen und erklären können**.

## Befehle

```bash
npm run dev      # Entwicklungsserver (http://localhost:5173)
npm run build    # Produktions-Build – muss nach JEDEM Schritt fehlerfrei durchlaufen
npm run seed     # Demo-Daten in die Datenbank schreiben (braucht .env mit DB_URI)
```

## Stack (verbindlich – nicht abweichen)

- **SvelteKit 3** (`@sveltejs/kit ^3`) mit **Svelte 5 Runes**, JavaScript (kein TypeScript)
- Konfiguration steht in `vite.config.js` im `sveltekit({...})`-Plugin – es gibt **keine** `svelte.config.js`
- Adapter: `@sveltejs/adapter-netlify` mit `edge: false, split: false, publish: 'build'`
- Import-Alias **`#lib`** (aus `"imports"` in `package.json`), nicht `$lib`
- Umgebungsvariablen: `src/env.js` mit `defineEnvVars`, Zugriff über `$app/env/private`
- **MongoDB Atlas** mit dem offiziellen Treiber, nur serverseitig in `src/lib/server/`
- **Kein** `await client.connect()` auf oberster Ebene (sonst bricht der Build ab)
- Daten laden mit `load()` in `+page.server.js`, ändern mit **Form Actions** + `use:enhance`
- Styling: **Bootstrap 5.3** und **Bootstrap Icons** per CDN, dazu `src/app.css` und `<style>`-Blöcke.
  Kein Tailwind, keine weiteren UI-Frameworks
- Neue npm-Pakete nur, wenn wirklich nötig – dann mit Begründung im README (Kap. 3.4.2) und Lizenz im Anhang (Kap. 7)

## Code-Stil

- **Einfach vor clever.** Lieber drei klare Zeilen als ein verschachtelter Einzeiler.
- **Kurze deutsche Kommentare**, die erklären, *was* passiert und *warum* (Schweizer Schreibweise: «ss» statt «ß»).
- Nur Svelte-5-Syntax: `$props()`, `$state`, `$derived`, `$effect`, `onclick={...}`, `{@render children()}`.
  **Nie** Svelte 4: kein `export let`, kein `$:`, kein `on:click`, keine Stores für Seiten-Daten.
- Logik, die man erklären muss, gehört in **reine Funktionen** (`src/lib/outfitLogic.js`, `src/lib/stats.js`).
- Eigene CSS-Klassen dürfen **nicht** wie Bootstrap-Klassen heissen (z. B. nie `.row`, `.card`, `.toast`, `.small`).
- Unsicher bei einer API von SvelteKit 3 / Svelte 5? Dann im installierten Paket nachschauen
  (`node_modules/@sveltejs/kit/types/index.d.ts`) statt zu raten – und die Unsicherheit ansprechen.

## Datenbank-Regeln

- Alle DB-Funktionen liegen in `src/lib/server/db/*.js` und werden in `src/lib/server/db.js` gesammelt.
  Seiten rufen sie so auf: `import db from '#lib/server/db.js'` → `db.getItems(...)`.
- Jede DB-Funktion hat `try/catch` und gibt IDs als **String** zurück.
- Fremdschlüssel (`ownerId`, `imageId`, Slots, `outfitId`, `userId`) werden als String gespeichert.
- **Jede Action prüft auf dem Server**, ob das Objekt dem eingeloggten User gehört
  (`ownerId === locals.user.id`), bevor etwas geändert oder gelöscht wird.
- Validierung in jeder Action mit `fail(400, { error, values })` – das Formular behält die Eingaben.
- Keine Secrets im Repository: `DB_URI` steht nur in `.env` (lokal) bzw. in Netlify.

## Design-Tokens (in `src/app.css`)

| Token | Wert | Verwendung |
|---|---|---|
| `--fc-bg` | `#0b0b0f` | Seitenhintergrund |
| `--fc-card` | `#16161d` | Karten |
| `--fc-text` | `#f5f5f7` | Text |
| `--fc-muted` | `#9a9aa5` | gedämpfter Text |
| `--fc-accent` | `#c6ff3d` | Electric Lime – der eine Akzent (Primärbuttons, aktive Zustände) |
| `--fc-pink` | `#ff3d8b` | Hot Pink – nur im Battle-Bereich |
| `--fc-radius` | `20px` | grosse Rundungen |

- Schriften: «Archivo Black» für Titel, «Inter» für Text (Google Fonts, OFL).
- Motion dezent und schnell (max. 600 ms), `prefers-reduced-motion` respektieren.

## Usability-Regeln (wichtiger als Effekte)

- Jede Aktion gibt sichtbares Feedback: Toast (Rückgabe `{ message }` oder `setFlash(...)` vor einem Redirect),
  Inline-Fehlermeldung, Lade-Zustand am Button (`SubmitButton`).
- Leerzustände mit `EmptyState` und einem klaren nächsten Schritt.
- Bestätigung vor dem Löschen (`ConfirmDialog`).
- Touch-Ziele mind. 44 px, Labels für alle Inputs, sichtbarer Fokus, Alt-Texte.
- Einheitliche Begriffe: immer **«Teil»** (nie «Item» oder «Kleidungsstück» in der Oberfläche), «Outfit», «Würfeln», «Heute getragen».
- Sprache der App: Deutsch, locker, aber verständlich.

## Arbeitsweise

1. Kleine Schritte: pro Schritt ein Feature, danach `npm run build`.
2. Nach jedem Schritt eine sprechende Commit-Message vorschlagen (`feat:`, `fix:`, `style:`, `docs:`, `chore:`).
   Committen und pushen nur, wenn der Verfasser es sagt.
3. Nach jedem Schritt in 3–5 Sätzen erklären, was gebaut wurde und welches Konzept dahintersteckt.
4. Jeden Schritt in [docs/ki-log.md](docs/ki-log.md) eintragen (Datum, Auftrag, was gemacht wurde, Platz für die eigene Prüfung).
5. Keine fremden Bilder, Fonts oder Icons ohne Lizenz. Alles Verwendete steht im README-Anhang (Kap. 7).
6. Das Referenz-Mockup aus Übung 10 liegt in `docs/mockup/`. Layout und Flows richten sich danach;
   bewusste Abweichungen (z. B. Farbschema) werden im README (Kap. 3.4.1) begründet.
7. Deployment: Netlify baut bei jedem Push auf `main` automatisch (Einstellungen in `netlify.toml`).
   `DB_URI` ist nur in Netlify gesetzt (Site configuration → Environment variables), nie im Repository.
