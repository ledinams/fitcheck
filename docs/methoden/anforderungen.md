# Anforderungen mit MoSCoW und Rückverfolgbarkeit

- **Methode:** Anforderungskatalog aus dem Requirements Engineering, priorisiert nach MoSCoW (Must, Should, Could, Won't), dazu eine Rückverfolgung vom Bedürfnis bis zur Codestelle.
- **Erstellt:** 31.12.2026, also **nachträglich**. Grundlage sind Übung 8 (How-Might-We-Fragen, Annahmen), Übung 9 (Proto-Personas), Übung 10 (Mockup), der [Master-Prompt](../prompts/00_master-prompt.md) und der [Usability-Test](../usability/issues.md) vom 16.12.2026.
- **Wofür?** Der Katalog zeigt auf einen Blick, ob jedes Bedürfnis abgedeckt ist, wo die Umsetzung im Code steht, womit sie geprüft wurde und was bewusst offen bleibt.

## 1. Bedürfnisse

| ID | Bedürfnis | Quelle |
|---|---|---|
| B1 | Am Morgen schnell ein passendes Outfit finden | HMW 1, Persona Lena |
| B2 | Vergessene Teile wieder tragen | HMW 2, Personas Lena und Daniel |
| B3 | Selber mitbestimmen, nicht nur einen Zufall annehmen | Übung 9, Entscheid für Variante 2 |
| B4 | Ein Outfit, das zum Anlass passt | Persona Daniel |
| B5 | Den Schrank ohne grossen Aufwand erfassen | Annahme A3 aus Übung 8, Persona Lena |
| B6 | Ehrliches und spielerisches Feedback zu Outfits | HMW 3, Persona Aylin |

## 2. Funktionale Anforderungen

**Must:** Ohne diese Funktionen löst die App das Problem nicht.

| ID | Anforderung | Bedürfnis | Umsetzung | Geprüft mit | Stand |
|---|---|---|---|---|---|
| F1 | Ein Teil mit Foto, Name und Kategorie erfassen, bearbeiten und löschen | B5 | [closet/new](../../src/routes/closet/new/+page.server.js), [closet/[id]](../../src/routes/closet/%5Bid%5D/+page.server.js) | Test-Aufgabe 1, [forms.test.js](../../tests/forms.test.js) | umgesetzt |
| F2 | Alle Teile ansehen, filtern, suchen und sortieren | B1 | [closet/+page.svelte](../../src/routes/closet/+page.svelte) | Test-Aufgabe 5 | umgesetzt |
| F3 | Ein Outfit aus den eigenen Teilen würfeln | B1 | [outfitLogic.js](../../src/lib/outfitLogic.js) `shuffleOutfit` | Test-Aufgabe 2, [outfitLogic.test.js](../../tests/outfitLogic.test.js) | umgesetzt |
| F4 | Einzelne Teile behalten und nur den Rest neu würfeln | B3 | [OutfitBuilder.svelte](../../src/lib/components/OutfitBuilder.svelte), [Mannequin.svelte](../../src/lib/components/Mannequin.svelte) | Test-Aufgabe 3 (Issue 1) | umgesetzt, nach dem Test verbessert |
| F5 | Ein Outfit speichern und wiederfinden | B1 | [builder/+page.server.js](../../src/routes/builder/+page.server.js) | Test-Aufgabe 4 | umgesetzt |
| F6 | Festhalten, was heute getragen wird | B2 | [wearOutfit.js](../../src/lib/server/wearOutfit.js) | Test-Aufgabe 4 (Issue 3) | umgesetzt, nach dem Test verbessert |
| F7 | Vergessene Teile erkennen und öfter vorschlagen | B2 | [outfitLogic.js](../../src/lib/outfitLogic.js) `isForgotten`, `itemWeight` | Test-Aufgabe 5, [outfitLogic.test.js](../../tests/outfitLogic.test.js) | umgesetzt |

**Should:** Wichtig, aber die App funktioniert auch ohne.

| ID | Anforderung | Bedürfnis | Umsetzung | Geprüft mit | Stand |
|---|---|---|---|---|---|
| F8 | Vorschläge nach Anlass und Saison eingrenzen | B4 | [outfitLogic.js](../../src/lib/outfitLogic.js) `matchesFilter` | [outfitLogic.test.js](../../tests/outfitLogic.test.js) | umgesetzt |
| F9 | Mehrere Teile auf einmal erfassen | B5 | [closet/new/batch](../../src/routes/closet/new/batch/+page.svelte) | Nachspielen im Browser (Issue 6) | umgesetzt nach dem Test |
| F10 | Beim Speichern direkt als getragen eintragen | B1, B2 | [builder/+page.server.js](../../src/routes/builder/+page.server.js) | Nachspielen im Browser (Issue 3) | umgesetzt nach dem Test |
| F11 | Statistik mit Nutzung, vergessenen Teilen und Verlauf | B2 | [stats.js](../../src/lib/stats.js), [stats](../../src/routes/stats/+page.svelte) | Test-Aufgabe 5, [stats.test.js](../../tests/stats.test.js) | umgesetzt |
| F12 | Outfits öffentlich teilen und bewerten | B6 | [feed](../../src/routes/feed/+page.server.js) | Test-Aufgabe 6 | umgesetzt |
| F13 | Zwei Outfits gegeneinander antreten lassen | B6 | [battles](../../src/routes/battles/), [db/battles.js](../../src/lib/server/db/battles.js) | Test-Aufgabe 6 | umgesetzt |

**Could:** Schön zu haben, wenn Zeit bleibt.

| ID | Anforderung | Bedürfnis | Quelle | Stand |
|---|---|---|---|---|
| F14 | Rangliste «Top-Fits dieser Woche» | B6 | Master-Prompt | umgesetzt |
| F15 | Verschiedene Posen der Puppe | B1 | Master-Prompt | umgesetzt |
| F16 | Hintergrund auf Fotos automatisch entfernen | B5 | TP2, Issue 5 | offen, nächster Kandidat |
| F17 | Wetter beim Vorschlag berücksichtigen | B4 | TP1, Variante 6 aus Übung 9 | offen |
| F18 | Ein Outfit per Link mit Freunden teilen | B6 | TP1 | offen |
| F19 | Erinnerung, wenn ein Teil lange nicht getragen wurde | B2 | TP2 | offen |

**Won't:** In diesem Prototyp bewusst nicht.

| ID | Anforderung | Begründung |
|---|---|---|
| F20 | Login mit Passwort | Für einen Prototyp mit Demo-Daten reicht ein Nickname. Testpersonen sind so in Sekunden startklar. |
| F21 | Virtuelle Anprobe am eigenen Körper | Braucht ein KI-Modell und ist zu aufwendig (Entscheid aus Übung 8). Ersatz: neutrale Puppe. |
| F22 | Installation als App mit Offline-Betrieb | Die Web-App läuft ohne Installation auf jedem Gerät. Das reicht für die Evaluation. |

## 3. Qualitätsanforderungen

| ID | Anforderung | Messbar mit | Ergebnis am 31.12.2026 |
|---|---|---|---|
| Q1 | Auf dem Handy bedienbar | Kein seitliches Scrollen ab 320 px Breite | erfüllt, 18 Ansichten geprüft |
| Q2 | Barrierefrei nach WCAG 2.1 AA | Keine Verstösse in axe-core | erfüllt, siehe [Barrierefreiheit](barrierefreiheit.md) mit den Grenzen der Prüfung |
| Q3 | Rückmeldung auf jede Aktion | Meldung, Fehlertext oder Lade-Zustand vorhanden | erfüllt |
| Q4 | Niemand kann fremde Daten ändern | Ansehen, Bearbeiten, Tragen und Löschen eines fremden Teils oder Outfits ergibt 404 | erfüllt, 7 Aufrufe geprüft |
| Q5 | Grosse Handy-Fotos werden schnell hochgeladen | Ziel unter 250 KB pro Bild | erfüllt, ein echtes Foto (2450 × 1729 px, 674 KB) wird zu 85 KB |
| Q6 | Keine Zugangsdaten im Repository | `DB_URI` nur in `.env` und in Netlify | erfüllt |

## 4. Auswertung

- **Must:** 7 von 7 umgesetzt. **Should:** 6 von 6 umgesetzt. **Could:** 2 von 6 umgesetzt, 4 offen. **Won't:** 3, bewusst weggelassen.
- Jedes Bedürfnis ist durch mindestens eine umgesetzte Anforderung abgedeckt. Am schwächsten ist **B4 (passt zum Anlass)**: Der Filter hilft nur, wenn man Anlass und Saison erfasst hat, und diese Angaben sind freiwillig.
- F9 und F10 standen nicht im ursprünglichen Auftrag. Sie kommen direkt aus dem Usability-Test.
- **Nächster Kandidat ist F16.** Issue 5 ist bisher nur mit einem besseren Hinweis gelöst. Wer kein Handy mit Freistell-Funktion hat, sieht seine Fotos weiterhin mit Hintergrund.
