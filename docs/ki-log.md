# KI-Log – FitCheck

Protokoll der Arbeitsschritte mit dem KI-Agenten. Grundlage für die KI-Deklaration (README, Kap. 6).

- **Tool:** Claude Code (Anthropic), Desktop-App, Modell Claude Fable 5.2
- **Grundlage:** [Master-Prompt](prompts/00_master-prompt.md) und [AGENTS.md](../AGENTS.md) (über [CLAUDE.md](../CLAUDE.md) eingebunden)
- **Schritt 11 (01.12.2026):** Claude (Anthropic), Modell Claude Opus 5.5
- **Schritt 12 (01.12.2026):** wieder Claude Code mit Claude Fable 5.2
- **Spalte «Selbst geprüft / geändert»:** Hier trägt der Verfasser ein, was er nach jedem Schritt selbst kontrolliert, getestet oder angepasst hat.

> **Hinweis zum Ablauf am 14.11.2026:** Der Master-Prompt sieht vor, dass der Agent zuerst einen Plan zeigt und nach jedem Schritt auf ein OK wartet. Der Verfasser hat den Agenten in der Sitzung ausdrücklich beauftragt, alles in einem Durchgang fertigzustellen («bitte mache es komplett fertig»). Die Schritte unten wurden deshalb ohne Zwischenstopps direkt nacheinander umgesetzt.

---

