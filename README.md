# Projektdokumentation - FitCheck

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | FitCheck: digitaler Kleiderschrank mit Outfit-Würfel, Bewertungen und Fit-Battles |
| Verfasser/in | Amsal Ledinic, LE-W-BA-WIN-03-25HS-VZBISB |
| GitHub-Repository | https://github.com/ledinams/fitcheck (öffentlich) |
| Aktuelle App | https://fitcheck-ledinams.netlify.app |
| Getestete Version | https://getestete-version--fitcheck-ledinams.netlify.app · Commit [`beef790`](https://github.com/ledinams/fitcheck/commit/beef790f8b7aa82a779aa0c7f204f62625278696) · Tag [`usability-test-v1`](https://github.com/ledinams/fitcheck/tree/usability-test-v1). Nutzt dieselbe Datenbank wie die aktuelle App. |
| Testzugänge | Kein Passwort nötig. Auf der Start-Seite den Nickname **`Dozent`** eingeben: Demo-Profil mit 15 Teilen, 4 Outfits, Bewertungen und laufenden Battles. Für ein leeres Profil einen beliebigen neuen Nickname eingeben. Die Demo-Daten sind frei erfunden und setzen sich nach 7 Tagen selbst zurück (Kap. 4.1.10). |
| Figma / Referenz-Mockup | [Klickbarer Figma-Prototyp (Übung 10)](https://www.figma.com/proto/2NMju5L3o2Z7cleWAoSgks/FitCheck-%E2%80%93-Mockup-%C3%9Cbung-10--Amsal-Ledinic-?node-id=10-1302&starting-point-node-id=10%3A1302) · [Abgabe Übung 10 als PDF](docs/mockup/Uebung_10_UI_Prototyping_Amsal_Ledinic.pdf) |
| Weitere Artefakte [Optional] | [User Journey Map](#33-decide) · [Usability-Test](docs/usability/issues.md) · [GitHub-Issues](https://github.com/ledinams/fitcheck/issues?q=is%3Aissue) · [Anforderungen](docs/methoden/anforderungen.md) · [Risikoanalyse](docs/methoden/risikoanalyse.md) · [Barrierefreiheit](docs/methoden/barrierefreiheit.md) · [KI-Log](docs/ki-log.md) |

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

## 1. Ausgangslage

- **Problem:** Der Kleiderschrank ist voll, trotzdem hat man «nichts anzuziehen». Man greift am Morgen zu den immer gleichen Lieblingsteilen, der Rest hängt ungenutzt im Schrank.
  - In einer Umfrage von Greenpeace (2025, 1001 Personen in Deutschland) werden nur 39 % der Kleider regelmässig getragen, 36 % selten oder fast nie. Im Schnitt besitzt eine Person rund 90 Kleidungsstücke [1].
  - Junge Erwachsene sind besonders betroffen: Von den 18- bis 29-Jährigen sagt die Hälfte, dass sie viele Kleider besitzt, die sie nie oder selten trägt. Über alle Altersgruppen sind es 38 % [2].
  - Für die Schweiz habe ich keine vergleichbare aktuelle Umfrage gefunden. Die Zahlen aus Deutschland dienen als Anhaltspunkt.
  - **Beispiel:** Lena, 22, studiert in Zürich. In 20 Minuten fährt ihr Tram, der Schrank ist übervoll, und sie zieht wieder dieselbe Jeans mit demselben Pullover an.
- **Ziele:**
  1. Am Morgen schneller ein passendes Outfit finden.
  2. Vergessene Teile wieder tragen, statt neue zu kaufen.
  3. Ehrliches und spielerisches Feedback zu Outfits bekommen.
- **Primäre Zielgruppe:** Studierende und junge Erwachsene (etwa 18 bis 30 Jahre) mit vollem Kleiderschrank und wenig Zeit am Morgen.
- **Weitere Stakeholder [Optional]:** Freundinnen, Freunde und Community, die Outfits bewerten und in Battles abstimmen.

## 2. Lösungsidee

FitCheck ist ein digitaler Kleiderschrank fürs Handy. Man fotografiert seine Teile, lässt sich Outfits würfeln und bestätigt mit einem Tipp, was man trägt. Daraus lernt die App, welche Teile oft und welche nie getragen werden, und schlägt die vergessenen öfter vor.

- **Kernfunktionalität:**
  1. **Schrank füllen:** Teil fotografieren, Name und Kategorie wählen, speichern. Nur drei Pflichtfelder. Wer viele Teile hat, wählt bis zu 20 Fotos auf einmal. Teile lassen sich ansehen, filtern, suchen, bearbeiten und löschen.
  2. **Outfit würfeln:** Der Würfel stellt ein Outfit auf einer Puppe zusammen. Der Zufall ist **gewichtet**: Was lange nicht getragen wurde, kommt öfter. Gefällt ein Teil, tippt man es an und behält es, nur der Rest wird neu gewürfelt.
  3. **Speichern und tragen:** «Speichern und heute tragen» legt das Outfit ab und zählt bei jedem Teil einmal dazu.
  4. **Überblick:** Home und Statistik zeigen, wie viel vom Schrank genutzt wird und welche Teile vergessen gehen.
  5. **Community:** Outfits teilen, mit 1 bis 5 Flammen bewerten und in Fit-Battles gegeneinander antreten lassen.

  <img src="docs/screenshots/15-handy-dashboard.jpg" width="230" alt="Home auf dem Handy mit dem Knopf Outfit würfeln"> <img src="docs/screenshots/18-handy-builder.jpg" width="230" alt="Würfeln auf dem Handy, die Hose wird behalten"> <img src="docs/screenshots/20-schrank-vergessen.jpg" width="230" alt="Schrank mit dem Filter Vergessen">

- **Annahmen [Optional]:** Die Annahmen stammen aus Übung 8. Der Usability-Test (Kap. 3.5) gibt erste Hinweise, für einen Beweis braucht es mehr Personen und mehr Zeit.

  | Annahme | Stand nach dem Usability-Test |
  |---|---|
  | A1: Viele tragen nur einen kleinen Teil ihrer Kleider regelmässig. | Durch die Recherche gestützt [1][2]. |
  | A2: Wenn Vorschläge gezielt vergessene Teile einbauen, werden mehr verschiedene Kleider getragen. | Technisch funktioniert es: Der Würfel wählt doppelt so viele vergessene Teile wie reiner Zufall (Kap. 4.1.1). Ob man sie dann auch anzieht, zeigt erst eine Nutzung über Wochen. |
  | A3: Man fotografiert seine Kleider, wenn das Erfassen schnell geht. | Teilweise bestätigt. TP1 würde die App nutzen, TP2 nur mit einem schnelleren Upload für mehrere Teile. Darum gibt es ihn jetzt (Issue 6). |
  | A4: Bewertungen und Battles motivieren, die App regelmässig zu öffnen. | Erster positiver Hinweis: TP2 lobte die Battles, TP1 würde sie mit Freunden nutzen. Die Wirkung über längere Zeit ist offen. |

- **Abgrenzung [Optional]:**
  - Kein Login mit Passwort. Für den Prototyp reicht ein Nickname (Kap. 4.1.8).
  - Keine automatische Entfernung des Foto-Hintergrunds und keine virtuelle Anprobe am eigenen Körper. Die Teile liegen auf einer neutralen Puppe.
  - Kein Wetter, keine Erinnerungen, keine Installation als App.
  - Keine Moderation, keine Kommentare.

## 3. Vorgehen & Artefakte

| Phase | Wann | Ergebnis |
|---|---|---|
| Understand & Define | Übung 8, 06.11.2026 | Problemraum, Recherche, How-Might-We-Fragen |
| Sketch | Übung 9, 15.11.2026 | Proto-Personas, Crazy 8s, ausgearbeitete Skizze |
| Decide | Übungen 9 und 10, 15. bis 22.11.2026 | Entscheid mit Kriterien, User Journey Map, Figma-Mockup |
| Prototype | Übung 11, 14.11. bis 01.12.2026 | Erste Version, danach Redesign nach dem Mockup, Deployment |
| Validate | 16.12.2026 | Usability-Test mit zwei Personen |
| Verbessern | 31.12.2026 | Sieben Issues aus dem Test umgesetzt, Tests, Barrierefreiheit, Dokumentation |

Die erste Version des Prototyps entstand schon vor dem Mockup. Ihr dunkles Design passte nicht dazu und wurde am 01.12.2026 ersetzt (Kap. 3.4.1).

### 3.1 Understand & Define

- **Zielgruppenverständnis:** Am Anfang standen drei Problemräume aus meinem Alltag: Kleidung, Umzug und Gruppenreisen. Ich habe «Kleidung» gewählt, weil das Thema fast alle betrifft, Zeit am Morgen mit Nachhaltigkeit verbindet und sich mit Mitstudierenden gut testen lässt.

  **Problemraumanalyse**

  | Wer? | Bedürfnisse | Hürden im Alltag | How Might We |
  |---|---|---|---|
  | **Primär:** Studierende und junge Erwachsene mit vollem Schrank | Schnell ein passendes Outfit, mehr Abwechslung aus dem, was schon da ist, ehrliches Feedback | Zeitdruck am Morgen, kein Überblick über Teile weit hinten, Gewohnheit, zu viel Auswahl | **HMW 1:** Wie könnten wir helfen, morgens schneller ein passendes Outfit zu finden? **HMW 2:** Wie könnten wir dafür sorgen, dass vergessene Teile wieder getragen werden? |
  | **Sekundär:** Freundeskreis und Community | Inspiration, Spass und Austausch rund um Mode | Feedback ist oft zu höflich oder kommt zu spät, eine einzelne Meinung ist subjektiv | **HMW 3:** Wie könnten wir Feedback zu Outfits ehrlich und spielerisch gestalten? |

  **Proto-Personas** (Annahmen aus der Recherche, nicht aus Interviews)

  | | Lena, 22, Studentin | Daniel, 27, Berufseinsteiger | Aylin, 19, bewertet gerne |
  |---|---|---|---|
  | Situation | WG in Zürich, Nebenjob, kleiner Schrank, wenig Geduld für komplizierte Apps | Junior Consultant, Business Casual, plant gerne und mag Zahlen | BMS und Kleiderladen, postet Outfits auf Instagram |
  | Ziel | Schnell etwas finden, nicht immer das Gleiche tragen | Outfit passend zum Anlass, wissen, was er wie oft trägt | Inspiration und ehrliches Feedback |
  | Frust | Vergisst Teile weit hinten, alle Kleider fotografieren klingt mühsam | Trägt immer dieselben drei Kombinationen, Zufall passt oft nicht zum Anlass | Freunde sind zu nett, Likes sagen wenig |
  | Folge für FitCheck | Würfel mit einem Knopf, wenige Pflichtfelder | Filter für Anlass und Saison, Statistik | Flammen und Battles |

  **Was gibt es schon?**

  | Kategorie | Beispiele | Was ich daraus mitnehme |
  |---|---|---|
  | Digitale Kleiderschränke | Closet.ly, Outfit Maker, CloOut, Dressrious, GetWardrobe | Erfassen, kombinieren und mischen ist Standard. Das muss einfach sein, nicht neu. |
  | Outfit-Bewertung und Battles | WhichFit, WinFIT, Outfino | Abstimmen macht Spass, ist aber meist eine eigene App. |
  | Virtuelle Anprobe | Wearlist | Braucht KI-Modelle, zu aufwendig für den Prototyp. |

- **Wesentliche Erkenntnisse:**
  - **Erfassen ist die grösste Hürde.** Darum nur drei Pflichtfelder. Der Usability-Test hat das bestätigt (Issue 6).
  - **Schrank und Bewertung sind heute meist getrennte Apps**, einige gibt es nur fürs iPhone. FitCheck verbindet beides in einer Web-App ohne Installation.
  - **Eigener Schwerpunkt ist die Tragehistorie:** nicht nur zufällig mischen, sondern gezielt zurückholen, was lange nicht getragen wurde.
  - **Zufall allein reicht nicht.** Man will mitbestimmen und passend zum Anlass angezogen sein.

### 3.2 Sketch

- **Variantenüberblick:** Acht Varianten für das wichtigste Feature, «Outfit würfeln», skizziert mit der Methode Crazy 8s (acht Felder, acht Minuten).

  | Nr. | Variante | Idee | Unterschied zu den anderen |
  |---|---|---|---|
  | 1 | Ein-Knopf-Würfel | Ein grosser Knopf, sofort ein Outfit | Am schnellsten, aber man kann nichts mitbestimmen |
  | 2 | **Slot-Machine** | Pro Kategorie eine Walze, ein Schloss behält ein Teil | Schnell **und** mitbestimmen |
  | 3 | Swipe | Vorschläge wie Karten: nach links weg, nach rechts anziehen | Vertraut, aber nur ganze Outfits und viel Wischen |
  | 4 | Puppe anziehen | Teile auf eine Puppe ziehen | Volle Kontrolle, aber langsam |
  | 5 | Vergessene Teile | Die App startet mit einem vergessenen Teil und baut das Outfit darum herum | Trifft HMW 2 am besten |
  | 6 | Drei Fragen | Anlass, Wetter und Stimmung wählen, dann drei Vorschläge | Passend, aber zu viele Schritte am Morgen |
  | 7 | Wochenplaner | Outfits für Montag bis Freitag im Voraus | Entlastet den Morgen, eher eine spätere Erweiterung |
  | 8 | Abstimmen | Zwei Outfits, andere entscheiden | Trifft HMW 3, hilft am Morgen aber nicht |

- **Skizzen:**

  ![Crazy 8s: acht Varianten für Outfit würfeln, von Hand gezeichnet](docs/sketch/crazy8s.jpg)

  *Crazy 8s, von Hand gezeichnet. Obere Reihe Varianten 1 bis 4, untere Reihe 5 bis 8.*

  ![Ausgearbeitete Skizze mit vier Screens](docs/sketch/skizze-happy-path.jpg)

  *Ausgearbeitete Skizze der gewählten Variante: Start-Seite, Würfeln, Speichern, Outfit mit «Heute getragen».*

### 3.3 Decide

- **Gewählte Variante & Begründung:** Jede Variante wurde mit vier Kriterien bewertet, zwei davon direkt aus den How-Might-We-Fragen (1 = schlecht, 3 = gut):

  | Variante | Schnell am Morgen (HMW 1) | Vergessene Teile (HMW 2) | Selber bestimmen | Umsetzbar | Total |
  |---|:-:|:-:|:-:|:-:|:-:|
  | 1 Ein-Knopf-Würfel | 3 | 2 | 1 | 3 | 9 |
  | **2 Slot-Machine** | **3** | **2** | **3** | **3** | **11** |
  | 3 Swipe | 2 | 2 | 1 | 2 | 7 |
  | 4 Puppe anziehen | 1 | 1 | 3 | 2 | 7 |
  | 5 Vergessene Teile | 2 | 3 | 2 | 3 | 10 |
  | 6 Drei Fragen | 2 | 1 | 2 | 3 | 8 |
  | 7 Wochenplaner | 2 | 2 | 2 | 2 | 8 |
  | 8 Abstimmen | 1 | 1 | 1 | 2 | 5 |

  **Entscheid:** Variante 2, ergänzt um zwei Ideen aus anderen Feldern. Die Puppe aus Variante 4 zeigt das ganze Outfit auf einen Blick. Die vergessenen Teile aus Variante 5 werden kein eigener Modus, sondern ein Schalter beim Würfeln. Das Abstimmen aus Variante 8 kommt als «Fit-Battles» in einen eigenen Bereich, getrennt vom Morgen.

- **End-to-End-Ablauf:** Der wichtigste Ablauf ist «Morgens ein Outfit würfeln und tragen».

  **User Journey Map (SOLL)**, Persona Lena, Montag, 7:15 Uhr, in 20 Minuten fährt ihr Tram:

  | | 1. App öffnen | 2. Würfeln | 3. Anpassen | 4. Speichern | 5. Tragen |
  |---|---|---|---|---|---|
  | **Ziel** | Sofort loslegen | Ein ganzer Vorschlag | Lieblingsteil behalten, Rest ändern | Entscheid festhalten | Die App merkt sich, was getragen wurde |
  | **Aktion** | «Outfit würfeln» tippen | Filter «Uni» wählen, würfeln | Jacke behalten, nochmals würfeln, Schuhe von Hand wechseln | Vorgeschlagenen Namen übernehmen | «Heute getragen» tippen |
  | **Touchpoint** | Start-Seite, Navigation | Filter, Würfel, Puppe | Schloss, Walzen | Speichern-Dialog | Outfit-Seite, Meldung |
  | **Gefühl** | «Ok, das geht schnell» | Neugierig, macht Spass | «Ich entscheide selber» | Erleichtert, pünktlich | Stolz, die Jacke wieder mal zu tragen |
  | **Risiko** | Login am Morgen nervt | Vorschlag passt nicht zum Anlass | Schloss wird nicht verstanden | Ein Teil ist in der Wäsche | «Heute getragen» wird vergessen |
  | **Massnahme** | Kein Passwort, Würfel ist der grösste Knopf | Filter für Anlass und Saison | Schloss beschriften | Einzelnes Teil neu wählen | Knopf direkt nach dem Speichern, kleine Belohnung als Meldung |

  Zwei dieser Risiken sind im Usability-Test tatsächlich eingetreten. Das Schloss wurde nicht erkannt, weil die geplante Beschriftung in der getesteten Version fehlte (Issue 1). Und «Heute getragen» kam auch direkt nach dem Speichern zu spät: TP1 suchte den Knopf schon beim Würfeln (Issue 3). Beides ist jetzt gelöst.

  <img src="docs/mockup/workflow-1-ablauf.png" width="440" alt="Aktivitätsdiagramm: Outfit würfeln, speichern und tragen">

  *Derselbe Ablauf als Aktivitätsdiagramm aus Übung 10. Die Nummern verweisen auf die Screens im Mockup.*

- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). Das Mockup hat 22 verlinkte Screens für das Handy (390 × 844 px). Leitidee: weniger, aber besser. Pro Screen gibt es eine schwarze Hauptaktion, und Orange steht nur dort, wo es etwas zu beachten gibt.

  ![Sechs Screens des Hauptworkflows im Mockup](docs/mockup/workflow-1-screens.jpg)

  *Hauptworkflow: Home, Würfeln, Ergebnis mit behaltener Jacke, Speichern, Outfit, Rückmeldung nach «Heute getragen».*

  ![Weitere Screens im Mockup](docs/mockup/weitere-screens.jpg)

  *Weitere Screens: Start, Schrank, Neues Teil, Feed, Battle, Statistik.*

  <img src="docs/mockup/seitenstruktur.png" width="560" alt="Seitenstruktur des Mockups mit fünf Tabs">

  *Seitenstruktur: fünf Tabs unten, alle Hauptseiten sind mit einem Tipp erreichbar.*

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)

