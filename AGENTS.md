# AGENTS.md: Projektregeln für KI-Agenten (FitCheck)

Zentrale Anweisungsdatei für alle Coding-Agents in diesem Projekt (GitHub Copilot, Codex, Claude Code …).
Claude Code liest sie über [CLAUDE.md](CLAUDE.md) automatisch ein. Sie fasst die verbindlichen Regeln aus
dem Master-Prompt ([docs/prompts/00_master-prompt.md](docs/prompts/00_master-prompt.md)) zusammen und wird
laufend ergänzt. Wer hier arbeitet (Mensch oder KI), hält sich daran.

## Links

- Repository: https://github.com/ledinams/fitcheck
- Deployte App (Netlify): https://fitcheck-ledinams.netlify.app
- Referenz-Mockup (Figma, Übung 10): [docs/mockup/](docs/mockup/)
- Offene und erledigte Aufgaben: https://github.com/ledinams/fitcheck/issues
- Usability-Test: [docs/usability/issues.md](docs/usability/issues.md)

## Projekt in einem Satz

FitCheck ist ein digitaler Kleiderschrank mit Outfit-Generator, Community-Bewertungen und Fit-Battles.
Es ist ein Prototyp für das Modul Prototyping (ZHAW, HS26). Der Verfasser (Wirtschaftsinformatik, 3. Semester)
muss **jede Zeile Code verstehen und erklären können**.

## Befehle

```bash
npm run dev      # Entwicklungsserver (http://localhost:5173)
npm test         # Unit-Tests (Test-Runner von Node.js, kein Zusatzpaket)
npm run build    # Produktions-Build, muss nach JEDEM Schritt fehlerfrei durchlaufen
npm run seed     # Demo-Daten zurücksetzen (braucht .env mit DB_URI)
```

## Stack (verbindlich, nicht abweichen)

- **SvelteKit 3** (`@sveltejs/kit ^3`) mit **Svelte 5 Runes**, JavaScript (kein TypeScript)
- Konfiguration steht in `vite.config.js` im `sveltekit({...})`-Plugin, es gibt **keine** `svelte.config.js`
- Adapter: `@sveltejs/adapter-netlify` mit `edge: false, split: false, publish: 'build'`
- Import-Alias **`#lib`** (aus `"imports"` in `package.json`), nicht `$lib`
- Umgebungsvariablen: `src/env.js` mit `defineEnvVars`, Zugriff über `$app/env/private`
- **MongoDB Atlas** mit dem offiziellen Treiber, nur serverseitig in `src/lib/server/`
- **Kein** `await client.connect()` auf oberster Ebene (sonst bricht der Build ab)
- Daten laden mit `load()` in `+page.server.js`, ändern mit **Form Actions** + `use:enhance`
- Styling: **Bootstrap 5.3** und **Bootstrap Icons** per CDN, dazu `src/app.css` und `<style>`-Blöcke.
  Kein Tailwind, keine weiteren UI-Frameworks
- Neue npm-Pakete nur, wenn wirklich nötig, dann mit Begründung im README (Kap. 3.4.2) und Lizenz im Anhang (Kap. 7)

## Code-Stil

- **Einfach vor clever.** Lieber drei klare Zeilen als ein verschachtelter Einzeiler.
- **Kurze deutsche Kommentare**, die erklären, *was* passiert und *warum* (Schweizer Schreibweise: «ss» statt «ß»).
- Nur Svelte-5-Syntax: `$props()`, `$state`, `$derived`, `$effect`, `onclick={...}`, `{@render children()}`.
  **Nie** Svelte 4: kein `export let`, kein `$:`, kein `on:click`, keine Stores für Seiten-Daten.
- Logik, die man erklären muss, gehört in **reine Funktionen** (`src/lib/outfitLogic.js`, `src/lib/stats.js`)
  und bekommt einen Test in `tests/`.
- Eigene CSS-Klassen dürfen **nicht** wie Bootstrap-Klassen heissen (z. B. nie `.row`, `.card`, `.toast`, `.small`).
- Unsicher bei einer API von SvelteKit 3 / Svelte 5? Dann im installierten Paket nachschauen
  (`node_modules/@sveltejs/kit/types/index.d.ts`) statt zu raten, und die Unsicherheit ansprechen.

