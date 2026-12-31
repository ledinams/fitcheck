# Barrierefreiheits-Prüfung nach WCAG 2.1

- **Ziel:** Die Web Content Accessibility Guidelines (WCAG) 2.1, Stufen A und AA, so gut wie möglich erfüllen.
- **Durchgeführt:** 31.12.2026 mit Claude Code, auf dem Stand nach den Verbesserungen aus dem Usability-Test.
- **Warum zusätzlich zum Usability-Test?** Die beiden Testpersonen haben die App mit dem Finger auf dem Handy bedient. Kontraste, Tastatur und Screenreader kamen dabei nicht vor.

## 1. Vorgehen

| Prüfung | Werkzeug | Umfang |
|---|---|---|
| Automatisch | [axe-core](https://github.com/dequelabs/axe-core) 4.14.1, Regeln für WCAG 2.0, 2.1 und 2.2 (A und AA) und «best practice» | 75 Zustände: alle Seiten auf Handy- (390 px) und Desktop-Breite (1280 px), auch mit offenem Dialog, Fehlermeldungen, leerem Profil und beendetem Battle |
| Tastatur | nur Tastendrücke, keine Maus | Menü, «Zum Inhalt springen», «Behalten», Bewerten, Abstimmen, Speichern mit Enter |
| Umfluss (WCAG 1.4.10) | Messung aller Elemente bei 320 px Breite | 18 Ansichten |

axe-core lief ausserhalb des Repositories. Es ist kein neues Paket dazugekommen.

## 2. Gefundene und behobene Mängel

| Nr. | Mangel | Kriterium | Ort | Lösung |
|---|---|---|---|---|
| 1 | Fehlertext auf grauer Karte mit Kontrast 4.36 : 1 (nötig 4.5 : 1) | 1.4.3 Kontrast | Mehrere Teile | neue Farbe `--fc-danger-text` |
| 2 | Text zum Verlierer halb durchsichtig, Kontrast 2 : 1 bis 3.5 : 1 | 1.4.3 Kontrast | beendetes Battle | nur die Puppe ist blass, der Text ist grau |
| 3 | Fehlernummer «404» mit Kontrast 1.7 : 1 (nötig 3 : 1) | 1.4.3 Kontrast | Fehlerseite | dunkleres Grau |
| 4 | Der sichtbare Text kam im Namen für Screenreader nicht vor. Wer per Sprache «Stimme geben» sagt, trifft den Knopf nicht. | 2.5.3 Beschriftung im Namen | Battle, Profil-Menü | Namen beginnen mit dem sichtbaren Text |
| 5 | Titel springen von Ebene 1 auf Ebene 3 | gute Praxis (1.3.1) | Schrank, Outfits, Feed | unsichtbare Zwischentitel |
| 6 | Alle Bewertungen heissen für Screenreader gleich | gute Praxis | Feed | Name mit Outfit, z. B. «Date Night» bewerten |
| 7 | Battle-Karten ragen bei 320 px aus dem Rand | 1.4.10 Umfluss | Battles | Karte wird höchstens so breit wie der Bildschirm |
| 8 | Wer mit der Tastatur navigiert, muss auf jeder Seite durch das ganze Menü | 2.4.1 Blöcke umgehen | alle Seiten | Link «Zum Inhalt springen» als erster Tab-Stopp |

**Ergebnis:** 0 Verstösse in 75 Zuständen, kein seitliches Scrollen bei 320 px. Die automatische Prüfung wurde nach den letzten Änderungen am 31.12.2026 mit dem fertigen Build wiederholt, wieder ohne Verstoss.

## 3. Was schon vorher erfüllt war

- Sichtbarer Fokus, Beschriftung aller Eingabefelder, Alternativtexte, Bedienflächen ab 44 px.
- `prefers-reduced-motion` schaltet Animationen ab.
- Das Diagramm in der Statistik gibt es auch als Tabelle.

## 4. Grenzen der Prüfung

- Automatische Werkzeuge finden nur einen Teil der Probleme. 0 Verstösse heisst nicht «barrierefrei».
- Es gab **keinen Test mit einem echten Screenreader** und keinen mit betroffenen Personen.
- Die grauen Eingabefelder haben keinen Rahmen. Ihr Kontrast zur weissen Seite liegt unter 3 : 1 (WCAG 1.4.11). Das ist ein bewusster Gestaltungsentscheid aus dem Mockup: Jedes Feld hat eine sichtbare Beschriftung oder einen Platzhalter-Text. Für eine echte Veröffentlichung würde ich einen Rahmen ergänzen.
