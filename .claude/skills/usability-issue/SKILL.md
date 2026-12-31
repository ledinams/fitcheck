---
name: usability-issue
description: Setzt genau ein Issue aus dem Usability-Test von FitCheck um, von der Beobachtung bis zum Commit. Verwenden, wenn ein Problem aus docs/usability/issues.md oder ein GitHub-Issue mit dem Label «usability» behoben werden soll.
---

# Ein Usability-Issue umsetzen

Ziel: Ein Issue, eine kleine Änderung, ein Commit. Nie mehrere Issues in einem Durchgang.

## Ablauf

1. **Beobachtung lesen.** Issue in `docs/usability/issues.md` öffnen und in beiden Protokollen
   (`protokoll-tp1.md`, `protokoll-tp2.md`) nachlesen, was die Testperson getan und gesagt hat.
   Entscheidend ist, wo sie gesucht und was sie erwartet hat.
2. **Ursache im Code finden.** Betroffene Route oder Komponente nennen. Prüfen, ob die Empfehlung
   aus der Issue-Liste die Ursache wirklich behebt. Wenn nicht: bessere Lösung wählen und begründen.
3. **Kleinste Lösung wählen.** Bausteine aus `src/app.css` und bestehende Komponenten wiederverwenden.
   Regeln aus `AGENTS.md` einhalten (ein Primärbutton pro Ansicht, einheitliche Begriffe, 44 px Touch-Ziele).
4. **Umsetzen.** Logik, die man erklären muss, kommt als reine Funktion nach `src/lib/`
   und bekommt einen Test in `tests/`.
5. **Prüfen.** Alles muss grün sein, bevor es weitergeht:
   - `npm test`
   - `npm run build`
   - im Browser bei 390 px und 1280 px Breite: Die Testaufgabe aus `docs/usability/testskript.md`,
     bei der das Problem auftrat, nochmals durchspielen
   - einmal nur mit der Tastatur bedienen, Fokus muss sichtbar sein
6. **Festhalten.** Spalte «Stand» in `docs/usability/issues.md` und Kap. 3.5 im README nachführen.
7. **Commit.** `feat:` oder `fix:` mit einem Satz zum Nutzen und `closes #<Nummer>`.

## Nicht erlaubt

- Beobachtungen, Zeiten oder Zitate aus den Protokollen ändern
- «gelöst» schreiben, bevor Schritt 5 vollständig erledigt ist
- nebenbei andere Dinge umbauen
