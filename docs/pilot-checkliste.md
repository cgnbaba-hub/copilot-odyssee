# Pilot-Checkliste: kleine Kollegengruppe

Stand: 16. Dezember 2026. Diese Liste gilt für einen Pilot mit etwa 10 bis 20 Kolleginnen und Kollegen aus verschiedenen Bereichen, **vor** dem Livegang für alle. Die grosse Liste dazu steht in [`ROLLOUT.md`](ROLLOUT.md), Arbeitsstand und Pakete in [`NAECHSTE-SCHRITTE.md`](NAECHSTE-SCHRITTE.md).

Ehrlicher Hinweis: Vieles ist bisher nur mit Tests und in der Demo gelaufen, nicht im echten DERTOUR-Tenant. Der Pilot soll genau das ändern. Was hier steht, ist eine Liste zum Prüfen, kein Prüfergebnis.

## 1. Ausgabe und Zugang wählen

- [ ] Entscheid, in welcher Form der Pilot läuft:
  - **SharePoint-Webpart:** alles, auch Pinnwand, Regatta und Auswertung. Braucht die IT (Listen, App-Katalog).
  - **HTML-Datei (`npm run team:build`):** ohne IT startklar, aber ohne geteilte Daten. Der Stand liegt nur im Browser.
  - **LMS-Paket (`npm run scorm:build`):** nur falls SuccessFactors mitspielen soll (`LMS.md`).
- [ ] Pilotgruppe festgelegt: verschiedene Bereiche, mit **Basic** und **Premium**. Gruppen unter 5 Personen erscheinen in der Auswertung nicht einzeln, plane also pro Bereich genug Leute ein oder rechne mit «zusammengefasst».
- [ ] Wer die Auswertung sehen darf, ist festgelegt.
- [ ] Regatta nur mit Freigabe von Datenschutz (und Personalvertretung). Sonst die Liste `OdysseeRegatta` weglassen.

## 2. Inhalte: was vor dem Pilot noch geprüft werden muss

- [ ] **Alle 33 Etappen stehen auf `draft`.** Ohne die Einstellung «Entwürfe zeigen» sieht der Pilot nichts. Entweder für den Pilot bewusst «Entwürfe zeigen» einschalten und das den Teilnehmenden sagen, oder die Etappen der Pflichtroute (siehe Abschnitt 4) fachlich prüfen und auf `active` stellen (`INHALTE.md`).
- [ ] Die Pflichtroute zuerst prüfen, dann den Rest. Reihenfolge nach Wichtigkeit, nicht nach Insel.
- [ ] Alle Aussagen über Copilot gegen den **echten Tenant** mit einem Basic- und einem Premium-Konto prüfen. Besonders die Etappen, bei denen `notes` «im echten DERTOUR-Tenant noch zu prüfen» sagen (zum Beispiel `athene-modelle`). Unsicheres nicht als geprüft ausgeben.
- [ ] Stimmen die Knopf- und Menünamen, die in den Etappen stehen, mit dem überein, was die Pilotgruppe wirklich sieht? Copilot ändert sich laufend.
- [ ] Aufgaben im echten Copilot ausprobiert: Lässt sich jede «Aufgabe» mit Basic wie angegeben lösen? Wo Premium nötig ist, steht das im Text?
- [ ] Schweizer Schreibweise: `npm run content:check` ist grün (kein Eszett).
- [ ] Kontaktadresse in `content/help.json` stimmt. Bereichsliste in `content/areas.json` entspricht den echten Bereichen der Pilotgruppe.
- [ ] Deutsch **und** Englisch gelesen, mindestens bei der Pflichtroute.

## 3. DERTOUR-Rot gegen das Brand-Kit prüfen

Im Code steht das Rot an zwei Stellen: `brand: '#E40028'` in `app/src/ui/theme/odyssee.ts` (Kommentar dort: «to be checked against the brand kit») und `$coral: #e40028` in `app/src/ui/styles.module.scss`. Beide Werte sind eine **Annahme**, nicht gegen das Brand-Kit des Unternehmens geprüft.

- [ ] Brand-Kit (Marketing/Kommunikation) holen und das offizielle Rot nachschlagen: Hex-Wert für Bildschirm, nicht der Druck- oder Pantone-Wert.
- [ ] Vergleichen mit `#E40028`. Weicht es ab: Wert an beiden Stellen ändern (eigenes Paket, **nicht** in diesem Dokument).
- [ ] Kontrast prüfen: weisse Schrift auf dem Rot (Knöpfe) und rote kleine Schrift auf hellem Grund (Beschriftungen, Links). Kleine rote Schrift muss lesbar bleiben (Ziel: WCAG AA, Kontrast mindestens 4,5 : 1).
- [ ] Schrift, Logo und Abstand gegen das Brand-Kit gesehen. Nutzt die App das DERTOUR-Logo? Wenn ja: Freigabe dafür eingeholt.
- [ ] Die Oberfläche ist verspielt (Inseln, Figuren). Marketing fragen, ob das im Brand-Kit so erlaubt ist.
- [ ] Ergebnis festhalten (Datum, wer hat bestätigt) und hier abhaken.

## 4. Pflichtroute statt 300 Minuten

