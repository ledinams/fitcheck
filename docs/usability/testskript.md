# Testskript Usability-Test FitCheck

- **Datum:** 16.12.2026 (Kleinklasse Prototyping, Woche 14)
- **Getestete Version:** https://fitcheck-ledinams.netlify.app, Tag `usability-test-v1` (Commit `beef790`)
- **Art des Tests:** moderiert, vor Ort, lautes Denken (Thinking Aloud), etwa 10 Minuten pro Testperson
- **Testleiter:** Amsal Ledinic

## Ziele (was will ich herausfinden?)

1. Schaffen es neue Nutzer ohne Hilfe, ein Kleidungsstück zu erfassen?
2. Verstehen sie, wie man sich ein Outfit vorschlagen lässt und wie das Schloss funktioniert?
3. Verstehen sie, wofür «Heute getragen» da ist?
4. Finden sie heraus, welches Teil lange nicht getragen wurde?
5. Sind die Bewertung mit Flammen und die Battles ohne Erklärung verständlich?
6. Finden sie die App nützlich und würden sie sie benutzen (Proof of Value)?

## Aufbau

- Die Testperson bedient die Live-Version auf dem Smartphone des Testleiters.
- Die Aufgaben stehen gross auf dem Laptop, eine Aufgabe nach der anderen.
- Der Testleiter sitzt daneben, misst die Zeit pro Aufgabe und protokolliert Erfolg (geschafft / mit Hilfe / nicht geschafft), Beobachtungen und das Feedback Grid.
- Aufgabe 1 startet mit einem neuen Nickname (leerer Schrank). Ab Aufgabe 2 wechselt der Testleiter auf das Demo-Profil «Dozent» (15 Teile, Outfits, Bewertungen, Battles).
- Für das Foto in Aufgabe 1 fotografiert die Testperson ein Kleidungsstück, das sie gerade trägt.

**Abweichung am Testtag (Nachtrag vom 31.12.2026):** Ab Aufgabe 2 lief der Test mit dem Profil «Amsal» des Testleiters statt mit «Dozent». Dessen Kleider sind erst am selben Tag erfasst worden, darum gab es in Aufgabe 5 noch kein vergessenes Teil. Geprüft wurde dort, ob die Testpersonen den richtigen Bereich finden.

## Einführung (vorlesen)

> Danke, dass du mitmachst. Wir testen die App, nicht dich. Du kannst nichts falsch machen. Bitte sag laut, was du denkst: was du suchst, was du erwartest, was dich überrascht. Ich helfe nur, wenn du gar nicht weiterkommst. Am Schluss reden wir kurz darüber.

## Ausgangslage und Aufgaben (für die Testperson)

**Ausgangslage:** Sie haben viele Kleider, ziehen aber fast immer dieselben paar Teile an. Ein Kollege hat Ihnen FitCheck empfohlen.

| Nr. | Aufgabe | Was prüfe ich? (nur Testleiter) |
|---|---|---|
| 1 | Sie möchten die App ausprobieren und ein Kleidungsstück, das Sie gerade tragen, darin festhalten. | Profil anlegen, Teil mit Foto erfassen |
| 2 | Morgen haben Sie Uni und wissen nicht, was Sie anziehen sollen. Sie möchten, dass die App Ihnen einen Vorschlag macht. | Builder und Würfel finden |
| 3 | Die Hose im Vorschlag gefällt Ihnen, der Rest nicht. Sie möchten einen anderen Vorschlag, bei dem die Hose bleibt. | Schloss finden und verstehen |
| 4 | Sie ziehen dieses Outfit heute an. Sie möchten es später wiederfinden, und die App soll wissen, dass Sie es heute tragen. | Outfit speichern, «Heute getragen» |
| 5 | Sie haben das Gefühl, dass manche Kleider schon ewig unberührt im Schrank liegen. Sie möchten wissen, welches Teil das ist. | Statistik, Schrankhüter, Gespenst-Symbol |
| 6 | Sie möchten sehen, was andere zusammengestellt haben, und Ihre Meinung dazu abgeben. Zwei andere Personen können sich nicht einigen, wessen Outfit besser ist. Sie möchten bei der Entscheidung helfen. | Feed mit Flammen, Abstimmung im Battle |

Die Aufgaben enthalten bewusst keine Begriffe aus der App (z. B. «Würfel», «Feed», «Battle»), damit sie keinen Lösungsweg verraten.

## Kurzfragen nach jeder Aufgabe

- Was war einfach, was war schwierig?
- War etwas unklar?
- Hast du etwas vermisst?

## Kurzinterview am Schluss

1. Was hat dir besonders gefallen?
2. Was hat dich gestört?
3. Kennst du ähnliche Apps? Welche?
4. Würdest du FitCheck selbst benutzen? Warum (nicht)?
5. Waren die Aufgaben realistisch?

## Auswertung

- Jedes Problem wird als Issue mit Ort, Problem, Ursache, Empfehlung und Schweregrad erfasst.
- Schweregrad nach Nielsen: 0 = kein Problem, 1 = kosmetisch, 2 = klein, 3 = gross, 4 = Katastrophe.
- Entscheid pro Issue: ändern mit hoher Priorität, ändern mit tiefer Priorität oder nichts ändern.