- **Informationsarchitektur:** Die App hat drei Bereiche: **mein Schrank** (Teile), **meine Outfits** (würfeln, speichern, tragen) und **Community** (Feed, Battles, Rangliste).

  | Seite | Zweck |
  |---|---|
  | `/start` | Nickname eingeben |
  | `/` | Home: «Outfit würfeln», Kennzahlen, vergessene Teile |
  | `/closet` | Schrank mit Filter, Suche und Sortierung (`?filter=vergessen` zeigt direkt die vergessenen Teile) |
  | `/closet/new`, `/closet/new/batch` | Ein Teil oder mehrere Teile hinzufügen |
  | `/closet/[id]`, `/closet/[id]/edit` | Teil mit Tragehistorie, Teil bearbeiten |
  | `/builder` | Würfeln (`?item=[id]` mit einem bestimmten Teil, `?outfit=[id]` bestehendes Outfit bearbeiten) |
  | `/outfits`, `/outfits/[id]` | Meine Outfits, Outfit mit «Heute getragen» |
  | `/feed` | Öffentliche Outfits bewerten |
  | `/battles`, `/battles/new`, `/battles/[id]` | Übersicht, Battle starten, abstimmen |
  | `/leaderboard` | Rangliste «Top-Fits dieser Woche» |
  | `/stats` | Statistik |

  **Navigation:** Auf dem Handy liegt unten eine Leiste mit fünf Punkten: Home, Schrank, Würfeln, Outfits, Community. «Würfeln» steht als schwarzes Quadrat in der Mitte, weil es die wichtigste Aktion ist. «Community» fasst Feed, Battles und Rangliste zusammen, gewechselt wird mit drei Tabs oben auf der Seite. Die Statistik ist auf Home direkt unter den Kennzahlen verlinkt. Ab 992 px Breite ersetzt eine Menüzeile oben die Leiste. Detailseiten haben oben links einen «Zurück»-Link mit dem Namen der übergeordneten Seite.

- **User Interface Design:** Die Screenshots zeigen die aktuelle Version vom 31.12.2026 mit den Demo-Daten.

  | Screen | Erläuterung |
  |---|---|
  | <img src="docs/screenshots/01-start.jpg" width="240" alt="Start-Seite"> | **Start:** Die Puppe als Bühne, eine klare Aussage, ein Feld, ein Knopf. Kein Passwort. |
  | <img src="docs/screenshots/02-dashboard.jpg" width="520" alt="Home auf dem Desktop"> | **Home (Desktop):** Eine grosse Karte mit der Hauptaktion, darunter vier Kennzahlen und der Link zur Statistik. Die Puppe trägt das zuletzt gespeicherte Outfit. |
  | <img src="docs/screenshots/03-schrank.jpg" width="240" alt="Schrank"> | **Schrank:** Suche, Sortierung und Filter nach Kategorie. Das Gespenst markiert vergessene Teile. |
  | <img src="docs/screenshots/20-schrank-vergessen.jpg" width="240" alt="Schrank mit Filter Vergessen"> | **Filter «Vergessen»:** Ein Satz erklärt, was das Gespenst bedeutet. Zuoberst steht, was am längsten nicht getragen wurde. |
  | <img src="docs/screenshots/04-teil-hinzufuegen.jpg" width="240" alt="Teil hinzufügen"> | **Teil hinzufügen:** Der Tipp für ein gutes Foto steht dort, wo danach das Foto erscheint. Pflicht sind nur Foto, Name und Kategorie. |
  | <img src="docs/screenshots/19-mehrere-teile.jpg" width="240" alt="Mehrere Teile hinzufügen"> | **Mehrere Teile:** Pro Foto nur noch die Kategorie antippen. Name und Farbe schlägt die App vor. |
  | <img src="docs/screenshots/06-builder.jpg" width="520" alt="Würfeln auf dem Desktop"> | **Würfeln (Desktop):** Links Puppe, Einstellungen und Speichern, rechts pro Kategorie ein Karussell. Die Hose wird behalten: schwarzer Knopf, Schloss auf der Puppe, Text darunter. |
  | <img src="docs/screenshots/18-handy-builder.jpg" width="240" alt="Würfeln auf dem Handy"> <img src="docs/screenshots/21-handy-karussells.jpg" width="240" alt="Karussells auf dem Handy"> | **Würfeln (Handy):** Der Würfel-Knopf liegt direkt unter der Puppe. Weiter unten folgen die Karussells mit «Behalten». |
  | <img src="docs/screenshots/07-outfit-detail.jpg" width="240" alt="Outfit-Seite"> | **Outfit:** «Heute getragen» ist der einzige schwarze Knopf. |
  | <img src="docs/screenshots/08-feed.jpg" width="240" alt="Feed"> <img src="docs/screenshots/09-battles.jpg" width="240" alt="Battles"> | **Community:** Drei grosse Tabs mit Icon. Im Feed bewertet man mit Flammen, unter Battles stimmt man ab. |
  | <img src="docs/screenshots/10-battle-vs.jpg" width="240" alt="Battle"> <img src="docs/screenshots/11-battle-gewinner.jpg" width="240" alt="Beendetes Battle"> | **Battle:** Zwei Puppen, ein Tipp pro Stimme. Den Zwischenstand sieht man erst nach der eigenen Stimme, damit er die Wahl nicht beeinflusst. |
  | <img src="docs/screenshots/12-rangliste.jpg" width="240" alt="Rangliste"> | **Rangliste:** Podest für die ersten drei, das eigene Outfit ist farbig hinterlegt. |
  | <img src="docs/screenshots/13-statistik.jpg" width="240" alt="Statistik"> <img src="docs/screenshots/14-statistik-diagramme.jpg" width="240" alt="Vergessene Teile und Verlauf"> | **Statistik:** Eine grosse Zahl zuerst, danach Details. Das Diagramm gibt es auch als Tabelle. |
  | <img src="docs/screenshots/05-loeschen-dialog.jpg" width="240" alt="Dialog zum Löschen"> | **Löschen:** Immer mit Rückfrage, weil es sich nicht rückgängig machen lässt. |