## Datenbank-Regeln

- Alle DB-Funktionen liegen in `src/lib/server/db/*.js` und werden in `src/lib/server/db.js` gesammelt.
  Seiten rufen sie so auf: `import db from '#lib/server/db.js'` → `db.getItems(...)`.
- Jede DB-Funktion hat `try/catch` und gibt IDs als **String** zurück.
- Fremdschlüssel (`ownerId`, `imageId`, Slots, `outfitId`, `userId`) werden als String gespeichert.
- **Jede Action prüft auf dem Server**, ob das Objekt dem eingeloggten User gehört
  (`ownerId === locals.user.id`), bevor etwas geändert oder gelöscht wird.
- Validierung in jeder Action mit `fail(400, { error, values })`, das Formular behält die Eingaben.
- Keine Secrets im Repository: `DB_URI` steht nur in `.env` (lokal) bzw. in Netlify.
- Demo-Daten stehen in `src/lib/server/demo/`. Die App legt sie in einer neuen Datenbank selbst an und setzt sie
  zurück, sobald sie älter als 7 Tage sind (`src/lib/server/db/demo.js`). Zeitangaben dort immer als «vor x Tagen», nie als festes Datum.

## Design («Apple-Stil» nach dem Mockup aus Übung 10)

Seit dem 01.12.2026 gilt das helle, reduzierte Design aus dem Mockup. Der Abschnitt «Design» im
Master-Prompt (dunkles Streetwear-Design) ist damit überholt.

**Tokens (in `src/app.css`)**

| Token | Wert | Verwendung |
|---|---|---|
| `--fc-bg` | `#ffffff` | Seitenhintergrund |
| `--fc-card` | `#f4f4f2` | Karten und Kacheln (warmes Hellgrau) |
| `--fc-surface` | `#ffffff` | weisse Fläche auf einer grauen Karte (Inputs, Buttons, Bilder) |
| `--fc-ink` | `#111111` | Text, Primärbuttons, aktive Zustände |
| `--fc-muted` | `#6e6e73` | gedämpfter Text |
| `--fc-accent` | `#ff5b2e` | Orange, der EINE Akzent (vergessene Teile, Flammen, Schalter, «Live») |
| `--fc-accent-text` | `#c93a12` | dunkleres Orange für kleinen Text (Kontrast) |
| `--fc-danger` | `#d92d32` | Rot, nur für Löschen und Fehler |
| `--fc-danger-text` | `#a11c21` | dunkleres Rot für Fehlertexte (Kontrast auf Grau und Rosa) |
| `--fc-radius` | `24px` | grosse Rundungen (Karten), `--fc-radius-sm` = 14 px (Buttons, Inputs) |

**Regeln**

- **Weniger ist mehr:** viel Weissraum, keine Farbverläufe, keine Rahmen um Karten, Schatten nur für
  schwebende Elemente (Menü, Dialog, Toast).
- **Ein Primärbutton pro Ansicht:** schwarz (`.btn-primary`). Nebenaktionen sind hellgrau (`.btn-ghost`),
  «Löschen» ist ein roter Text-Button (`.btn-text-danger`).
- **Orange sparsam:** nur dort, wo es etwas zu tun oder zu beachten gibt. Nie als Fläche für Buttons.
- **Schrift:** Systemschrift (auf Apple-Geräten San Francisco), sonst «Inter» (Google Fonts, OFL).
  Titel fett und eng gesetzt, normale Gross-/Kleinschreibung (keine Versalien-Titel).
- **Icons statt Emojis:** Bootstrap Icons, dazu die zwei selbst gezeichneten Icons `HangerIcon`
  (Kleiderbügel) und `GhostIcon` (Gespenst = «vergessen»). Keine Emojis in der Oberfläche.
- **Bausteine aus `app.css` wiederverwenden** statt neu erfinden: `.fc-card`, `.fc-card-outline`,
  `.fc-chip`, `.fc-segments`, `.fc-badge`, `.fc-round-btn`, `.fc-topbar` / `.fc-back`, `.fc-grid`.
