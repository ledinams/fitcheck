# Issue-Liste und Issue Map: Usability-Test FitCheck

Grundlage: [Protokoll TP1](protokoll-tp1.md), [Protokoll TP2](protokoll-tp2.md), [Testskript](testskript.md).
Schweregrad nach Nielsen: 0 = kein Problem, 1 = kosmetisch, 2 = klein, 3 = gross, 4 = Katastrophe.

## Issue-Liste

| Nr. | Ort | Problem | Ursache | Schweregrad | Testperson(en) | Entscheid | Empfehlung |
|---|---|---|---|---|---|---|---|
| 1 | Aufgabe 3: Würfeln (Builder) | Das Schloss wurde nicht als Knopf erkannt. TP1 tippte auf die Hose auf der Puppe und erwartete, dass sie so festgehalten wird. | Kleines Symbol ohne Text neben der Reihe, der Tipp-Text steht weiter oben. | 3 gross | TP1 (TP2 zögerte) | Ändern, hohe Priorität | Schloss grösser und mit Text «Behalten». Zusätzlich ein Teil durch Antippen auf der Puppe sperren. |
| 2 | Aufgabe 5: Navigation auf dem Handy | Die Statistik wurde nicht gefunden. | Auf dem Handy ist «Statistik» nur im Profil-Menü, nicht in der unteren Navigation. | 3 gross | TP2 | Ändern, hohe Priorität | «Statistik» in die untere Navigation nehmen oder bei «Lange nicht getragen» auf Home einen Link «Alle ansehen» anzeigen. |
| 3 | Aufgabe 4: Builder und Outfit-Seite | «Heute getragen» wurde im Builder gesucht. TP2 war unsicher, ob Speichern schon als getragen zählt. | Die Aktion gibt es erst nach dem Speichern auf der Outfit-Seite. | 2 klein | TP1, TP2 | Ändern, hohe Priorität | Im Builder einen zweiten Knopf «Speichern und heute tragen» anbieten. |
| 4 | Aufgabe 5: Home und Statistik | Das Gespenst-Symbol und der Begriff «Schrankhüter» waren unklar. | Keine sichtbare Erklärung, nur ein Tooltip. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität | Kurze Legende «Seit langem nicht getragen» neben dem Symbol, Untertitel unter «Schrankhüter». |
| 5 | Aufgabe 1: Teil erfassen | Fotos mit Hintergrund wirken auf der Puppe unruhig. | Der Tipp zum Freistellen gilt nur für das iPhone und wird überlesen. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität | Hinweis zum Freistellen für alle Geräte gut sichtbar beim Foto. Automatisches Freistellen erst in einer späteren Version. |
| 6 | Allgemein: Erfassen vieler Teile | Das Erfassen des ganzen Schranks ist viel Aufwand. TP2 würde die App deshalb eher nicht nutzen. | Jedes Teil braucht ein eigenes Foto und ein eigenes Formular. | 2 klein | TP2 | Ändern, hohe Priorität | Mehrere Fotos auf einmal hochladen. «Speichern & nächstes Teil» prominenter anzeigen. Wichtig für den Nutzen der App (Proof of Value). |
| 7 | Aufgabe 6: Community | Der Tab «Battles» wurde zuerst übersehen. | Die Tabs oben sind klein und kontrastarm. | 1 kosmetisch | TP2 | Ändern, tiefe Priorität | Tabs grösser und mit mehr Kontrast. |
| 8 | Aufgabe 6: Feed | Kurz unklar, ob 5 Flammen gut oder schlecht ist. | Flammen sind als Skala nicht üblich. | 1 kosmetisch | TP2 | Nichts ändern | Nach der ersten Bewertung zeigt die App «Deine Bewertung: x von 5 Flammen». Das hat gereicht. |
| 9 | Aufgabe 2: Outfits | TP2 suchte den Vorschlag zuerst unter «Outfits». | Erwartung: Outfits und Vorschläge am selben Ort. | 1 kosmetisch | TP2 | Nichts ändern | TP2 fand den Weg über «Neues Outfit zusammenstellen» selbst. Kein Handlungsbedarf. |

## Issue Map (nach Arbeitsschritt)

| Arbeitsschritt | Screenshot | Fragestellung | TP1 | TP2 |
|---|---|---|---|---|
| 1. Teil erfassen | [04-teil-hinzufuegen.jpg](../screenshots/04-teil-hinzufuegen.jpg) | Ziel 1 | Issue 5 | Issues 5, 6 |
| 2. Outfit würfeln und Teil behalten | [06-builder.jpg](../screenshots/06-builder.jpg) | Ziel 2 | Issue 1 | Issue 9 (und Zögern bei Issue 1) |
| 3. Speichern und «Heute getragen» | [07-outfit-detail.jpg](../screenshots/07-outfit-detail.jpg) | Ziel 3 | Issue 3 | Issue 3 |
| 4. Vergessenes Teil finden | [02-dashboard.jpg](../screenshots/02-dashboard.jpg), [13-statistik.jpg](../screenshots/13-statistik.jpg) | Ziel 4 | Issue 4 | Issues 2, 4 |
| 5. Bewerten und Battle | [08-feed.jpg](../screenshots/08-feed.jpg), [09-battles.jpg](../screenshots/09-battles.jpg) | Ziel 5 | keine | Issues 7, 8 |

## Positive Beobachtungen

- Beide fanden den Würfel sofort (Aufgabe 2: 2 von 2 ohne Hilfe, im Schnitt 0:33).
- Würfel-Animation, Puppe und Battles wurden von beiden spontan gelobt.
- Ein Teil zu erfassen klappte bei beiden ohne Hilfe.