- **Designentscheidungen:**
  - **Hell und ruhig mit einem Akzent:** Weisser Hintergrund, hellgraue Karten, fast schwarzer Text. Hauptaktionen sind schwarz, möglichst nur eine pro Ansicht. Orange ist die einzige Farbe und heisst immer: Hier gibt es etwas zu beachten. So bringen die Kleider die Farbe mit, nicht die Oberfläche. Alle Farben sind Variablen in [app.css](src/app.css).
  - **Die Puppe als Herzstück:** Eine selbst gezeichnete, neutrale Silhouette. Die Teile liegen in Zonen mit Prozent-Angaben, darum funktioniert sie in jeder Grösse.
  - **Rückmeldung auf jede Aktion:** Meldung am unteren Rand, Fehlertext beim Feld, Lade-Zustand am Knopf. Leere Seiten nennen den nächsten Schritt.
  - **Wenig Pflichtfelder:** Die Farbe wird aus dem Foto vorgeschlagen, Anlass und Saison sind freiwillig. Teile ohne diese Angaben passen im Filter zu allem.
  - **Einheitliche Begriffe:** In der ganzen App heisst es «Teil», «Outfit», «Würfeln», «Behalten», «Vergessen» und «Heute getragen».
  - **Eigene Icons, wo es keine gibt:** Bootstrap Icons, dazu selbst gezeichnet der Kleiderbügel und das Gespenst. Keine Emojis, damit die App auf jedem Gerät gleich aussieht.
  - **Abgleich mit dem Mockup:** Die erste Version vom 14.11.2026 war dunkel im Streetwear-Stil. Am 01.12.2026 habe ich sie auf das Mockup zurückführen lassen: Farben, Schrift, Navigation, Kacheln, Dialoge und Meldungen folgen seither dem Mockup. Bewusst anders sind:
    1. **Karussell statt Pfeile:** Im Mockup blättert man pro Kategorie mit ‹ und ›. In der App sieht man alle Teile nebeneinander, das spart Tippen.
    2. **Formular mit Chips:** Kategorie, Anlass und Saison tippt man direkt an, statt Auswahlseiten zu öffnen.
    3. **Schmale Kopfzeile:** Sie enthält Logo und Profil-Menü. Im Mockup fehlte der Weg, das Profil zu wechseln.
    4. **Name direkt beim Würfeln:** Das Mockup öffnet dafür ein eigenes Blatt. In der App steht das Feld gleich über dem Speichern-Knopf, ein Schritt weniger.
    5. **Zwei Knöpfe zum Speichern:** Das kam erst mit dem Usability-Test (Issue 3).

#### 3.4.2. Umsetzung (Technik)

- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5, JavaScript und Vite 8.
  - `@sveltejs/adapter-netlify` für das Deployment auf Netlify, wie in Übung 7.
  - `mongodb`, der offizielle Treiber, ist das einzige Paket, das zur Laufzeit gebraucht wird. MongoDB ist Vorgabe des Moduls.
  - Bootstrap 5.3 und Bootstrap Icons per CDN. Schrift: Systemschrift des Geräts, sonst «Inter».
  - **Keine weiteren Pakete:** Bildverkleinerung, Diagramme, Dialoge, Meldungen und Tests kommen ohne Zusatzbibliothek aus.
- **Tooling:** Visual Studio Code, Git und GitHub (Issues, Pull Request, Actions), Netlify, MongoDB Atlas, Figma, Node.js 22 auf Netlify und in GitHub Actions. Der Einsatz von KI steht in Kap. 6.
- **Vorgehen bei der Implementierung:**
  1. **14.11.2026, erste Version:** Setup und Datenbank-Schicht, dann Profil, Schrank, Würfel, Outfits und Home, danach Feed, Battles, Rangliste und Statistik, am Schluss Demo-Daten.
  2. **01.12.2026, Redesign und Deployment:** Gestaltung nach dem Mockup, Repository auf GitHub, automatisches Deployment auf Netlify.
  3. **16.12.2026, Usability-Test** mit genau dieser Version.
  4. **31.12.2026, Verbesserungen:** ein Issue, ein Commit. Danach Tests, frische Demo-Daten, Barrierefreiheit und eine Kontrolle der Live-App.

  Nach jedem Schritt lief `npm run build`, und der Ablauf wurde im Browser durchgespielt. Den Code hat ein KI-Agent nach meinen Vorgaben geschrieben. Wer was gemacht und geprüft hat, steht in Kap. 6, jeder einzelne Schritt im [KI-Log](docs/ki-log.md).
- **Struktur & Komponenten:** Jede Seite besteht aus `+page.server.js` (Daten laden und ändern) und `+page.svelte` (Darstellung).

  ```mermaid
  flowchart LR
    subgraph B["Browser"]
      P["Seiten und Komponenten"]
      C["Foto verkleinern<br/>imageTools.js"]
    end
    subgraph N["Netlify Function mit SvelteKit 3"]
      H["hooks.server.js<br/>Wer ist angemeldet?"]
      L["load<br/>Daten lesen"]
      A["Form Actions<br/>prüfen und schreiben"]
      I["/api/images/[id]<br/>Bild ausliefern"]
      D["server/db.js<br/>alle Datenbank-Funktionen"]
    end
    M[("MongoDB Atlas")]
    P -->|Seite öffnen| H
    C -->|Formular senden| H
    H --> L --> D
    H --> A --> D
    P -->|Bild laden| I --> D
    D --> M
  ```

  - **Zustand:** Daten der Seite kommen als `data` aus `load()`. Was sich im Browser ändert (Filter, Auswahl beim Würfeln), liegt in `$state`, Berechnetes in `$derived`. Der einzige globale Store ist die Liste der Meldungen ([toast.svelte.js](src/lib/toast.svelte.js)).
  - **Reine Funktionen** für alles, was man erklären und testen will: [outfitLogic.js](src/lib/outfitLogic.js) (Würfel), [stats.js](src/lib/stats.js) (Auswertungen), [dates.js](src/lib/dates.js), [colors.js](src/lib/colors.js), [itemNames.js](src/lib/itemNames.js).
  - **Komponenten** ([src/lib/components/](src/lib/components/), 26 Stück):

    | Komponente | Aufgabe |
    |---|---|
    | `Mannequin` | Puppe mit Zonen und Posen, Teile antippen zum Behalten |
    | `OutfitBuilder`, `SlotCarousel` | Würfeln, Karussell pro Kategorie, Speichern |
    | `ItemForm`, `ImageUpload`, `FileButton`, `PhotoTip`, `AddItemTabs` | Teile erfassen, Foto wählen |
    | `ItemCard`, `OutfitCard`, `BattleCard` | Karten für Listen |
    | `BattleVs`, `RatingFlames`, `CommunityTabs` | Battle, Bewertung, Tabs der Community |
    | `BarList`, `UsageChart` | Diagramme der Statistik |
    | `ForgottenHint`, `GhostIcon`, `HangerIcon` | Erklärung zu «Vergessen», eigene Icons |
    | `TopNav`, `BottomNav` | Navigation für Desktop und Handy |
    | `Toast`, `ConfirmDialog`, `EmptyState`, `SubmitButton`, `FilterChips` | Rückmeldung und Bedienelemente |

- **Daten & Schnittstellen:** MongoDB Atlas mit sechs Collections. Zugriff nur auf dem Server über [server/db.js](src/lib/server/db.js), das die Funktionen aus [server/db/](src/lib/server/db/) sammelt (eine Datei pro Collection).

  ```mermaid
  erDiagram
    users ||--o{ items : besitzt
    users ||--o{ outfits : besitzt
    items ||--|| images : "hat ein Bild"
    outfits }o--o{ items : "besteht aus (slots)"
    outfits ||--o{ ratings : bekommt
    users ||--o{ ratings : gibt
    battles }o--|{ outfits : "zwei Gegner"
    users ||--o{ battles : "stimmt ab (votes)"
  ```

  | Collection | Felder |
  |---|---|
  | `users` | `nickname, nicknameLower, createdAt, demoSeededAt` (nur Demo-Profile) |
  | `images` | `ownerId, contentType, data, createdAt` |
  | `items` | `ownerId, name, category, color, colorName, occasions[], seasons[], imageId, transparent, wearCount, lastWornAt, wornDates[], createdAt, updatedAt` |
  | `outfits` | `ownerId, name, slots { kopf, oberteil, jacke, hose, schuhe, accessoire }, pose, isPublic, wornDates[], createdAt, updatedAt` |
  | `ratings` | `outfitId, userId, score, createdAt, updatedAt` |
  | `battles` | `outfitAId, outfitBId, userAId, userBId, votes[{ userId, choice }], status, winner, endsAt, closedAt, createdAt, demo` |

  - **Lesen und schreiben:** Lesen in `load()`, schreiben über Form Actions mit `use:enhance`. Jede Action prüft die Eingaben auf dem Server. Bei einem Fehler behält das Formular die Eingaben.
  - **Bilder:** `GET /api/images/[id]` liefert ein Bild einzeln aus ([+server.js](src/routes/api/images/%5Bid%5D/+server.js)). Der Browser darf es ein Jahr behalten, weil sich ein Bild nie ändert.
  - **Anmeldung:** [hooks.server.js](src/hooks.server.js) liest ein Cookie, das JavaScript im Browser nicht auslesen kann. Ohne Profil geht es zuerst auf `/start`.
  - **Schutz:** Jede Action prüft, ob das Objekt der angemeldeten Person gehört. Fremde Teile und Outfits ergeben 404.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Netlify baut bei jedem Push auf `main` automatisch ([netlify.toml](netlify.toml)). Jeder Pull Request bekommt vorher eine Vorschau-Version. Die Adresse der Datenbank (`DB_URI`) steht nur in Netlify.
  - **Lokal starten:** `npm install`, dann [.env.example](.env.example) nach `.env` kopieren und die Atlas-Adresse eintragen, `npm run dev`. Die Demo-Daten legt die App beim ersten Aufruf selbst an, `npm run seed` setzt sie von Hand zurück. Ohne `DB_URI` bricht auch der Build ab, eine Verbindung zur Datenbank braucht er aber nicht.