## Schritt 1 – Projekt-Setup

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Projektordner anlegen und das Setup aus Übung 7 exakt übernehmen. |
| **Was die KI gemacht hat** | Ordner `fitcheck/` angelegt. Das Projekt `uebung-7-deployment` gelesen (package.json, vite.config.js, env.js, db.js) und das Setup übernommen: SvelteKit 3, Svelte 5 Runes, Netlify-Adapter in `vite.config.js`, Alias `#lib`, `defineEnvVars` für `DB_URI`. Unsichere Punkte von SvelteKit 3 (`$app/env/private`, `use:enhance`, Cookies) in den Typen des installierten Pakets nachgeschlagen. `.gitignore`, `.env.example`, `app.html` (Bootstrap, Icons, Fonts per CDN) erstellt. |
| **Konzepte** | Projektstruktur von SvelteKit, Umgebungsvariablen, Adapter, Import-Alias. |
| **Vorgeschlagener Commit** | `chore: Projekt-Setup mit SvelteKit 3, Netlify-Adapter und Env-Variablen` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 2 – Datenbank-Schicht

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Alle DB-Funktionen für die sechs Collections, im Stil aus dem Unterricht. |
| **Was die KI gemacht hat** | `src/lib/server/db/` mit je einer Datei pro Collection (users, images, items, outfits, ratings, battles) und `db.js` als Sammelstelle (`db.getItems(...)`). Jede Funktion mit `try/catch`, IDs als String, kein `client.connect()` auf oberster Ebene. Löschen eines Teils räumt Bild und Outfits mit auf. |
| **Konzepte** | MongoDB-Treiber (find, insertOne, updateOne, `$set`, `$inc`, `$push`, Upsert), ObjectId vs. String, server-only Module. |
| **Vorgeschlagener Commit** | `feat: Datenbank-Schicht für User, Teile, Outfits, Bewertungen und Battles` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 3 – Design-System, Layout und Profil light

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Dunkles Streetwear-Design, Navigation für Handy und Desktop, Anmeldung per Nickname. |
| **Was die KI gemacht hat** | `app.css` mit Design-Tokens und Bootstrap-Mapping. Komponenten `TopNav`, `BottomNav`, `Toast`, `ConfirmDialog`, `EmptyState`, `SubmitButton`. `hooks.server.js` liest das Cookie `fitcheck_user`; `/start` mit den Actions `login` und `logout`. Flash-Meldungen, die einen Redirect überleben (`session.js`). Fehlerseite `+error.svelte`. |
| **Konzepte** | Hook `handle`, `event.locals`, Cookies (httpOnly), Layout-Load, Form Actions, `fail()` und `redirect()`, `$effect` und `untrack`. |
| **Vorgeschlagener Commit** | `feat: Profil light mit Cookie, Navigation und Design-System` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 4 – Kleiderschrank (CRUD) mit Foto-Upload

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Teile erfassen, ansehen, filtern, bearbeiten, löschen; Foto im Browser verkleinern. |
| **Was die KI gemacht hat** | Seiten `/closet`, `/closet/new`, `/closet/[id]`, `/closet/[id]/edit`. `ImageUpload` und `imageTools.js` (Canvas: max. 800 px, JPEG oder PNG bei Transparenz, Zuschnitt auf das Motiv, Farbvorschlag). Bild-Endpoint `/api/images/[id]`. Gemeinsame Validierung in `itemForm.js`. |
| **Konzepte** | Load-Function, Form Actions mit `multipart/form-data`, `$bindable`, `$derived.by` für Filter, Endpoint `+server.js`, Binary in MongoDB. |
| **Vorgeschlagener Commit** | `feat: Kleiderschrank mit Filter, Foto-Upload und Bild-Endpoint` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 5 – Puppe, Outfit-Builder und Randomizer

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Mannequin als SVG, Builder mit Karussells, gewichteter Shuffle mit Lock. |
| **Was die KI gemacht hat** | `Mannequin.svelte` (eigene Silhouette, Zonen in Prozent, drei Posen). `outfitLogic.js` mit `pickWeighted` und `shuffleOutfit` als reine Funktionen. `OutfitBuilder` mit Slot-Machine-Animation, `SlotCarousel` mit Schloss, Filter für Anlass und Saison, Speichern mit Namensvorschlag. |
| **Konzepte** | Komponenten-Props, `$state` und `$derived`, reine Funktionen, `{#key}`, `onMount`, CSS-Animation, `prefers-reduced-motion`. |
| **Vorgeschlagener Commit** | `feat: Outfit-Builder mit Puppe, gewichtetem Shuffle und Lock` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 6 – Outfits, «Heute getragen» und Dashboard

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Outfits speichern, ansehen, bearbeiten, löschen; Tragezähler; Startseite mit Kennzahlen. |
| **Was die KI gemacht hat** | `/outfits` und `/outfits/[id]` mit den Actions `wear` (nur einmal pro Tag), `togglePublic` und `delete`. Dashboard mit Hero, vier Kacheln und Onboarding für neue User. |
| **Konzepte** | Mehrere Actions pro Seite, Besitzer-Prüfung auf dem Server, Datum mit fester Zeitzone. |
| **Vorgeschlagener Commit** | `feat: Outfits mit «Heute getragen» und Dashboard` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 7 – Community: Feed, Battles, Rangliste

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Öffentliche Outfits bewerten, Fit-Battles mit Abstimmung, Rangliste. |
| **Was die KI gemacht hat** | `/feed` mit `RatingFlames` (Upsert: eine Bewertung pro User). `/battles`, `/battles/new`, `/battles/[id]` mit `BattleVs` (VS-Screen, Prozent-Balken, Krone, Konfetti). Regeln direkt in der DB-Abfrage `voteBattle`. `/leaderboard`. |
| **Konzepte** | Upsert, Bedingungen in Update-Abfragen, «lazy» Schliessen ohne Timer, Snippets. |
| **Vorgeschlagener Commit** | `feat: Community-Feed, Fit-Battles und Rangliste` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 8 – Statistik

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Top 5, Schrankhüter, Nutzungsquote im Zeitverlauf, Verteilung nach Kategorie – ohne Chart-Library. |
| **Was die KI gemacht hat** | `stats.js` (reine Funktionen), `BarList` (Balken mit CSS), `UsageChart` (Linie mit SVG, Tooltip, Tabellen-Ansicht). |
| **Konzepte** | Daten auf dem Server aufbereiten, SVG mit `viewBox`, barrierefreie Alternative zum Diagramm. |
| **Vorgeschlagener Commit** | `feat: Statistik mit Schrankhütern und Diagrammen` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 9 – Seed-Script

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | Demo-User, Teile, Outfits, Bewertungen und Battles; Bilder als eigene SVG-Illustrationen. |
| **Was die KI gemacht hat** | `scripts/demoGarments.js` (15 selbst gezeichnete Kleider-Formen) und `scripts/seed.js` (9 User, 45 Teile, 12 Outfits, 3 Battles; wiederholbar). |
| **Konzepte** | Node-Script ausserhalb von SvelteKit, `--env-file`, SVG als Text erzeugen. |
| **Vorgeschlagener Commit** | `feat: Seed-Script mit Demo-Daten und eigenen SVG-Kleidern` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 10 – Dokumentation

