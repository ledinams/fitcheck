# Risikoanalyse mit Massnahmen

- **Methode:** Risikoliste mit Eintrittswahrscheinlichkeit und Auswirkung, wie im IT-Projektmanagement üblich.
- **Erstellt:** 31.12.2026, zehn Tage vor der Abgabe.
- **Wofür?** Zwischen Abgabe und Bewertung liegen Wochen, in denen niemand an der App arbeitet. Die Analyse zeigt, was in dieser Zeit schiefgehen kann, und legt fest, was vorher dagegen getan wird.
- **Skala:** Wahrscheinlichkeit und Auswirkung je von 1 (klein) bis 3 (gross). Der Wert ist das Produkt. Ab 6 braucht es eine Massnahme.

## 1. Risiken

| Nr. | Risiko | W | A | Wert | Massnahme | Rest-Risiko |
|---|---|---|---|---|---|---|
| R1 | **Demo-Daten veralten.** Battles enden nach 48 Stunden, nach 30 Tagen gilt jedes Teil als vergessen. Der Testzugang wäre bei der Bewertung leer und falsch. | 3 | 3 | **9** | Die App setzt die Demo-Daten zurück, sobald sie älter als 7 Tage sind. Demo-Battles laufen weiter ([db/demo.js](../../src/lib/server/db/demo.js), GitHub-Issue 11). | klein |
| R2 | **Datenbank schläft ein.** MongoDB Atlas pausiert kostenlose Cluster, wenn 30 Tage lang keine Verbindung kommt [1]. Danach zeigt die App nur noch Fehler. | 2 | 3 | **6** | Eine GitHub Action meldet sich jede Woche im Testzugang an ([erreichbarkeit.yml](../../.github/workflows/erreichbarkeit.yml)). Das hält die Datenbank wach, und bei einem Fehler schickt GitHub eine E-Mail. | klein bis Ende Februar. Passiert 60 Tage lang nichts im Repository, schaltet GitHub geplante Abläufe ab [3]. Dann einmal von Hand starten. |
| R3 | **Netlify-Guthaben aufgebraucht.** Im Gratis-Angebot kostet jede Veröffentlichung 15 von 300 Credits pro Monat. Sind sie weg, ist die Seite offline [2]. | 2 | 3 | **6** | Änderungen gebündelt über einen Branch und einen Pull Request. Vorschau-Versionen sind gratis, nur der Merge nach `main` kostet. | klein |
| R4 | **Eine späte Änderung macht etwas kaputt.** Kurz vor der Abgabe werden sieben Verbesserungen umgesetzt. | 2 | 3 | **6** | Ein Commit pro Issue, Unit-Tests für die Logik, automatische Prüfung bei jedem Pull Request, alle Abläufe auf Handy- und Desktop-Breite nachgespielt. | klein |
| R5 | **Code von der KI wird nicht verstanden** und kann nicht erklärt werden. | 2 | 3 | **6** | Einfache Struktur, deutsche Kommentare zum Warum, Logik in kleinen reinen Funktionen mit Tests als Beispielen, [KI-Log](../ki-log.md) pro Schritt. | mittel, hängt vom eigenen Nachlesen ab |
| R6 | **Eine Verbesserung löst das Problem nicht wirklich**, weil sie nicht nochmals mit Testpersonen geprüft ist. | 2 | 2 | 4 | Testaufgaben im Browser nachgespielt. Eine zweite Testrunde steht als nächster Schritt im README (Kap. 3.5). | mittel |
| R7 | **Jemand benutzt ein fremdes Profil**, weil es kein Passwort gibt. | 2 | 2 | 4 | Im README offen beschrieben, nur unkritische Demo-Daten. Der Testzugang wird nach 7 Tagen zurückgesetzt. | akzeptiert für den Prototyp |
| R8 | **Persönliche Fotos.** Auf einem hochgeladenen Foto ist eine Person zu sehen. | 1 | 2 | 2 | Die App verlangt nur Fotos von Kleidern. Beim Löschen eines Teils verschwindet auch das Bild. Für echte Nutzung bräuchte es Login und Datenschutzerklärung. | akzeptiert für den Prototyp |
| R9 | **Zugangsdaten landen im Repository.** | 1 | 3 | 3 | `.env` steht in `.gitignore`, `DB_URI` ist nur in Netlify gesetzt, [.env.example](../../.env.example) enthält Platzhalter. | klein |
| R10 | **Fremde Inhalte ohne Lizenz.** | 1 | 3 | 3 | Alle Grafiken selbst gezeichnet, Bibliotheken und Schrift mit Lizenz im README (Kap. 7). | klein |

## 2. Risiko-Matrix (vor den Massnahmen)

| Wahrscheinlichkeit ↓ / Auswirkung → | 1 klein | 2 mittel | 3 gross |
|---|---|---|---|
| **3 gross** | | | R1 |
| **2 mittel** | | R6, R7 | R2, R3, R4, R5 |
| **1 klein** | | R8 | R9, R10 |

## 3. Ergebnis

- **R1 war das grösste Risiko und vorher nicht bemerkt.** Demo-Daten mit festem Stand wären bei der Bewertung veraltet: keine offenen Battles, eine Nutzung von 0 %. Daraus ist GitHub-Issue 11 entstanden. Die Kontrolle der Live-App zeigte danach, dass der Testzugang dort noch ganz fehlte. Seither legt ihn die App selbst an (GitHub-Issue 16).
- R2 und R3 kommen von den Gratis-Angeboten. Sie lassen sich nicht ganz ausschliessen, aber mit wenig Aufwand klein halten.
- R5 und R6 kann keine Technik lösen: Code lesen und nochmals mit Personen testen bleibt Handarbeit.

## Quellen

1. MongoDB: Pause or Terminate a Cluster, Abschnitt «Free Clusters». https://www.mongodb.com/docs/atlas/pause-terminate-cluster/ (abgerufen am 31.12.2026)
2. Netlify: How credits work. https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/ (abgerufen am 31.12.2026)
3. GitHub: Events that trigger workflows, Abschnitt «schedule». https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows (abgerufen am 31.12.2026)