- **Besondere Entscheidungen:**
  - **Bilder in eigener Collection:** Ein Teil speichert nur die `imageId`. So bleiben die Seiten klein, und jedes Bild lässt sich einzeln zwischenspeichern.
  - **Fotos im Browser verkleinern:** Handy-Fotos sind oft mehrere MB gross. Die App verkleinert sie vor dem Hochladen auf höchstens 800 px. Ein Foto mit 674 KB wird so zu 85 KB.
  - **«Vergessen» zählt ab dem Erfassen:** Ein neues Teil ist nicht sofort vergessen, sondern erst nach 30 Tagen ohne Tragen.
  - **Optionale Kategorien bleiben manchmal leer:** Kopf, Jacke und Accessoire fehlen in jedem vierten Wurf, sonst hätte jedes Outfit eine Mütze.
  - **Battles enden beim nächsten Lesen:** Auf Netlify läuft kein Server mit einem Timer. Ein abgelaufenes Battle wird darum erst beendet, wenn es jemand aufruft.
  - **Abstimmen in einem einzigen Datenbank-Befehl:** Alle Regeln (offen, nicht beteiligt, noch nicht abgestimmt) stehen in der Abfrage. So sind Doppelstimmen auch bei gleichzeitigen Klicks ausgeschlossen.
  - **Schweizer Zeit:** «Heute» wird mit fester Zeitzone berechnet, weil Netlify in UTC rechnet.
  - **Platz für das Netlify-Zeichen:** Im Gratis-Angebot blendet Netlify unten rechts «Powered by Netlify» ein. Auf dem Handy lag es über der Navigation. Die Leiste rückt darum hoch, sobald das Zeichen da ist (`--fc-badge` in [app.css](src/app.css), [Issue 15](https://github.com/ledinams/fitcheck/issues/15)).
  - **Vereinfachung beim Profil:** Wer den Nickname kennt, kann das Profil öffnen. Das ist für Demo-Daten vertretbar, für echte Nutzung bräuchte es ein Login.

### 3.5 Validate

- **Getestete Version:** Separat deployt, Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge). Alle Verbesserungen kamen erst danach dazu.
- **Ziele der Prüfung:** Ich wollte herausfinden:
  - **Ziel 1:** Schaffen es neue Nutzer ohne Hilfe, ein Kleidungsstück zu erfassen?
  - **Ziel 2:** Verstehen sie, wie man sich ein Outfit vorschlagen lässt und wie das Schloss funktioniert?
  - **Ziel 3:** Verstehen sie, wofür «Heute getragen» da ist?
  - **Ziel 4:** Finden sie heraus, welches Teil lange nicht getragen wurde?
  - **Ziel 5:** Sind die Bewertung mit Flammen und die Battles ohne Erklärung verständlich?
  - **Ziel 6:** Finden sie die App nützlich und würden sie sie benutzen (Proof of Value)?
- **Vorgehen:** Moderierter Usability-Test vor Ort in der Kleinklasse am 16.12.2026, mit lautem Denken (Thinking Aloud), etwa 10 Minuten pro Person. Die Testperson bediente die Live-Version auf dem Smartphone, die Aufgaben standen schriftlich auf dem Laptop. Für Aufgabe 1 startete sie mit einem neuen, leeren Profil, ab Aufgabe 2 mit meinem eigenen Profil «Amsal». Geplant war das Demo-Profil «Dozent», die Abweichung steht im Testskript. Pro Aufgabe habe ich Erfolg, Zeit und Beobachtungen protokolliert (Feedback Grid), nach jeder Aufgabe kurz nachgefragt und am Schluss ein Kurzinterview geführt. Ausgewertet wurde mit einer Issue Map, einer Issue-Liste und dem Schweregrad 0 bis 4 nach Nielsen. Details im [Testskript](docs/usability/testskript.md).
- **Stichprobe:** 2 Mitstudierende aus der Kleinklasse Prototyping (ZHAW), die FitCheck vorher nicht kannten. Beide gehören zur primären Zielgruppe (Studierende, 18 bis 30 Jahre).
  - TP1: Wirtschaftsinformatik, 3. Semester, 20 bis 25 Jahre, nutzt Pinterest für Outfit-Ideen, iPhone.
  - TP2: Wirtschaftsinformatik, 3. Semester, 20 bis 25 Jahre, kennt keine vergleichbare App, Android.
- **Aufgaben/Szenarien:** Ausgangslage: «Sie haben viele Kleider, ziehen aber fast immer dieselben paar Teile an. Ein Kollege hat Ihnen FitCheck empfohlen.»
  - **Aufgabe 1:** «Sie möchten die App ausprobieren und ein Kleidungsstück, das Sie gerade tragen, darin festhalten.»
  - **Aufgabe 2:** «Morgen haben Sie Uni und wissen nicht, was Sie anziehen sollen. Sie möchten, dass die App Ihnen einen Vorschlag macht.»
  - **Aufgabe 3:** «Die Hose im Vorschlag gefällt Ihnen, der Rest nicht. Sie möchten einen anderen Vorschlag, bei dem die Hose bleibt.»
  - **Aufgabe 4:** «Sie ziehen dieses Outfit heute an. Sie möchten es später wiederfinden, und die App soll wissen, dass Sie es heute tragen.»
  - **Aufgabe 5:** «Sie haben das Gefühl, dass manche Kleider schon ewig unberührt im Schrank liegen. Sie möchten wissen, welches Teil das ist.»
  - **Aufgabe 6:** «Sie möchten sehen, was andere zusammengestellt haben, und Ihre Meinung dazu abgeben. Zwei andere Personen können sich nicht einigen, wessen Outfit besser ist. Sie möchten bei der Entscheidung helfen.»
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
  - **Einschränkung bei Aufgabe 5:** Meine Kleider waren erst am Testtag erfasst, darum gab es noch kein vergessenes Teil (dafür braucht es 30 Tage). Beide fanden nur den Bereich «Lange nicht getragen», TP1 allein, TP2 mit Hilfe. Ob man dort ein bestimmtes Teil erkennt, ist nicht getestet.
  - **Positiv:** Beide fanden den Würfel und erfassten ein Teil ohne Hilfe. TP1 lobte Würfel-Animation und Puppe, TP2 die Battles und die einfache Navigation.
  - **Interview:** TP1 würde FitCheck nutzen (morgens unter Zeitdruck, Battles mit Freunden). TP2 nur, wenn das Erfassen schneller geht.
  - **Gefundene Issues** (Auszug, vollständig in der [Issue-Liste](docs/usability/issues.md)):

    | Nr. | Ort | Problem | Schweregrad | Testperson(en) | Entscheid |
    |---|---|---|---|---|---|
    | 1 | Würfeln | Schloss wird nicht als Knopf erkannt, TP1 tippte auf die Hose auf der Puppe. | 3 gross | TP1 | Ändern, hohe Priorität |
    | 2 | Navigation Handy | Statistik nicht gefunden, sie ist nur im Profil-Menü. | 3 gross | TP2 | Ändern, hohe Priorität |
    | 3 | Würfeln, Outfit-Seite | «Heute getragen» beim Würfeln gesucht, unklar ob Speichern schon zählt. | 2 klein | TP1, TP2 | Ändern, hohe Priorität |
    | 4 | Statistik | Unklar, was ein «Schrankhüter» ist. | 2 klein | TP2 | Ändern, tiefe Priorität |
    | 5 | Teil erfassen | Fotos mit Hintergrund wirken auf der Puppe unruhig. | 2 klein | TP1, TP2 | Ändern, tiefe Priorität |
    | 6 | Allgemein | Erfassen des ganzen Schranks ist viel Aufwand. | 2 klein | TP2 | Ändern, hohe Priorität |
    | 7 | Community | Tab «Battles» zuerst übersehen. | 1 kosmetisch | TP2 | Ändern, tiefe Priorität |
    | 8 | Feed | Kurz unklar, ob 5 Flammen gut ist. | 1 kosmetisch | TP2 | Nichts ändern |
    | 9 | Outfits | Vorschlag zuerst unter «Outfits» gesucht. | 1 kosmetisch | TP2 | Nichts ändern |

- **Nachweise:** Anonymisierte Testprotokolle [TP1](docs/usability/protokoll-tp1.md) und [TP2](docs/usability/protokoll-tp2.md) (je mit Feedback Grid und Kurzinterview), [Issue-Liste und Issue Map](docs/usability/issues.md) (nach Arbeitsschritt), [Testskript](docs/usability/testskript.md), [Screenshots der getesteten Version](docs/screenshots/getestete-version/), [GitHub-Issues mit dem Label «usability»](https://github.com/ledinams/fitcheck/issues?q=is%3Aissue%20label%3Ausability).
- **Zusammenfassung der Resultate:** Die Kern-Workflows funktionieren: 10 von 12 Aufgaben wurden ohne Hilfe gelöst, und beide Testpersonen fanden den Würfel selbst. Die grössten Probleme waren das schwer erkennbare Schloss und die auf dem Handy versteckte Statistik. Dazu kam der Aufwand beim Erfassen vieler Teile, der Nutzer abschrecken kann. Das Konzept stimmt, Würfeln, Navigation und Erfassen brauchten Feinschliff.

  **Wie aussagekräftig ist das?** Zwei Personen finden die groben Probleme, beweisen aber nichts über alle Nutzer. Beide studieren dasselbe wie ich, und ich war Entwickler und Testleiter zugleich, das kann das Lob freundlicher machen. Das Smartphone und der Schrank ab Aufgabe 2 waren meine, nicht ihre eigenen. In Aufgabe 5 fehlte ein vergessenes Teil. Nicht getestet ist der Alltag: Ob man wirklich jeden Morgen «Heute getragen» tippt, zeigt erst eine Nutzung über mehrere Wochen.
- **Abgeleitete Verbesserungen:** Priorisiert nach Schweregrad und danach, wie stark ein Problem den Nutzen der App bedroht. **Issues 1 bis 7 sind seit dem 31.12.2026 umgesetzt.** Details mit Codestellen stehen in der [Issue-Liste](docs/usability/issues.md#umsetzung-der-verbesserungen-31122026).

  | Issue | Priorität | Umgesetzte Verbesserung | Grund |
  |---|---|---|---|
  | [1](https://github.com/ledinams/fitcheck/issues/1) | hoch | Teil auf der Puppe antippen heisst «Behalten». Der Knopf im Karussell trägt diesen Text. | Genau das hat TP1 versucht. Kernfunktion des Würfels, eine Person brauchte Hilfe. |
  | [2](https://github.com/ledinams/fitcheck/issues/2) | hoch | «Statistik ansehen» auf Home, Filter «Vergessen» im Schrank. | TP2 suchte zuerst bei den Filtern. Die Idee der vergessenen Teile muss leicht erreichbar sein. |
  | [3](https://github.com/ledinams/fitcheck/issues/3) | hoch | «Speichern und heute tragen» direkt beim Würfeln. Die Meldung sagt, was eingetragen wurde. | TP1 suchte die Aktion dort, TP2 war unsicher. Die Tragedaten sind die Grundlage der App. |
  | [6](https://github.com/ledinams/fitcheck/issues/6) | hoch | Bis zu 20 Fotos auf einmal erfassen. | Der Aufwand entscheidet, ob TP2 die App überhaupt nutzen würde. |
  | [4](https://github.com/ledinams/fitcheck/issues/4) | tief | «Schrankhüter» heisst jetzt «Vergessene Teile», und ein Satz mit dem Gespenst erklärt sie. | TP2 fragte nach der Bedeutung. |
  | [5](https://github.com/ledinams/fitcheck/issues/5) | tief | Foto-Tipp für alle Geräte direkt in der Foto-Fläche. | TP1 las den alten Tipp nicht, und er galt nur für das iPhone. |
  | [7](https://github.com/ledinams/fitcheck/issues/7) | tief | Grössere Tabs mit Icon und mehr Kontrast. | TP2 übersah «Battles» zuerst. |

  Bewusst nicht geändert: Issues 8 und 9, weil TP2 selbst weiterkam.

  ![Vorher und nachher beim Würfeln und Speichern](docs/screenshots/23-vorher-nachher-wuerfeln.jpg)

  ![Vorher und nachher beim Finden von Statistik, vergessenen Teilen und Battles](docs/screenshots/24-vorher-nachher-finden.jpg)

  ![Vorher und nachher beim Erfassen von Teilen](docs/screenshots/25-vorher-nachher-erfassen.jpg)

  **Noch nicht nochmals mit Personen getestet:** Der KI-Agent hat die Testaufgaben im Browser auf Handy- und Desktop-Breite nachgespielt. Ob die Änderungen echten Nutzern helfen, muss eine zweite Runde zeigen.

  **Als Nächstes sinnvoll:**
  1. Zweite Testrunde mit 3 bis 5 Personen von ausserhalb der Klasse und dem eigenen Handy. Vor allem Aufgabe 3 und 5, dort brauchte es Hilfe, dazu das Erfassen mehrerer Teile. Aufgabe 5 mit dem Profil «Dozent», dort gibt es vergessene Teile.
  2. Hintergrund auf Fotos automatisch entfernen. Issue 5 ist nur mit einem Hinweis gelöst.
  3. Ideen der Testpersonen prüfen: Wetter, Outfit per Link teilen, Erinnerung an vergessene Teile.

## 4. Erweiterungen [Optional]

### 4.1 Software-Erweiterungen

#### 4.1.1 Gewichteter Würfel mit «Behalten»
- **Beschreibung & Nutzen:** Der Würfel wählt nicht rein zufällig, sondern bevorzugt Teile, die lange nicht getragen wurden. Mit «Behalten» bleiben einzelne Teile beim nächsten Wurf gleich, Filter für Anlass und Saison grenzen die Auswahl ein. Nutzen: Vergessene Teile kommen von selbst zurück. Das ist die Kern-Idee der App.
- **Abgrenzung zum Mindestumfang:** Verlangt sind Daten anzeigen, erstellen und bearbeiten. Ein Verfahren, das aus den Tragedaten Vorschläge berechnet, geht darüber hinaus.
- **Umsetzung:** Das Gewicht eines Teils ist 1 plus die Tage seit dem letzten Tragen, gerechnet werden höchstens 60 Tage. Gezogen wird wie bei einem Glücksrad: Je grösser das Gewicht, desto grösser das Stück vom Rad. Die Logik besteht aus reinen Funktionen in [outfitLogic.js](src/lib/outfitLogic.js) (`itemWeight`, `pickWeighted`, `matchesFilter`, `shuffleOutfit`). Animation und «Behalten» stecken in [OutfitBuilder.svelte](src/lib/components/OutfitBuilder.svelte) (`shuffle`, `onSlotClick`), [Mannequin.svelte](src/lib/components/Mannequin.svelte) und [SlotCarousel.svelte](src/lib/components/SlotCarousel.svelte). Von einem Teil aus startet «Mit diesem Teil würfeln» den Würfel rund um genau dieses Teil.
- **Nachweise:** Die schwarzen Shorts werden behalten, das zeigen Schloss, Text und Knopf. Das Gespenst markiert vergessene Teile im Vorschlag.

  <img src="docs/screenshots/06-builder.jpg" width="640" alt="Würfeln mit behaltener Hose">

  Wirkung gemessen: In 1000 simulierten Würfen mit dem Demo-Schrank (5 von 15 Teilen sind vergessen) sind mit Gewichtung **72 %** der vorgeschlagenen Teile vergessene, bei reinem Zufall **34 %**. Der Versuch ist als Test im Repository: [demo.test.js](tests/demo.test.js), dazu 19 Tests zur Logik in [outfitLogic.test.js](tests/outfitLogic.test.js).
- **Bezug zur Evaluation:** Ja. Getestet in den Aufgaben 2 und 3. «Behalten» ist aus [Issue 1](https://github.com/ledinams/fitcheck/issues/1) entstanden: Das frühere Schloss ohne Text wurde nicht als Knopf erkannt.

#### 4.1.2 Puppe mit Posen
- **Beschreibung & Nutzen:** Outfits erscheinen nicht als Liste, sondern auf einer Puppe. Freigestellte Bilder sehen aus wie angezogen, normale Fotos erscheinen als Sticker mit weissem Rand. Drei Posen lockern die Darstellung auf. Nutzen: Man sieht auf einen Blick, wie die Teile zusammen wirken.
- **Abgrenzung zum Mindestumfang:** Eine eigene, selbst gezeichnete Darstellungsform statt einer einfachen Anzeige der Daten.
- **Umsetzung:** [Mannequin.svelte](src/lib/components/Mannequin.svelte): SVG-Silhouette (`SHAPES` pro Pose), darüber Zonen mit Positionen in Prozent (`BASE_ZONES`, `POSE_ZONES`). So funktioniert dieselbe Komponente gross beim Würfeln und klein in Listen und Battles.
- **Nachweise:** Links ein Outfit mit freigestellten Bildern, in der Mitte dieselbe Puppe klein in der Liste, rechts normale Fotos als Sticker (künstliche Testbilder).

  <img src="docs/screenshots/07-outfit-detail.jpg" width="220" alt="Outfit auf der Puppe"> <img src="docs/screenshots/16-handy-outfits.jpg" width="220" alt="Kleine Puppen in der Outfit-Liste"> <img src="docs/screenshots/17-sticker-fotos.jpg" width="220" alt="Fotos mit Hintergrund als Sticker">
- **Bezug zur Evaluation:** Ja. TP1 lobte, dass man sofort sieht, wie das Outfit aussieht. Fotos mit Hintergrund wirken unruhig ([Issue 5](https://github.com/ledinams/fitcheck/issues/5)).

#### 4.1.3 Foto-Upload mit Verkleinerung im Browser
- **Beschreibung & Nutzen:** Fotos werden verkleinert, bevor sie hochgeladen werden. Freigestellte Bilder erkennt die App, schneidet sie auf das Teil zu und lässt sie durchsichtig. Die Farbe wird aus dem Foto vorgeschlagen. Nutzen: schnelles Erfassen auch mit grossen Fotos und mobilem Netz.
- **Abgrenzung zum Mindestumfang:** Verlangt ist kein Datei-Upload. Hier kommen Bildverarbeitung im Browser, Speicherung als Binärdaten und ein eigener Endpoint dazu.
- **Umsetzung:** [imageTools.js](src/lib/imageTools.js) (`compressImage`, `analyseImage`: höchstens 800 px, Ziel unter 250 KB), [ImageUpload.svelte](src/lib/components/ImageUpload.svelte) (Kamera, Mediathek, Hineinziehen), [db/images.js](src/lib/server/db/images.js) und der Endpoint [/api/images/[id]](src/routes/api/images/%5Bid%5D/+server.js) mit langem Zwischenspeicher.
- **Nachweise:** Vor der Auswahl steht der Foto-Tipp, danach sagt die App, wie das Bild auf der Puppe erscheint. Gemessen am 31.12.2026: Ein echtes Foto mit 2450 × 1729 px und 674 KB wird zu 85 KB. Eine kaputte Datei ergibt eine verständliche Fehlermeldung.

  <img src="docs/screenshots/04-teil-hinzufuegen.jpg" width="240" alt="Teil hinzufügen mit Foto-Tipp">
- **Bezug zur Evaluation:** Ja. Getestet in Aufgabe 1 (beide ohne Hilfe). Der Foto-Tipp ist aus [Issue 5](https://github.com/ledinams/fitcheck/issues/5) entstanden.

#### 4.1.4 Mehrere Teile auf einmal erfassen
- **Beschreibung & Nutzen:** Man wählt bis zu 20 Fotos auf einmal und tippt pro Foto nur noch die Kategorie an. Name und Farbe schlägt die App vor («Hose schwarz»). Nutzen: Ein ganzer Schrank ist viel schneller erfasst. Für 10 Teile braucht es 23 statt 50 Bedienschritte, und man muss keinen Namen tippen.
- **Abgrenzung zum Mindestumfang:** Verlangt ist eine Seite zum Erfassen. Hier ist es ein zweiter, auf Menge ausgelegter Ablauf mit Entwürfen, Fortschritt und Fehlern pro Teil.
- **Umsetzung:** Seite [closet/new/batch](src/routes/closet/new/batch/+page.svelte) (`addPhotos`, `setCategory`, `saveAll`), Namen aus [itemNames.js](src/lib/itemNames.js). Jedes Teil geht einzeln an dieselbe Form Action wie das normale Formular. So bleiben die Requests klein, und die Prüfung steht nur an einer Stelle. Schlägt ein Teil fehl, bleibt nur dieses in der Liste.
- **Nachweise:** Links die Auswahl, rechts die Liste mit vorgeschlagenen Namen. Zählung der Schritte pro Teil im normalen Formular: Foto öffnen, Foto wählen, Name, Kategorie, «Speichern & nächstes Teil» (5). Bei mehreren Teilen: einmal öffnen und bestätigen, pro Teil Foto und Kategorie antippen, einmal speichern (3 + 2 pro Teil). Tests: [itemNames.test.js](tests/itemNames.test.js).

  <img src="docs/screenshots/22-mehrere-start.jpg" width="240" alt="Mehrere Fotos auswählen"> <img src="docs/screenshots/19-mehrere-teile.jpg" width="240" alt="Liste der Entwürfe mit Kategorien">
- **Bezug zur Evaluation:** Ja, aus [Issue 6](https://github.com/ledinams/fitcheck/issues/6): TP2 würde die App wegen des Aufwands beim Erfassen eher nicht nutzen, mit einem Upload für mehrere Teile schon.

#### 4.1.5 Community-Feed mit Bewertungen
- **Beschreibung & Nutzen:** Outfits lassen sich öffentlich teilen und erscheinen im Feed. Andere bewerten sie mit 1 bis 5 Flammen, sortiert wird nach «Neu» oder «Top bewertet». Nutzen: ehrliches, schnelles Feedback.
- **Abgrenzung zum Mindestumfang:** Eine Funktion für mehrere Benutzer mit eigenen Regeln: das eigene Outfit nicht bewerten, eine Bewertung pro Person und Outfit, nachträglich änderbar.
- **Umsetzung:** [feed/+page.server.js](src/routes/feed/+page.server.js) (Action `rate`), [db/ratings.js](src/lib/server/db/ratings.js) (`rateOutfit`, `getRatingSummary`), [RatingFlames.svelte](src/lib/components/RatingFlames.svelte).
- **Nachweise:** Der Feed zeigt Outfit, Durchschnitt, Anzahl und die eigene Bewertung. Die Regeln prüft der Server: Das eigene Outfit bewerten oder ein Wert ausserhalb von 1 bis 5 wird abgelehnt.

  <img src="docs/screenshots/08-feed.jpg" width="240" alt="Feed mit Bewertung in Flammen">
- **Bezug zur Evaluation:** Ja. Getestet in Aufgabe 6. TP2 war kurz unsicher, ob 5 Flammen gut sind, bewusst nicht geändert ([Issue 8](https://github.com/ledinams/fitcheck/issues/8)).

#### 4.1.6 Fit-Battles mit Abstimmung und Rangliste
- **Beschreibung & Nutzen:** Zwei öffentliche Outfits treten gegeneinander an. Nur Dritte stimmen ab, pro Person eine Stimme. Ein Battle endet nach 10 Stimmen oder 48 Stunden. Die Rangliste zeigt die «Top-Fits dieser Woche». Nutzen: ein spielerischer Grund, Outfits zu teilen.
- **Abgrenzung zum Mindestumfang:** Ein eigener Ablauf mit Zuständen (offen, beendet), Zeitlimit, Berechtigungen und Auswertung.
- **Umsetzung:** [db/battles.js](src/lib/server/db/battles.js) (`createBattle`, `voteBattle`, `closeExpiredBattles`), [battleView.js](src/lib/server/battleView.js) (`enrichBattles`), [BattleVs.svelte](src/lib/components/BattleVs.svelte), Seiten unter [routes/battles/](src/routes/battles/) und [leaderboard](src/routes/leaderboard/+page.server.js).
- **Nachweise:** Abstimmen, Ergebnis mit Gewinner, Rangliste. Geprüft: Eine zweite Stimme und eine Stimme im eigenen Battle lehnt der Server ab.

  <img src="docs/screenshots/10-battle-vs.jpg" width="220" alt="Abstimmen im Battle"> <img src="docs/screenshots/11-battle-gewinner.jpg" width="220" alt="Beendetes Battle mit Gewinner"> <img src="docs/screenshots/12-rangliste.jpg" width="220" alt="Rangliste">
- **Bezug zur Evaluation:** Ja. Getestet in Aufgabe 6. TP2 übersah den Tab «Battles» zuerst, darum sind die Tabs jetzt grösser und haben ein Icon ([Issue 7](https://github.com/ledinams/fitcheck/issues/7), [CommunityTabs.svelte](src/lib/components/CommunityTabs.svelte)).

#### 4.1.7 Statistik und vergessene Teile
- **Beschreibung & Nutzen:** Die Statistik zeigt, wie viel vom Schrank in den letzten 30 Tagen getragen wurde, auch im Verlauf, dazu die meistgetragenen und die vergessenen Teile. Nutzen: Man sieht schwarz auf weiss, was man wirklich trägt.
- **Abgrenzung zum Mindestumfang:** Auswertung und Diagramme statt reiner Anzeige.
- **Umsetzung:** Reine Funktionen in [stats.js](src/lib/stats.js) (`usageHistory`, `shelfWarmers`, `topWorn`, `countByCategory`). Diagramme ohne Bibliothek: [BarList.svelte](src/lib/components/BarList.svelte) und [UsageChart.svelte](src/lib/components/UsageChart.svelte), auch als Tabelle. Der Filter «Vergessen» steckt in [closet/+page.svelte](src/routes/closet/+page.svelte), die Erklärung in [ForgottenHint.svelte](src/lib/components/ForgottenHint.svelte).
- **Nachweise:** Übersicht und Verlauf mit den Demo-Daten, dazu 7 Tests in [stats.test.js](tests/stats.test.js).

  <img src="docs/screenshots/13-statistik.jpg" width="240" alt="Statistik mit Nutzungsquote"> <img src="docs/screenshots/14-statistik-diagramme.jpg" width="240" alt="Vergessene Teile und Verlauf">
- **Bezug zur Evaluation:** Ja. Getestet in Aufgabe 5. TP2 fand die Statistik auf dem Handy nicht, und «Schrankhüter» war unklar. Beides ist verbessert ([Issue 2](https://github.com/ledinams/fitcheck/issues/2), [Issue 4](https://github.com/ledinams/fitcheck/issues/4)).

#### 4.1.8 Profile ohne Passwort
- **Beschreibung & Nutzen:** Jede Person hat ein eigenes Profil mit eigenem Schrank, die Anmeldung braucht nur einen Nickname. Nutzen: Testpersonen sind in Sekunden startklar, und Feed und Battles werden erst dadurch möglich.
- **Abgrenzung zum Mindestumfang:** Verlangt sind keine Benutzer. Hier kommen ein Cookie, ein Server-Hook und eine Besitzer-Prüfung in jeder Action dazu.
- **Umsetzung:** [hooks.server.js](src/hooks.server.js) (`handle`), [session.js](src/lib/server/session.js) (Cookie, Meldungen über eine Weiterleitung hinweg), [start/+page.server.js](src/routes/start/+page.server.js) (Actions `login` und `logout`).
- **Nachweise:** Start-Seite mit einem einzigen Feld. Geprüft am 31.12.2026: Ansehen, Bearbeiten, Tragen und Löschen eines fremden Teils oder Outfits ergibt immer 404, die Daten bleiben unverändert.

  <img src="docs/screenshots/01-start.jpg" width="240" alt="Start-Seite">
- **Bezug zur Evaluation:** Ja, indirekt in Aufgabe 1: Beide Testpersonen legten ohne Probleme ein Profil an.

#### 4.1.9 Speichern und heute tragen in einem Schritt
- **Beschreibung & Nutzen:** Beim Würfeln gibt es zwei klar benannte Knöpfe: «Speichern und heute tragen» und «Nur speichern». Die Meldung danach sagt, ob das Outfit als getragen eingetragen ist, und erwähnt Teile, die lange nicht draussen waren. Nutzen: Am Morgen reicht ein Tipp, und die Tragedaten bleiben vollständig. Auf ihnen baut der gewichtete Würfel auf.
- **Abgrenzung zum Mindestumfang:** Speichern und Tragen waren schon einzeln vorhanden. Neu sind der verbundene Ablauf und eine Rückmeldung, die auf die Daten eingeht.
- **Umsetzung:** [wearOutfit.js](src/lib/server/wearOutfit.js) (`wearOutfit`) wird von zwei Seiten verwendet: [builder/+page.server.js](src/routes/builder/+page.server.js) (Action `save`) und [outfits/[id]/+page.server.js](src/routes/outfits/%5Bid%5D/+page.server.js) (Action `wear`). Welcher Knopf gedrückt wurde, steht in `name="then"`. Die Enter-Taste löst bewusst nur «Nur speichern» aus.
- **Nachweise:** Links die getestete Version, rechts die neue. Die dritte und vierte Ansicht zeigen die Knöpfe.

  ![Vorher und nachher beim Würfeln und Speichern](docs/screenshots/23-vorher-nachher-wuerfeln.jpg)
- **Bezug zur Evaluation:** Ja, aus [Issue 3](https://github.com/ledinams/fitcheck/issues/3): TP1 suchte «Heute getragen» beim Würfeln, TP2 fragte: «Hab ich es jetzt getragen oder nur gespeichert?»

#### 4.1.10 Demo-Daten, die sich selbst erneuern
- **Beschreibung & Nutzen:** Der Testzugang «Dozent» hat 15 Teile, 4 Outfits, Bewertungen und Battles, alle Kleider sind selbst gezeichnete SVG-Bilder. Die Daten haben echte Datumswerte. Ohne Pflege wären nach einem Monat alle Teile «vergessen» und alle Battles beendet. Darum setzt die App sie zurück, sobald sie älter als 7 Tage sind. Nutzen: Der Testzugang funktioniert auch Wochen nach der Abgabe.
- **Abgrenzung zum Mindestumfang:** Ein zusätzliches Werkzeug für Test und Bewertung, mit Schutz für echte Daten und für gleichzeitige Zugriffe.
- **Umsetzung:** Daten in [demo/data.js](src/lib/server/demo/data.js), Bilder in [demo/garments.js](src/lib/server/demo/garments.js), Ablauf in [demo/reset.js](src/lib/server/demo/reset.js) (`buildDemoDocuments`, `resetDemoData`). [db/demo.js](src/lib/server/db/demo.js) (`keepDemoDataFresh`) prüft höchstens einmal pro Stunde, ob es so weit ist. Feste IDs sorgen dafür, dass Links und Bewertungen echter Personen gültig bleiben. Fehlt der Testzugang noch, etwa in einer neuen Datenbank, legt die App ihn an. `npm run seed` macht dasselbe von Hand.
- **Nachweise:** Demo-Schrank und offene Battles. Geprüft mit einer alten und einer leeren Datenbank: Auch bei gleichzeitigen Besuchen entstand nichts doppelt, und Profile echter Personen blieben unverändert. Dazu 11 Tests in [demo.test.js](tests/demo.test.js), die auch die Daten selbst kontrollieren.

  <img src="docs/screenshots/03-schrank.jpg" width="240" alt="Schrank im Testzugang"> <img src="docs/screenshots/09-battles.jpg" width="240" alt="Offene Battles im Testzugang">
- **Bezug zur Evaluation:** Nein. Der Anlass war die [Risikoanalyse](docs/methoden/risikoanalyse.md) (Risiko R1, [Issue 11](https://github.com/ledinams/fitcheck/issues/11)). Dass der Testzugang in einer leeren Datenbank fehlte, zeigte erst die Kontrolle der Live-App ([Issue 16](https://github.com/ledinams/fitcheck/issues/16)).

### 4.2 Weitere Erweiterungen

#### 4.2.1 KI-Agenten-Workflow mit eigenem Skill
- **Beschreibung & Nutzen:** Über die einfache AGENTS.md hinaus hat das Projekt einen eigenen Skill «usability-issue». Er legt fest, wie der KI-Agent ein Problem aus dem Usability-Test behebt: zuerst die Beobachtung im Protokoll lesen, dann die Ursache im Code suchen, die kleinste Lösung wählen, mit Tests, Build und Browser prüfen, ein Commit pro Issue. Verboten ist unter anderem, Beobachtungen zu ändern oder «gelöst» zu schreiben, bevor alles geprüft ist. Nutzen: Kleine, nachvollziehbare Schritte statt einer grossen Änderung auf einmal.
- **Abgrenzung zum Mindestumfang:** Eine einfache AGENTS.md gehört zum empfohlenen Vorgehen aus Übung 11. Der Skill mit festem Ablauf, Prüfschritten und Verboten geht darüber hinaus.
- **Umsetzung:** Skill in [.claude/skills/usability-issue/SKILL.md](.claude/skills/usability-issue/SKILL.md), Projektregeln in [AGENTS.md](AGENTS.md), für Claude Code eingebunden über [CLAUDE.md](CLAUDE.md). Mit dem Skill wurden am 31.12.2026 die Issues 1 bis 7 umgesetzt.
- **Nachweise:** Die Commit-Liste zeigt das Ergebnis: ein Commit pro Issue, jeder verweist auf sein Issue. Der Skill selbst ist eine Textdatei, darum steht hier der Link statt eines Screenshots.

  ![Commit-Liste mit einem Commit pro Issue](docs/screenshots/29-github-commits.jpg)

  Beispiel für den Nutzen: Bei Issue 2 empfahl die Issue-Liste einen Link, den es schon gab. Schritt 2 des Skills verlangt zu prüfen, ob die Empfehlung die Ursache wirklich behebt. So kam eine bessere Lösung zustande ([Begründung](docs/usability/issues.md#umsetzung-der-verbesserungen-31122026)).
- **Bezug zur Evaluation:** Ja. Der Skill wurde für die Issues aus dem Usability-Test geschrieben.

#### 4.2.2 Automatische Tests und Prüfung bei jedem Pull Request
- **Beschreibung & Nutzen:** 60 Unit-Tests prüfen die Logik: Würfel, Statistik, Datum, Formulare, Namensvorschläge und Demo-Daten. GitHub führt bei jedem Pull Request und jedem Push auf `main` Tests und Build aus. Ein zweiter Ablauf meldet sich jede Woche im Testzugang der Live-App an und hält damit die Datenbank wach. Nutzen: Fehler fallen auf, bevor die Dozierenden sie sehen.
- **Abgrenzung zum Mindestumfang:** Verlangt ist ein funktionierender Prototyp. Automatische Tests und Kontrollen gehen darüber hinaus.
- **Umsetzung:** Tests in [tests/](tests/) mit dem Test-Runner von Node.js, ohne zusätzliches Paket. Das geht, weil die Logik aus reinen Funktionen besteht. Zufall und aktuelles Datum lassen sich im Test festlegen. Abläufe in [pruefung.yml](.github/workflows/pruefung.yml) und [erreichbarkeit.yml](.github/workflows/erreichbarkeit.yml).
- **Nachweise:** Oben die Schritte der Prüfung auf GitHub, unten das Ergebnis: 60 Tests, kein Fehler.

  ![Prüfung mit Tests und Build in GitHub Actions](docs/screenshots/28-github-actions.jpg)

  Gefunden wurde damit zum Beispiel: Die Statistik baute das Datumsformat tausende Male neu auf. Aufgefallen ist es, weil ein Test 8 Sekunden brauchte. Für den Demo-Schrank rechnet sie jetzt 4 statt 74 Millisekunden ([dates.js](src/lib/dates.js), `dayKey`).
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 Anforderungen mit MoSCoW und Rückverfolgbarkeit
- **Beschreibung & Nutzen:** Ein Anforderungskatalog aus dem Requirements Engineering. Sechs Bedürfnisse aus den Übungen 8 und 9 führen zu 22 funktionalen Anforderungen, eingeteilt in Must, Should, Could und Won't. Zu jeder Must- und Should-Anforderung stehen Codestelle und Prüfung. Nutzen: Man sieht sofort, ob jedes Bedürfnis abgedeckt ist und was bewusst fehlt.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Methode, im Modul nicht verlangt.
- **Umsetzung:** [docs/methoden/anforderungen.md](docs/methoden/anforderungen.md), erstellt am 31.12.2026, also nachträglich. Ergebnis: Alle 7 Must- und 6 Should-Anforderungen sind umgesetzt, 4 Could-Anforderungen sind offen. Am schwächsten abgedeckt ist «passt zum Anlass», weil der Filter freiwillige Angaben braucht.
- **Nachweise:** Auszug aus dem Katalog, statt eines Screenshots als Text:

  | ID | Anforderung | Bedürfnis | Priorität | Geprüft mit | Stand |
  |---|---|---|---|---|---|
  | F4 | Einzelne Teile behalten und nur den Rest neu würfeln | Selber mitbestimmen | Must | Test-Aufgabe 3 (Issue 1) | umgesetzt, nach dem Test verbessert |
  | F9 | Mehrere Teile auf einmal erfassen | Ohne grossen Aufwand erfassen | Should | Nachspielen im Browser (Issue 6) | umgesetzt nach dem Test |
  | F16 | Hintergrund auf Fotos automatisch entfernen | Ohne grossen Aufwand erfassen | Could | noch nicht | offen, nächster Kandidat |
- **Bezug zur Evaluation:** Ja, zum Teil. F9 und F10 sind aus den Issues 3 und 6 entstanden, F16 bis F19 aus Wünschen der Testpersonen.

#### 4.2.4 Risikoanalyse mit Massnahmen
- **Beschreibung & Nutzen:** Zehn Risiken für die Zeit zwischen Abgabe und Bewertung, mit Wahrscheinlichkeit, Auswirkung und Massnahme, wie im IT-Projektmanagement üblich. Nutzen: Probleme lösen, bevor sie auftreten.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Methode, im Modul nicht verlangt.
- **Umsetzung:** [docs/methoden/risikoanalyse.md](docs/methoden/risikoanalyse.md), erstellt am 31.12.2026. Fünf Risiken hatten einen Wert ab 6 und bekamen eine Massnahme.
- **Nachweise:** Die drei wichtigsten Risiken als Auszug, statt eines Screenshots als Text:

  | Risiko | Wert (1 bis 9) | Massnahme |
  |---|:-:|---|
  | Demo-Daten veralten bis zur Bewertung | 9 | App setzt sie nach 7 Tagen selbst zurück (Kap. 4.1.10) |
  | Datenbank pausiert nach 30 Tagen ohne Verbindung | 6 | Wöchentliche Anmeldung durch GitHub Actions ([erreichbarkeit.yml](.github/workflows/erreichbarkeit.yml)) |
  | Eine späte Änderung macht etwas kaputt | 6 | Tests, Prüfung im Pull Request, ein Commit pro Issue (Kap. 4.2.2) |
- **Bezug zur Evaluation:** Nein.

#### 4.2.5 Barrierefreiheits-Prüfung nach WCAG 2.1
- **Beschreibung & Nutzen:** Prüfung nach den Web Content Accessibility Guidelines, Stufen A und AA: automatisch in 75 Zuständen der App, dazu Tastatur und schmale Bildschirme. Acht Mängel wurden gefunden und behoben, zum Beispiel zu blasse Texte und Knöpfe, die ein Screenreader falsch benennt. Nutzen: Die App ist auch für Menschen bedienbar, die schlecht sehen oder keine Maus benutzen.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Prüfmethode neben dem verlangten Usability-Test.
- **Umsetzung:** Protokoll mit Vorgehen, Mängeln und Grenzen in [docs/methoden/barrierefreiheit.md](docs/methoden/barrierefreiheit.md). Geändert wurden unter anderem [app.css](src/app.css), [+layout.svelte](src/routes/+layout.svelte) («Zum Inhalt springen»), [BattleVs.svelte](src/lib/components/BattleVs.svelte) und [TopNav.svelte](src/lib/components/TopNav.svelte).
- **Nachweise:** Links das beendete Battle vor der Prüfung: Der Text zum Verlierer ist kaum lesbar (Kontrast 2 : 1). Rechts danach.

  <img src="docs/screenshots/getestete-version/11-battle-gewinner.jpg" width="240" alt="Vorher: blasser Text beim Verlierer"> <img src="docs/screenshots/11-battle-gewinner.jpg" width="240" alt="Nachher: gut lesbarer Text">

  Ergebnis: 0 Verstösse in 75 Zuständen. Ein Test mit einem echten Screenreader fehlt noch.
- **Bezug zur Evaluation:** Nein. Die Prüfung deckt ab, was im Usability-Test nicht vorkam.

#### 4.2.6 Projektorganisation mit Issues, Meilenstein und Pull Request
- **Beschreibung & Nutzen:** Alle offenen Aufgaben bis zur Abgabe stehen als GitHub-Issues mit Labels und Meilenstein. Die Nummern 1 bis 9 sind dieselben wie in der Issue-Liste des Usability-Tests. Umgesetzt wurde auf einem Branch mit Pull Request. Nutzen: Von der Beobachtung im Test bis zum Commit lässt sich jeder Schritt verfolgen.
- **Abgrenzung zum Mindestumfang:** Verlangt ist ein Repository mit Code. Issue-Management, Branch, Pull Request und Tags gehen darüber hinaus.
- **Umsetzung:** Eigene Labels `usability`, `prio: hoch` und `prio: tief`, dazu die Standard-Labels von GitHub, Meilenstein «Abgabe 10.01.2027», Tag `usability-test-v1` für die getestete Version. Die Issues kamen am 31.12.2026 auf GitHub, als die Umsetzung lokal schon lief. Vorher stand die Planung in der Issue-Liste und im README. Beschreibung der Praxis in [Kap. 5](#5-projektorganisation-optional).
- **Nachweise:** [Issues](https://github.com/ledinams/fitcheck/issues?q=is%3Aissue), Pull Requests [14](https://github.com/ledinams/fitcheck/pull/14), [17](https://github.com/ledinams/fitcheck/pull/17) und [19](https://github.com/ledinams/fitcheck/pull/19), [Tags](https://github.com/ledinams/fitcheck/tags). Oben die Issue-Liste (Stand 31.12.2026), unten Pull Request 14 mit den verlinkten Issues und der bestandenen Prüfung (vor dem Merge).

  ![Liste der GitHub-Issues mit Labels](docs/screenshots/26-github-issues.jpg)

  ![Pull Request mit verlinkten Issues und bestandener Prüfung](docs/screenshots/27-github-pull-request.jpg)
- **Bezug zur Evaluation:** Ja. Neun der 16 Issues sind die Probleme aus dem Usability-Test. Die letzten drei (15, 16 und 18) stammen aus der Kontrolle der Live-App nach dem ersten Merge.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge).

  ```
  fitcheck/
  ├── README.md                  diese Dokumentation
  ├── AGENTS.md, CLAUDE.md       Regeln für KI-Agenten
  ├── .claude/skills/            Skill «usability-issue»
  ├── .github/workflows/         Tests und Build, wöchentliche Kontrolle der App
  ├── netlify.toml               Build-Einstellungen für Netlify
  ├── vite.config.js             SvelteKit-Konfiguration
  ├── .env.example               Vorlage für DB_URI (die echte .env wird nie committet)
  ├── docs/
  │   ├── sketch/                Crazy 8s und Skizze (Übung 9)
  │   ├── mockup/                Mockup und Workflows (Übung 10)
  │   ├── usability/             Testskript, Protokolle, Issue-Liste
  │   ├── methoden/              Anforderungen, Risikoanalyse, Barrierefreiheit
  │   ├── screenshots/           aktuelle Version, dazu getestete-version/
  │   ├── prompts/               Master-Prompt
  │   └── ki-log.md              Protokoll der KI-Arbeitsschritte
  ├── scripts/seed.js            Demo-Daten in eine Datenbank schreiben
  ├── tests/                     60 Unit-Tests
  └── src/
      ├── app.html, app.css      HTML-Rahmen, Farben und globale Styles
      ├── env.js, hooks.server.js  Umgebungsvariablen, Anmeldung
      ├── lib/                   Logik (reine Funktionen), Konstanten
      │   ├── components/        26 Svelte-Komponenten
      │   └── server/            Datenbank (db/), Demo-Daten (demo/), Formulare, Cookies
      └── routes/                Seiten (Kap. 3.4.1) und /api/images/[id]
  ```

- **Issue-Management:** Ein Issue pro Problem oder Aufgabe, mit Label für Art und Priorität und einem gemeinsamen Meilenstein. Jedes Issue aus dem Usability-Test enthält Beobachtung, Ursache, Schweregrad und Entscheid. Auch die zwei bewusst nicht geänderten Punkte (8 und 9) sind erfasst und mit Begründung geschlossen.
- **Commit-Praxis:** Schema `typ: Beschreibung` (`feat`, `fix`, `style`, `test`, `perf`, `docs`, `ci`, `chore`). Der Text erklärt das Warum, `closes #Nummer` verbindet Commit und Issue. Commits mit KI-Beteiligung tragen den Zusatz `Co-Authored-By` (einzige Ausnahme ist `67ac811` vom 20.12.2026). [Commit-Historie](https://github.com/ledinams/fitcheck/commits/main)
- **Branches und Deployment:** `main` ist immer die Live-Version. Grössere Änderungen laufen über einen Branch und einen Pull Request. Dort prüft GitHub Tests und Build, und Netlify baut eine Vorschau-Version. Der Branch `getestete-version` bleibt auf dem Stand des Usability-Tests und hat eine eigene Adresse (Projektübersicht, «Getestete Version»).

## 6. KI-Deklaration

Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

**Kurzfassung:** Die Skizzen habe ich von Hand gezeichnet, das Mockup in Figma gebaut und die Usability-Tests selbst durchgeführt. Der gesamte Code und der grösste Teil der Texte, auch dieses README, sind mit KI entstanden. Auch bei Recherche und Varianten hat KI geholfen. Ich habe die Richtung vorgegeben, eingegriffen, wo mir das Ergebnis nicht passte, und den Code gelesen (Umfang siehe Kap. 6.2).

### 6.1 KI-Tools

- **Eingesetzte Tools**: Durchgehend Claude von Anthropic, im Chat und als Agent (Claude Code).

  | Phase | Wann | Tool und Modell | Wofür |
  |---|---|---|---|
  | Übung 8 | bis 06.11.2026 | Claude, Modell nicht notiert | Recherche und erster Textentwurf |
  | Übung 9 | 14. und 15.11.2026 | Claude, Modell nicht notiert | Vorlagen für Crazy 8s und Skizze (danach von mir von Hand gezeichnet), Texte zu Proto-Personas, Bewertung der Varianten und User Journey Map, Layout der Abgabe |
  | Übung 10 | bis 22.11.2026 | Claude, Modell nicht notiert | Text, Ablaufdiagramme und Layout der Abgabe, nicht das Mockup selbst |
  | Erste Version | 14.11.2026 | Claude Code, Claude Fable 5.2 | Gesamter Code, Demo-Daten, erste Dokumentation |
  | GitHub und Netlify | 01.12.2026 | Claude, Claude Opus 5.5 | AGENTS.md, Repository, Deployment |
  | Redesign | 01.12.2026 | Claude Code, Claude Fable 5.2 | Gestaltung nach dem Mockup |
  | Usability-Test | 16. bis 20.12.2026 | Claude, Modell nicht notiert | Testskript, Protokolle und Auswertung ausformulieren |
  | Fertigstellung | 31.12.2026 | Claude Code, Claude Opus 5.6 | Verbesserungen aus dem Test, Unit-Tests, Demo-Daten, Barrierefreiheit, Methoden, GitHub-Issues, README, Kontrolle der Live-App |

- **Zweck & Umfang**: Agentic Coding. Der Agent hat den gesamten Code geschrieben, dazu die Grafiken (Puppe, Logo, Demo-Kleider), die Tests, die Screenshots und die Dokumentation. Er hat die App auch selbst im Browser getestet. Jeder Schritt steht im [KI-Log](docs/ki-log.md).
- **Eigene Leistung (Abgrenzung):**
  - Idee und Wahl des Problems, Anforderungen an die App, Master-Prompt
  - Crazy 8s und ausgearbeitete Skizze von Hand gezeichnet, nach Vorlagen der KI
  - klickbares Mockup in Figma
  - beide Usability-Tests durchgeführt und geleitet
  - Richtungsentscheide, vor allem das Redesign vom 01.12.2026
  - Konten und Zugangsdaten bei GitHub, Netlify und MongoDB Atlas
  - App durchgeklickt, Code gelesen und verstanden, Texte der Dokumentation gelesen (Stand vor den Änderungen vom 31.12.2026)
  - Video

### 6.2 Vorgehen mit KI

- **Arbeitsablauf & Aufgabenverteilung:** Bis zum Entscheid (Kap. 3.1 bis 3.3) hat KI bei Recherche, Varianten und Texten geholfen. Gezeichnet habe ich von Hand, und das Mockup habe ich in Figma gebaut. Den Code schrieb der Agent: zuerst nach dem Master-Prompt, ab dem 01.12.2026 nach dem Mockup. Ich gab Auftrag, Rahmen und Korrekturen.
  - **Handlungsspielraum:** Der Agent durfte im Projektordner Dateien schreiben und Befehle ausführen. Am 14.11. und am 31.12.2026 arbeitete er ohne Zwischenstopp, weil ich alles in einem Durchgang fertig haben wollte. Beim Deployment arbeitete er über meinen Browser, die Anmeldung machte ich selbst. Zugangsdaten hat er nie eingegeben.
  - **Wo ich eingegriffen habe:** Das dunkle Design der ersten Version gefiel mir nicht und passte nicht zum Mockup. Ich habe ein komplettes Redesign verlangt. Nach dem Usability-Test habe ich den Auftrag gegeben, die geplanten Verbesserungen umzusetzen.
  - **Wo bewusst keine KI:** beim Bauen des Mockups in Figma, bei den Tests mit Personen, bei Zugangsdaten und beim Video.
- **Prompt-Vorgehen & Kontext:** Am Anfang stand ein ausführlicher [Master-Prompt](docs/prompts/00_master-prompt.md) mit Rolle, verbindlichem Stack, Funktionen in Phasen, Datenmodell und Arbeitsweise. Dazu bekam der Agent mein Projekt aus Übung 7 als Muster für das Setup und die README-Vorlage des Moduls. Spätere Aufträge waren kurz, weil die Regeln schon in den Dateien standen.
- **Konfiguration & Werkzeuge:** [AGENTS.md](AGENTS.md) mit Stack, Code-Stil, Design und Usability-Regeln, eingebunden über [CLAUDE.md](CLAUDE.md). Seit dem 31.12.2026 ein eigener Skill für Usability-Issues (Kap. 4.2.1). Zum Testen nutzte der Agent einen Browser und eine lokale Datenbank ausserhalb des Repositories.
- **Prüfung & Überarbeitung:**
  - **Durch den Agenten:** Nach jedem Schritt Build und Durchspielen im Browser, seit dem 31.12.2026 auch Unit-Tests und axe-core. Unsicherheiten bei SvelteKit 3 schlug er im installierten Paket nach, statt zu raten.
  - **Durch mich:** App selbst durchgeklickt, Code gelesen und verstanden, Texte gelesen. Das bezieht sich auf den Stand vor den Änderungen vom 31.12.2026.
  - **Durch andere:** Zwei Testpersonen im Usability-Test. Das war die wirksamste Prüfung.
  - **Quellen und Urheberrecht:** Die Zahlen aus Übung 8 habe ich damals geprüft, am 31.12.2026 wurden sie nochmals mit den Original-Dokumenten verglichen. Keine fremden Bilder, alle Bibliotheken mit Lizenz in Kap. 7.

### 6.3 Reflexion

**Wo es gut funktioniert hat: klare Vorgaben, klare Prüfung.**
SvelteKit 3 ist neu, und viele Beispiele im Netz zeigen noch die alte Version. Im Master-Prompt standen darum zwei Regeln: Mein Setup aus Übung 7 ist verbindlich, und bei Unsicherheit wird nichts erfunden. Der Agent schlug offene Fragen im installierten Paket nach, und die Technik lief von Anfang an. Auch die Umsetzung der Usability-Issues ging gut: Zu jedem Issue gab es eine Beobachtung, eine Ursache und eine Testaufgabe zum Nachspielen. Je genauer der Auftrag, desto besser das Ergebnis.

**Wo es nicht funktioniert hat, und wie ich reagiert habe:**
1. **Design am Bedarf vorbei.** Der Master-Prompt verlangte, dass die App «richtig krass» aussieht. Der Agent lieferte genau das: dunkel, laut, viele Effekte. Mir gefiel es nicht, und zum Mockup passte es auch nicht. Der Fehler lag im Auftrag, nicht in der Umsetzung. Ich habe das Redesign nach dem Mockup verlangt, und seither stehen Farben und Regeln in AGENTS.md, damit es nicht wieder passiert.
2. **Der Agent testet, was er gebaut hat, nicht wie es sich anfühlt.** Er klickte alle Abläufe durch und fand technische Fehler und zu lange Wege beim Scrollen, aber nicht die zwei grössten Bedienprobleme. Im Usability-Test tippte TP1 auf die Hose statt auf das Schloss, und TP2 fand die Statistik nicht. Für Bedienbarkeit braucht es echte Menschen.
3. **«Geprüft» heisst nicht «richtig».** Am 01.12.2026 meldete der Agent, alle Kontraste seien nachgerechnet. Die Prüfung mit axe-core fand vier Wochen später Text mit Kontrast 2 : 1. Seither prüfen Werkzeuge und Tests, was sich messen lässt, statt dass die KI es nur behauptet.
4. **Lokal in Ordnung heisst nicht live in Ordnung.** Alle Tests waren grün, trotzdem hatte die veröffentlichte App drei Fehler: Das Zeichen von Netlify verdeckte auf dem Handy einen Teil der Navigation. Der Testzugang «Dozent» war leer, weil die Demo-Daten nie in die Live-Datenbank gekommen waren. Und der Milchglas-Effekt der Navigation fehlte, weil beim Build eine CSS-Zeile verloren ging. Das alles fiel erst auf, als der Agent die Live-App auf Handy-Breite öffnete. Eine Kontrolle nach der Veröffentlichung gehört darum fest zum Ablauf.

**Risiken:** Das grösste Risiko ist, Code abzugeben, den ich nicht erklären kann. Dagegen helfen einfache Strukturen, deutsche Kommentare zum Warum, das KI-Log und vor allem das eigene Lesen. Ein zweites Risiko sind Texte, die überzeugend klingen, aber nicht stimmen. Ein Beispiel: Im ausformulierten Protokoll von TP1 stand eine Frage, die im Test nicht gestellt wurde. Aufgefallen ist sie erst beim Abgleich mit der getesteten Version, jetzt ist sie gestrichen und die Korrektur vermerkt. Darum steht in diesem README auch, was nachträglich entstanden oder nicht getestet ist.

**Was ich anders machen würde:** In kleineren Schritten arbeiten und jeden Schritt prüfen, bevor der nächste kommt. Die erste Version entstand an einem Tag in einem Durchgang. Danach war viel Code auf einmal zu lesen, und das Design musste ganz ersetzt werden. Mit einem fertigen Mockup vor dem ersten Code und einem Commit pro Schritt wäre das früher aufgefallen. Die Verbesserungen nach dem Usability-Test gingen in diese Richtung: ein Issue, eine kleine Änderung, eine Prüfung mit Tests und Browser, ein Commit. Meine eigene Prüfung lag aber auch dort nicht zwischen den Schritten.

## 7. Anhang [Optional]

- **Quellen:**

  **Zahlen und Recherche**

  1. Greenpeace e. V. (2025): Einstellungen zum Kleidungskonsum. Online-Umfrage durch nuggets, 3. bis 7. November 2025, n = 1001, 18 bis 69 Jahre, Deutschland. https://www.greenpeace.de/publikationen/Einstellungen%20zum%20Kleidungskonsum.pdf
  2. Umweltbundesamt (2020): Fact Sheet Kleidung. Online-Befragung Mai bis Juli 2018, N = 1310, Deutschland. https://www.umweltbundesamt.de/sites/default/files/medien/2503/dokumente/fact_sheet_kleidung.pdf
  3. Vergleichbare Apps (Kap. 3.1), abgerufen am 05.11.2026 im App Store und auf Übersichtsseiten: [Closet.ly](https://apps.apple.com/us/app/-/id6749236210), [Outfit Maker](https://apps.apple.com/us/app/id6504797132), [CloOut](https://apps.apple.com/us/app/-/id6749622663), [Dressrious](https://comparateur-ia.com/en/ai-tools/dressrious), [GetWardrobe](https://appgoblin.info/apps/656212466), [WhichFit](https://apps.apple.com/us/app/-/id6478062313), [WinFIT](https://apps.apple.com/us/app/id6761055693), [Outfino](https://mwm.ai/apps/outfino/6736884918), [Wearlist](https://appgoblin.info/apps/6761500544)
  4. Gratis-Angebote von MongoDB Atlas und Netlify: Quellen in der [Risikoanalyse](docs/methoden/risikoanalyse.md#quellen)

  **Verwendete Software und Inhalte**

  | Inhalt | Quelle | Lizenz |
  |---|---|---|
  | SvelteKit, Svelte, `@sveltejs/adapter-netlify`, `@sveltejs/vite-plugin-svelte` | https://svelte.dev | MIT |
  | Vite | https://vite.dev | MIT |
  | MongoDB Node.js Driver (`mongodb`) | https://github.com/mongodb/node-mongodb-native | Apache-2.0 |
  | Bootstrap 5.3.2 (per CDN) | https://getbootstrap.com | MIT |
  | Bootstrap Icons 1.11.3 (per CDN) | https://icons.getbootstrap.com | MIT |
  | Schrift «Inter» (Google Fonts), nur als Ersatz, wenn das Gerät keine Apple-Systemschrift hat | https://fonts.google.com/specimen/Inter | SIL Open Font License 1.1 |
  | axe-core 4.14.1 (nur zum Prüfen, nicht im Repository) | https://github.com/dequelabs/axe-core | MPL-2.0 |
  | Logo, Puppe, Icons Kleiderbügel und Gespenst, Illustrationen, Demo-Kleider | für dieses Projekt erstellt (mit KI, siehe Kap. 6) | eigene Inhalte |
  | Demo-Daten (Namen, Outfits) | frei erfunden | eigene Inhalte |
  | Skizzen und Mockup | von Hand gezeichnet bzw. in Figma gebaut | eigene Inhalte |

- **Testskript & Materialien:** [Testskript](docs/usability/testskript.md), [Mockup-Abgabe als PDF](docs/mockup/Uebung_10_UI_Prototyping_Amsal_Ledinic.pdf), [Screenshots der getesteten Version](docs/screenshots/getestete-version/), [Master-Prompt](docs/prompts/00_master-prompt.md)
- **Rohdaten/Auswertung:** Protokolle [TP1](docs/usability/protokoll-tp1.md) und [TP2](docs/usability/protokoll-tp2.md), [Issue-Liste und Issue Map](docs/usability/issues.md), [Protokoll der Barrierefreiheits-Prüfung](docs/methoden/barrierefreiheit.md)