Alle 33 Etappen zusammen sind rund **300 Minuten** (Summe von `estimatedMinutes`). Für einen Pilot ist das zu viel, und es schreckt ab. Verlangt wird nur der **Kompass-Kurs**: die Etappen mit `"core": true` (die App nennt ihn «die 6 wichtigsten Etappen, etwa eine Stunde»).

- [ ] Die Zeit der Kompass-Etappen mit echten Leuten messen. Nach den Angaben in den Inhalten sind es 6 Etappen mit zusammen 57 Minuten (Summe von `estimatedMinutes` bei `core: true`, Stand heute), also «etwa eine Stunde». Dauert es länger, den Text anpassen, nicht die Zeit schönreden.
- [ ] In der Einladung steht klar: **Pflicht = Kompass-Kurs, alles andere freiwillig.** Nicht «die ganze Odyssee».
- [ ] Die Pilotgruppe misst die Zeit wirklich (siehe Abschnitt 6). Schätzungen sind oft zu knapp.
- [ ] Die Pflichtroute ist in Basic **und** Premium machbar, oder es steht dabei, wo ein Premium-Konto nötig ist.
- [ ] Die Etappen der Pflichtroute sind fachlich geprüft und auf `active` (Abschnitt 2).
- [ ] Zeitfenster genannt: zum Beispiel «zwei Wochen, je 15 Minuten». Lernzeit planen geht in der App (Kalenderdatei); ob der Import in Outlook klappt, ist noch ungetestet.

## 5. Sichtbarer Stand und Datum

Die App zeigt heute «Stand: {Datum}» an Etappen-Schritten und Hilfethemen (Prüfdatum `reviewedAt`/`asOf`). Für den Pilot muss man ausserdem sehen, **welche Fassung** man vor sich hat.

- [ ] Alle Etappen der Pflichtroute haben ein aktuelles `reviewedAt`. Schritte ohne Datum zeigen keinen Stand an.
- [ ] Der Prüfstand ist nicht älter als der Pilotbeginn. Alt ist alt: Datum nach der Prüfung im echten Tenant setzen, nicht vorher.
- [ ] `helpReviewedAt` in `content/help.json` ist gesetzt.
- [ ] In der Einladung steht: Version/Datum der App, Stand der Inhalte und die Ansprechperson.
- [ ] Teilnehmende wissen: Das Datum bedeutet «an dem Tag zuletzt geprüft», nicht «für immer richtig». Die Erklärung steht im Hinweis zu «Stand».
- [ ] **Lücke für ein späteres Paket (nicht hier):** Die App zeigt kein Datum des Paketstands (Build) an, zum Beispiel in den Einstellungen. Bei Rückmeldungen ist dann unklar, welche Fassung gemeint ist. Als Aufgabe in `NAECHSTE-SCHRITTE.md` aufnehmen, falls sich das im Pilot zeigt.

## 6. Feedback einsammeln

Vorhandene Wege in der App: «Feedback geben» (unten auf jeder Seite und in der Hilfe) und «Stimmt das noch?» unter jedem Schritt. Beide landen in der Liste `OdysseeFeedback` (`SHAREPOINT.md`). In der HTML-Datei gibt es keine geteilte Liste.

- [ ] Liste `OdysseeFeedback` im Tenant angelegt und mit einer Testrückmeldung geprüft (Eintrag erscheint mit Art, Seite, Sprache, Lizenz, Bereich).
- [ ] Wer liest die Liste, wie oft (zum Beispiel zweimal pro Woche), und wer antwortet? Name eintragen.
- [ ] Bei der HTML-Variante: eine Ersatzadresse oder ein Postfach nennen, an das Rückmeldungen gehen.
- [ ] Kurze Fragen an die Pilotgruppe, nach der Pflichtroute (zum Beispiel in einem 15-Minuten-Gespräch oder einem kurzen Formular):
  1. Wie lange hat der Kompass-Kurs wirklich gedauert?
  2. Wo bist du hängen geblieben oder hast aufgehört?
  3. Was hast du danach bei deiner echten Arbeit mit Copilot gemacht?
  4. Was war falsch, veraltet oder unklar? («Stimmt das noch?» nutzen.)
  5. Hat dich etwas gestört (Spielmechanik, Rot, Tempo, Sprache)?
  6. Würdest du es einer Kollegin empfehlen?
- [ ] Auf Handy-Breite und am Desktop schauen lassen: Wer hat die App auf dem Telefon benutzt, und ging es?
- [ ] Rückmeldungen nach einer Woche sichten, Fehler in Inhalten zuerst beheben, danach den Rest bündeln.
- [ ] Datenschutz: Auswertungen nur zusammengefasst, Gruppen unter 5 nicht einzeln. Abzeichen und Seemeilen schalten keine Lizenz frei. Das den Teilnehmenden in der Einladung sagen.

## 7. Entscheid nach dem Pilot

- [ ] Kennzahl vorab festgelegt, zum Beispiel Anteil «Kompass-Kurs geschafft» nach zwei bis vier Wochen und echte Zeit pro Person.
- [ ] Gespräch mit der Pilotgruppe terminiert (Datum eintragen).
- [ ] Danach: offene Punkte aus [`ROLLOUT.md`](ROLLOUT.md) (Abzeichen mit HR, Regatta, Agent) abarbeiten, dann Livegang.