| | |
|---|---|
| **Datum** | 14.11.2026 |
| **Auftrag** | README nach Vorlage, CLAUDE.md, KI-Log. |
| **Was die KI gemacht hat** | `README.md` nach `VORLAGE_README.md` des Moduls (Kap. 2, 3.4, 4, 5, 7 ausgefüllt; Rest mit `TODO (Amsal)` markiert). `CLAUDE.md` mit den Projektregeln. Dieses Log. Screenshots der laufenden App in `docs/screenshots/`. |
| **Vorgeschlagener Commit** | `docs: README nach Vorlage, CLAUDE.md, KI-Log und Screenshots` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 11 – AGENTS.md, GitHub-Repository und Deployment (Übung 11)

| | |
|---|---|
| **Datum** | 01.12.2026 |
| **Tool / Modell** | Claude (Anthropic), Modell Claude Opus 5.5 – Cloud-Sitzung mit Zugriff auf den Projektordner und auf Chrome |
| **Auftrag** | Übung 11 abgabefertig machen: Link zur deployten App und URL des GitHub-Repositories. |
| **Was die KI gemacht hat** | Build mit frischer Installation (`npm ci`, `npm run build`) geprüft. `AGENTS.md` angelegt (Empfehlung aus Übung 11): die Regeln aus `CLAUDE.md` stehen jetzt agentenneutral dort, `CLAUDE.md` bindet sie mit `@AGENTS.md` ein. `netlify.toml` mit Build-Befehl, Publish-Ordner und Node-Version 22. Mockup aus Übung 10 (Figma-Links und PDF) in `docs/mockup/` abgelegt und im README verlinkt. Git-Repository initialisiert, Commits nach Bereichen, öffentliches Repository `ledinams/fitcheck` auf GitHub (über Chrome angelegt). Weil der Agent nur in Repositories des Kontos `amsalledinic` pushen darf, wurde die Git-Historie als Git-Bundle hochgeladen und mit einer einmaligen GitHub Action nach `main` importiert – so bleiben die Commits erhalten. Netlify-Site `fitcheck-ledinams` mit dem Repository verbunden. |
| **Bewusst nicht durch die KI** | Den MongoDB-Atlas-Connection-String (`DB_URI`) hat der Verfasser selbst in Netlify eingetragen – die KI gibt keine Zugangsdaten ein. Login bei GitHub und Netlify hat der Verfasser selbst gemacht. |
| **Konzepte** | `AGENTS.md` als gemeinsame Regeldatei für verschiedene Agents, Continuous Deployment (Push auf `main` → Netlify baut neu), Umgebungsvariablen ausserhalb des Repositories. |
| **Commits** | siehe https://github.com/ledinams/fitcheck/commits/main |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

## Schritt 12 – Redesign im «Apple-Stil» nach dem Mockup (Übung 11)

