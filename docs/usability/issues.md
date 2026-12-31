# Issue-Liste und Issue Map: Usability-Test FitCheck

Grundlage: [Protokoll TP1](protokoll-tp1.md), [Protokoll TP2](protokoll-tp2.md), [Testskript](testskript.md).
Schweregrad nach Nielsen: 0 = kein Problem, 1 = kosmetisch, 2 = klein, 3 = gross, 4 = Katastrophe.
Die Nummern sind dieselben wie bei den [GitHub-Issues](https://github.com/ledinams/fitcheck/issues?q=label%3Ausability). Die Screenshots zeigen die getestete Version.

## Issue-Liste

| Nr. | Ort | Problem | Ursache | Schweregrad | Testperson(en) | Entscheid | Empfehlung | Stand 31.12.2026 |
|---|---|---|---|---|---|---|---|---|
| 1 | Aufgabe 3: Würfeln (Builder) | Das Schloss wurde nicht als Knopf erkannt. TP1 tippte auf die Hose auf der Puppe und erwartete, dass sie so festgehalten wird. | Kleines Symbol ohne Text neben der Reihe, der Tipp-Text steht weiter oben. | 3 gross | TP1 (TP2 zögerte) | Ändern, hohe Priorität | Schloss grösser und mit Text «Behalten». Zusätzlich ein Teil durch Antippen auf der Puppe sperren. | umgesetzt |
| 2 | Aufgabe 5: Navigation auf dem Handy | Die Statistik wurde nicht gefunden. | Auf dem Handy ist «Statistik» nur im Profil-Menü, nicht in der unteren Navigation. | 3 gross | TP2 | Ändern, hohe Priorität | «Statistik» in die untere Navigation nehmen oder bei «Lange nicht getragen» auf Home einen Link «Alle ansehen» anzeigen. | umgesetzt, anders als empfohlen |
| 3 | Aufgabe 4: Builder und Outfit-Seite | «Heute getragen» wurde im Builder gesucht. TP2 war unsicher, ob Speichern schon als getragen zählt. | Die Aktion gibt es erst nach dem Speichern auf der Outfit-Seite. | 2 klein | TP1, TP2 | Ändern, hohe Priorität | Im Builder einen zweiten Knopf «Speichern und heute tragen» anbieten. | umgesetzt |
| 4 | Aufgabe 5: Statistik | Der Begriff «Schrankhüter» war unklar. | Der Begriff steht ohne Erklärung als Titel. Auch das Gespenst-Symbol für dieselben Teile wird nirgends erklärt, es hat nur einen Tooltip. | 2 klein | TP2 | Ändern, tiefe Priorität | Untertitel unter «Schrankhüter», kurze Legende «Seit langem nicht getragen» neben dem Symbol. | umgesetzt |
| 5 | Aufgabe 1: Teil erfassen | Fotos mit Hintergrund wirken auf der Puppe unruhig. | Der Tipp zum Freistellen gilt nur für das iPhone und wird überlesen. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität | Hinweis zum Freistellen für alle Geräte gut sichtbar beim Foto. Automatisches Freistellen erst in einer späteren Version. | umgesetzt (Hinweis), Automatik offen |
| 6 | Allgemein: Erfassen vieler Teile | Das Erfassen des ganzen Schranks ist viel Aufwand. TP2 würde die App deshalb eher nicht nutzen. | Jedes Teil braucht ein eigenes Foto und ein eigenes Formular. | 2 klein | TP2 | Ändern, hohe Priorität | Mehrere Fotos auf einmal hochladen. «Speichern & nächstes Teil» prominenter anzeigen. Wichtig für den Nutzen der App (Proof of Value). | umgesetzt |
| 7 | Aufgabe 6: Community | Der Tab «Battles» wurde zuerst übersehen. | Die Tabs oben sind klein und kontrastarm. | 1 kosmetisch | TP2 | Ändern, tiefe Priorität | Tabs grösser und mit mehr Kontrast. | umgesetzt |
| 8 | Aufgabe 6: Feed | Kurz unklar, ob 5 Flammen gut oder schlecht ist. | Flammen sind als Skala nicht üblich. | 1 kosmetisch | TP2 | Nichts ändern | Nach der ersten Bewertung zeigt die App «Deine Bewertung: x von 5 Flammen». Das hat gereicht. | bewusst nicht geändert |
| 9 | Aufgabe 2: Outfits | TP2 suchte den Vorschlag zuerst unter «Outfits». | Erwartung: Outfits und Vorschläge am selben Ort. | 1 kosmetisch | TP2 | Nichts ändern | TP2 fand den Weg über «Neues Outfit zusammenstellen» selbst. Kein Handlungsbedarf. | bewusst nicht geändert |

**Korrektur vom 31.12.2026:** Issue 4 stützt sich nur auf TP2. Eine Frage von TP1 zum Gespenst-Symbol stand irrtümlich im Protokoll und ist gestrichen.

## Issue Map (nach Arbeitsschritt)

| Arbeitsschritt | Screenshot | Fragestellung | TP1 | TP2 |
|---|---|---|---|---|
| 1. Teil erfassen | [04-teil-hinzufuegen.jpg](../screenshots/getestete-version/04-teil-hinzufuegen.jpg) | Ziel 1 | Issue 5 | Issues 5, 6 |
| 2. Outfit würfeln und Teil behalten | [06-builder.jpg](../screenshots/getestete-version/06-builder.jpg) | Ziel 2 | Issue 1 | Issue 9 (und Zögern bei Issue 1) |
| 3. Speichern und «Heute getragen» | [07-outfit-detail.jpg](../screenshots/getestete-version/07-outfit-detail.jpg) | Ziel 3 | Issue 3 | Issue 3 |
| 4. Vergessenes Teil finden | [02-dashboard.jpg](../screenshots/getestete-version/02-dashboard.jpg), [13-statistik.jpg](../screenshots/getestete-version/13-statistik.jpg) | Ziel 4 | keine | Issues 2, 4 |
| 5. Bewerten und Battle | [08-feed.jpg](../screenshots/getestete-version/08-feed.jpg), [09-battles.jpg](../screenshots/getestete-version/09-battles.jpg) | Ziel 5 | keine | Issues 7, 8 |

## Positive Beobachtungen

- Beide fanden den Würfel ohne Hilfe (Aufgabe 2, im Schnitt 0:33).
- TP1 lobte Würfel-Animation und Puppe, TP2 die Battles und die einfache Navigation.
- Ein Teil zu erfassen klappte bei beiden ohne Hilfe.

## Umsetzung der Verbesserungen (31.12.2026)

Jedes Issue ist ein eigener Commit. Geprüft wurde, indem die Testaufgabe, bei der das Problem auftrat, im Browser auf Handy- und Desktop-Breite nachgespielt wurde. **Ein zweiter Test mit Personen hat nicht stattgefunden.**

| Nr. | Was ist neu? | Codestelle | Nachgespielt |
|---|---|---|---|
| 1 | Ein Tipp auf das Teil auf der Puppe behält es. Der Knopf im Karussell heisst «Behalten». Ein Schloss auf der Puppe und der Satz «Du behältst: …» zeigen, was bleibt. | [Mannequin.svelte](../../src/lib/components/Mannequin.svelte), [SlotCarousel.svelte](../../src/lib/components/SlotCarousel.svelte), [OutfitBuilder.svelte](../../src/lib/components/OutfitBuilder.svelte) | Aufgabe 3: Hose auf der Puppe antippen, sechsmal würfeln, die Hose bleibt |
| 2 | «Statistik ansehen» direkt unter den Kennzahlen auf Home. Neuer Filter «Vergessen» im Schrank. | [+page.svelte](../../src/routes/+page.svelte), [closet/+page.svelte](../../src/routes/closet/+page.svelte) | Aufgabe 5: über Home und über den Filter im Schrank |
| 3 | «Speichern und heute tragen» neben «Nur speichern». Die Meldung sagt, ob das Outfit als getragen eingetragen ist. | [builder/+page.server.js](../../src/routes/builder/+page.server.js), [wearOutfit.js](../../src/lib/server/wearOutfit.js) | Aufgabe 4: beide Knöpfe |
| 4 | Ein Satz mit dem Gespenst erklärt «Vergessen» auf Home, im Schrank und in der Statistik. «Schrankhüter» heisst überall «Vergessene Teile». | [ForgottenHint.svelte](../../src/lib/components/ForgottenHint.svelte) | Aufgabe 5 |
| 5 | Der Tipp steht in der Foto-Fläche und gilt für alle Geräte. Nach der Auswahl sagt die App, wie das Foto auf der Puppe erscheint. | [PhotoTip.svelte](../../src/lib/components/PhotoTip.svelte), [ImageUpload.svelte](../../src/lib/components/ImageUpload.svelte) | Aufgabe 1: Foto mit und ohne Hintergrund |
| 6 | Neue Seite «Mehrere Teile»: bis zu 20 Fotos wählen, pro Foto nur die Kategorie antippen. | [closet/new/batch](../../src/routes/closet/new/batch/+page.svelte), [itemNames.js](../../src/lib/itemNames.js) | Aufgabe 1 mit sieben Fotos, dazu Abbruch der Verbindung und kaputte Datei |
| 7 | Tabs 52 px hoch, mit Icon, aktiver Tab schwarz. | [CommunityTabs.svelte](../../src/lib/components/CommunityTabs.svelte) | Aufgabe 6 |

**Abweichung von der Empfehlung bei Issue 2:** Empfohlen war «Statistik» in der unteren Navigation oder ein Link «Alle ansehen» auf Home. Den Link gab es in der getesteten Version schon, TP2 hat er nicht geholfen. Ein sechster Punkt in der Navigation widerspricht dem Mockup (höchstens fünf Tabs). Darum steht die Lösung dort, wo TP2 tatsächlich gesucht hat: bei den Filtern im Schrank, und auf Home gut sichtbar unter den Zahlen.
