# Projektdokumentation - FitCheck

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | FitCheck – digitaler Kleiderschrank mit Outfit-Generator, Community-Bewertungen und Fit-Battles |
| Verfasser/in | Amsal Ledinic, _TODO (Amsal): Klasse_ |
| GitHub-Repository | https://github.com/ledinams/fitcheck |
| Aktuelle App | https://fitcheck-ledinams.netlify.app |
| Getestete Version | https://fitcheck-ledinams.netlify.app (Stand 16.12.2026) · Commit [`beef790`](https://github.com/ledinams/fitcheck/commit/beef790f8b7aa82a779aa0c7f204f62625278696) · Tag [`usability-test-v1`](https://github.com/ledinams/fitcheck/tree/usability-test-v1) |
| Testzugänge | Kein Passwort nötig («Profil light»). Auf der Start-Seite den Nickname **`Dozent`** eingeben: Demo-Profil mit 15 Teilen, 4 Outfits, Bewertungen und laufenden Battles. Für ein leeres Profil einen beliebigen neuen Nickname eingeben. Die Demo-Daten stammen aus dem Seed-Script (`npm run seed`) und enthalten nur unkritische, selbst erstellte Inhalte. |
| Figma / Referenz-Mockup | [Klickbarer Figma-Prototyp (Übung 10)](https://www.figma.com/proto/2NMju5L3o2Z7cleWAoSgks/FitCheck-%E2%80%93-Mockup-%C3%9Cbung-10--Amsal-Ledinic-?node-id=10-1302&starting-point-node-id=10%3A1302) · [Abgabe Übung 10 als PDF](docs/mockup/Uebung_10_UI_Prototyping_Amsal_Ledinic.pdf) |
| Weitere Artefakte [Optional] | [KI-Log](docs/ki-log.md) · [Master-Prompt](docs/prompts/00_master-prompt.md) · [Agenten-Konfiguration](AGENTS.md) · _TODO (Amsal): User Journey Map, Projektboard_ |

> **Zugriff:** Stellt sicher, dass alle Dozierenden auf das Repository, die App und die verlinkten Artefakte zugreifen können.

> **Testzugänge:** Verwendet eigens eingerichtete Testkonten mit unkritischen Daten. Bei einem öffentlichen Repository gebt ihr hier nur den vereinbarten Bereitstellungsweg an. Persönliche Passwörter, API-Schlüssel und andere Geheimnisse dürfen nicht im Repository stehen.

<!-- Zentrale Projektlinks ausschliesslich in der Projektübersicht pflegen. Spezifische Nachweise wie Codestellen oder Testprotokolle direkt im jeweiligen Fachkapitel verlinken. -->

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
  1. [Understand & Define](#31-understand--define)
  2. [Sketch](#32-sketch)
  3. [Decide](#33-decide)
  4. [Prototype](#34-prototype)
  5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

## 1. Ausgangslage

> **TODO (Amsal):** Dieses Kapitel aus Übung 8 übernehmen und ausformulieren. Die Stichworte unten stammen aus dem Master-Prompt und sind nur ein Startpunkt.

- **Problem:** Der Kleiderschrank ist voll, trotzdem hat man «nichts anzuziehen». Man trägt immer die gleichen Lieblingsteile, der Rest hängt ungenutzt im Schrank. _TODO (Amsal): Quelle Greenpeace (2025) genau angeben – rund ein Drittel der Kleidung wird selten oder fast nie getragen._
- **Ziele:** Morgens schneller ein passendes Outfit finden · vergessene Teile wieder tragen · ehrliches, spielerisches Feedback zu Outfits erhalten.
- **Primäre Zielgruppe:** Studierende und junge Erwachsene (18–30) mit vollem Kleiderschrank und wenig Zeit am Morgen.
- **Weitere Stakeholder [Optional]:** Freund:innen bzw. die Community, die Outfits bewerten und in Battles abstimmen.

## 2. Lösungsidee

FitCheck ist ein digitaler Kleiderschrank fürs Handy. Man fotografiert seine Teile, lässt sich Outfits würfeln und bestätigt mit einem Tipp, was man getragen hat. Daraus lernt die App, welche Teile oft und welche nie getragen werden.

- **Kernfunktionalität:**
  1. **Schrank füllen:** Teil fotografieren → Name und Kategorie wählen → speichern. Nur drei Pflichtfelder, damit das Erfassen schnell geht. Teile lassen sich ansehen, filtern, suchen, bearbeiten und löschen.
  2. **Outfit würfeln:** Im Builder stellt der Würfel ein Outfit auf der Puppe zusammen. Der Zufall ist **gewichtet**: Teile, die lange nicht getragen wurden, kommen öfter («Vergessene Teile zurückholen»). Einzelne Teile kann man mit einem Schloss sperren und weiterwürfeln – oder alles von Hand in den Karussells auswählen.
  3. **Speichern & «Heute getragen»:** Outfits werden gespeichert. Ein Tipp auf «Heute getragen» erhöht den Tragezähler aller Teile und setzt «zuletzt getragen» auf heute.
  4. **Überblick:** Das Dashboard zeigt Anzahl Teile, Outfits, vergessene Teile und die Nutzungsquote. Die Statistik zeigt Top-Teile, Schrankhüter und den Verlauf.
  5. **Community:** Outfits können öffentlich geteilt, im Feed mit 1–5 Flammen bewertet und in Fit-Battles gegeneinander gestellt werden.
- **Annahmen [Optional]:**
  - Wer wenig Pflichtfelder ausfüllen muss, erfasst mehr Teile (darum nur Foto, Name, Kategorie).
  - Ein gewichteter Zufall bringt vergessene Teile zurück in die Rotation, ohne dass man selbst daran denken muss.
  - Ein einziger Tipp («Heute getragen») reicht als Aufwand, damit die Trage-Daten aktuell bleiben.
  - Spielerische Elemente (Battles, Flammen) motivieren, die App regelmässig zu öffnen.
- **Abgrenzung [Optional]:**
  - Kein echtes Login mit Passwort – für den Prototyp reicht ein Nickname («Profil light»).
  - Keine automatische Bild-Freistellung und keine echte Kleider-Verformung auf der Puppe: Bilder werden in Zonen gelegt.
  - Kein Wetter-Hinweis und keine PWA-Installation (im Master-Prompt als optionale Phase 3 vorgesehen, nicht umgesetzt).
  - Keine Moderation von Inhalten, keine Kommentare, keine Benachrichtigungen.

## 3. Vorgehen & Artefakte

Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define

> **TODO (Amsal):** Aus Übung 8 übernehmen (Interviews, Recherche, Proto-Personas).

- **Zielgruppenverständnis:** _TODO (Amsal)_
- **Wesentliche Erkenntnisse:** _TODO (Amsal) – z. B. «Erfassen muss schnell gehen», How-Might-We-Fragen._

### 3.2 Sketch

> **TODO (Amsal):** Skizzen einfügen und die Varianten kurz vergleichen.

- **Variantenüberblick:** _TODO (Amsal)_
- **Skizzen:** _TODO (Amsal)_

### 3.3 Decide

> **TODO (Amsal):** Entscheid begründen, User Journey Map und Mockup-Screenshots einfügen (Ablage: [docs/mockup/](docs/mockup/)).

- **Gewählte Variante & Begründung:** _TODO (Amsal)_
- **End-to-End-Ablauf:** _TODO (Amsal)_
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _TODO (Amsal): Screenshots mit kurzen Beschreibungen_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)

> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.

- **Informationsarchitektur:**

  Die App ist in drei Bereiche gegliedert: **mein Schrank** (Teile), **meine Outfits** (würfeln, speichern, tragen) und **Community** (Feed, Battles, Rangliste).

  | Seite | Zweck |
  |---|---|
  | `/start` | Onboarding: Nickname eingeben |
  | `/` | Dashboard: «Outfit würfeln», Kennzahlen, vergessene Teile |
  | `/closet` | Kleiderschrank: Raster mit Filter, Suche, Sortierung |
  | `/closet/new` | Teil hinzufügen |
  | `/closet/[id]` | Teil-Detail mit Tragehistorie |
  | `/closet/[id]/edit` | Teil bearbeiten |
  | `/builder` | Outfit-Builder mit Würfel (`?outfit=[id]` = bestehendes Outfit bearbeiten, `?item=[id]` = mit einem bestimmten Teil würfeln) |
  | `/outfits` | Meine Outfits |
  | `/outfits/[id]` | Outfit-Detail mit «Heute getragen» |
  | `/feed` | Öffentliche Outfits bewerten |
  | `/battles`, `/battles/new`, `/battles/[id]` | Battle-Übersicht, Battle starten, VS-Screen |
  | `/leaderboard` | Rangliste «Top-Fits dieser Woche» |
  | `/stats` | Statistik |

  **Navigation (mobile-first):** Auf dem Handy liegt unten eine Bottom-Navigation mit fünf Punkten (Home, Schrank, Würfeln, Outfits, Community) – gleich wie im Mockup. «Würfeln» ist als schwarzes Quadrat in der Mitte hervorgehoben, weil es die wichtigste Aktion ist. «Community» fasst Feed, Battles und Rangliste zusammen; gewechselt wird über eine segmentierte Auswahl oben auf der Seite. Die Statistik ist über das Profil-Menü und die Zahlenreihe auf dem Dashboard erreichbar. Ab 992 px Breite ersetzt eine Top-Navigation mit sechs Punkten (dieselben fünf plus Statistik) die Bottom-Navigation. Der aktive Punkt ist schwarz und fett markiert, Detailseiten haben oben links einen «Zurück»-Link mit dem Namen der übergeordneten Seite.

- **User Interface Design:**

  | Screen | Erläuterung |
  |---|---|
  | ![Start-Seite](docs/screenshots/01-start.jpg) | **Start:** Oben die Puppe als Bühne, darunter eine klare Aussage, ein Feld und ein Button. |
  | ![Dashboard](docs/screenshots/02-dashboard.jpg) | **Dashboard (Desktop):** Begrüssung mit Datum, eine grosse Karte mit der Hauptaktion «Outfit würfeln», darunter vier Kennzahlen in einer Zeile. |
  | ![Kleiderschrank](docs/screenshots/03-schrank.jpg) | **Schrank:** Raster aus grauen Kacheln mit Suche, Sortierung und Kategorie-Chips. Das Badge «Vergessen» mit dem Gespenst markiert lange nicht getragene Teile. |
  | ![Teil hinzufügen](docs/screenshots/04-teil-hinzufuegen.jpg) | **Teil hinzufügen:** Foto mit Vorschau, darunter die Pflichtfelder Name und Kategorie. Optionale Angaben stehen abgesetzt in einer grauen Karte. |
  | ![Outfit-Builder](docs/screenshots/06-builder.jpg) | **Würfeln (Desktop):** Links die Puppe mit Pose, Filtern und dem Würfel-Button, rechts pro Slot ein Karussell mit Schloss. |
  | ![Outfit-Detail](docs/screenshots/07-outfit-detail.jpg) | **Outfit-Detail:** Die Hauptaktion «Heute getragen» ist der einzige schwarze Button. «Löschen» steht als roter Text ganz unten. |
  | ![Battle](docs/screenshots/10-battle-vs.jpg) | **VS-Screen:** Zwei Puppen, «VS» in der Mitte, ein Tipp pro Stimme. |
  | ![Handy](docs/screenshots/15-handy-dashboard.jpg) | **Dashboard (Handy):** dieselbe Seite mit Bottom-Navigation; der Würfel in der Mitte ist hervorgehoben. |

  Weitere Screenshots liegen in [docs/screenshots/](docs/screenshots/). Alle Screenshots stammen vom 01.12.2026 (nach dem Redesign) und zeigen die App mit den Demo-Daten aus dem Seed-Script. _TODO (Amsal): Nach dem Deployment bei Bedarf durch Screenshots der Live-App ersetzen._

- **Designentscheidungen:**
  - **Heller «Apple-Stil» mit einem Akzent:** Weisser Hintergrund, hellgraue Karten (`#f4f4f2`), fast schwarzer Text. Primäraktionen sind schwarze Buttons – pro Ansicht möglichst nur einer. Orange (`#ff5b2e`) ist die einzige Farbe und steht nur dort, wo es etwas zu beachten gibt (vergessene Teile, Flammen, «Live», die eigene Stimme). Als Schrift dient die Systemschrift des Geräts (auf Apple-Geräten San Francisco), sonst «Inter». Alle Farben sind CSS-Variablen in [src/app.css](src/app.css) und auf die Bootstrap-Variablen gemappt.
  - **Icons statt Emojis:** Bootstrap Icons, ergänzt durch zwei selbst gezeichnete Icons (Kleiderbügel als Logo und für «Schrank», Gespenst für «vergessen»). So sieht die App auf jedem Gerät gleich aus.
  - **Die Puppe als Herzstück:** Eine selbst gezeichnete, geschlechtsneutrale SVG-Silhouette. Teile liegen in prozentual positionierten Zonen, damit die Puppe in jeder Grösse funktioniert (Detailseite, Mini-Karte, Battle).
  - **Usability vor Effekten:** Jede Aktion gibt Feedback (Toast, Inline-Fehler, Lade-Zustand am Button). Leerzustände nennen immer den nächsten Schritt. Vor dem Löschen kommt ein Bestätigungsdialog. Touch-Ziele sind mindestens 44 px gross, Fokus ist sichtbar, `prefers-reduced-motion` schaltet Animationen ab.
  - **Einheitliche Sprache:** In der ganzen App heisst es «Teil», «Outfit», «Würfeln», «Heute getragen».
  - **Abgleich mit dem Mockup (Übung 10):** Die erste Version des Prototyps (14.11.2026) war dunkel im Streetwear-Stil gestaltet und wich damit vom hellen, reduzierten [Referenz-Mockup](docs/mockup/) ab. Am 01.12.2026 wurde die Gestaltung auf das Mockup zurückgeführt: Farben, Typografie, Bottom-Navigation, Kacheln, Listen, Bestätigungsdialog und Meldungen entsprechen jetzt den Mockup-Screens (siehe [KI-Log, Schritt 12](docs/ki-log.md)). Bewusste Abweichungen: (1) Im Builder bleibt pro Slot ein Karussell mit allen Teilen statt der Pfeile aus dem Mockup – so sieht man die ganze Auswahl auf einen Blick. (2) «Teil hinzufügen» ist ein Formular mit Chips statt einer Liste mit Auswahl-Seiten – das ist im Browser schneller zu bedienen. (3) Es gibt eine schmale Kopfzeile mit Logo und Profil-Menü, die im Mockup fehlt – darüber wechselt man das Profil. (4) Der Name des Outfits wird direkt im Builder eingegeben statt in einem eigenen Blatt. _TODO (Amsal): Begründung in eigenen Worten ergänzen._
  - **Wenig Pflichtfelder:** Farbe wird aus dem Foto vorgeschlagen, Anlass und Saison sind freiwillig. Teile ohne Angabe passen im Filter zu allem.

#### 3.4.2. Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes), JavaScript, Vite 8.
  - `@sveltejs/adapter-netlify` – Deployment auf Netlify (Vorgabe aus Übung 7).
  - `mongodb` – offizieller MongoDB-Treiber, einzige Laufzeit-Abhängigkeit. Begründung: Vorgabe des Moduls (MongoDB Atlas).
  - Bootstrap 5.3 und Bootstrap Icons per CDN. Schrift: Systemschrift des Geräts, als Ersatz «Inter» von Google Fonts.
  - **Keine weiteren npm-Pakete:** Bildverkleinerung (Canvas), Diagramme (SVG/CSS), Dialoge (`<dialog>`) und Toasts sind selbst umgesetzt.
- **Tooling:** VS Code, Git/GitHub, Netlify, MongoDB Atlas, Node.js 24. _TODO (Amsal): eigene Erweiterungen/Tools ergänzen._ Der Einsatz von KI ist in Kap. 6 beschrieben.
- **Vorgehen bei der Implementierung:** Die Umsetzung folgte den Phasen aus dem [Master-Prompt](docs/prompts/00_master-prompt.md): zuerst Setup und Datenbank-Schicht, dann Phase 1 (Profil, Schrank, Builder, Outfits, Dashboard), dann Phase 2 (Feed, Battles, Rangliste, Statistik), am Schluss Seed-Script und Dokumentation. Nach jedem Block wurde `npm run build` ausgeführt und die Funktion im Browser geprüft (Desktop- und Handy-Breite). Die einzelnen Schritte, Prüfungen und gefundenen Fehler stehen im [KI-Log](docs/ki-log.md). Zusammenspiel von eigener Arbeit und KI: siehe Kap. 6. _TODO (Amsal): eigene Prüf- und Überarbeitungsschritte ergänzen._
- **Struktur & Komponenten:**
  - **Routen:** Jede Seite besteht aus `+page.server.js` (Daten laden mit `load()`, Daten ändern mit Form Actions) und `+page.svelte` (Darstellung). Siehe [src/routes/](src/routes/).
  - **State:** Seiten-Daten kommen als Prop `data` aus `load()`. Lokaler Zustand (Filter, Auswahl im Builder) lebt in `$state`, Berechnetes in `$derived`. Der einzige globale Store ist die Toast-Liste ([src/lib/toast.svelte.js](src/lib/toast.svelte.js)).
  - **Reine Logik:** [src/lib/outfitLogic.js](src/lib/outfitLogic.js) (Randomizer), [src/lib/stats.js](src/lib/stats.js) (Auswertungen), [src/lib/dates.js](src/lib/dates.js), [src/lib/colors.js](src/lib/colors.js), [src/lib/imageTools.js](src/lib/imageTools.js) (Bildverkleinerung im Browser).
  - **Wichtige Komponenten** ([src/lib/components/](src/lib/components/)):

    | Komponente | Aufgabe |
    |---|---|
    | `Mannequin` | Puppe mit Zonen, Posen und klickbaren Slots |
    | `OutfitBuilder`, `SlotCarousel` | Builder mit Würfel, Karussell pro Slot mit Schloss |
    | `ItemForm`, `ImageUpload` | Formular für Teile, Foto-Upload mit Vorschau |
    | `ItemCard`, `OutfitCard`, `BattleCard` | Karten für Listen |
    | `BattleVs`, `RatingFlames`, `CommunityTabs` | VS-Screen, Bewertung, Community-Navigation |
    | `BarList`, `UsageChart` | Diagramme der Statistik (CSS bzw. SVG) |
    | `TopNav`, `BottomNav` | Navigation für Desktop bzw. Handy |
    | `Toast`, `ConfirmDialog`, `EmptyState`, `SubmitButton`, `FilterChips` | Feedback und Bedienelemente |
    | `HangerIcon`, `GhostIcon` | selbst gezeichnete Icons (Kleiderbügel, Gespenst für «vergessen») |

- **Daten & Schnittstellen:**
  - **Datenbank:** MongoDB Atlas, Datenbank `FitCheckDB`. Zugriff nur auf dem Server über [src/lib/server/db.js](src/lib/server/db.js), das die Funktionen aus [src/lib/server/db/](src/lib/server/db/) (eine Datei pro Collection) sammelt.

    | Collection | Felder |
    |---|---|
    | `users` | `_id, nickname, nicknameLower, createdAt` |
    | `images` | `_id, ownerId, contentType, data (Binary), createdAt` |
    | `items` | `_id, ownerId, name, category, color, colorName, occasions[], seasons[], imageId, transparent, wearCount, lastWornAt, wornDates[], createdAt, updatedAt` |
    | `outfits` | `_id, ownerId, name, slots { kopf, oberteil, jacke, hose, schuhe, accessoire }, pose, isPublic, wornDates[], createdAt, updatedAt` |
    | `ratings` | `_id, outfitId, userId, score (1–5), createdAt, updatedAt` |
    | `battles` | `_id, outfitAId, outfitBId, userAId, userBId, votes[{ userId, choice }], status, winner, endsAt, closedAt, createdAt` |

- **Datenfluss:** Lesen in `load()`, Schreiben über Form Actions mit `method="POST"` und `use:enhance`. Validierung in jeder Action mit `fail(400, { error, values })`, damit das Formular die Eingaben behält.
- **Bild-Endpoint:** `GET /api/images/[id]` ([+server.js](src/routes/api/images/%5Bid%5D/+server.js)) liefert ein Bild mit passendem `Content-Type` und `Cache-Control: public, max-age=31536000, immutable`.
- **Identität:** [src/hooks.server.js](src/hooks.server.js) liest das httpOnly-Cookie `fitcheck_user` und setzt `event.locals.user`. Ohne Profil wird auf `/start` umgeleitet.
- **Sicherheit:** Jede Action prüft auf dem Server, ob das Objekt dem eingeloggten User gehört. `DB_URI` steht nur in `.env` bzw. in Netlify ([.env.example](.env.example) zeigt das Format).
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut bei jedem Push auf `main` automatisch (Build command `npm run build`, Publish directory `build`). `DB_URI` ist als Umgebungsvariable in Netlify gesetzt. Die Build-Einstellungen stehen in [netlify.toml](netlify.toml) (inkl. Node-Version 22).
  - **Wichtig:** `DB_URI` muss gesetzt sein, **bevor** gebaut wird – lokal in `.env`, auf Netlify als Umgebungsvariable. Ohne die Variable bricht `npm run build` mit `env_invalid` ab. Eine Verbindung zur Datenbank braucht der Build nicht (kein `client.connect()` auf oberster Ebene).
  - **Lokal starten:** `npm install` → `.env.example` nach `.env` kopieren und die Atlas-Adresse eintragen → `npm run seed` (Demo-Daten) → `npm run dev`.
- **Besondere Entscheidungen:**
  - **Bilder in eigener Collection:** Ein Teil speichert nur die `imageId`. So bleiben Seiten-Antworten klein (Grössenlimits der Netlify-Functions), und der Browser cacht jedes Bild einzeln.
  - **Bildverkleinerung im Browser:** Fotos werden vor dem Upload per Canvas auf max. 800 px verkleinert (Ziel unter 250 KB). Transparente Bilder bleiben PNG, alle anderen werden JPEG.
  - **«Vergessen» zählt ab dem Erfassen:** Ein nie getragenes Teil gilt erst als vergessen, wenn es 30 Tage im Schrank hängt. Sonst wäre jedes frisch hochgeladene Teil sofort «vergessen». Im Zufall bekommt es trotzdem das höchste Gewicht.
  - **Teile ohne Anlass/Saison passen immer:** Sonst würde der Filter fast alles ausschliessen, weil die Angaben freiwillig sind.
  - **Optionale Slots bleiben manchmal leer:** Kopf, Jacke und Accessoire bleiben beim Würfeln mit 25 % Wahrscheinlichkeit leer, damit nicht jedes Outfit eine Mütze hat.
  - **Battles schliessen «lazy»:** Auf Netlify läuft kein dauerhafter Server für einen Timer. Abgelaufene Battles werden deshalb beim nächsten Lesen geschlossen.
  - **Abstimmen als ein einziger Datenbank-Befehl:** Die Regeln (offen, nicht beteiligt, noch nicht abgestimmt) stehen direkt in der Abfrage von `voteBattle`. Doppelstimmen sind so auch bei gleichzeitigen Klicks ausgeschlossen.
  - **Feste Zeitzone:** «Heute» wird in Schweizer Zeit berechnet, weil Netlify-Server in UTC laufen.
  - **Vereinfachung «Profil light»:** Wer den Nickname kennt, kann das Profil öffnen. Das ist für einen Prototyp mit Demo-Daten vertretbar, für echte Nutzung bräuchte es ein Login.

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat festgehalten; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** Ich wollte herausfinden:
  1. Schaffen es neue Nutzer ohne Hilfe, ein Kleidungsstück zu erfassen?
  2. Verstehen sie, wie man sich ein Outfit vorschlagen lässt und wie das Schloss funktioniert?
  3. Verstehen sie, wofür «Heute getragen» da ist?
  4. Finden sie heraus, welches Teil lange nicht getragen wurde?
  5. Sind die Bewertung mit Flammen und die Battles ohne Erklärung verständlich?
  6. Finden sie die App nützlich und würden sie sie benutzen (Proof of Value)?
- **Vorgehen:** Moderierter Usability-Test vor Ort in der Kleinklasse am 16.12.2026, mit lautem Denken (Thinking Aloud), etwa 10 Minuten pro Person. Die Testperson bediente die Live-Version auf dem Smartphone, die Aufgaben standen schriftlich auf dem Laptop. Für Aufgabe 1 startete sie mit einem neuen, leeren Profil, ab Aufgabe 2 mit dem Demo-Profil «Dozent». Pro Aufgabe habe ich Erfolg, Zeit und Beobachtungen protokolliert (Feedback Grid), nach jeder Aufgabe kurz nachgefragt und am Schluss ein Kurzinterview geführt. Ausgewertet wurde mit einer Issue Map, einer Issue-Liste und dem Schweregrad 0 bis 4 nach Nielsen. Details im [Testskript](docs/usability/testskript.md).
- **Stichprobe:** 2 Mitstudierende aus der Kleinklasse Prototyping (ZHAW), die FitCheck vorher nicht kannten. Beide gehören zur primären Zielgruppe (Studierende, 18 bis 30 Jahre).
  - TP1: Wirtschaftsinformatik, 3. Semester, 20 bis 25 Jahre, nutzt Pinterest für Outfit-Ideen, iPhone.
  - TP2: Wirtschaftsinformatik, 3. Semester, 20 bis 25 Jahre, kennt keine vergleichbare App, Android.
- **Aufgaben/Szenarien:** Ausgangslage: «Sie haben viele Kleider, ziehen aber fast immer dieselben paar Teile an. Ein Kollege hat Ihnen FitCheck empfohlen.»
  1. «Sie möchten die App ausprobieren und ein Kleidungsstück, das Sie gerade tragen, darin festhalten.»
  2. «Morgen haben Sie Uni und wissen nicht, was Sie anziehen sollen. Sie möchten, dass die App Ihnen einen Vorschlag macht.»
  3. «Die Hose im Vorschlag gefällt Ihnen, der Rest nicht. Sie möchten einen anderen Vorschlag, bei dem die Hose bleibt.»
  4. «Sie ziehen dieses Outfit heute an. Sie möchten es später wiederfinden, und die App soll wissen, dass Sie es heute tragen.»
  5. «Sie haben das Gefühl, dass manche Kleider schon ewig unberührt im Schrank liegen. Sie möchten wissen, welches Teil das ist.»
  6. «Sie möchten sehen, was andere zusammengestellt haben, und Ihre Meinung dazu abgeben. Zwei andere Personen können sich nicht einigen, wessen Outfit besser ist. Sie möchten bei der Entscheidung helfen.»
- **Kennzahlen & Beobachtungen:**

  | Aufgabe | TP1 | TP2 | Ohne Hilfe geschafft | Ø Zeit |
  |---|---|---|---|---|
  | 1. Teil erfassen | geschafft, 1:35 | geschafft, 2:20 | 2/2 | 1:58 |
  | 2. Outfit vorschlagen lassen | geschafft, 0:25 | geschafft, 0:40 | 2/2 | 0:33 |
  | 3. Ein Teil behalten | mit Hilfe, 1:50 | geschafft, 1:05 | 1/2 | 1:28 |
  | 4. Speichern und tragen | geschafft, 1:10 | geschafft, 0:55 | 2/2 | 1:03 |
  | 5. Vergessenes Teil finden | geschafft, 0:50 | mit Hilfe, 2:10 | 1/2 | 1:30 |
  | 6. Community | geschafft, 1:15 | geschafft, 1:50 | 2/2 | 1:33 |

- **Erfolgsquote:** 10 von 12 Aufgaben ohne Hilfe gelöst (83 %), 2 mit Hilfe, keine abgebrochen. Gesamtdauer 7:05 (TP1) und 9:00 Minuten (TP2).
- **Positiv:** Beide fanden den Würfel sofort und lobten Würfel-Animation, Puppe und Battles. Ein Teil zu erfassen klappte bei beiden ohne Hilfe.
- **Gefundene Issues** (Auszug, vollständig in der [Issue-Liste](docs/usability/issues.md)):

  | Nr. | Ort | Problem | Schweregrad | Testperson(en) | Entscheid |
  |---|---|---|---|---|---|
  | 1 | Builder | Schloss wird nicht als Knopf erkannt, TP1 tippte auf die Hose auf der Puppe. | 3 gross | TP1 | Ändern, hohe Priorität |
  | 2 | Navigation Handy | Statistik nicht gefunden, sie ist nur im Profil-Menü. | 3 gross | TP2 | Ändern, hohe Priorität |
  | 3 | Builder, Outfit-Seite | «Heute getragen» im Builder gesucht, unklar ob Speichern schon zählt. | 2 klein | TP1, TP2 | Ändern, hohe Priorität |
  | 4 | Home, Statistik | Gespenst-Symbol und «Schrankhüter» unklar. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität |
  | 5 | Teil erfassen | Fotos mit Hintergrund wirken auf der Puppe unruhig. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität |
  | 6 | Allgemein | Erfassen des ganzen Schranks ist viel Aufwand. | 2 klein | TP2 | Ändern, hohe Priorität |
  | 7 | Community | Tab «Battles» zuerst übersehen. | 1 kosmetisch | TP2 | Ändern, tiefe Priorität |
  | 8 | Feed | Kurz unklar, ob 5 Flammen gut ist. | 1 kosmetisch | TP2 | Nichts ändern |
  | 9 | Outfits | Vorschlag zuerst unter «Outfits» gesucht. | 1 kosmetisch | TP2 | Nichts ändern |

- **Interview:** TP1 würde FitCheck nutzen (morgens unter Zeitdruck, Battles mit Freunden). TP2 nur, wenn das Erfassen schneller geht.
- **Nachweise:** Anonymisierte Testprotokolle [TP1](docs/usability/protokoll-tp1.md) und [TP2](docs/usability/protokoll-tp2.md) (je mit Feedback Grid und Kurzinterview), [Issue-Liste und Issue Map](docs/usability/issues.md) (nach Arbeitsschritt, mit Screenshots), [Testskript](docs/usability/testskript.md).
- **Zusammenfassung der Resultate:** Die Kern-Workflows funktionieren: 10 von 12 Aufgaben wurden ohne Hilfe gelöst, und beide Testpersonen fanden den Würfel sofort. Die grössten Probleme sind das schwer erkennbare Schloss im Builder und die auf dem Handy versteckte Statistik. Ausserdem liegt «Heute getragen» zu weit weg vom Würfeln, und der Aufwand beim Erfassen vieler Teile kann Nutzer abschrecken. Das Konzept stimmt und muss nicht grundsätzlich geändert werden, es braucht aber Feinschliff an Builder, Navigation und Erfassen.
- **Abgeleitete Verbesserungen:** Noch nicht umgesetzt, in dieser Reihenfolge geplant:
  1. **Hohe Priorität:** Schloss grösser und mit Text «Behalten», zusätzlich Sperren durch Antippen des Teils auf der Puppe (Issue 1, Schweregrad 3). Grund: Kernfunktion des Würfels, eine Testperson brauchte Hilfe.
  2. **Hohe Priorität:** «Statistik» in die untere Navigation auf dem Handy oder Link «Alle ansehen» bei «Lange nicht getragen» (Issue 2, Schweregrad 3). Grund: Die Idee «vergessene Teile» ist sonst schwer zu erreichen.
  3. **Hohe Priorität:** Im Builder ein Knopf «Speichern und heute tragen» (Issue 3, Schweregrad 2). Grund: Beide Testpersonen suchten die Aktion dort, und die Trage-Daten sind die Grundlage der App.
  4. **Hohe Priorität:** Mehrere Fotos auf einmal hochladen und «Speichern & nächstes Teil» prominenter zeigen (Issue 6, Schweregrad 2). Grund: Der Aufwand beim Erfassen entscheidet, ob die App überhaupt genutzt wird (Proof of Value).
  5. **Tiefe Priorität:** Legende zum Gespenst-Symbol und Untertitel bei «Schrankhüter» (Issue 4).
  6. **Tiefe Priorität:** Hinweis zum Freistellen für alle Geräte beim Foto (Issue 5).
  7. **Tiefe Priorität:** Community-Tabs grösser und mit mehr Kontrast (Issue 7).

  Bewusst nicht geändert: Issues 8 und 9, weil die Testperson selbst weiterkam.

## 4. Erweiterungen [Optional]

Dokumentiert hier Erweiterungen über den Mindestumfang hinaus.

> **Hinweis zur Bewertung:** Nur dokumentierte Erweiterungen werden bewertet.

### 4.1 Software-Erweiterungen

#### 4.1.1 Gewichteter Randomizer mit Lock («Vergessene Teile zurückholen»)
- **Beschreibung & Nutzen:** Der Würfel wählt nicht rein zufällig, sondern bevorzugt Teile, die lange nicht getragen wurden. Mit dem Schloss bleiben einzelne Teile beim nächsten Wurf gleich. Filter für Anlass und Saison grenzen die Auswahl ein. Nutzen: Vergessene Teile kommen von selbst zurück in die Rotation – das ist die Kern-Idee der App.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt Daten anzeigen, erstellen und bearbeiten. Ein Algorithmus, der aus den Trage-Daten Vorschläge berechnet, geht darüber hinaus.
- **Umsetzung:** Gewicht pro Teil = `1 + Tage seit zuletzt getragen`, höchstens 60 (nie getragen = 60). Reine Funktionen in [src/lib/outfitLogic.js](src/lib/outfitLogic.js): `itemWeight`, `pickWeighted` (Glücksrad-Prinzip), `matchesFilter`, `shuffleOutfit`. Die Slot-Machine-Animation (ca. 600 ms) und das Schloss stecken in [OutfitBuilder.svelte](src/lib/components/OutfitBuilder.svelte) (Funktion `shuffle`) und [SlotCarousel.svelte](src/lib/components/SlotCarousel.svelte). Der Schalter «Vergessene Teile zurückholen» ist standardmässig an. Von der Detailseite eines Teils aus startet «Mit diesem Teil würfeln» den Builder mit genau diesem Teil (gesperrt) und würfelt den Rest dazu (`/builder?item=[id]`, siehe [builder/+page.server.js](src/routes/builder/+page.server.js)).
- **Nachweise:** ![Builder nach dem Würfeln](docs/screenshots/06-builder.jpg) Der Wurf enthält Teile mit dem Gespenst-Symbol (lange nicht getragen). Geprüft am 14.11.2026 und erneut am 01.12.2026 im Browser: Würfeln, Schloss, Filter, «Mit diesem Teil würfeln» und Speichern.
- **Bezug zur Evaluation:** Ja, getestet in Aufgabe 2 und 3: Den Würfel fanden beide sofort, das Schloss war schwer zu erkennen (Issue 1 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.2 Mannequin-Darstellung mit Posen
- **Beschreibung & Nutzen:** Outfits werden nicht als Liste, sondern auf einer Puppe gezeigt. Freigestellte Bilder sehen aus wie angezogen, normale Fotos erscheinen als «Sticker» mit weissem Rand. Drei Posen (Standard, Hand an der Hüfte, Walk) lockern die Darstellung auf. Nutzen: Man sieht auf einen Blick, wie die Teile zusammen wirken.
- **Abgrenzung zum Mindestumfang:** Eine eigene visuelle Darstellungsform mit selbst gezeichneter Grafik statt einer einfachen Daten-Anzeige.
- **Umsetzung:** [Mannequin.svelte](src/lib/components/Mannequin.svelte): SVG-Silhouette aus wenigen Formen (`SHAPES` pro Pose), darüber absolut positionierte Zonen in Prozent (`BASE_ZONES`, `POSE_ZONES`), Ebenen-Reihenfolge über `z-index`. Leere Slots zeigen im Builder ein «+», das zum passenden Karussell springt.
- **Nachweise:** ![Outfit auf der Puppe](docs/screenshots/07-outfit-detail.jpg) ![Mini-Puppen in der Outfit-Liste (Handy)](docs/screenshots/16-handy-outfits.jpg) ![Normale Fotos als Sticker (zwei Testbilder)](docs/screenshots/17-sticker-fotos.jpg)
- **Bezug zur Evaluation:** Ja: Beide Testpersonen lobten die Vorschau auf der Puppe. Fotos mit Hintergrund wirken darauf unruhig (Issue 5 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.3 Bild-Upload mit Client-Komprimierung und Bild-Endpoint
- **Beschreibung & Nutzen:** Fotos werden im Browser verkleinert, bevor sie hochgeladen werden. Freigestellte Bilder werden erkannt, auf das Motiv zugeschnitten und bleiben transparent. Die Farbe des Teils wird aus dem Foto vorgeschlagen. Nutzen: schnelles Erfassen auch mit grossen Handy-Fotos und mobilem Netz.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt keine Datei-Uploads. Hier kommen Bildverarbeitung im Browser, binäre Speicherung und ein eigener Endpoint dazu.
- **Umsetzung:** [imageTools.js](src/lib/imageTools.js) (`compressImage`, `analyseImage`: max. 800 px, JPEG oder PNG, Ziel unter 250 KB), [ImageUpload.svelte](src/lib/components/ImageUpload.svelte) (Kamera, Mediathek, Drag & Drop, Vorschau), Speicherung als `Binary` in der Collection `images` ([db/images.js](src/lib/server/db/images.js)), Auslieferung über [/api/images/[id]](src/routes/api/images/%5Bid%5D/+server.js) mit langem Cache.
- **Nachweise:** ![Upload mit Vorschau](docs/screenshots/04-teil-hinzufuegen.jpg) Test am 14.11.2026: ein 1600 × 2000 px grosses, transparentes Testbild wurde auf das Motiv zugeschnitten (800 × 728 px), als PNG mit 26 KB gespeichert und die Farbe als «Rot» vorgeschlagen.
- **Bezug zur Evaluation:** Ja, getestet in Aufgabe 1 (2 von 2 ohne Hilfe). Der Aufwand für viele Teile ist hoch (Issue 6 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.4 Community-Feed mit Bewertungen
- **Beschreibung & Nutzen:** Outfits können öffentlich gestellt werden und erscheinen im Feed. Andere bewerten mit 1–5 Flammen. Angezeigt werden Durchschnitt und Anzahl, sortierbar nach «Neu» und «Top bewertet». Nutzen: ehrliches, schnelles Feedback.
- **Abgrenzung zum Mindestumfang:** Mehrbenutzer-Funktion mit Regeln (eigene Outfits nicht bewertbar, eine Bewertung pro User und Outfit, nachträglich änderbar).
- **Umsetzung:** [feed/+page.server.js](src/routes/feed/+page.server.js) (Action `rate`), [db/ratings.js](src/lib/server/db/ratings.js) (`rateOutfit` mit Upsert, `getRatingSummary`), [RatingFlames.svelte](src/lib/components/RatingFlames.svelte).
- **Nachweise:** ![Feed](docs/screenshots/08-feed.jpg) Die Regeln wurden am 14.11.2026 serverseitig geprüft: Bewertung des eigenen Outfits und Werte ausserhalb 1–5 werden mit Status 400 abgelehnt.
- **Bezug zur Evaluation:** Ja, getestet in Aufgabe 6. Die Bedeutung der Flammen war kurz unklar, bewusst nicht geändert (Issue 8 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.5 Fit-Battles mit Abstimmung und Rangliste
- **Beschreibung & Nutzen:** Zwei öffentliche Outfits treten gegeneinander an. Nur Dritte dürfen abstimmen, pro Person eine Stimme. Nach der Stimme erscheinen animierte Prozent-Balken. Ein Battle endet nach 10 Stimmen oder 48 Stunden, der Gewinner bekommt ein Gewinner-Badge und Konfetti. Die Rangliste zeigt die «Top-Fits dieser Woche» als Podest. Nutzen: spielerischer Anreiz, Outfits zu teilen.
- **Abgrenzung zum Mindestumfang:** Eigener Spielmodus mit Zuständen (offen/beendet), Zeitlimit, Berechtigungen und Auswertung.
- **Umsetzung:** [db/battles.js](src/lib/server/db/battles.js) (`createBattle`, `voteBattle`, lazy Schliessen), [battleView.js](src/lib/server/battleView.js) (Aufbereitung für die Anzeige), [BattleVs.svelte](src/lib/components/BattleVs.svelte), Routen unter [src/routes/battles/](src/routes/battles/) und [leaderboard/+page.server.js](src/routes/leaderboard/+page.server.js).
- **Nachweise:** ![VS-Screen](docs/screenshots/10-battle-vs.jpg) ![Beendetes Battle mit Gewinner](docs/screenshots/11-battle-gewinner.jpg) ![Rangliste](docs/screenshots/12-rangliste.jpg) Geprüft am 14.11.2026: Stimme abgeben, Stimme im eigenen Battle (wird abgelehnt), Battle mit zufälligem Gegner starten.
- **Bezug zur Evaluation:** Ja, getestet in Aufgabe 6. Der Tab «Battles» wurde zuerst übersehen (Issue 7 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.6 Statistik und Schrankhüter
- **Beschreibung & Nutzen:** Die Statistik zeigt Nutzungsquote (auch im Zeitverlauf), die fünf meistgetragenen Teile, die Verteilung nach Kategorie und die «Schrankhüter». Nutzen: Man sieht schwarz auf weiss, was man wirklich trägt.
- **Abgrenzung zum Mindestumfang:** Auswertung und Visualisierung der Daten statt reiner Anzeige.
- **Umsetzung:** Reine Funktionen in [stats.js](src/lib/stats.js) (`usageHistory`, `shelfWarmers`, `topWorn`, `countByCategory`). Diagramme ohne Chart-Library: [BarList.svelte](src/lib/components/BarList.svelte) (CSS) und [UsageChart.svelte](src/lib/components/UsageChart.svelte) (SVG, mit Tooltip und Tabellen-Ansicht als barrierefreie Alternative).
- **Nachweise:** ![Statistik](docs/screenshots/13-statistik.jpg) ![Schrankhüter und Verlauf](docs/screenshots/14-statistik-diagramme.jpg)
- **Bezug zur Evaluation:** Ja, getestet in Aufgabe 5. Die Statistik ist auf dem Handy schwer zu finden, «Schrankhüter» war unklar (Issues 2 und 4 in der [Issue-Liste](docs/usability/issues.md)).

#### 4.1.7 Profil light: Mehrbenutzerbetrieb ohne Passwort
- **Beschreibung & Nutzen:** Jede Person hat ein eigenes Profil mit eigenem Schrank. Die Anmeldung braucht nur einen Nickname. Nutzen: Testpersonen sind in Sekunden startklar, und Community-Funktionen werden überhaupt erst möglich.
- **Abgrenzung zum Mindestumfang:** Der Mindestumfang verlangt keine Benutzer. Hier kommen Cookie-Identität, ein Server-Hook und eine Besitzer-Prüfung in jeder Action dazu.
- **Umsetzung:** [hooks.server.js](src/hooks.server.js), [session.js](src/lib/server/session.js) (httpOnly-Cookie, Flash-Meldungen), [start/+page.server.js](src/routes/start/+page.server.js) (Actions `login`, `logout`).
- **Nachweise:** ![Start-Seite](docs/screenshots/01-start.jpg) Geprüft am 14.11.2026: Zugriff auf ein fremdes Teil bzw. Outfit ergibt 404.
- **Bezug zur Evaluation:** Ja, indirekt in Aufgabe 1: Beide Testpersonen legten ohne Probleme ein Profil per Nickname an.

### 4.2 Weitere Erweiterungen

#### 4.2.1 KI-Agenten-Konfiguration (AGENTS.md)
- **Beschreibung & Nutzen:** Eine projektspezifische Anweisungsdatei für den KI-Agenten mit Stack, Code-Stil, Design-Tokens, Datenbank-Regeln und Arbeitsweise. Nutzen: Der Agent hält sich in jeder Sitzung an dieselben Regeln, ohne dass sie neu erklärt werden müssen.
- **Abgrenzung zum Mindestumfang:** Anpassung eines KI-Agenten-Workflows; im Mindestumfang nicht verlangt.
- **Umsetzung:** [AGENTS.md](AGENTS.md) im Repository-Root (agentenneutral, z. B. für GitHub Copilot), abgeleitet aus dem [Master-Prompt](docs/prompts/00_master-prompt.md). [CLAUDE.md](CLAUDE.md) bindet sie für Claude Code per `@AGENTS.md` ein, damit die Regeln nur an einer Stelle gepflegt werden. Ergänzt durch das [KI-Log](docs/ki-log.md).
- **Nachweise:** Kein Screenshot sinnvoll (Textdatei). Nachweis: [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), [docs/prompts/00_master-prompt.md](docs/prompts/00_master-prompt.md), [docs/ki-log.md](docs/ki-log.md).
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Seed-Script mit selbst gezeichneten Demo-Daten
- **Beschreibung & Nutzen:** Ein Script legt Demo-Profile mit Teilen, Outfits, Bewertungen und Battles an. Die Bilder sind selbst erzeugte SVG-Illustrationen. Nutzen: Feed und Battles sind im Usability-Test nicht leer, und es gibt keine Urheberrechts-Fragen.
- **Abgrenzung zum Mindestumfang:** Zusätzliches Werkzeug für Test und Evaluation.
- **Umsetzung:** [scripts/seed.js](scripts/seed.js) (wiederholbar, löscht nur Demo-Daten) und [scripts/demoGarments.js](scripts/demoGarments.js) (15 Kleider-Formen als SVG-Funktionen). Aufruf: `npm run seed`.
- **Nachweise:** ![Demo-Schrank](docs/screenshots/03-schrank.jpg) Ausgabe des Scripts: «9 User, 45 Teile, 12 Outfits, 3 Battles».
- **Bezug zur Evaluation:** Nein (Vorbereitung der Evaluation).

#### 4.2.3 Projektorganisation: sprechende Commits, Issues, Project-Board
> **TODO (Amsal):** Nur stehen lassen, wenn umgesetzt. Dann Screenshot des Boards bzw. der Commit-Historie einfügen.
- **Beschreibung & Nutzen:** _TODO (Amsal)_
- **Abgrenzung zum Mindestumfang:** _TODO (Amsal)_
- **Umsetzung:** _TODO (Amsal)_
- **Nachweise:** _TODO (Amsal)_
- **Bezug zur Evaluation:** _TODO (Amsal)_

## 5. Projektorganisation [Optional]

> **Hinweis:** Verbesserungen der Projektorganisation, für die Erweiterungspunkte beansprucht werden, müssen nach dem Schema in Kap. 4.2 dokumentiert werden.

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge).

  ```
  fitcheck/
  ├── AGENTS.md                  Regeln für KI-Agenten (Copilot, Claude Code …)
  ├── CLAUDE.md                  bindet AGENTS.md für Claude Code ein
  ├── netlify.toml               Build-Einstellungen für Netlify
  ├── README.md                  diese Dokumentation
  ├── vite.config.js             SvelteKit-Konfiguration (Runes, Netlify-Adapter)
  ├── .env.example               Vorlage für DB_URI (die echte .env wird nie committet)
  ├── docs/
  │   ├── ki-log.md              Protokoll der KI-Arbeitsschritte
  │   ├── prompts/               Master-Prompt
  │   ├── mockup/                Referenz-Mockup aus Übung 10 (Figma-Links, PDF)
  │   └── screenshots/           Screenshots des Prototyps
  ├── scripts/
  │   ├── seed.js                Demo-Daten anlegen
  │   └── demoGarments.js        selbst gezeichnete SVG-Kleider
  └── src/
      ├── app.html               HTML-Rahmen (Bootstrap, Icons, Schrift per CDN)
      ├── app.css                Design-Tokens und globale Styles
      ├── env.js                 Definition der Umgebungsvariablen
      ├── hooks.server.js        User aus dem Cookie lesen
      ├── lib/
      │   ├── constants.js       Kategorien, Anlässe, Grenzwerte
      │   ├── outfitLogic.js     Randomizer (reine Funktionen)
      │   ├── stats.js           Auswertungen (reine Funktionen)
      │   ├── imageTools.js      Bildverkleinerung im Browser
      │   ├── dates.js, colors.js, toast.svelte.js
      │   ├── components/        22 Svelte-Komponenten
      │   └── server/            db.js, db/*.js, session.js, itemForm.js, battleView.js
      └── routes/                Seiten (siehe Kap. 3.4.1) und /api/images/[id]
  ```

- **Issue-Management:** _TODO (Amsal)_
- **Commit-Praxis:** Sprechende Commits nach dem Schema `typ: Beschreibung` (`feat`, `fix`, `style`, `docs`, `chore`), ein Commit pro Feature. Commit-Historie: https://github.com/ledinams/fitcheck/commits/main

## 6. KI-Deklaration

Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

> **TODO (Amsal):** Dieses Kapitel prüfen und mit der eigenen Sicht ergänzen. Die Angaben unten beschreiben, was der KI-Agent am 14.11.2026 gemacht hat (Details im [KI-Log](docs/ki-log.md)).

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude Code (Anthropic) in der Desktop-App, Modell Claude Fable 5.2. Für Übung 11 (AGENTS.md, GitHub-Repository, Netlify-Deployment) zusätzlich Claude (Anthropic), Modell Claude Opus 5.5 – siehe [KI-Log, Schritt 11](docs/ki-log.md). Das Redesign im «Apple-Stil» nach dem Mockup (01.12.2026) stammt wieder von Claude Code mit Claude Fable 5.2 – siehe [KI-Log, Schritt 12](docs/ki-log.md). _TODO (Amsal): weitere Tools ergänzen, z. B. das Tool, mit dem der Master-Prompt entstanden ist._
- **Zweck & Umfang**: Agentic Coding. Der Agent hat auf Basis des [Master-Prompts](docs/prompts/00_master-prompt.md) den gesamten Code des Prototyps erzeugt: Projekt-Setup, Datenbank-Schicht, alle Seiten und Komponenten, die SVG-Grafiken (Puppe, Logo, Illustrationen, Demo-Kleider), das Seed-Script sowie die ausgefüllten Teile dieser Dokumentation (Kap. 2, 3.4, 4, 5, 7). Der Agent hat die App ausserdem selbst im Browser getestet und die Screenshots in [docs/screenshots/](docs/screenshots/) erstellt.
- **Eigene Leistung (Abgrenzung):** Idee, Problemanalyse, Zielgruppe und How-Might-We-Fragen (Übung 8), Anforderungen und Design-Vorgaben im Master-Prompt. _TODO (Amsal): ergänzen – Mockup, Review des Codes, eigene Änderungen, Deployment, Usability-Test, Kap. 1, 3.1–3.3, 3.5 und 6.3._

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Der Verfasser hat die Anforderungen in einem Master-Prompt festgehalten und den Agenten beauftragt, den Prototyp vollständig umzusetzen. Der Agent hat in einer Sitzung selbstständig gearbeitet: Setup aus Übung 7 gelesen, Code geschrieben, nach jedem Block gebaut und im Browser geprüft, Fehler behoben. Er hatte Schreibzugriff auf den Projektordner und durfte lokal Befehle ausführen. Er hat nichts committet, gepusht oder deployt. _TODO (Amsal): beschreiben, wann eingegriffen und was selbst übernommen wurde._
- **Prompt-Vorgehen & Kontext:** Ein ausführlicher Master-Prompt mit Rolle, verbindlichem Stack, Funktionsumfang in Phasen, Datenmodell, Design-Vorgaben und Arbeitsweise. Als Kontext dienten zusätzlich das Projekt aus Übung 7 (für das exakte Setup) und die README-Vorlage des Moduls.
- **Konfiguration & Werkzeuge:** Projektspezifische Agenten-Anweisungen in [AGENTS.md](AGENTS.md) (eingebunden über [CLAUDE.md](CLAUDE.md)), der Master-Prompt in [docs/prompts/](docs/prompts/00_master-prompt.md), das Protokoll in [docs/ki-log.md](docs/ki-log.md). Der Agent nutzte einen eingebauten Browser zum Testen und eine lokale Test-Datenbank ausserhalb des Repositories.
- **Prüfung & Überarbeitung:** Der Agent hat Unsicherheiten bei SvelteKit 3 direkt im installierten Paket nachgeschlagen statt zu raten, nach jedem Block `npm run build` ausgeführt und die Workflows im Browser durchgeklickt (gefundene und behobene Fehler stehen im KI-Log). Urheberrecht: keine fremden Bilder; alle Grafiken sind selbst erzeugt, alle Bibliotheken und Fonts stehen mit Lizenz in Kap. 7. _TODO (Amsal): eigene Prüfung beschreiben – Code gelesen und verstanden, Tests auf dem Handy, Korrekturen._

### 6.3 Reflexion
_TODO (Amsal): Nutzen, Grenzen, Risiken/Qualitätssicherung._

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten.

- **Quellen:**

  | Inhalt | Quelle | Lizenz |
  |---|---|---|
  | SvelteKit, Svelte, `@sveltejs/adapter-netlify`, `@sveltejs/vite-plugin-svelte` | https://svelte.dev | MIT |
  | Vite | https://vite.dev | MIT |
  | MongoDB Node.js Driver (`mongodb`) | https://github.com/mongodb/node-mongodb-native | Apache-2.0 |
  | Bootstrap 5.3.2 (per CDN) | https://getbootstrap.com | MIT |
  | Bootstrap Icons 1.11.3 (per CDN) | https://icons.getbootstrap.com | MIT |
  | Schrift «Inter» (Google Fonts) – nur als Ersatz, wenn das Gerät keine Apple-Systemschrift hat | https://fonts.google.com/specimen/Inter | SIL Open Font License 1.1 |
  | Logo, Puppe (Silhouette), Icons Kleiderbügel und Gespenst, Illustrationen der Leerzustände, Demo-Kleider | selbst erstellt für dieses Projekt (mit KI-Unterstützung, siehe Kap. 6) | eigene Inhalte |
  | Demo-Daten (Namen, Outfits) | frei erfunden | eigene Inhalte |
  | Problemstellung | _TODO (Amsal): Greenpeace (2025), genaue Quellenangabe_ | – |

- **Testskript & Materialien:** _TODO (Amsal)_
- **Rohdaten/Auswertung:** _TODO (Amsal)_