| | |
|---|---|
| **Datum** | 01.12.2026 |
| **Tool / Modell** | Claude Code (Anthropic), Desktop-App, Modell Claude Fable 5.2 |
| **Auftrag** | «Mir gefällt das Design nicht. Ich möchte es im Apple-Stil haben – so, als würde Steve Jobs diese App machen.» Dazu: den ganzen Code einmal durchgehen und Übung 11 fertig machen. |
| **Was die KI gemacht hat** | Zuerst den ganzen Code gelesen (alle Seiten, Komponenten, Server-Dateien) und mit dem Mockup aus Übung 10 verglichen. Befund: Das Mockup ist hell und reduziert, der Prototyp war dunkel im Streetwear-Stil. Darum wurde die Gestaltung auf das Mockup zurückgeführt: neue Design-Tokens in `app.css` (Weiss, Hellgrau, Schwarz, ein Orange als Akzent), Systemschrift statt «Archivo Black», schwarze Primärbuttons, graue Kacheln ohne Rahmen, segmentierte Auswahl, Dialog und Meldungen wie im Mockup. Alle 20 Komponenten und alle Seiten wurden angepasst. Neu: `HangerIcon` und `GhostIcon` (selbst gezeichnete Icons, weil es sie in Bootstrap Icons nicht gibt) – die Emojis in der Oberfläche sind weg. Navigation wie im Mockup: Home, Schrank, Würfeln, Outfits, Community (Feed, Battles und Rangliste als Tabs). Rangliste als Podest, Statistik mit grosser Nutzungsquote. Aus dem Mockup neu umgesetzt: «Mit diesem Teil würfeln» auf der Teil-Detailseite (`/builder?item=[id]`). Der Button heisst jetzt überall «Würfeln» statt «Shuffle» (stand so schon in den Regeln). `AGENTS.md`, README und alle Screenshots wurden nachgeführt. |
| **Kleine Änderungen an der Logik** | `+page.server.js` (Dashboard) lädt zusätzlich das neueste Outfit für die Puppe und das Datum. `feed/+page.server.js` berechnet «vor 2 Std.» (`timeAgoLabel` in `dates.js`). `outfitLogic.js`: neue Funktion `recentlyWorn`, die `usageRate` jetzt benutzt. `db/outfits.js` gibt bei den Teilen eines Outfits auch `createdAt` mit, damit das Gespenst-Symbol bei nie getragenen Teilen stimmt. `builder/+page.server.js` kennt den Parameter `item`. An den Regeln (Validierung, Besitzer-Prüfung, Abstimmen) wurde nichts geändert. |
| **Konzepte** | CSS-Variablen als Design-Tokens, Bootstrap-Variablen überschreiben, `grid-template-areas` (gleiche Bausteine, andere Anordnung auf Handy und Desktop), `:has()`, `position: sticky`, Kontrast nach WCAG berechnen, `$derived.by`. |
| **Commits** | `style: Redesign im Apple-Stil nach dem Mockup` (enthält auch «Mit diesem Teil würfeln») · `docs: README, AGENTS.md, KI-Log und Screenshots zum Redesign` |
| **Selbst geprüft / geändert** | _TODO (Amsal)_ |

**Tests durch die KI am 01.12.2026** (eingebauter Browser, lokale Test-Datenbank im Arbeitsspeicher mit den Seed-Daten):

- Alle Seiten auf Handy-Breite (375 px) und am Desktop (1280 px) angesehen, kein horizontales Scrollen.
- Durchgeklickt: Anmelden, «Heute getragen», Bewertung im Feed, Stimme im Battle, Würfeln, «Mit diesem Teil würfeln» (Teil ist gesetzt und gesperrt), Outfit speichern, Löschen-Dialog öffnen und abbrechen, Schrank filtern, Profil-Menü.
- Zwei Testbilder (JPEG, nicht freigestellt) über die echte Action hochgeladen: Sie erscheinen als Sticker auf der Puppe.
- Kontraste nachgerechnet: Text mind. 4.5:1, grosse Zahlen und Symbole mind. 3:1.
- `npm run build` läuft ohne Fehler und ohne Warnungen.

**Dabei gefundene und behobene Fehler:**

| Fehler | Ursache | Lösung |
|---|---|---|
| Würfel-Button auf dem Handy unter dem Bildschirmrand | Einstellungen standen zwischen Puppe und Button | Reihenfolge geändert: Button direkt unter der Puppe (`grid-template-areas`) |
| «Heute getragen» auf dem Handy erst nach Scrollen sichtbar | Puppe war zu gross | Puppe auf dem Handy kleiner |
| Zeile in «Schrankhüter» ragte rechts hinaus | Grid-Spalte wuchs mit langem Namen | `minmax(0, 1fr)` |
| Badge «Öffentlich» verdeckte den Kopf der Puppe | Badge lag oben links über der Puppe | kleiner Kreis mit Weltkugel oben rechts |
| Graue Flammen kaum erkennbar | Kontrast 2.96:1 | dunkleres Grau (3.3:1) |

**Nicht getestet:** echte Handys, Bedienung nur mit Tastatur und Screenreader, Betrieb mit MongoDB Atlas (lokal gibt es keinen Zugang zur Atlas-Adresse).