- Auf einer grauen Karte sind Inputs, Chips und `.btn-ghost` automatisch weiss (Regeln `.fc-card ...`).
- Motion dezent und schnell (max. 600 ms), `prefers-reduced-motion` respektieren.
- Was unten am Bildschirmrand klebt (Navigation, Meldungen), rechnet `var(--fc-badge)` dazu: Platz für das Zeichen
  «Powered by Netlify», das die Live-App unten rechts einblendet.
- CSS ohne `-webkit-` schreiben, der Build ergänzt es selbst. Steht beides da, kann die normale Zeile wegfallen.

## Usability-Regeln (wichtiger als Effekte)

- Jede Aktion gibt sichtbares Feedback: Toast (Rückgabe `{ message }` oder `setFlash(...)` vor einem Redirect),
  Inline-Fehlermeldung, Lade-Zustand am Button (`SubmitButton`).
- Leerzustände mit `EmptyState` und einem klaren nächsten Schritt.
- Bestätigung vor dem Löschen (`ConfirmDialog`).
- Touch-Ziele mind. 44 px, Labels für alle Inputs, sichtbarer Fokus, Alt-Texte.
- Einheitliche Begriffe: immer **«Teil»** (nie «Item» oder «Kleidungsstück» in der Oberfläche), «Outfit»,
  «Würfeln» (nie «Shuffle»), «Behalten» (nie «Sperren»), «Vergessen» (nie «Schrankhüter»), «Heute getragen».
- Barrierefreiheit nach WCAG 2.1 AA: sichtbarer Text steckt auch im Namen für Screenreader, Titel-Ebenen ohne
  Lücke, alles mit der Tastatur bedienbar, bei 320 px Breite kein seitliches Scrollen.
- Kontrast: Text mind. 4.5:1, grosse Zahlen und Icons mind. 3:1 (bei neuen Farben nachrechnen).
- Sprache der App: Deutsch, locker, aber verständlich. Kurze Sätze, keine Gedankenstriche.

## Arbeitsweise

1. Kleine Schritte: pro Schritt ein Issue, danach `npm test` und `npm run build`. Für Probleme aus dem
   Usability-Test gibt es den Skill [usability-issue](.claude/skills/usability-issue/SKILL.md) mit festem Ablauf.
2. Nach jedem Schritt eine sprechende Commit-Message vorschlagen (`feat:`, `fix:`, `style:`, `test:`, `docs:`,
   `chore:`), mit `closes #Nummer`, wenn sie ein Issue löst. Committen und pushen nur, wenn der Verfasser es sagt.
   Grössere Änderungen gehen über einen Branch und einen Pull Request nach `main`.
3. Nach jedem Schritt in 3 bis 5 Sätzen erklären, was gebaut wurde und welches Konzept dahintersteckt.
4. Jeden Schritt in [docs/ki-log.md](docs/ki-log.md) eintragen (Datum, Modell, Auftrag, was gemacht wurde, was nicht geprüft ist).
5. Keine fremden Bilder, Fonts oder Icons ohne Lizenz. Alles Verwendete steht im README-Anhang (Kap. 7).
6. Das Referenz-Mockup aus Übung 10 liegt in `docs/mockup/`. Layout, Flows und Gestaltung richten sich
   danach. Bewusste Abweichungen werden im README (Kap. 3.4.1) begründet.
7. Deployment: Netlify baut bei jedem Push auf `main` automatisch (Einstellungen in `netlify.toml`). Vorher
   laufen Tests und Build in GitHub Actions ([.github/workflows/](.github/workflows/)). Danach die Live-App auf
   Handy-Breite öffnen, denn dort ist einiges anders als mit `npm run dev` (Netlify-Zeichen, echte Datenbank, verkleinertes CSS).
   `DB_URI` ist nur in Netlify gesetzt (Site configuration → Environment variables), nie im Repository.
8. Nichts erfinden: Beobachtungen, Zahlen und Zitate aus dem Usability-Test bleiben, wie sie protokolliert sind.
   Korrigiert wird nur, was der Verfasser bestätigt hat, und immer mit Datum und Vermerk.