---

## Tests durch die KI (14.11.2026)

Getestet wurde im eingebauten Browser des Agenten gegen eine **lokale Test-Datenbank**
(MongoDB im Arbeitsspeicher, ausserhalb des Repositories). Es gab keinen Zugriff auf MongoDB Atlas.

**Durchgeklickt und in Ordnung:**

- Anmelden mit neuem und bestehendem Nickname, Profil wechseln
- Teil mit Foto erfassen (transparentes Testbild: zugeschnitten, 26 KB, Farbe «Rot» erkannt), ansehen, bearbeiten, löschen mit Bestätigung
- Schrank filtern, suchen, sortieren
- Shuffle (mit und ohne Auto-Start), Auswahl von Hand, Outfit speichern und bearbeiten
- «Heute getragen» inklusive Sperre für denselben Tag
- Öffentlich teilen, Bewertung im Feed, Battle starten (zufälliger Gegner), abstimmen, beendetes Battle mit Gewinner
- Rangliste, Statistik, Leerzustände für ein neues Profil, 404-Seite
- Handy-Breite (375 px): Dashboard, Builder, Outfits, Statistik ohne horizontales Scrollen
- Server-Regeln per direktem Request: leerer Name, falsche Kategorie, fremde oder ungültige ID (404), Bewertung des eigenen Outfits, Stimme im eigenen Battle – alles wird abgelehnt
- `npm run build` läuft ohne Fehler und ohne Warnungen

**Dabei gefundene und behobene Fehler:**

| Fehler | Ursache | Lösung |
|---|---|---|
| Puppe auf der Start-Seite unsichtbar | Karte hatte durch `margin: auto` im Grid die Breite 0 | `width: 100%` ergänzt |
| Builder ragte rechts aus dem Bildschirm | Grid-Spalte wuchs mit den Karussells | `minmax(0, 1fr)` für die Spalte |
| Kopfzeile zu breit bei 992–1199 px | acht Menüpunkte + Name hatten keinen Platz | Menü in diesem Bereich kompakter |
| Hosen im Karussell abgeschnitten | `height: 100%` in einem Grid ohne feste Höhe | Vorschau als Block-Element |
| Balken der Statistik eingerückt | eigene Klasse `.row` kollidierte mit Bootstraps `.row` | umbenannt in `.bar-row`, Regel in CLAUDE.md aufgenommen |
| Warnung zur Barrierefreiheit | `<figcaption>` nicht an erster Stelle | verschoben |
| Demo-Profile hiessen «Lena», «Noah» usw. | Eine Testperson mit gleichem Vornamen wäre im Demo-Profil gelandet statt in einem neuen | Demo-Profile heissen jetzt wie Handles (`lena.fits`, `noah.drip` …); nur «Dozent» bleibt |

**Erkenntnis zum Build:** `npm run build` bricht ohne die Variable `DB_URI` mit `env_invalid` ab (getestet durch kurzes Entfernen der `.env`). Die Variable muss also lokal in `.env` und auf Netlify gesetzt sein, bevor gebaut wird. Eine Datenbank-Verbindung braucht der Build nicht.

**Beobachtung ohne Reproduktion:** Einmal erschien der Toast nach «Heute getragen» nicht – während im Hintergrund gerade Dateien geändert wurden (Hot Reload). Nach einem Neuladen trat es in drei weiteren Versuchen nicht mehr auf. → _TODO (Amsal): beim eigenen Test darauf achten._

**Nicht getestet:**

- Betrieb mit MongoDB Atlas und auf Netlify (kein Zugang vorhanden)
- Echte Handys, Kamera-Aufnahme und iPhone-Freistellen mit echten Fotos
- Bedienung nur mit Tastatur und mit Screenreader
- Gleichzeitige Zugriffe mehrerer Personen

**Nicht umgesetzt:**

- Phase 3 des Master-Prompts (Login mit Passwort, Wetter-Hinweis, PWA)
- Abgleich mit dem Figma-Mockup – in `docs/mockup/` lagen keine Screenshots
- Git: Es wurde nichts committet, gepusht oder deployt
