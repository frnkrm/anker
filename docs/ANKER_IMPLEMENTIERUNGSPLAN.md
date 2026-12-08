# Anker 2.0: Implementierungsplan

## 08.12.2026: Freiwillige Diagnose im Alltag

Der neue Eintrag **Mehr → Diagnose teilen** ergänzt das Android-Journal, statt
einen zweiten Wecker- oder Backup-Pfad einzuführen. Nach einer lokalen Wahl
erfasst ein eigener App-Verlauf fest definierte Ereigniscodes für Start und
Sichtbarkeit, grobe App-Bereiche, JavaScript-Fehler, Speichervorgänge,
Arbeitszeitaktionen sowie Kalender-/Synchronisationsergebnisse. Ein fehlender
Kalenderabschluss ist nicht automatisch ein Fehler. Fehlermeldungen, Stacks,
Pfade, Kennungen und Nutzinhalte werden nicht übernommen.

Das App-Journal ist nicht synchronisiert, auf sieben Tage und 400 Einträge
begrenzt und kann ausgeschaltet und gelöscht werden. Der manuelle
Schnellexport enthält sieben Tage App-, Wecker-, Schlafhinweis-, Erinnerungs-
und Systemdiagnose. Settings, Nachtmessung und PC-Status sind nicht Teil
dieser Vorauswahl; die bisherige manuelle Auswahl bleibt erhalten.
Keine Android-Versionsnummer, Signatur oder Play-Veröffentlichung geändert.
Automatisierte Abnahme und echter Android-Test sind getrennt zu behandeln.

## Aktuell19.11.: Code18 intern verfügbar – Auftrag abgeschlossen

Nach ausdrücklicher Nutzerfreigabe über die bereits angemeldete Play Console
hochgeladen und ausschließlich intern veröffentlicht. Code18/1.5.0-rc.4,
„Anker 1.5.0-rc.4 · Code18“, Release3. Frischer Console-Readback bestätigt
„Für interne Tester verfügbar“, Veröffentlichung19.11.01:59Berlin.
Originaldatei von Google zurückgeladen:54.626.184Bytes und exakt SHA256
a9e1f8eba4354eb761da281a1cdbaf264cc194e42e68bb1dad44731fe90d0c44.
Damit dieselbe geprüfte F-019-/Testanleitungs-Nutzlast nachgewiesen.

Google verbietet den vollständig überschatteten Code17 zusätzlich im neuen
completed-Release. Deshalb enthält der neue Release nur18; vorhandene Bundles
und Veröffentlichungshistorie wurden nicht gelöscht. Keine Produktion, keine
Testeränderungen und keine Handy-/Datenänderung. Zwei nicht blockierende Hinweise
betreffen nur optionale ReTrace-/native Debugsymbole. Der tatsächliche Updatevertrag
ist im Publisher korrigiert und mit18 gezielten Offlinefällen geprüft.

Die zuvor ausdrücklich autorisierte API-Ausführung44431155585 scheiterte beim
Bundleupload mitHTTP403, ohne Commit; danach getrennt in der Console nur16/17
beobachtet, keine blinde Wiederholung. API-Zugriffsursache bleibt ungeklärt,
keine Kontorechte/Schlüssel geändert. Erfolgreiche Auslieferung erfolgte anschließend
über den separat ausdrücklich freigegebenen Console-Weg. Einmalige Automation
nach bestätigter Verfügbarkeit mit ausdrücklicher Nutzerfreigabe gelöscht.
[Auslieferungsbeleg](CODE18_AUSLIEFERUNGSBELEG_20261117.json) und
[Console-/Hash-Readback](belege/20261119-play18-console-freigabe.json).


## Historische Freigabe19.11.: Code17-Bestand erhalten

Die ursprünglich geplante zusätzliche Beibehaltung im neuen Release wurde
durch Googles konkrete Validierung korrigiert: nur18 im neuen completed-Release,
17 unverändert in Bibliothek/Historie. Aktuelle Regel und Beleg stehen oben.

Nutzer bestätigt ausdrücklich: Releaseweg an den vorhandenen Track anpassen,
Code18 intern ausliefern und den einmaligen automatischen Auftrag anschließend
löschen. Geprüfter Ausgangszustand ist nur der completed-Release
„Anker 1.5.0-rc.3 · Code17“ mit Versionscode17. Nur diesen Zustand oder den
exakt bereits aktiven Code18 mit17/18 akzeptieren; unbekannte/zusätzliche Codes,
Status, Namen und Teilrollouts bleiben gesperrt. Vorhandene Release-Metadaten
in die neue completed-Version übernehmen; Code16-Bundle nicht löschen oder ändern.
Artefakt, Signierpolicy, Hashes und übrige Prüfungen bleiben unverändert.


## Historisch: vor Nutzerfreigabe erkannter Trackkonflikt (19.11.)

PR21 korrigiert die öffentliche Werkzeugvorbereitung; eigene main-CI44426454457
auf49631dc erfolgreich. Ein vorübergehender Werkzeugabruf scheiterte vor Google;
nach frischer Erreichbarkeitsprüfung gelang der einmalige neue Lauf44428543886
bis zur echten signierten Paketprüfung, Authentifizierung und Bestandsabfrage.
Ergebnis: TRACK_CONFLICT, bundleUploadAttempted=false, commitAttempted=false,
eigener temporärer Edit gelöscht. Keine Produktions-/Testeränderung.

Play Console frisch beobachtet: Code17 für interne Tester verfügbar, ein
Versionscode17 in der aufgeklappten Übersicht. Der bestehende strenge Vertrag
erwartet gemeinsam16/17. Gemäß gespeicherter Konfliktregel keine automatische
Lockerung, keine blinde Wiederholung, kein stiller Code19. Vor Weiterarbeit ist
die Beibehaltungsregel zu klären. Code18 ist noch nicht über Play verfügbar.
[Ergebnisbeleg](belege/20261119-play18-trackkonflikt.json).


## Play-Nachlauf19.11.: Werkzeugvorbereitung korrigieren

Lauf44426030841 stoppte mit INVALID_SCHEMA beim öffentlichen Tools-Aufruf,
vor Authentifizierung und vor jeder Google-Anfrage. Ursache: der Play-Workflow
rief eine CLI auf, die ausschließlich den getrennten AAB-Kontext akzeptiert.
Der Schritt nutzt nun dieselbe gebundene Werkzeugfunktion nach der bestehenden
strengen Play-invocation-Prüfung. Keine Änderung an Appquelle, Signierpolicy,
Artefakt oder Upload-/Signaturgates. Tatsächlichen Workflow-Schritt offline
ausgeführt: gültiger Play-Aufruf akzeptiert; Push, fremder Branch/SHA und
Produktionsmodus vor jedem Werkzeugabruf abgelehnt.17Publisherfälle grün.
Neue Dispatch-Policy erst nach ihrer erfolgreichen eigenen main-CI verwenden.


## F-019 – Ruhige, eindeutige Alltagsoberfläche (18.11.2026)

Aktueller Nutzerauftrag: sämtliche acht UX-Vorschläge autonom und effizient im
bestehenden System umsetzen. Zuerst Darstellung aus vorhandenen Zuständen ableiten,
dann die zusammenhängende UI-Phase und gezielte Abnahme. Keine neue Planungsengine.

1. Jetzt: aktuelle Handlung, eine hervorgehobene Aktion, nächster Schritt.
2. Zeitangaben: Bezug, Datum/Heute/Morgen und einmalige Abweichung eindeutig.
3. Sonderzustände: Unterwegs, offenes Abendende, Messung und Abweichungen kompakt.
4. Ruhige Hierarchie: weniger doppelte Rahmen/Texte; längere Erklärungen nur auf Info-Tipp.
5. Bedienmuster: kurze Auswahl im Sheet, umfangreiche Einrichtung auf ihrer Seite;
   Schließen bleibt erreichbar. Abgesicherten Sheet-Verlauf und Fokus erhalten.
6. Suche: Absichten/Synonyme und wenige selbst gewählte lokale Favoriten mit stabiler Reihenfolge.
7. Probleme: kurze verständliche Meldung und direkte passende Einstellung;
   bestehende Rücknahmewege erhalten, technische Details nur auf Nachfrage.
8. Lesbarkeit: große Schrift, kleine Breite, Tastatur/Navigation und Modalgrenzen prüfen.

Umsetzung: Jetzt nennt den Bezug direkt, beispielsweise „Aufstehen in 10 min“ und
„Heute um 06:40“. Auch der nächste Schritt unterscheidet Start und Frist mit
Kalendertag; Planminuten nach Mitternacht behalten ihren tatsächlichen Tag.
Einmalige Aufstehzeit, Unterwegs mit unbestätigter Rückkehr und offenes Abendende
erscheinen kompakt. Standardzeiten und Erläuterungen stehen im Infofenster.
Die bestehende zentrale Handlung bleibt erhalten; die kompakte Nachtmessung ist
eine nachgeordnete Aktion und zeigt nur den tatsächlich nativen Laufstatus an.

Gemeinsame Bedienmuster: Info-/Auswahlsheets behalten Verlauf, Fokus und Modalgrenzen;
der Schließen-Knopf bleibt beim Scrollen sichtbar. Seitenüberschriften bekommen bei
schmaler Breite eine eigene Zeile. Vorhandene Einstellungsseiten, gruppiertes
„Heute anpassen“ und Rücknahmewege werden weiterverwendet. Kurze Weckerfehler führen
direkt zur passenden Einstellung; die vollständige Meldung öffnet sich gezielt.
Passive Messungs-/Pausenerklärungen sind ebenfalls auf Nachfrage verfügbar.

Suche versteht zusätzliche Absichten wie „morgen länger schlafen“ oder „PC bleibt
an“. Bis zu acht selbst gewählte Favoriten erscheinen in gewählter Reihenfolge.
Nur bekannte Katalog-IDs werden lokal über die bestehende Schreibqueue gespeichert;
schnelle Änderungen gehen nicht verloren, Speicherfehler werden sichtbar und lösen
keine neue Plan-/Weckerabstimmung aus. Keine fremden URLs aus Sicherungen ausführen.

Status: implementiert und automatisch geprüft: 1.442 Logiktests, 391 Browserfälle,
Produktions-Build und Lint ohne Fehler. Jetzt-Screenshot zusätzlich visuell geprüft.
Keine neue echte Android-/Windows-Abnahme behauptet. Vorhandene
Statusdaten, Store-Queue, meta/local und Suchkatalog wiederverwendet.
Anzeige ist kein Empfangs-, Erledigungs- oder Schlafnachweis.
Keine automatische Aktivierung strenger Wirkungen. Pflichtfolgen und nötige
Fehler-/Freigabehinweise bleiben direkt sichtbar, passive Langtexte wandern ins Infofenster.
Folgeauftrag18.11.: Nutzer autorisiert ausdrücklich Aufnahme dieser Änderungen in
dieselbe geplante Play-Auslieferung. Dafür neue integrierte Quelle und eigene CI,
exakt daran gebundene Signierpolicy und neues geprüftes AAB erzeugen; anschließend
den bestehenden einmaligen Auftrag aktualisieren. Code18/Version, Termin und
interner Umfang bleiben erhalten. Das bisherige AAB ist danach kein Fallback.

Neue Releasebindung: integrierte Appquelle003b14416f859404700dda21161377a257b6b268,
eigene main-CI44205435977. Post-Sync-Fingerprint unabhängig mit dem vorhandenen
Vite-Hook bestimmt:15bd26708e0d6e690b68b7a0c24818e4a0ae1c26ee9bb5d524ea2af1ad449521.
Nur feste Quellen-/Fingerprint-/CI-Werte und zugehörige Tests im bestehenden
Prüfweg ändern. Vor Prepare müssen diese CI und die eigene main-CI der neuen
Policy tatsächlich erfolgreich sein; vor Signierung die neuen Artefaktwerte prüfen.

## Aufnahme in Code18 abgeschlossen (18.11.2026)

Ausdrücklicher Nutzerauftrag erfüllt: neue Testansicht in denselben geplanten
Code18 aufgenommen. Quelle8a51bdb/main-CI44191339291 und Policy918370f/main-CI44191751112
erfolgreich. Neues signiertes, unabhängig verifiziertes finales Artefakt14378791154
aus Prepare44193618462 und Sign44194672103. Neuer Publisherprüfer akzeptiert das
echte AAB; Restanleitungs-Textmarken direkt im Paket bestätigt. Gleiche Version,
Paketkennung, Manifest-/Native-Grenzen und bestehender Uploadschlüssel.

Bestehenden einmaligen Play-Auftrag aktualisiert, ACTIVE-Zustand, vollständige neue
Bindung, Termin18.11.22:50 und Chatzuordnung durch Readback bestätigt. Frühere
Artefaktbindung als Fallback ausdrücklich ausgeschlossen. Noch keine vorzeitige
Google-Auslieferung, keine Produktion, Testeränderung oder neue Automation.
[Maschinenlesbarer neuer Beleg](CODE18_AUSLIEFERUNGSBELEG_20261117.json).

Die folgenden Abschnitte dokumentieren Entscheidungen und Zwischenstände während
der Umsetzung; dortige Angaben „noch in Arbeit“ sind durch diesen Abschluss ersetzt.

## Folgeauftrag: persönliche Restanleitung im Testmodul (17.11.2026)

Auf ausdrücklichen Nutzerauftrag steht vor dem vollständigen Katalog eine kurze
Anleitung zu den verbleibenden eigenen Nacht-/Weck-/Kalender-/NFC-/PC-Versuchen.
Frühere technische Teilbelege sind separat aufklappbar, mit Datum, Gerät und
isoliertem Code18-Debug-Prüfstand gekennzeichnet. Keine künstlichen aktuellen
Ergebnisse und kein automatisches Abhaken kompletter Sammelfälle. Bestehende
103 IDs, Berichte, Historien und Import/Export bleiben erhalten; der vollständige
Katalog ist standardmäßig geschlossen, direkte Falllinks öffnen ihn weiterhin.
Notizen führen zu passenden bestehenden Sammelfällen; NFC direkt zu Ankerpunkten,
weil es dafür keine eigene alte G-ID gibt. Kein zweites Fortschrittsmodell.

Aktueller Nutzerauftrag vom17.11.: Die neue Testansicht ausdrücklich in die bereits
geplante nächste Play-Auslieferung aufnehmen. Das ersetzt die zuvor vorgesehene
Trennung in ein Folgeupdate. Code18/1.5.0-rc.4 bleibt erhalten, solange noch kein
Code18-Bundle bei Google angenommen wurde. Neue integrierte Appquelle und deren
eigene main-CI exakt binden; neue Prepare-/Sign-/Prüfläufe und anschließend den
bestehenden einmaligen Auftrag auf das neue Artefakt umstellen. Keine alten Hashes
als Nachweis für den neuen Inhalt verwenden, keine Schutzgates lockern. Termin,
interner Umfang, bestehende aktive Versionen und Produktionsgrenze bleiben erhalten.
Bis zum neuen signierten Nachweis ist der Austausch noch in Arbeit.

PR17 mit korrigierter schmaler Ansicht vollständig geprüft und integriert:
Appquelle M=`8a51bdba1ba6348008800c4969f043537c0552de`, eigene main-CI44191339291
läuft. Nach Capacitor-Sync unabhängig ermittelte Appkennung
`c01034e154e304cafbc5b4e148cf27b7684b4c319b36c0df1b627db46930df7b`.
Releasepolicy ändert ausschließlich Quellen-/Kennungs-/CI-Bindung und passende
Negativtests; bisherige Quelle9bc wird explizit vor jedem API-Aufruf abgewiesen.
Die echte erfolgreiche main-CI für M und die neue Policy-W bleibt Voraussetzung
vor Prepare/Sign. Keine Umgehung der Lauf-, Signatur-, Manifest- oder Uploadgates.

Stand 17.11.2026, nach PR16: **BF-001–BF-005 und F-001–F-018 sind im
dokumentierten Softwareumfang implementiert und integriert**, einschließlich der
abschließenden gemeinsamen UI-Phase. F-013/F-014 sind zusätzlich über die echte
angemeldete App und kostenlose Anbieter erfolgreich geprüft. Aktueller main-Code:
`8f452fd5317cabc002f53ebe55ceedfc47559e0b`; eigene CI `44172620113` erfolgreich
(1.436 TypeScript-, 387 Browserfälle; PC-Matrix je 290 Fälle, davon zwei erwartete
Plattform-Skips). Das ist keine vollständige Geräte- oder Nachtabnahme.

Verbindliche [Restliste mit Voraussetzungen](OFFENE_ENTWICKLUNGEN.md#tatsächlich-offene-prüfungen).
[Anbieterbelege](GRATIS_SCHNITTSTELLEN_ABNAHME_20261117.md),
[gebundenes signiertes Code18-Artefakt](CODE18_AUSLIEFERUNGSBELEG_20261117.json).
Auf dem Handy ist weiterhin Code17/1.5.0-rc.3 installiert. Code18 ist fertig
signiert; Play-Ausführung bleibt für den 18.11.2026 um 22:50 Berlin geplant,
nach der Schlüsselaktivierung um 22:41. Kein neuer App-Build, keine neue Version
oder Änderung am gebundenen Artefakt durch diese reine Status-/Abnahmepflege.

Entscheidung zur Fortsetzung: Der Nutzer beauftragt am 17.11. die autonome
Bearbeitung aller übrigen offenen Punkte. Deshalb werden erledigte Implementierungen
nicht erneut begonnen; mögliche wirkungsfreie Sichtprüfungen werden ergänzt und
echte Geräte-/Nachtbeobachtungen getrennt offen gehalten. Nur Dokumentation und
Belege ändern sich, die signierte Releasequelle bleibt unverändert.

Aktueller USB-Testauftrag: vorhandenen getrennten Code18-Prüfstand für reversible
native Geräteprüfungen und UI-Stichproben wiederverwendet; produktive Code17-Daten
geschützt. Technische Hintergrund-Wecker-/Hinweiszustellung, Ablauf, NFC-Abbruch
und sichere Ablehnungen zusätzlich belegt; danach Prüfstand samt Testfreigaben
entfernt. [Detaillierte Ergebnisse und offene Grenzen](ANKER_TESTNACHWEISE.md#android-geräteprüfung-über-usb-am-17112026).
Keine Änderung der eingefrorenen Appquelle, Signatur oder Play-Ausführung.

## Historische Zwischenstände

Die folgenden datierten Abschnitte bleiben als Verlauf erhalten; der obige aktuelle Stand hat Vorrang.

## Fortlaufender autonomer Gesamtauftrag (17.11.2026)

Nutzer verlangt Weiterarbeit ohne Freigabe nach jedem Paket; UI weiterhin gesammelt
zum Schluss. [Implementierungen, Entscheidungen und externe Grenzen](ALLTAG_UMSETZUNG_20261117.md)
fortlaufend pflegen. Kostenfreie Provideradapter sind noch keine Provideraktivierung;
nächtliche Zeitvorschläge bleiben rein beobachtend und bestätigungsbedürftig.

## Umsetzung der Alltagskorrekturen begonnen (17.11.2026)

Aktueller Nutzerauftrag autorisiert die Umsetzung der geplanten Fehler/Funktionen;
die frühere Beschränkung auf reine Planung ist damit für diese Arbeit aufgehoben.
UI-Anpassungen bleiben gesammelt am Ende. Erstes Logikpaket: BF-001 blendet nach
bewusst bestätigtem frühem Aufstehen den erledigten Aufstehanker aus der Anzeige
aus (Wecker bleibt unverändert). BF-002 verwendet den bestehenden ReminderBuilder
und Android-Scheduler für eine ausdrücklich wählbare, einmalige Status-Rückfrage.
Neue Wahl bleibt ohne Wert aus, keine automatische Rückkehr und keine neuen Dienste.
Offene Termin-Planruhe darf für die gewählte Rückfrage übergangen werden, globale
Nachtruhe und Fokus nicht. Einzelheiten/Grenzen im [Bugfix-Plan](BUGFIX_PLAN.md).
162 gezielte TS- und 41 Kotlin-Tests grün, Typprüfung/gezieltes ESLint grün;
keine echte Geräteprüfung oder Lieferung. UI-/Snooze-Abschluss steht aus.
Keine Versionserhöhung, Signierung oder Änderung der gebundenen Code18-Releasequelle.

## Beauftragtes USB-Update: reale Signaturgrenze (17.11.2026)

Code17 aus Google Play am echten Handy gelesen; base.apk trägt Googles
Appzertifikat8A:32:…:44:29. Lokaler Uploadschlüssel ist kein passender Direktupdate-
Signierer. [Befund](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md): keine Installation oder
Datenänderung, regulären Play-Weg beziehungsweise Google-signierte APK benötigen.

Verbindlich für die weitere Bearbeitung: [Effizient und autonom arbeiten](ARBEITSWEISE.md). UI-Anpassungen gesammelt zum Schluss, nach Funktionslogik und Datenmodell.

## Ergänzte Alltagsplanung (17.11.2026)

Neue Entscheidung: F-015 um täglichen Automatikmodus und sofortige Auswertung ab
bewusstem Bettgehen erweitert; F-018 ergänzt stillen sichtbarkeitsgeprüften Rückfrage-
Timeout als unsichere Einschlafschätzung, freiwillige Weck-/Energiemeldungen und
spätere lokale Zeitvorschläge. Kein medizinischer Diagnoseanspruch, keine bestätigte
Schlaf-/Aufstehzeit allein aus Timeout oder QR. Datenformat/Skalen später besprechen.
Alle UI-Anpassungen und neuen Bedienelemente kommen gemeinsam nach Funktionslogik,
Datenmodell und nativen Fähigkeiten in die letzte UI-Phase vor Abnahme/Auslieferung.

F-015 (Nachtmessung in Jetzt, Signaljournal, freiwillige Sperre), BF-005 (Heute
anpassen), F-016 (lokale Funktionssuche) und F-017 (appweite Hilfedialoge) geplant;
Details/Abnahme in Roadmap und Bugfix-Plan. Quellvergleich bestätigt: neue sichtbare
Weckzeit-Override-Erklärung kam nach Code17. Vorhandene Messung speichert keine
Tondateien; Bildschirmsperre ist kein garantierter Ausschluss von Mediengeräuschen.
Keine Umsetzung, Messung oder Berechtigungs-/Releaseänderung durch diese Planung.

Neu ergänzt: BF-004 für verständliche KI-/Verkehrseinrichtung sowie F-013/F-014
für ausdrücklich kostenfreie Anbieterwege. Derzeit fehlen im gezeigten Build
Backend-Anschluss und bestätigte Capabilities; OpenAI/Google Routes nicht durch
ein Häkchen kostenlos machen. Nur Befund/Recherche/Planung, keine Aktivierung.

[Offene Entwicklungen](OFFENE_ENTWICKLUNGEN.md) enthalten F-011 (freiwillige
Hobby-Vorschläge, mit Online-Recherche) und F-012 (PC-Gestaltung/Dialogposition).
[Bugfix-Plan](BUGFIX_PLAN.md) enthält zusätzlich BF-003 zur Abgrenzung aufgeklappter
Bereiche. Alle drei Punkte sind nur geplant. Für sämtliche Pläne gilt die neue
gemeinsame effiziente, autonome Arbeitsweise; keine neue Produkt- oder Releaseausführung.

## Neuer Bugfix-Plan für Alltagsmeldungen (17.11.2026)

[BUGFIX_PLAN.md](BUGFIX_PLAN.md) sammelt neue Meldungen mit stabilen BF-IDs.
BF-001 behandelt als ersten Punkt die unklare Jetzt-Anzeige mit „noch 10 min“.
BF-002 ergänzt den Nutzerwunsch nach einem Hinweis auf den offenen Unterwegs-Zustand
und die noch ausstehende bewusste Rückkehrbestätigung.
Nutzerwunsch: effizient und autonom arbeiten, gezielte Prüfungen statt unnötiger
Wiederholungen. Dieser Schritt ist Planung; kein Produktfix oder neuer Release.

## Lokale PC-Verbindung: Android-Zeitstempel korrigiert (17.11.2026)

[Ursache, Prüfungen und echter LAN/WLAN-Abgleich](PC_VERBINDUNG_ZEITSTEMPEL_20261117.md):
Python akzeptiert nun Android-ISO-Zeitstempel mit bis zu neun Nachkommastellen,
ohne den authentifizierten Originaltext zu ändern. Windows-Python-Suite 286 Tests,
zwei übersprungen, keine Fehler. Lokaler PC-Fix mit bestehender Code17-App am echten
Handy geprüft: Live-Verbindung und aktueller Plan bestätigt. Nur lokal, kein Push/Release.

## T-006: AAB-Quellkennung nach Capacitor-Sync korrigiert (16.11.2026)

[Konkreter Screenshotbefund, isolierte Reproduktion und kleinster Policyfix](CODE18_FINGERPRINT_SYNC_KORREKTUR_T006.md): Prepare43941667392/W2793dbaa/1 scheiterte laut Nutzerlog mit FINGERPRINT_NATIVE. Die vorhandene Vite-Funktion ergibt für feste App0c31179 vor Sync4f8a7b5a…, nach bestehendem Capacitor-Sync stabilfff132db…; einzig generierte res/xml/config.xml erklärt diese Kennungsabweichung. Bisher fälschlich Vor-Sync-Wert gebunden. Minimaler Policyfix pinnt Nach-Sync-Wert, trennt FINGERPRINT_MISMATCH/NATIVE_MISSING ohne Akzeptanzänderung. App-/Workflow-/Manifest-/Signierquellen und CI-/Versuchs-/Hashgates unverändert.41Protokoll-/Java- und32Workflow-/SDK-Offlinefälle grün; neue unabhängige Nach-Sync-Fixture vorher rot.

Tatsächlicher Runner-ELFbestand/Proof/H2/HP/A bleibt unbekannt, kein erfolgreicher neuer Prepare/AAB/S/HS/Upload/Handybeleg. Geprüften Entwicklungsfix regulär übertragen und dessen neue CI lesen, dann neuer PR/regelgerechte Integration/eigene exakte main-CI nötig. Kein Workflowretry oder Guardlockern, keine neue Promptkette. App0c31179 mit Weckzeitfix/eigener CI43873584133 bleibt fest, bisheriges mainW2793dbaa/eigene CI43939327282 historisch getrennt. T-006/V-014 IN_ARBEIT, E-002–E-005/Geräte/Gesamt offen. Folgende Abschnitte historisch.

## T-006: PR11-Relaytest – Uhrzeitrennen im Cleanup-Datensatz korrigiert (16.11.2026)

[Nutzerscreenshot, Rot-/Grünbeleg und Grenzen](PR11_RELAY_ZEITANKER_T006.md): Fehlgeschlagener PR-Lauf43877868624/Job133335555439 zeigt pc_link_mailbox_check beim synthetischen Cleanup-Insert seq99. Zwei volatile Zeitabfragen konnten die erlaubten14Tage überschreiten. Deterministischer lokaler Rotbeleg mit fortschreitender synthetischer Uhr, dann gemeinsamer statement_timestamp-Anker ausschließlich im Test.17PGlite0.5.16-Prüfungen grün einschließlich echter Migration/RLS/Cleanup/exakterGrenze und Ablehnung von0Tagen/14Tagen+1ms. Produktmigration, Schutzregeln, Appquelle0c31179, Workflows/Version/Signierweg unverändert. Keine vollständigen Produktsuiten lokal wiederholt.

Korrektur wird innerhalb der bestehenden autonomen Freigabe regulär in PR11 übertragen; neue Push-/PR-CI separat nachkontrollieren. Altes PR-Rot bleibt historisch, kein Retry. Noch kein W-final oder dessen main-CI/Prepare/Sign/AAB/Upload/Handyupdate. T-006/V-014 IN_ARBEIT, E-002–E-005/Geräte/Gesamt offen. Folgende Abschnitte historisch.

## T-006: Weckzeit-Fix regulär in main und eigene main-CI erfolgreich (16.11.2026)

[Fixquelle und AAB-Quellbindung](CODE18_FINALE_QUELLBINDUNG_T006.md): PR10Merged, main **0c31179be780e0bb6359dee79c3502d4e6e8ba4d**, ElternR2/4ca5d08e, Baum vollständig gleich zum geprüften Fix. Eigene **ci.yml43873584133/exakt0c31179/push/main/Versuch1/Success11m 6s**, öffentliche Summary **381 passed (9.5m); 1377 passed; 0 failed; 0 skipped**. Kein Branch-/PR-Ersatz oder Docs-Sonderfall.

Bestehender AAB-Weg jetzt lokal fest an Appquelle0c31179, Quellkennung4f8a7b5a… und Quell-CI43873584133 gebunden; Workflowdefault/App-Checkout/Helper/Fingerprint gemeinsam angepasst. Alle Guards/Trigger/Null-Signier-/SDK-/Sign-/Verify-/Hash-/Versuchsgates unverändert, AST-/YAML-Abgleich;38Protokoll-/Java- und15Workflowfälle grün. Kein Appbuild/Signieren/Workflowstart. Dieser Entwicklungsstand ist noch nicht W-final; reguläre Policyintegration/eigene W-final-main-CI/neuer Prepare/Artefakt/Proof fehlen. Alte ReferenzU1/P5 nicht als Fixbundle ausgeben. B4-/API-/Playzugänge weiter tatsächliche Blocker, Code18 unverändert/Playbestand unbekannt/kein stillerCode19; T-006/V-014 IN_ARBEIT/E-002–E-005/Geräte/Gesamt offen. Autonome Arbeitsfreigabe gilt weiter, keine neue Promptkette. Folgende Abschnitte historisch.

## T-006: autonome Fortsetzung, Weckzeitkorrektur auf aktueller isolierter Basis (16.11.2026)

[Autonomer Weckzeit-/Releasestand](CODE18_AUTONOME_FORTSETZUNG_T006.md): Nutzer meldet Herkunftsreferenz „unbekannt“ und erlaubt die selbstständige Fortsetzung ohne wiederholte Einzelprompts. Alter gemeldeter uncommitteter Weckzeit-Diff hier nicht vorhanden; beschriebene Korrektur deshalb gezielt auf isoliertem mainR2 neu umgesetzt. Effektive Weckzeit/Tagespriorität sichtbar, bewusst ändern/entfernen, Standardänderung erhält Override; Smart-Wake-Vorschau aus aktueller Konfiguration.35gezielteVitest/6Chromiumfälle, Typecheck/Webbuild/Lint0Fehler/1bestehendeWarnung grün. Kein nativer Quellenwechsel, kein Gerätebeleg.

Git-Refs/Clone erreichbar; GitHub-API und Google-Play-API CONNECT403. Keine lokal gefundene passende Schlüsselsicherung oder nutzbare Google-Identität belegt, kein Ersatzkey/Reset. Geprüften Entwicklungsstand/CI vom späteren main-Fixquellcommit und neuer Policy-/Prepare-/Signier-/Uploadbindung trennen. M/P5 ohne Fix erfüllt Update nicht. Code18/rc4 unverändert, Playbestand unbekannt/kein stillerCode19. T-006/V-014 IN_ARBEIT/E-002–E-005/Geräte/Gesamt offen. Weitere Ausführung im erteilten Umfang selbstständig, vorhandene Server-/Quell-/CI-/Signiergates erhalten; folgende Abschnitte historisch.

## Code17: HTTP403 vor Commit, sichere Diagnose vorbereitet (15.11.2026)

Erster Bereitstellungslauf43742005929 ohne Commit gestoppt, eigenes Edit gelöscht. Screenshot bestätigt Testrechte bereits gesetzt; keine Rechteänderung. Neue Diagnose prüft Kontoidentität und API-Schritt in einem immer verworfenen Edit ohne Commitroute.162 Offlineprüfungen grün. [Befund und Grenzen](CODE17_INTERN_FREIGABE.md). Aktivierung weiter blockiert; frühere Vorbereitungen unten historisch.

## Code17: interne Bereitstellung nach Nutzerfreigabe vorbereitet (15.11.2026)

[Umfang, Bestandsbeleg und sichere Ausführung](CODE17_INTERN_FREIGABE.md). Bestehendes Code17-Bundle ohne neuen Upload intern aktivieren, Code16 im Zielrelease behalten; keine öffentliche Freigabe.154 lokale Offlineprüfungen grün, echte Aktivierung noch ausstehend. Frühere Entwurfsgrenze durch ausdrückliche Nutzerfreigabe nur für diesen internen Schritt erweitert.

## Manueller Play-Lesemodus vorbereitet (15.11.2026)

Nutzer möchte ohne PC den aktuellen Playbestand abfragen. Minimaler sicherer Dispatchmodus ergänzt: inspect als Standard, Upload nur ausdrücklich. 137 Offlineprüfungen grün; kein Livezugriff oder Release. [Grenzen und Nachweise](GOOGLE_PLAY_UPLOAD_WORKFLOW.md). Merge und erste reale Abfrage noch offen.

## T-001: begrenzter Readback-Abschluss (15.11.2026)

Direkter Wiederaufnahmeauftrag: ausschließlich fehlenden Reihenfolgevergleich rekonstruieren und Abschluss sichern. [Geprüfter Umfang und historische Grenzen](UPDATE_CODE17.md), [Quellenbindung](ANKER_CODE17_NACHWEIS.json). 77 Upload-/24 Auth-/35 Workflowmethoden aktuell grün; keine neue App-/Play-/Gerätefreigabe. Neuere T-006-Arbeit unverändert. Historische Pausierung unten bleibt als damaliger Stand erhalten.

## T-006: belegte SDK-Auflösungslücke minimal lokal geschlossen (15.11.2026)

[Lokale Prepare-sdkmanager-Korrektur und Offlinebelege](PREPARE_SDK_AUFLOESUNG_T006.md): Direkte neue Freigabe erlaubt nur Prepare-SDK-run-Block und notwendige Offlinefälle. Vor Fix konfiguriertes künstliches SDK ohne PATH-Eintrag rot/127, danach 17SDK+14Workflow+7Protokoll grün. Kein neuer Helper, keine neue Action/CI-Einbindung oder Installation. Konsistente kanonische SDK-Wurzeln, ausführbares Werkzeug, feste Argumente, Fehlerweitergabe; übrige Jobs/Gates/Trigger unverändert. Lokale Einrichtung/echte SDK-Prozesse/Builds/Übertragung/Workflowstart unterbleiben. Neuer lokaler J ist nicht W2 oder erfolgreicher Runnerstand. Nächster eigener Auftrag nur gesonderter Branch-Push samt automatischer CI, keine main-/prepare/sign-Freigabe. T-006/V-014/E-002–E-005 und weitere Abnahmen offen; folgende Abschnitte historisch.

## T-006: SDK-Abbruch durch Nutzerbeleg eingegrenzt (15.11.2026)

[P2-SDK-Detailfehler und begrenzter Folgeplan](P2_SDK_DETAILFEHLER_T006.md): SDK-Schritt P2/Versuch1 scheitert tatsächlich an `sdkmanager: command not found`, nicht allein am bislang sichtbaren Exit127. Befehl nicht gestartet; SDK-Fehlbestand versus Suchpfad weiterhin offen. Direkter Nutzerauftrag beschränkt diesen Abschluss auf Ursachenbeleg und Plan: keine Workflow-/SDK-/PATH-Änderung, Tests oder Neuläufe. Nur sieben Dokumentationsdateien lokal sichern/committen. Nächster separater Auftrag ausschließlich lokale Prepare-Werkzeugauflösung mit künstlichen Offlinefällen; keine ungebundene Installation oder Änderung anderer APK-/Signierpfade. M/W2-Gates und U1 bleiben erhalten; U2/S und T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Folgende Abschnitte historisch.

## T-006: neuer Prepare-Abbruch nach erfolgreichem Resolve belegt (15.11.2026)

[Neuer W2-prepare-Lauf und belegter SDK-Abbruch](CODE18_PREPARE_W2_NACHKONTROLLE_T006.md): P2 43679893044/W2/main/workflow_dispatch/Versuch1Failure. Resolve grün, prepare im SDK-Bereitstellungsschritt mit Exit127 rot; konkrete Detailursache hinter Log-Anmeldung/APIForbidden. Nur Ursachenbeleg soweit vorhanden und Zugriffslücke, kein Fix/Retry oder neuer SDK-/Workflow-/Produkt-/Versionseingriff. Sign/verifySkipped, keine Artefakte/U2/S. M/W2-CI-Gates vorab bestätigt, U1/Code17/alte Sicherungen erhalten. D3 lokal sichern, T-006/V-014/E-002–E-005 und weitere Freigaben offen; nächster eigener Auftrag genau vorhandenen SDK-Detailfehler lesend einholen.

## T-006: regulärer PR4-Merge samt eigenem W2-main-Gate belegt (15.11.2026)

[PR4-Merge und eigene W2-main-CI](PR4_MAIN_CI_NACHKONTROLLE.md): Nach autorisiertem Besitzer-UI-Rückweg PR4Merged/mainW2=87c83fed, zwei ElternW/K und EntwicklungsheadK erhalten. CI43676620317/exaktW2/push/main/Versuch1Success,1372Vitest ohne Fehler/Skips und379Browser laut Summary. Eigener M-Quell-Gate separat bestätigt; keine Docs-Ausnahme oder synthetische Runtime-SHA. W2-Helper717Zeilen entsprechen K/R. Nur Abschlussdokumentation lokal sichern, keine Tests/Builds/Dispatch/Signier-/Playaktion und kein Nachpush. T-006/V-014/E-002–E-005 und weitere Freigaben offen; nächster eigener Auftrag separat einmal prepare M/W2.

## T-006: neue PR4-main-Vorlage mit getrennten Gates (15.11.2026)

[Konkreter PR4-main-Integrationsplan](PR4_MAIN_INTEGRATION_PLAN.md): K/W-Refs und PR4Open frisch bestätigt, beide bestehenden CI/Versuch1 grün erhalten. Vollständiger Quellenvergleich abgeglichen, neue Vorlage mit regulärem Merge-Commit-Weg, Abbruchbedingungen, späterem tatsächlichem W2 und eigenem main-Push-CI-Gate. Unbekannte Schutz-/Konflikt-/Runtimefelder nicht umgedeutet, keine Docs-Ausnahme. Main-CI und mögliche vorhandene main-Webwirkung müssen im nächsten eigenen Integrationsauftrag ausdrücklich enthalten sein. Heute nur neue Dokumentation lokal sichern, kein Merge/Test/Build/Workflowstart. T-006/V-014 und E-002–E-005/Freigaben offen.

## T-006: autorisierter regulärer PR4 mit eigener CI belegt (15.11.2026)

[Regulärer Schemafix-PR4 und neue PR-CI](SCHEMAFIX_PR4_T006.md): Nach APIForbidden normaler Besitzer-UI-Rückweg, PR4 Open/K→mainW öffentlich bestätigt; kein Doppel-PR oder Merge. Vollständiger Vergleich 7 Commits/16 Dateien mit lokalem Übergabediff inhaltlich gleich. Neue PR-CI43666843700/Versuch1 Success, 1372 Vitest ohne Fehler/Skips und379Browser laut Summary. Workflowdateiquelle K, tatsächliche API-/Checkout-SHA unbekannt; synthetischer Mergeref getrennt. Q nur neue lokale Dokumentation/Sicherung, kein Nachpush/Test-/Build-/Workflowneustart. T-006/V-014/E-002–E-005 und weitere Freigaben offen; nächster eigener Auftrag nur lesender PR4-main-Integrationsplan.

## T-006: Schemafix auf Entwicklungsbranch mit grüner CI belegt (15.11.2026)

[Schemafix-Push und neue CI-Nachkontrolle](CODE18_SCHEMAFIX_BRANCH_PUSH_T006.md): K nach erfüllter aktueller Ref-/Quell-/Hook-/Triggerprüfung einmalig auf Entwicklung gepusht; main=W erhalten. 16 Dateien nur Dokumentation/Helper-/Offline-Regressionen, sechs Workflows unverändert. Neue CI43664473155 für K/push/Entwicklung/Versuch1 erfolgreich, 1372 Vitest ohne Fehler/Skips und 379 Browserfälle laut öffentlicher Summary. Keine lokale Test-/Buildwiederholung, manuellen AAB-/Signier-/Playaktionen oder PR-Erstellung. N ausschließlich lokal sichern, nicht nachpushen. T-006/V-014/E-002–E-005 und weitere Freigaben offen; nächster eigener Auftrag regulären neuen PR ohne Merge erstellen.

## T-006: kleinste Prepare-Schemakorrektur lokal geprüft (15.11.2026)

[Lokale Eingabeschema-Korrektur und Offlinebelege](CODE18_INPUTSCHEMA_KORREKTUR_T006.md): Drei Helperzeilen ergänzen ausschließlich ausgelassene optionale leere Signierfelder bei prepare; globales exact(), sign und sämtliche anderen Funktionen/Konstanten unverändert. Rotbeleg vor Fix mit 32 Fehlern; nach Fix 35 Protokoll- und fünf gezielte Workflowtests grün. Keine neue Engine, Workflow-/Produkt-/Versionsänderung, echte Signierung oder Übertragung. P-Runtimeform weiterhin unbekannt. Lokaler K-Abschluss gesichert; T-006/V-014 und E-002–E-005/Freigaben offen. Nächster eigener Auftrag nur begrenzter Entwicklungsbranch-Push mit frischer Quellen-/Triggerprüfung und CI-Nachkontrolle; manuelles prepare/sign bleibt ungestartet.

## T-006: INVALID_SCHEMA statisch zugeordnet, kein Fix (15.11.2026)

[Resolve-Schema-Befund und begrenzter Folgeplan](CODE18_RESOLVE_SCHEMA_BEFUND_T006.md): Nutzerscreenshot mit `INVALID_SCHEMA` zu P43637658561/Versuch 1; Abbruch im unveränderten W-Helper, `invocation()`/Zeile 111, vor GitHub-/CI-Abfragen. Eingabeobjekt oder Schlüsselmenge weicht vom erwarteten Schema ab; die tatsächliche Form bleibt unbekannt. Der Parser verlangt auch bei prepare alle optionalen Signierfelder; bestehende positive Fixtures decken deren Auslassung nicht ab. Heute nur Ursachenbeleg und Folgeplan, keine Korrektur oder Testausführung. Nächster eigener Auftrag: lokale Vertragsprüfung und gezielte Offlinefälle, danach nur den kleinsten belegten Fix. Pflichtfelder, sign-Bindungen, Allowlist und M-/W-/CI-/Artefakt-Gates strikt erhalten. I ausschließlich lokal committen und sichern. T-006/V-014 sowie E-002–E-005 und weitere Freigaben bleiben offen.

## T-006: einmaliger prepare-Aufruf fehlgeschlagen, kein Fix (14.11.2026)

[Erster prepare-Lauf und Abbruchbeleg](CODE18_PREPARE_NACHKONTROLLE_T006.md): P43637658561 / workflow_dispatch / main / WorkflowW741fb7b / Versuch1 **Failure nach9s**. Resolvefailed im Schritt „Exakte getrennte main-CI für M und W prüfen“,prepare/sign/verifyskipped;keine Artefakte/U2/H2/HP/A/S. VorabQuellen/Workflow/M-/W-CI geprüft; wegenAPIForbidden erlaubterBesitzer-UI-Rückweg,keineAuthreparatur/Doppelstart. TatsächlicherDetailfehler hinterLog-Anmeldung,keineUrsacheerfunden. NurStatusdokumentation,Hlokal sichern;keineProdukt-/Workflow-/Versionsänderung/Tests/Builds/Signieren/Playaktion. T-006/V-014/E-002–E-005/Freigabenoffen. Genau nächsterAuftrag vorhandenenResolvefehler lesend einholen,keinFix/Neustart.

## T-006: regulärer PR3-Merge mit eigener main-CI belegt (14.11.2026)

[PR3-Merge und neue exakte main-CI](PR3_MAIN_CI_NACHKONTROLLE.md): PR3Merged, tatsächlichesW `741fb7b09f0a442d779aaed192bd223724d3523f` mit ElternM/L und EntwicklungsheadL erhalten. Neue ci.yml43622275785 / exaktW / push / main / Versuch1 **erfolgreich**. Öffentliche Summary: 1372 Vitest bestanden / 0 Fehler / 0 Skips; 379 Playwright bestanden (9.4m). M bleibt Appquelle mit eigenem frischem gelesenem M-main-CI-Beleg. W extern gebunden,nicht lokal gefetcht; G nur Dokumentationsabschluss,nicht nachpushen. Bestehende automatische main-CI/gegebenenfalls main-Webwirkung autorisiert,keine aktiveCloudänderung/manuellenAAB-/Signier-/Playaktion. Keine Tests/Builds lokal. Main-Integration im belegtenUmfang erledigt,T-006/V-014/E-002–E-005 und weitere Freigaben offen. Genau nächster eigener Auftrag einmaligen secretfreien prepare-Prüflauf aus M mit Workflow W starten und U2-Nachweise nachkontrollieren.

## T-006: konkrete PR3-main-Vorlage ausschließlich lesend erstellt (14.11.2026)

[Neue PR3-main-Integrationsvorlage](PR3_MAIN_INTEGRATION_PLAN.md): aktuelle L/M-Refs,PR3Open,zwei vorhandene grüneCI/Versuch1 und vollständigerDiff bestätigt. Normaler späterer Merge-Commit,frische Quellen-/Server-/Triggerprüfung,Abbruchbedingungen und eigene main-W-CI konkret. Kein Admin/Force/Queue/Docs-Ausnahme; öffentliche Schutz-/Review-/Runtime-SHA-Lücken nicht umgedeutet. main-Webautomatik getrennt in künftige Integrationsfreigabe aufnehmen; prepare/sign/Upload/Geräte separat. Nur Plan-/Statusdokumentation lokal,kein Test-/Build-/Workflow-/Auth-/Cloud-/Playeingriff. T-006/V-014/E-002–E-005/Gesamtfreigaben offen; nächster eigener Auftrag regulärePR3-Integration mit main-CI-Nachkontrolle erst nach separater Beauftragung.

## T-006: PR3 regulär erstellt, keine main-Integration (14.11.2026)

[PR3 und CI-Nachkontrolle](AAB_ENTWURF_PR3_T006.md): frischeRefs L/M und17Dateien/3Commits geprüft; API-Forbidden führte zum erlaubten Besitzer-UI-Handgriff, kein zusätzlicher PR/Push. PR3 Open/L→mainM, ci.yml43616437865 pull_request opened#3 / Versuch1 **erfolgreich**. CI-Workflow ausL/PR-Checks-L/synthetischerMergeref getrennt; Runtime-SHA und klassischeSchutz-/Konfliktanforderungen öffentlich unbekannt. Keine Tests/Builds lokal oder Produkt-/Workflowänderung; prepare/sign nicht gestartet. E nur lokal sichern. T-006/V-014/E-002–E-005/Gesamtfreigaben offen; nächster eigener Auftrag PR3-main-Integration ausschließlich lesend konkret vorbereiten.

## T-006: AAB-Entwurf einmalig übertragen und CI nachkontrolliert (14.11.2026)

[Push-/CI-Nachkontrolle](AAB_ENTWURF_BRANCH_PUSH_T006.md): Entwicklung L3f5345dd / main M10cc894a, ein normaler Push; ci.yml43614039702 / push / Entwicklung / exakt L / Versuch1 **erfolgreich**. Nur bestehende automatische CI freigegeben; keine AAB-Dispatch-/Signier-/Upload-/main-/Cloudaktion. Keine lokalen Tests/Builds oder Produktänderungen. D lokal sichern, nicht nachpushen. API403/Joblog-Anmeldung als Beleggrenzen, keine neuen Metadatenfragen. L/D/W/U1/U2/S getrennt; T-006/V-014/E-002–E-005 und Gesamtfreigaben offen. Genau nächster eigener Auftrag: neuen regulären PR für den AAB-Workflowentwurf vorbereiten und erstellen, ohne Merge.

## T-006: lokale AAB-Automation Stufe A umgesetzt (14.11.2026)

[Entwurf und Grenzen](CODE18_AAB_WORKFLOW_ENTWURF.md): neuer manueller prepare/sign-Workflow,notwendige strikte Prüfhelfer/JavaVerifier/unsignedGradleguard/hashgebundenebestehendeTools,gezielte CI-Einbindung. M/W und U1/U2/S getrennt,keine automatischeSignierung,kein unsignedErfolgsfallback,Schlüssel nur später isoliert,Verify ohneSecrets.43Offlinefälle grün;Actionlint fehlt,kein echterGitHub-/B4-Signierbeleg. Kein Appbuild/externesAPI/Workflowstart/Signieren/Push oder Produkt-/Version-/Berechtigungsänderung. Nur lokal committen/sichern,LnichtW;altePfad-/Code17-Gates erhalten. T-006/V-014/E-002–E-005 und Gesamtfreigaben offen. Nächster eigener Auftrag begrenzter Entwicklungsbranch-PushL/CI-Nachkontrolle mit separaterFreigabe,kein main-/AAB-Dispatch.

## T-006: Code18-AAB-Signierplanung lokal abgeschlossen (14.11.2026)

[Neuer konkreter Plan](CODE18_AAB_SIGNIERWEG_PLAN.md): bestehende APK-/Code17-Pfade nur gelesen;lokales unsignedU1 perHash/Beleg gebunden. Manueller neuer prepare/sign-Weg mit getrennten M-/W-/CI-/U2-/S-Bindungen,exakter späterer H2/HP/Run-/Artefaktfreigabe,isoliertem B4-Keygebrauch und secretfreier JAR-/Nutzlastprüfung spezifiziert. Kein Code/Workflow/Manifest geändert,keine externe Abfrage/Tests/Build/Signierung;alteArtefakte/Guards erhalten. Nur Dokumentation lokal committen/sichern. StufeA lokale Entwurfsimplementierung/Offlineprüfungen ist genau nächster eigener Auftrag,keine Ausführungs-/Uploadfreigabe. T-006/V-014/E-002–E-005/Gesamtfreigaben offen.

## T-006: lokaler unsignierter M-Paketnachweis abgeschlossen (14.11.2026)

[M-AAB-Prüfbericht](MAIN_CODE18_AAB_PRUEFBUILD_T006.md): genau isolierter Clone/Entwicklungsbranch von M10cc894,unveränderte18/rc.4-Quellen,vorheriger717-Arbeitsbaum/altes4f/Sicherungen erhalten. Frischer Web-/Capacitorstand e9c124…,beobachtender Nullsignierguard/577Taskgraph/PackageBundleTask,finaler Paketbau51s grün. Cachelücken bestehender Bibliotheksversionen über Maven ergänzt,keine Tool-/Paket-/Wrapperupdates;final nicht offline. Neues unsignedAAB54.264.632Bytes/SHA25674e65b1a1999f7a1b9b19244d9aa5fcf058d025904009d8ca0c08448de050d50,Bundletool/ZIP/JAR/71Web-/75Asset-/Manifest/SDK/ELF geprüft. Keine neue Produktfunktion/Signierung/Installation/Upload-/Workflow-/Cloud-/Remote-Schreibaktion. Nur Dokumentation lokal committen/sichern,BuildquelleM von Abschlusshead trennen. T-006/V-014/E-002–E-005 und Gesamtfreigaben offen;genau nächster Auftrag lesender konkreter Signierwegplan für Code18-AAB,keine Secret-/Schlüsselsuche oder bekannte Metadatenfragen.

## T-006: minimale NFC-Navigationskorrektur lokal abgeschlossen (14.11.2026)

Basis1b1bce8 sauber, [NFC-CI-Korrektur mit Rot-/Grünnachweis](NFC_CI_KORREKTUR_T006.md). Gesteuerte echte Link-/Historyreihenfolge reproduziert Produktlücke vor React-Unmount: neuerFallrot auf altem Produktcode, ursprünglicherFall lokalgrün. Vorhandene NFC-live-/Epochprüfung mit BrowserRouterpfad/-entry-key ergänzt, ein Regressionstest; keine Native-/Store-/Schema-/Paket-/Versions-/Workflowänderung.18Browser/31TS grün, Lint/Typecheck/Webbuild grün, keine Vollsuite/274historischeJUnit wiederholt. Altes AAB014870f3 enthält den Fix nicht; neue e9c1…Webkennung nur lokaler Webstand. Kein Push/Remoteabruf/Workflow-/Signier-/Cloud-/Play-/Geräteeingriff. Sicherung `/workspace/anker-t006-nfc-fix-20261114/`, nur Cloud-lokal. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Nächster eigener Auftrag begrenzter korrigierter Entwicklungsbranch-Push/automatischeCI-Nachkontrolle erst nach neuer Beauftragung; danach stoppen.

## T-006: einmaliger erlaubter Entwicklungsbranch-Push ausgeführt (14.11.2026)

Basis H1847c8a sauber, aktuelle Sollrefs und lokale Quell-/Workflow-/Hookgrenzen geprüft. [Push und neue CI-Nachkontrolle](GITHUB_BRANCH_PUSH_CODE18.md): genau ein Fast-forward-Push6dfa632→H, Refantwort Entwicklung/PR2-head H/main e48d289 unverändert. API-CONNECT403 erhalten, vorhandene GitHub-HTML-Seiten liefern PR2 Open und neue Push-/PR-Läufe43549032956/43549036157; Endstatus und SHA-/Versuchgrenzen im Bericht. Keine Docs-Ausnahme/main-Gateumgehung oder neue Artefaktquelle: unsigned AAB weiterhin014870f3, nicht mit übertragen. Keine erneute Metadatenfrage/Secret-/Auth-/Cloudänderung, lokale Tests/Builds/Fixes/Neustarts/Signier-/Playaktion. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Abschlussdokumentation lokal committen/sichern `/workspace/anker-t006-branch-push-20261114/`, ausdrücklich kein zweiter Push; danach stoppen.

Neuer CI-Endbefund: Push43549032956 Failure(1372Vitestgrün,377Browsergrün/1NFCrot),PR43549036157 Success(1372Vitest/378Browsergrün). Neuer konkreter Integrationsblocker verspätete NFC-Öffnungsbestätigung navigiert im Pushtest unerwartet von`/mehr`nach`/vorbereitung`. Ursache nicht geprüft, keine Korrektur/Rerun ausgeführt. Genau nächster eigener Auftrag gezielte lokale Diagnose/minimale belegte NFC-Korrektur samt Regression, kein Push oder neue Funktion.

## T-006: lokale GitHub-Übergabe konkret geplant (14.11.2026)

Basis08813c6 sauber/verfügbar; [Konkrete GitHub-Übergabevorlage](GITHUB_UEBERGABE_CODE18_PLAN.md). Lokal geprüfter Unterschied zur historischen Remote-Entwicklungsbasis6dfa632:31Commits/120Dateien zu Beginn, dazu jetzige Dokumentation. Fünf Workflows/Dependencygraph/SDK-/Capacitorvorgaben/alte Code17-Freigaben unverändert, keine aktuelle externe Abfrage. Übergabehead H separat von AAB-Quelle014870f3 und späterer CI-/main-SHA binden; Ein-Ref-Pushvorlage und danach PR-/CI-Nachweise konkret, automatische CI/gegebenenfalls unveränderte Previewautomatik in künftige Pushfreigabe aufnehmen. Kein zusätzlicher API-Gate aus bekanntem CONNECT403; frische Zielrefs und explizite begrenzte Freigabe bleiben nötig. main-/Signier-/AAB-/Upload-/Geräteentscheidungen getrennt offen, keine Docs-Ausnahme. Jetzt nur Dokumentation und lokale Sicherung `/workspace/anker-t006-github-uebergabe-20261114/`, keine Tests/Builds/Remote-/Cloud-/Playaktion. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Danach stoppen; nächster begrenzter Pushauftrag nur als separate ausdrückliche Beauftragung.

## T-006: fehlende CI-Angaben aus Nutzerbeleg zugeordnet (14.11.2026)

Basis2086918 sauber/verfügbar. [Ergänzte CI-Zuordnung](GITHUB_VORAUSSETZUNGEN_CODE18.md): SHA6dfa632 vollständig vom Nutzer, Screenshot zeigt roten Push-Check und fünf grüne Checks einschließlich PR-Check. Text-Ergebnis leer, Versuch unbekannt; Commit-Checkübersicht kein eigener API-/Runversuchsbeleg. Ausreichende Nutzerzuordnung abgeschlossen, keine erneute Nachfrage nach SHA/Ergebnis/Secrets. Lokaler Code18-Quellstand014870f3 und Dokumentationshead bleiben von alter CI-SHA getrennt; main-Push-CI-Gate unverändert. Keine Tests/Builds/externe Abfragen/Produkt-/Remote-/Signier-/Cloud-/Playänderung. Sicherung `/workspace/anker-t006-ci-zuordnung-20261114/`, nur Cloud-lokal. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Nächster eigener Auftrag ausschließlich konkrete lokale GitHub-Übergabeplanung anhand bestehender Quellen/Diffs/Workflows; keine Übertragung oder Freigabeausführung. Danach stoppen.

## T-006: vorhandene GitHub-Nutzerangaben zugeordnet (14.11.2026)

Basis def0c5f sauber/verfügbar. [Zuordnung des Nutzerberichts](GITHUB_VORAUSSETZUNGEN_CODE18.md): PR2 Open/Entwicklung→main und Lauf43331316553 push/Entwicklung laut Nutzer; SHA/Ergebnis unbekannt, Secret-Vorhandenseinsauswahl unverändert und alle Scopes nicht einsehbar. Kein aktueller unabhängiger CI-/Secret-/Schlüsselbeleg. Historischen Screenshot und PR-head nicht zum aktuellen CI-Beweis ergänzen; main-Push-CI-Gate erhalten. Keine externe Abfrage, Konfigurations-/Produktänderung, Test-/Build-/Signier-/Play-/Remoteaktion. Nur Dokumentation/Cloud-lokale Sicherung `/workspace/anker-t006-github-nutzerbelege-20261114/`. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Nächster eigener Auftrag nur fehlende CI-headSHA/Versuch/Ergebnis des genannten vorhandenen Laufs beim Nutzer zuordnen; keine erneute Secret-/bekannte PRfrage. Danach stoppen.

## T-006: lesende GitHub-Prüfung, API-Teil blockiert (14.11.2026)

Basis a29ba67 sauber, Versionquelle014870f3 unverändert. [GitHub-Bestandsaufnahme](GITHUB_VORAUSSETZUNGEN_CODE18.md): Remote-main e48d289 und dev/PR2-head6dfa632 frisch bestätigt, neue lokale Quellen nicht in diesen Branchhistorien. Fünf Workflowblobs an beiden Remote-SHAs gleich lokal. PR-/CI-/Secret-Metadaten durch API-CONNECT403 blockiert; Namen/Scopes unbekannt, keine fehlenden Secrets oder ausreichenden Rechte ableiten. Bestehende exakte main-Push-CI-Gates ohne Docs-Ausnahme erhalten. APK-Updateworkflow ist kein signierter AAB-Weg; alte Code17-Freigaben unverändert. Nur Dokumentation, keine Tests/Builds/Signier-/Remote-/Cloud-/Playaktionen. T-006/V-014/E-002–E-005/Gesamtfreigaben offen; Sicherung `/workspace/anker-t006-github-voraussetzungen-20261114/`. Genau nächster eigener Auftrag: vorhandene nichtgeheime GitHub-Oberflächenmetadaten vom Nutzer einholen/zuordnen, keine Werte oder Konfigurationsänderung; danach stoppen.

## T-006: gesondert freigegebene lokale Umsetzung18/rc.4 mit unsigniertem Neubau (14.11.2026)

Basis0c78c9e sauber/verfügbar. Aktueller Auftrag erlaubt ausschließlich drei Versionsdateien, lokale Quellbindung und frischen Web-/Capacitor-/UNSIGNIERTEN AAB-Bau, keine historische automatische Playaktion. Versionsquelle `014870f3ee52c0233118d2852ef0719aa9bc602b` zuerst sauber committet, Dependencygraph/Signierlogik/SDK/Rechte/Produkt-/Test-/Workflowquellen unverändert. [Neue Paket-/Versions-/Quellbelege](CODE18_AAB_INTEGRATION_T006.md):7608…Quellkennung, Manifest18/rc.4, AABd0d5cfed…unsigned/Bundletool/CRC/Assets. Keine alte17-Kennung umetikettiert, alte Artefakte/Guards/Manifeste/Logs erhalten und Rohoutput vor Wiederverwendung archiviert. Keine Tools/Pakete neu oder unveränderte Suite wiederholt.

Lokale Umsetzung und unsignierter Prüfbuild erledigt, kein Signieren/Installieren/Push/Merge/Tag/externe Abfrage/Workflow-/Cloud-/Playeingriff. T-006/V-014 und E-002–E-005/Gesamt-/Signier-/Upload-/Remote-/Gerätefreigaben offen. Metadaten/Artefakt/Logs/SHA256 und Vorher-/Versionsquell-/Nachher-Bundles/Restore sichern, Dokumentation lokal committen. Genau nächster separater Auftrag nur lesende GitHub-Refs/PR-/CI-/Workflowmetadaten und benötigte Signing-Secretnamen/Scope prüfen; niemals Werte/private Dateien oder Signierprobe, fehlenden Zugriff ohne Konfigurationsänderung benennen. Heute nicht ausführen; danach stoppen.

## T-006: Versionsentscheidung nur vorbereitet, keine Umsetzung (14.11.2026)

Basis `b8306d6` sauber/verfügbar. Höchster Gesamtcode17 laut Nutzer nach vollständiger Listenfrage; kein eigener Readback. [Vorschlag18/1.5.0-rc.4 und Quellbindung](PLAY_PRUEFSTAND_VERSION_PLAN.md) konkret dokumentiert, nicht reserviert/frei garantiert. Aktuelle Nutzergrenzen verbieten jede Projekt-/Versions-/Freigabedateiänderung und Build-/Signier-/Remote-/Uploadaktion; alle Versionsdateien und historischen Code17-Manifeste bleiben bytegleich17/rc.3. Kleinster neuer Auftrag wäre ausschließlich drei Versionsdateien lokal umsetzen, neuen Versionsquellcommit binden, notwendige frische Web-/Capacitor-/UNSIGNIERTE AAB-Prüfung; keine Produktfunktion/Abhängigkeits-/Signierkonfigurationsänderung. Neue Appkennung/Artefakthashes erst dann, alte Code17-Belege erhalten. Nur Planung lokal committen/sichern, keine Tests wiederholen. T-006/V-014/E-002–E-005/Gesamt-/Versions-/Signier-/Upload-/Gerätefreigaben offen. Danach stoppen; nächster Umsetzungsauftrag bedarf eigener ausdrücklicher Beauftragung.

## T-006: freigegebener lokaler UNSIGNIERTER AAB-Paketauftrag belegt (14.11.2026)

Basis `f657d2e` sauber/verfügbar. Nutzerfreigabe beschränkt auf unsignierten lokalen AAB-Bau und gegebenenfalls nötige generierte Synchronisation; historische Uploadaufträge gelten hierfür nicht. [Prüfweg/Metadaten/Ergebnisse](AAB_INTEGRATION_T006.md): vorhandener PackageBundleTask/Bundletool1.18.1/Toolchain verwendet, Signaturfreiheit vor und während Bau belegt, kein Signiertask oder APK-Erzeugung, keine Schlüssel-/Signierkonfigurationsänderung. Bundleformat/Manifest/Paket/Code17/1.5.0-rc.3/SDK/Assets/672unsignedJAR-Einträge/CRC belegt, keine neue Toolinstallation. Quellen und153generierte Bestandsdateien unverändert; kein Webbuild/Capsync nötig, erfolgreiche Tests erhalten.

Nur unsignierte AAB-Paketintegration abgeschlossen, kein neuer Versions-/Signier-/Upload-/Installations-/Remote-/Gerätebeleg. Alte Code17-Manifeste und Produkt-/Paket-/Workflowquellen erhalten; kein Push/Merge/Tag/Signieren/Installieren/Cloud-/Playeingriff. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Artefakt/Metadaten/Logs/SHA256 und lokale Bundles/Restore sichern, zulässige Dokumentation committen und stoppen. Genau nächster eigener Auftrag Versionsentscheidung anhand höchstem bereits belegtem Artefakt-/Trackcode als Nutzerangabe vorbereiten, keine Version/Quelle/Freigabe ändern oder neue Nummer erraten.

## T-006: Herkunft Google Play laut Nutzer, nächster Paketnachweis getrennt (14.11.2026)

Basis `d32c0a3` sauber/verfügbar. Ausschließliche Herkunftsfrage mit „google play“ beantwortet; [Nutzerbericht und Prüfwegentscheidung](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md) dokumentiert. Keine erneute Besitzer-/Console-Entwurfs-/Zertifikatsfrage, kein ausgelesener Gerätebeleg. Play-Vorbereitung statt unbelegtem B4-Direktupdate einer8A-Installation; keine Deinstallation/Datenlöschung/Schlüssel-/Versionsumgehung. Nur Dokumentation lokal committen/sichern, kein Build/Signieren/Installieren/Workflow-/Cloud-/Playeingriff oder Testwiederholung. Danach genau ein neuer ausdrücklich begrenzter Auftrag: UNSIGNIERTEN lokalen AAB-Integrationsbuild mit unveränderten Versionen und nachgewiesener Signaturfreiheit erstellen/prüfen; aktuell keine Ausführungsfreigabe aus Herkunftsantwort. Keine neue Versions-/Signier-/Uploadfreigabe, alte Code17-Manifeste/Quellen/Workflows erhalten. T-006/V-014/E-002–E-005/Gesamtfreigaben offen.

## T-006: Play-App-Signierung und Uploadsignierung auseinandergehalten (14.11.2026)

Basis `f08d620` sauber/verfügbar. [Öffentliche Nutzerfingerabdrücke und vier B4-Nachweise](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md) verglichen: App-Signierer8A, UploadsigniererB4. Kein privater Schlüssel-/Geräte-/Consolezugriff. Lokale B4-Direkt-APK ersetzt ohne belegte Rotation keine8A-signierte Installation; keine pauschale Installations-/Datenerhaltzusage aus gleicher Paketkennung/höherer Version. Historische Direktinstallationsanleitungen mit aktuellem Rollenhinweis versehen, historische Code17-JSON-Manifeste/Produkt-/Versions-/Workflowquellen unverändert. Kein Toolfix, Build/Signieren/Installieren/Upload/Cloud-/Workfloweingriff oder Testwiederholung. Nur Dokumentation lokal committen/sichern. T-006/V-014/E-002–E-005/Gesamtfreigaben offen. Danach genau ein neuer Auftrag: Herkunft der tatsächlich genutzten Galaxy-App anhand Nutzerangaben zuordnen, keine erneuten Besitzer-/Console-Entwurfs-/Zertifikatsfragen und keine Geräteaktion.

## T-006: interne Play-Metadaten zugeordnet, Signierrollen offen (14.11.2026)

Basis `37bc7b9` sauber/verfügbar. Nutzerbericht zu Paket `.mobile`/Code17/Entwurf dokumentiert; Versionsnamensangabe `Anker 1.5.0-rc.3 · Code17` wörtlich erhalten, mögliche Release-Namensrolle offen. [Entscheidung und nächste begrenzte Klärung](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md). Kein neuer Quell-/Aktivierungs-/Gerätebeleg und keine Schlüssel-/Signier-/Versions-/Uploadfreigabe. Aktuelle Nutzergrenzen gelten unverändert; kein Build, externe Abfrage, Workflow-/Cloud-/Playeingriff oder Testwiederholung. Nur Dokumentation lokal committen/sichern, T-006/V-014/E-002–E-005/Gesamtfreigaben offen halten. Danach genau ein neuer Auftrag: öffentliche App-Signier-/Uploadzertifikatsfingerabdrücke rollengetrennt anhand Nutzerangaben zuordnen, falls bereitstellbar; keine bereits beantworteten Besitzer-/Paket-/Code-/Entwurfsfragen wiederholen.

## T-006: Entscheidungsangaben als Nutzerbericht eingeordnet (14.11.2026)

Basis `563e3da` sauber/verfügbar. Nutzer bezeichnet sich als Besitzer und berichtet internen Play-Test; GitHub-Schlüssel nur vermutet. [Beleggrenzen und Entscheidung](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md). Die Antwort erweitert keine Freigabe: private Schlüssel weder suchen/lesen/kopieren noch als zugänglich behaupten, keine Console-/GitHubabfrage, kein Build/Signieren/Installieren/Versions-/Cloud-/Workflow-/Playeingriff. Interner Testcode und installierter Stand unbekannt. Nur Dokumentation lokal committen/sichern; T-006/V-014 und E-002–E-005/Gesamt-/Releasefreigabe offen halten. Danach genau ein neuer Auftrag: nichtgeheime Paket-/Versions-/vorhandene öffentliche Zertifikatsangaben des internen Testbuilds beim Nutzer einholen und zuordnen; keine wiederholte Besitzerfrage oder neue Produktarbeit.

## T-006: ausschließlich lesende Signier-/Gerätebuild-Vorbereitung abgeschlossen (13.11.2026)

Basis `b816e1a` sauber/verfügbar. Aktueller Auftrag überstimmt historische Upload-/Schlüsselaufträge: kein Schlüsselzugriff, Build, Signieren, Konfigurieren, Installieren, Workflowstart oder externer Eingriff. [Öffentliche Identitäts-/Pfad-/Versionsbelege](SIGNIER_GERAETEBUILD_VORAUSSETZUNGEN.md) geprüft; B4-Nachweise konsistent, unsigned APK hashgleich. Alter Java-/Node-Helfer fixiert historischen Debugalias/-passwort, daher keine ungeprüfte Verwendung für `anker-mobile-release`. Kein Toolfix, Produktcode oder neue Signierengine.

Kleinste noch fehlende Grundlage sind öffentliche Zielinstallationsangaben und die Nutzerbestätigung eines erreichbaren bestehenden Signierbesitzers. Erst danach kann eine separate lokale Signierfreigabe für exakt das geprüfte APK sinnvoll sein; keine automatische neue Version, kein Ersatzschlüssel oder Cloudtransfer. Alte Code17-Manifeste erhalten, Remote-CI-/Workflowgrenzen nicht umgehen. T-006/V-014 IN_ARBEIT; E-002–E-005/Gesamt-/Releasefreigabe offen. Dokumentation lokal committen und Bundle/Restore/SHA256 sichern; danach stoppen. Genau nächster Einzelauftrag: fehlende nichtgeheime Nutzerangaben einholen und zuordnen, ohne Schlüsseldateien oder Geräteaktion.

## T-006: begrenzt freigegebener unsignierter Prüfbuild abgeschlossen (13.11.2026)

Aktuelle Nutzerfreigabe erlaubt ausschließlich lokalen UNSIGNIERTEN Paketbau und erforderliche generierte Websynchronisation; historische stehende Uploadaufträge gelten hierfür nicht. Saubere Basis18f6bb2/entwicklung/anker-neu verifiziert. Vorhandene JDK21/SDK36/Build-Tools35/Wrapper8.14.3 wiederverwendet, keine Version-/Paket-/Plugin-/Berechtigungsänderung. Keine Produktfunktion oder getrackte generierte Änderung.

Vor/nach Sync Dryrun und externer nur beobachtender Guard sichern null-Signierkonfiguration sowie verbotene Signier-/Debugpaket-/Installationstasks. Keine privaten Schlüssel gesucht/gelesen, keine Signatur konfiguriert oder erzeugt. Offlinefehler an zwei fehlenden Bestandsartefakten erhalten; gleicher Folgelauf mit notwendigem Nachladen festgelegter Abhängigkeiten erfolgreich,273Tasks wiederverwendet. Aktuelle Webassets vollständig bytegleich im APK, Quellkennung `552f037d8560dcc3fe59b6ae441a0d77484e0ca40b479379a9cbe9be28b043a0`. Version/Paket/SDK/Manifest/Signaturfreiheit/ZIP16KB/ELF64 geprüft; keine Installierbarkeits-/Gerätebehauptung.

[Ergebnisse und Artefaktmetadaten](INTEGRATION_T006.md), [Testnachweise](ANKER_TESTNACHWEISE.md). Vorher-/Nachher-Snapshots, APK/Metadaten/Logs/Bundles/Restore/SHA256 lokal sichern und nur Dokumentation committen.274historische quellenidentische JUnit und1372TS-/378Browser-/284Pythonfälle erhalten, keine mechanischen Vollaufwiederholungen. T-006/V-014 bleiben IN_ARBEIT: E-002–E-005, signierter Geräteprüfbuild, Remote-CI und Gesamt-/Releasefreigabe offen. Alte Code17-Freigabemanifeste unverändert; keine Push-/Merge-/Tag-/Signier-/Installations-/Workflow-/Cloud-/Playaktion.

Danach stoppen. Genau nächster eigener Auftrag: T-006 – Signier- und Geräteprüfbuild-Voraussetzungen ausschließlich lesend klären, vorhandenen öffentlichen Prüfweg und fehlende Nachweise/kleinste notwendige separate Freigabe bestimmen; keine Schlüssel lesen oder externen Aktionen.

## T-006: gemeinsamer Web-/Logik-/PC-Prüfstand, Gesamtabschluss offen (13.11.2026)

Saubere verfügbare Basis `4f3179c36afaa3408a1a57fc26d4a5a458c516bf`, Branch `entwicklung/anker-neu`. Nach gezielten F-001–F-010-Abnahmen fehlte der gemeinsame Gesamtlauf:1372/1372TS und378verschiedene Browserfälle zuletzt grün (375/378im Vollauf,3veraltete Testannahmen gezielt korrigiert und3/3grün). Keine Produktquelle geändert. Sechs Screenshotpfade in vier Specs auf Testausgaben umgestellt; zwei Abendtexte auf F-006-Vertrag und ein Backupfall auf T-005s nicht übernommene Routenfreigabe angepasst. Assertions zu PC/Bett/Weckwahl/Restdaten bleiben erhalten oder präziser. Kein Timeout/Skip/Retry gelockert.

284Python-PC-Fälle zuletzt grün,19PowerShellfälle/4Parser,5Paketfälle,16lokale SQL/RLS-Fälle, Node↔Python-Loopback und CLI-Hilfe erfolgreich.36Update-/134Play-Offlinefälle grün, ausschließlich künstliche Daten/Toolantworten; keine Appsignierung oder Googleanfrage. Fehlende bereits festgelegte Testwerkzeuge isoliert außerhalb des Repos nachgerüstet, keine Projektversionen/Lockdateien geändert. Native-/NFC-/Brückenquellen seit F-008 identisch,274JUnit aus dessen vollständig hashgeprüfter Sicherung erhalten statt mechanisch wiederholt. Lint0Fehler/1bekannte Warnung, Typecheck/Build grün; nach Testfixes ESLint/e2e-Typecheck.

[Vollständiger Integrationsstand, Workflow-Auslöser und Grenzen](INTEGRATION_T006.md). T-006/V-014 bleiben IN_ARBEIT: lokale unsignierte Web-/Paketintegration inzwischen oben belegt, E-002–E-005 und Gesamt-/Releasefreigabe offen. Remote lesend bestätigt main e48d289/dev6dfa632; keine neue Remote-CI oder PR-Statusprüfung. Historische Code17-Freigabe bindet80f6a692, nicht den neuen Arbeitsstand. Kein Push/Merge/Tag/Release/Signieren/Installieren/Cloud-/Playeingriff. Nur lokaler Commit/Bundle/Wiederherstellung/SHA256. Dieser damalige Folgeauftrag ist oben nun im erlaubten unsignierten Umfang geprüft; danach stoppen und Signier-/Geräteprüfvoraussetzungen nur separat lesend klären.

## F-010 / V-007: freiwillige lokale Wochenangaben (13.11.2026)

Saubere verfügbare Basis `27aa6f324294e16ca8af4cab65c7eaedf39841e0`, Branch `entwicklung/anker-neu`. Bestehende drei Rückblickfragen, WeeklyReview-/Vorschlagswriter, Rhythmusansicht, Fokus-/Lern-/Supportdaten geprüft. Fragen/Antworten bleiben beim bisherigen Besitzer; nur die fehlende Übersicht belastbarer Tagesstände ergänzt. Fokusarchive/Lernwerte und F-009 liefern keinen Hindernis-/Begleitverlauf und werden nicht umgedeutet.

`core/weeklyReview.ts` projiziert ausschließlich bekannte DayLog-Modi, light/shortMorning/adjusted und bekannte morning/evening-Resultate. Keine Rekonstruktion historischer Pläne aus aktuellen Einstellungen. Datenabdeckung aus passenden Angaben statt bloßer Recordexistenz; unbekannte/fehlende/leere/falsch datierte Stände nicht als Nichtnutzung/Hindernis zählen. Nur aktuelle gespeicherte Auswahl, kein Verlauf/Wirksamkeits-/Ursachenbeleg. Berliner04:00-Plantag, Montag bis Sonntag, laufende Woche nur bis heute und vorherige volle Woche; Zeitwechsel/Jahresgrenzen kalenderbasiert.

Neue optionale Leseansicht im bestehenden Review vor den drei Fragen angeboten. Eigener Öffnungs-/Abwahlknopf, Auswahl dieser/vorheriger Woche ausschließlich flüchtig, Verlassen/Reload schließt. Keine Persistenz/Freigabe aus Import, neuen Messwerte, Diagnosen, Aufgaben-/Notiztexte oder Kopien in Diagnose/Sync/Widget/PC/Native. Keine automatische Plan-/Timer-/Erledigungs-/XP-Wirkung; ursprünglicher manueller Rückblick-/Vorschlagsweg unverändert. Vorabdatenrahmen in DATENSCHUTZ_DATENGRENZEN.md.

101/101gezielte Aggregations-/Support-/Store-/Datenschutzfälle in6Dateien (16neu),16/16Browserfälle (7neu+9bestehende Accessibility-/Probe-/Schlaf-/Navigationsfälle). Zusätzliche einzelne Bildnachprüfung1/1 nach Warten auf vorhandene Erfolgsanzeige aus synthetischen Daten; keine Produktänderung oder vollständige Suitenwiederholung dafür. Lint0Fehler/1bekannte fremde Warnung, Typecheck samt e2e/Build grün. Chromium156,320px/160Prozent Schrift visuell geprüft. Native unverändert,274JUnit aus F-008 historisch erhalten, nicht erneut ausgeführt. Originalplan/36IDs/103Gerätezeilen erhalten.

Lokal committen und Bundle/Wiederherstellung/fsck/SHA256 sichern. Kein Push/Merge/Release/Signieren/Installieren/Cloud-/Playeingriff. Danach stoppen. Nächster zulässiger eigener Auftrag T-006: gemeinsame lokale Softwareintegration und Abgleich offener Geräte-/Releasehindernisse; keine Freigabe externer Aktionen. E-002–E-005 bleiben offen.

## F-009 / V-006: ausschließlich lokale stille Fokusbegleitung (13.11.2026)

Saubere verfügbare Basis `5668aec4c44cf81c3523af1f1b69cdcbb7b8d60c`, Branch `entwicklung/anker-neu`. Bestandsabgleich: Fokus-/Starthilfezeit, Pause, Stopp, Wiedereinstieg, Storequeue und aktuelle Recoveryprüfung bereits vorhanden; keine lokale freiwillige Begleitwahl. Nur diese Lücke ergänzt, keine soziale Variante oder zweite Engine.

Reine Projektion `core/focusCompanion.ts` nutzt bestehende recoveryPreview-/Fokusprüfung ohne Merker-/Archivfallback. Nur aktueller sichtbarer Fokus und aktuell offene Aufgabe/Teil-/Routinenvariante, Berliner Plantag und freiwillige Arbeitsruhe. Gemeinsame Komponente im bestehenden FocusFrame unter den Hauptaktionen von Routine und Aufgabe. Eigener bewusster Start/Stopp für einen generischen ruhigen Satz; keine Person oder Verbindung behaupten. Kein weiterer Countdown, keine Animation, Audio, Native-/PC-Wirkung oder Persistenz.

Flüchtige Wahl an Fokus-/Timerphase und vorhandene Planreferenz binden. Vor Start frischen Store-/Planstand und Zeit erneut lesen. Pause, Zeitablauf, neuer Fokus, ungültige Referenz, Planwechsel, Blur/Verbergen/Verlassen/Reload verwerfen; Weiter im vorhandenen Fokus übernimmt keine Begleitwahl. Begleitstopp verändert keine Timer-/Lern-/Tages-/Spiel-/Arbeitszeitdaten. Datenrahmen vor Implementierung in DATENSCHUTZ_DATENGRENZEN.md festgelegt.

139gezielte TS-/Store-/Datenschutzfälle in7Dateien (12neu),21unterschiedliche Browserfälle zuletzt grün (10neu). Erster Browserlauf14/15, neuer Test suchte fälschlich combobox statt vorhandener Radiobuttons; nur Testzugriff korrigiert. Danach7/7 einschließlich neuem Planreferenzfall und5bestehenden Regressionen; erfolgreiche unveränderte Fälle nicht wiederholt. Lint0Fehler/1bekannte fremde Warnung, Typecheck samt e2e und Produktionsbuild grün. Chromium156,320px/160Prozent Schrift visuell geprüft. Native Quellen unverändert,274JUnit aus F-008 historisch erhalten, nicht erneut ausgeführt. Keine Geräteabnahme daraus ableiten.

Originalplan/36IDs/103Gerätezeilen erhalten. Lokal committen und Bundle/Wiederherstellung/fsck/SHA256 sichern. Kein Push/Merge/Release/Cloud-/Playeingriff; aktuelle Nutzergrenzen überstimmen historische Uploadaufträge. Danach stoppen. Ein nächster zulässiger Auftrag ist F-010 aus vorhandenen Daten; F-009 legt ausdrücklich keinen Begleit-/Nutzungsverlauf als mögliche Rückblickquelle an.

## F-008 / V-004: freiwilliger lesender NFC-Einstieg (13.11.2026)

Saubere Basis `e5f0030`, Branch `entwicklung/anker-neu`. Ausdrückliche Nutzerfreigabe ausschließlich für NFC-Manifestrecht und optionale NFC-Hardware. Eine flüchtige Reader-Instanz im vorhandenen Plugin, kein zusätzlicher Dienst/Intentfilter/Planer/Store. Parser/Sitzungsregeln in NfcAnchorModel.kt, Adapter/Lebenszyklus in NfcAnchorReader.kt. TS-Vertrag core/nfc.ts, Adapter platform/nfc.ts; Seite /anker unter Mehr, vorhandene Ziele /, /vorbereitung, /wiedereinstieg.

Begründete Verfeinerung des T-004-Entwurfs: `confirmNfcAnchor(sessionId,target)` ergänzt Status/Scan/Abbruch, um die Vorschau nativ frisch und einmalig innerhalb ihrer ursprünglichen Frist zu bestätigen. Vorzeitige Bestätigung verbraucht keinen laufenden Scan; alte Kennungen/Generationen beeinflussen keine neue Sitzung. Reader endet bei Fund; begrenzter Wächter bis Bestätigung/Abbruch/Fristende. Kein automatischer Neustart oder permanenter Beobachter.

48gezielte TS-,274Android-JUnit- und22Browserfälle erfolgreich; Lint0Fehler/1bekannte Warnung, Typecheck/Build grün. [Vertrag und Hardwaregrenzen](NFC_MACHBARKEIT.md), [Nachweise](ANKER_TESTNACHWEISE.md). Keine Tag-Schreibfunktion, persistente Zuordnung oder Messdaten. E-005 offen. Lokal committen/Bundle/Wiederherstellung/SHA256 sichern. Kein Push/Merge/Release/Cloud-/Playeingriff; aktuelle Nutzergrenzen überstimmen historische Uploadaufträge. Danach stoppen. Nächster eigener Auftrag F-009 ausschließlich lokale stille Fokusbegleitung.

## T-004: gezielte NFC-Machbarkeitsvorbereitung vor F-008 (13.11.2026)

Basis `5b6f893`, tatsächlicher sauberer Branch `entwicklung/anker-neu`. Nur Bestands-/SDK-/Javadoc-/Manifest-/Werkzeugprüfung und Dokumentation. Installiertes JDK21/SDK36/Reader-API19 reicht für minSdk26; kein Toolchainblocker festgestellt, keine Installation oder Versionsänderung. Vorhandene Native-Brücke und QR-/manuelle Wege geprüft; kein NFC-Lesepfad oder Manifestrecht vorhanden. Zwei generische Diagnose-Allowlistwerte nfc sind keine Funktion. Vollständiger [Entwurf und Prüfpfad](NFC_MACHBARKEIT.md).

Minimaler Vorschlag für eigenen F-008-Auftrag: ausdrücklich gestartete begrenzte Vordergrund-Lesesitzung, drei neutrale feste Ziele und Bestätigung, keine Tagschreibfunktion, dauerhafte Zuordnung, Authentifizierung oder Ortsgeschichte. Optionales NFC-Manifestrecht/Feature nur nach ausdrücklichem Folgeauftrag. Native TS/Kotlin/Web-Verträge im vorhandenen Plugin, Lifecycle-/Alarmvorrang und alte QR-/Timeridentitäten erhalten. SDK-Status ist kein Galaxy-/Tag-/Funkbeleg; reine Modelle und spätere reale E-005-Varianten getrennt. Keine neuen Geräte-IDs/-Häkchen.

Nur Dokumentprüfungen/Verfügbarkeitschecks neu, keine unveränderten Produkt-/Browser-/JUnit-Suiten wiederholt. Produktcode/Manifest/Pakete/Workflows bytegleich zur Basis, Originalplan/36IDs/103Gerätezeilen erhalten. Dokumentation lokal committen und Bundle/Clone/fsck/SHA256 prüfen. Kein Push/Merge/Release/Cloud-/Playeingriff. Aktuelle Grenzen gehen historischen Uploadaufträgen vor. Nach T-004 stoppen; F-008 erst separat mit genau benannter NFC-Manifestfreigabe.


## F-007 / V-003: belegtes freiwilliges Vereinfachungsangebot (13.11.2026)

Basis `7a2b227`, tatsächlicher sauberer Branch `entwicklung/anker-neu`, gesonderter Einzelauftrag. Bestandsmodi, suggestedMode und Starthilfe geprüft. Keine belastbare Historie mehrfachen Verschiebens vorhanden; Nichtnutzung/letztes deferredUntil nicht als Blockade deuten. Stattdessen nur ausdrückliche Verkleinerung einer noch aktuellen Starthilfe als belegter Auslöser. Angebot im bereits geöffneten Hilfefenster, kein neuer Hauptscreen, keine automatische Öffnung. Annahme wählt bestehenden Tagesmodus Einfach anfangen; keine Routine-/Kernschritte entfernen, keine Zeitmessung oder automatische Timerfortsetzung.

Vorabentscheid zu genau einem allgemeinen Tages-Abwahlschlüssel in DATENSCHUTZ_DATENGRENZEN.md umgesetzt; keine privaten Kontextkopien oder Zähler. Bestehender Tagesrecord/Storequeue, Revalidierung von Plan/Modus/Inhalt/Tag vor Annahme, allgemeine heutige Abwahl über Reload/Kontexte erhalten. Keine Awards/Erledigungen/Timeränderungen durch die Wahl. F-006-Leseeingabe und Hilfeschlüssel für denselben Core-/Storeweg wiederverwendbar gemacht, keine parallele Engine. Verkleinerte Hilfe auf Jetzt ohne falsches2Minuten-Versprechen.

114verschiedene gezielte TS-/Store-/Datenschutzfälle in9Dateien gestuft grün,19neu;23Browserfälle in zwei erfolgreichen Auswahlen18/18und5/5. Typecheck/Build und Lint0Fehler/1bekannte Warnung. Originalplan/36IDs/103Gerätezeilen erhalten, Native/Reminder/Transport/Pakete/Workflows unverändert, Hardware offen. Lokaler Commit, Bundle/Wiederherstellung/SHA256; kein Push/Merge/Release/Cloud-/Playeingriff. Aktuelle Nutzergrenzen gehen historischen Uploadaufträgen vor. Nach F-007 stoppen. Vor F-008 gesonderte T-004-NFC-Machbarkeits-/Prüfpfadvorbereitung; keine neue Produktaufgabe durch diesen Abschluss.


## F-006 / V-002: aktuelle Übergänge ohne zweiten Controller (13.11.2026)

Basis `769ea77`, sauberer lokaler Branch `entwicklung/anker-neu`, gesonderter Einzelauftrag. Vorhandene Pause/Weiter, Abendverlängerung/offenes Ende, PC-Rückmeldung, Guidance-Phasen und Storequeue wiederverwendet. Ergänzt nur fehlende Folgeprojektion und kurze Texte. Derselbe `nextNow`/`nextAction`-Weg für Jetzt, Abschluss und bestehende Capture-/Shortcutleser; aktivierter früher Morgen und überholte Merker korrekt. `nowView` lässt geschlossene Routineblöcke nicht als neue Tätigkeit stehen. Keine Häkchen/Punkte aus Uhrzeit oder Zustellung, F-005s bewusste Timerfortsetzung erhalten.

Abschluss nennt die aktuell ausgewählte Handlung, Weiter navigiert ohne Startwriter. Ein bestehender Nacht-Einstiegsschutz wird von Jetzt/Fokus geteilt; derselbe Nachtinhalt samt bestehendem Schlafstatus-Provider, keine neue Nachtsteuerung. PC-Stopp präzisiert Speichern/ausdrückliche Rückmeldung; Abendzeit ändern erreicht direkt die vorhandene LateForm und optionalen Freigaben. Keine neuen PC-Befehle, Transportfelder, Kopplung oder Wirkungen. Optionaler ruhiger Handgriff bleibt derselbe Settingswert. Kleine Ansicht/Großschrift im Browser angesehen, Abschlussüberschrift angepasst.

169verschiedene gezielte TS-Fälle/12Dateien gestuft grün,29verschiedene Browserfälle abgedeckt; genaue Laufgrenzen, frühe rote Belege und korrigierte Providerintegration in ANKER_TESTNACHWEISE.md. Typecheck/Build grün, Lint0Fehler/1bekannte Warnung. Originalplan/36IDs/103Gerätezeilen erhalten. Native-/Reminder-/Storewriter-/PC-/Sync-/Paketbestand unverändert, Hardware offen. Abschluss lokal committen und Bundle/Clone/fsck/SHA256 prüfen. Kein Push/Merge/Release/Cloud-/Playeingriff; aktuelle Nutzergrenzen gehen historischen Uploadaufträgen vor. Nach F-006 stoppen, F-007 nur nach eigenem Auftrag.


## F-005 / V-001: kurze validierte Wiedereinstiegskarte (13.11.2026)

Basis `b4ec5a4`, nur lokaler Branch `entwicklung/anker-neu`, einzeln beauftragt. Vorhandene Recovery-/Fokus-/Aufgabenbesitzer wiederverwendet; `RecoverySheet` ist die einzige Karte für Jetzt und Quick-Recovery. Ergänzt Titel/aktuellen offenen Schritt, lokalen Timerstatus/Restzeit und vorhandene Wiedereinstiegsnotiz. Reine Leseprojektion validiert Aufgabe/exakten Teil, aktuellen Planschritt, Voll-/Minimalvariante und Berliner Instanz einschließlich bestehender früher Weckeraktivierung. Enge Typisierung des Datumshelfereingangs, keine Änderung an Guidance-Regeln. Nicht zuordenbare Alt-Routinenrouten nicht ausführen; keine Datenbereinigung.

Rückkehr revalidiert vor Navigation, ruft keinen Timerwriter mehr auf; pausierte Zeit wird erst im Fokus mit Weiter fortgesetzt. Explizite Startaktionen bleiben erhalten. Kein zweiter Planer, Timer, Speicher oder Lernweg; keine automatische Erledigung/Punkte. Arbeitsruhe und lokale Text-/Backup-/Transportgrenzen bleiben erhalten. Schmale Karte und große Schrift im Browser geprüft. 171gezielte TS-Fälle/10Dateien,30unterschiedliche Browserfälle abgedeckt; genaue gestufte Läufe und erster Testbarrieren-/Typfehler in ANKER_TESTNACHWEISE.md. Reale Geräte offen.

Status/Roadmap/Datengrenzen aktualisiert, Abschluss lokal committen und Bundle/SHA256 mit Wiederherstellung prüfen. Nichts pushen, mergen, veröffentlichen oder an Cloud/Play ändern. Nutzergrenzen haben Vorrang vor historischen Uploadaufträgen. Nach F-005 stoppen; F-006 nur nach eigenem Auftrag aus geprüftem Endstand.


## F-004 / V-005: Zeitverständnis auf bestehendem Fokusmodell (13.11.2026)

Basis `4b6e3fd`, nur `entwicklung/anker-neu`, einzeln beauftragt. Vorhandene Ringe, Countdown-/Pausenbesitzer, Lernwahl, Bestätigungen und Median wiederverwendet. Ergänzt kompakte Timerzeit und Vergleich von Schätzung/Fenster/Timerzeit/eigener Bestätigung in bestehenden Fokusdetails; Hauptaktion bleibt vor Details. Die erste Darstellung mit allen Vergleichszeilen vor dem Ring wurde nach Sichtprüfung bei320px/Großschrift in die Details verlegt. Keine zweite Uhr oder neue Stichprobenart.

Bestehender Überzug ging nach Pause verloren: mit roten Coretests belegt und durch optionales lokales `overrunMs` erhalten, vorab nach Datengrenzen dokumentiert, validiert und ohne Pause weiterzählbar. Alte Timer gültig, neue Fenster ohne Überzug. Keine Erledigung/XP/Arbeitszeit aus Ablauf. Vorschläge lesen dieselben vorhandenen Bestätigungen und nutzen den bisherigen Median; nach Quellidentität/aktuellem Fachkontext, brauchbaren Minuten und doppelten/widersprüchlichen Identitäten filtern. Weniger als3Werte ergibt ehrlichen Hinweis, Übernahme bleibt eigene Wahl. Keine neuen Probezeilen oder Freigaben aus Wiederherstellung.

175gezielte TS-Tests und26Browserfälle abgedeckt, genaue gestufte Nachweise in ANKER_TESTNACHWEISE.md. Native/Transport/Reminders/Wecker/Workflows/Pakete unverändert, Geräte offen. Lokaler Commit/Bundles/SHA256, nichts gepusht oder veröffentlicht. Aktuelle direkte Nutzergrenzen gehen historischen Play-Aufträgen vor. Nach F-004 stoppen; F-005 erst gesondert beauftragen.


## T-005 / V-015: Datengrenzen und sichere Wiederherstellung (13.11.2026)

Basis `4e23706`, ausschließlich lokal auf `entwicklung/anker-neu`. Datenflüsse/Empfänger, lokale Speicherung, Sicherung, Diagnose, Lösch-/Aufbewahrungsgrenzen und native Reminderbelege im [verbindlichen Datengrenzenbericht](DATENSCHUTZ_DATENGRENZEN.md) erfasst. Belegte Import-/Backupfehler korrigiert: fremde Geräte-/Dienst-/Lernfreigaben nicht übernehmen, erneute Wahl für importierte Wetterorte/PC-Freitexte, Tombstone-Bodies nicht exportieren, Geschäfts-/verwaiste Lern-/Rückkehrkopien korrekt ausschließen und beim Teilimport erhalten, lokale Schlaf-Lesewahl nicht bei Nachvalidierung verlieren. Gleiche Importprojektion/Storequeue, keine produktive Bereinigung. UI erklärt die Grenzen. Alte Wetter-Importtests erwarten jetzt bewusste Reaktivierung; bestehende lokale Wetter-Migration behält ihre Wahl.

Gezielte Regressionen/Browser und Lint/Typecheck/Build belegt in ANKER_TESTNACHWEISE.md; Vorher-/Nachher-Sicherung nur lokal. Native/Remindertransport, Workflows, Paketbindungen und Rechte unverändert. Keine neuen Messdaten, externen Übertragungen oder PC-/Cloud-/Playwirkungen. Aktuelle Nutzergrenzen gehen historischen Release-/Uploadaufträgen vor. T-005 endet hier; F-004 ausschließlich nach eigenem Auftrag und innerhalb des konkret dokumentierten Datenrahmens.


## F-003 / V-010: datierter dynamischer Vorbereitungsimpuls (13.11.2026)

Basis `2bef19df7f3bc304f62638c977b12f2fa00e7f3f`, ausschließlich lokal auf `entwicklung/anker-neu`. Die vorhandene F-001-Projektion liefert jetzt auch alle bereits geplanten Wege. Reiner Impuls aus offener Dauer plus vorhandener Aktivierungsreserve, mindestens bisherige10min; Ankunftspuffer nicht doppelt. UTC-Subtraktion für Berlin/DST. Kein weiterer Planer, Writer, Messdatensatz oder Reminder-Dienst.

Passende leave-10/prep/Morgenstart-Hinweise durch genau einen datierten sanften prepare-Impuls ersetzen; Abfahrt und Wochenbasis erhalten. Native Brücke beidseitig um optionale Abfahrtsfrist erweitert; Queue, Anzeige und Timeout verwerfen/entfernen den Impuls spätestens dann. Opake Revision aktualisiert Plan/Fakten, stabiler datierter Wegtoken nutzt vorhandenes Verbrauchsledger gegen erneute Zustellung nach Fortschritt/Umplanung. Bewusste bisherige Ablehnungen erhalten. Keine Erledigungsaktionen oder Punkte aus Zustellung; Fokus/Ruhe/Budget/Weckergrenzen bleiben. Unbekannte Zeiten ergeben keinen berechneten Impuls; vorhandener allgemeiner Fallback bleibt neutral. Keine neuen Berechtigungen, Paket-/Plugin-/Wrapper-/Cloud-/Workflowänderungen, PC-Wirkungen oder Veröffentlichung. Direkte aktuelle Nutzergrenzen haben Vorrang vor historischen Uploadaufträgen.

Softwareabnahme und genaue Grenzen in [PROJECT_STATUS.md](PROJECT_STATUS.md) und [ANKER_TESTNACHWEISE.md](ANKER_TESTNACHWEISE.md). Gerätebeobachtung gemäß bestehenden G-Stationen weiter offen, keine Ergebniszellen umgeschrieben. F-003 endet hier; T-005 ist der nächste gesonderte Auftrag vor neuen F-004-Messdaten.


## T-002-Nachbereitung: native Prüfumgebung abgenommen (13.11.2026)

Auf `a820115` nur lokale Werkzeuge und Dokumentation eingerichtet: vollständiges JDK21.0.13 zur vorhandenen passenden JRE, SDK/API36 Revision2 und offizielle Commandline-Tools23.0, Build-Tools35.0.0 aus unverändertem AGP8.13-Artefakt ermittelt. Wrapper8.14.3/AGP8.13/Kotlin2.4.21/Paketbindungen unverändert. Der erste JUnit-Aufruf belegte fehlende generierte Cordova-Variablen; nur deswegen cap sync, ohne getrackten Diff. Danach252/252 Android-JUnit in28Suiten und196ausgeführte Gradleaufgaben grün. Alte Native-Blockeraussagen darunter gelten für ihren jeweiligen Zwischenstand; aktuelle Aktivierung und Nachweise in [PROJECT_STATUS.md](PROJECT_STATUS.md). F-003s Toolchainblocker aufgehoben, Produktauftrag noch offen; kein APK-/Release-/Geräte-/Playeingriff.


## T-004: Plattformprüfungen vorbereitet, Native-Toolchain offen (13.11.2026)

Auf `b669856` ausschließlich lesende Werkzeug-/Prüfpfadprüfung und Dokumentation. Alle bestehenden Geräte-IDs/Ergebniszellen erhalten. Konkrete F-003-Pfade und Android-/Windows-/Kalenderzuordnung in [GERAETETEST.md](GERAETETEST.md); keine neue Produktfunktion oder Testduplikate. T-004s Vorbereitung ist abgeschlossen, keine Geräteabnahme. Korrektur bisheriger Umgebungsbeschreibung: Java21-Runtime vorhanden, aber kein javac; vollständiges JDK21 und SDK/API36 fehlen als native Voraussetzungen. Wrapper8.14.3 ist vorhanden und lesbar, globale Gradleinstallation unnötig; AGP/Kotlin unverändert. Normale CI führt keine Android-JUnit-Suite aus. Kleinster Folgeauftrag: T-002 gezielt um native Prüfumgebung nachbereiten, bis dahin F-003s native Abnahme blockiert. Keine Installation/Lizenzannahme oder Änderung an Cloud, CI oder Play.


## F-002 / V-009: bestätigtes Kurzmodusangebot (13.11.2026)

Einzeln freigegeben auf `8149ece`: F-001-Zeitdefizit und offene kürzbare Schritte liefern eine Vorschau, keine automatische Änderung. `shortMorning` ergänzt den bestehenden Tages-Override, weil `light` den ganzen Tag und `zombie` die Schrittmenge verändern würden. Der vorhandene Planer wählt nur echte kürzere Varianten, erhält alle Schrittidentitäten und verändert den Abend nicht. Annahme läuft über den vorhandenen Tagesplan-Transaktionshelfer samt Undo-Basis, atomarer Aktualitäts-/Doppelprüfung und für diesen neuen Pfad ohne Awardauswertung. Ablehnung schreibt nichts. Sicherungsvalidator kennt den optionalen booleschen Wert, alte Logs bleiben gültig.

Ein neuer Browsertest fand geerbte Nachvergabe von25XP für eine alte Weckbestätigung im allgemeinen Planänderungshelfer. Der F-002-Pfad wurde gezielt ohne Awardauswertung abgesichert; Assertion erhalten und neue Store-Regression ergänzt, Standardverhalten übriger Aktionen unverändert. F-002-Softwareabnahme abgeschlossen, reale Geräte und Veröffentlichung offen. Nächster Einzelauftrag T-004 zur Plattform-/Prüfvorbereitung vor F-003; keine neue Reminderfunktion vorweggenommen. [Status](PROJECT_STATUS.md) · [Nachweise](ANKER_TESTNACHWEISE.md).


## F-001 / V-008: Abfahrtsbereitschaft (13.11.2026)

Einzeln freigegeben auf `32b9a15`: vorhandene Büroabfahrt und Termin-Legs auswählen, vorhandene offene Morgen-Schritte/extra Vorbereitungsblöcke ohne zweite Planung auswerten. `prepIncludesMorning` bleibt durch den vorhandenen Planer bereinigt. Neue reine Projektion `core/departure.ts`, kompakte Jetzt-Karte unter der Hauptaktion; keine neue Store-/Schema-/Reminderwirkung. Unbekannte Zeiten bleiben offen, negative Restzeit/Puffer werden nicht zu null gerundet; keine Pünktlichkeitszusage. Homeoffice, explizites Losgehen und Planwechsel berücksichtigt. Automatische Softwareabnahme abgeschlossen; echte Geräte und Veröffentlichung offen. F-002/F-003 nicht begonnen. [Kurzstatus](PROJECT_STATUS.md), [Prüfbelege](ANKER_TESTNACHWEISE.md).


## T-002 / E-001 / T-003: lokaler Einrichtungsabschluss (13.11.2026)

Auf Basis `e421ee5` sind Entwicklungsumgebung, Zugriffsgrenzen und vollständige Planungsunterlagen abgenommen. Alle36 IDs und V-Zuordnungen erhalten; F-003 benötigt F-001/T-003, nicht F-002; F-004 braucht T-005 vor neuen Messdaten. Nutzerfreigabe stellt Originalumgebung/`835235b` zurück. Native-/Kontogrenzen bleiben für spätere Aufgaben sichtbar, blockieren aber F-001s lokale Ableitung vorhandener Daten nicht. Keine Wiederholung unveränderter erfolgreicher Tests, keine Produkt-/Workflow-/Cloudänderung oder Veröffentlichung. Nächster möglicher Einzelauftrag: F-001, noch nicht begonnen. [Verbindlicher Kurzstatus](PROJECT_STATUS.md).

## Freigegebene Weiterarbeit und lokaler CI-Testfix (13.11.2026)

Direkter Nutzerentscheid: Originalumgebung und `835235b` zurückstellen; bekannte Basis `entwicklung/anker-neu` verwenden. T-001 gesichert pausiert, kein Wiederherstellungsnachweis. Zunächst CI-Testfehler lokal korrigieren und Status aktualisieren; kein Push/Merge/Play. Fehlende historische Arbeit bleibt gesichert bzw. unbekannt und wird nicht neu erfunden. Der Tastaturtest wartet jetzt auf das vorhandene Sheet-/History-Ende und echten Fokus; Produktquellen bleiben unverändert. Einrichtung als nächster Einzelauftrag fortsetzen, keine neue Produktfunktion automatisch beginnen. [Aktueller Stand](PROJECT_STATUS.md).


## Historischer Einrichtungszwischenstand – durch Nutzerentscheid überholt (13.11.2026)

Aktueller Auftrag erlaubt ausschließlich Bestandsprüfung/Einrichtung/Dokumentation. Historische umfassende Entwicklungs- und Play-Aufträge sind dafür keine neue Uploadfreigabe. T-001 bleibt wegen Originalumgebung/Nachfolgecommit und externer Nachweise blockiert. Keine erneute Anwendung früherer lokaler Dokumentationsänderungen. [Verifizierter Übergabestand](PROJECT_STATUS.md) und [einzige neue ID-Roadmap](OFFENE_ENTWICKLUNGEN.md); keine neue Produktfunktion oder Wiederherstellung begonnen.


## Code17: navigierende Fokusauswahl getrennt prüfen (10.11.2026)

Die Eingabe-Rennen nach normaler Auswahl sind mit gehaltenen Browserverläufen geschlossen. Der vollständige Stand `1e68b06` erreicht lokal und in CI jeweils 305/308: Die drei übrigen Fehler betreffen ausschließlich eine neue Prüfnachbedingung für eine Fokusauswahl, die ihre Ansicht bestimmungsgemäß schließt. Der betroffene Timer-Testablauf wird anhand der neuen Ziel-URL, Überschrift und abgeschlossenen Modalnavigation geprüft. Sämtliche fachlichen Timer-/Datenbedingungen bleiben erhalten. Produkt- und Nativequellen bleiben unverändert; Signierung und Playupload warten auf den gemeinsamen grünen Abschluss.


## Code17: Auswahlabschluss im Browserprüfhelfer (10.11.2026)

Der Stand `613e71f` besteht lokal sämtliche305 Browserfälle und die unveränderten1.183 Logik-/252 Nativefälle. [CI42744262870](https://github.com/frnkrm/anker/actions/runs/42744262870) liefert303/305: eine Fahrzeit landet am vorherigen Adressfeld, eine Testnotiz bleibt leer. Beide Eingaben folgen unmittelbar einer Auswahl. Der gemeinsame Testhelfer muss die bestehende Sheet-/History-/inert-Freigabe abwarten; dafür entsteht eine gehaltene Browser-Back-Regression mit unveränderten Datenbedingungen. Keine Timeouterhöhung, keine Testskips und keine Signierung vor dem neuen grünen Gesamtstand.


## Code17: erneuter Gesamtabschluss nach Layout-Testbudget (10.11.2026)

Die stillen Folgehinweise, Snoozekorrektur und übrigen Softwareänderungen sind integriert. Der gemeinsame Lauf auf `f19064d` besteht 1.183 Logik- und 252 Nativefälle, erreicht aber 296/297 Browserfälle: ein 17-Seiten-Test verbraucht sein gemeinsames 30-Sekunden-Budget. Die Testaufteilung wird korrigiert, ohne eine Route oder Geometrieprüfung zu entfernen und ohne Timeouterhöhung. CI42741944545 ist im App-Browserjob rot; PC-Linux/Windows sind grün. Vor Signierung und Playupload wird ein neuer finaler Gesamtstand geprüft. Details und unveränderte Rotbelege stehen in den Testnachweisen.



## Stille Schlaf-Folgehinweise und erhaltenes Verschieben (10.11.2026)

**Direkter Folgeauftrag:** Hartnäckiger an die Schlafenszeit erinnern, ohne bei möglichem Schlaf Ton, Vibration, Bildschirmwecken oder eine automatische Appöffnung auszulösen. Ausdrückliches „5 Min später“ darf nicht verloren gehen. Änderungen selbstständig abschließen, committen, pushen und auf Play Console hochladen; künftige fertig geprüfte Releases ebenfalls über den vorhandenen internen Entwurfsworkflow hochladen. Öffentliche/Produktionsfreigabe ist davon weiterhin getrennt. Vorhandene aktive Version und B4-Schlüssel erhalten.

**Umsetzung in denselben Besitzern:** Neuer eigener Schalter **Schlaf & Anker → Leise Schlafenszeit-Folgehinweise**, zunächst aus. Ein neutraler `bed`-Trigger aus datierter Planung oder bestehenden Wochenregeln übergibt an `BedtimePromptController`; keine zweite Bettzeitplanung. Bestehende Einschlafdauer bestimmt den ersten möglichen Zeitpunkt. Derselbe Controller führt ein begrenztes, monotones Zwei-Stunden-Fenster. Er prüft Display an, interaktiv und entsperrt, aktuelle Quelle, eigene Abwahl und echten Wecker vor jeder stillen Möglichkeit. Die einmalige alte Überblendung bleibt eine eigene Wahl. Neue Folgehinweise nutzen LOW-Kanal plus `setSilent(true)`, NON_WAKEUP und dieselbe Drei-Karten-Grenze; kein Ton, keine Vibration, kein Vollbild, kein Overlay oder Weck-Lock. **Heute Ruhe** beendet die Nacht; **5 Min später** verschiebt innerhalb der ursprünglichen Grenze. Android kann NON_WAKEUP später zustellen. Ein offener Abend hat keinen automatischen Bettzeitstart.

`quietReady` bedeutet, dass die native Jetzt-Hilfe fällig und zulässig ist; `quietVisible` wird erst nach erfolgreichem Benachrichtigungsaufruf gesetzt. Auch letzteres beweist weder menschliche Wahrnehmung noch Wachheit oder Schlaf. Folgehinweise bleiben vollständig still auch in allgemeinen Ruhezeiten; eigene Abwahl, Sperre und echte Alarme haben Vorrang. Keine Schlafmessung, Mikrofon-/Usage-/Accessibility-Rechte, Routineerledigung, Bettbuchung oder XP aus einer Erinnerung.

**Snooze-Fehler:** Bisher konnten Zielzeit in Ruhe/Fokus und das vorzeitige Verbrauchen eines Tokens bei belegtem Benachrichtigungsbudget die gewählte Erinnerung löschen. Ausdrückliche Snoozes bleiben nun bei temporären Hindernissen innerhalb der bestehenden 30-Minuten-Frische erhalten; normale ungeforderte Meldungen werden nicht nachgeholt. Das umgeht weder allgemeine Ruhe-/Fokusregeln noch Android-Energiesperren. Acht gezielte Regressionen und der SDK-Lauf sind belegt; finale gemeinsame neue Quellenprüfung, Signierung, Downloads und Play-Readback sind zu diesem Zwischenstand **noch offen**. Der vorherige F384-Browserlauf ist mit 184 beobachteten bestandenen Fällen abgebrochen/unvollständig, kein grüner Gesamtlauf.

[Verhalten, Quellen und Grenzen](SCHLAF_FOLGEHINWEISE.md) · [Anforderungsnachweise](ANKER_TESTNACHWEISE.md#stille-schlaf-folgehinweise-und-snooze--gezielte-nachweise-10112026). G21/G67/G96/G101 werden innerhalb derselben 103 IDs ergänzt; alle historischen Ergebniszellen und Berichte bleiben unverändert. Echte Galaxy-/Samsung-/Standbybeobachtungen werden erst nach Nutzerbericht bestätigt.

## Fortsetzung: alle offenen Entwicklungen und Kalender (10.11.2026)

**Neue ausdrückliche Freigabe:** Der Nutzer beauftragt nun sämtliche beim aktuellen Audit aufgeführten Softwarelücken durchgehend umzusetzen und zu committen. Dazu gehören AB-03/AB-04/AB-07, MO-04, PC-Verwaltung/Hotkeys/Datenlöschung, weitere Desktopdarstellung und optionale Einrichtungs-/Updatewege. Der vorherige engere Auftrag „zunächst QR/UX, Rest nur auflisten“ ist damit überholt. Keine neue Android-Appkennung oder Signatur, keine kostenpflichtigen Aktivierungen, keine tatsächliche Hardwareansteuerung ohne vorhandene Geräte. Ein Supabase-Relay bleibt freiwillig; ohne eingerichtete Instanz wird kein laufender Cloudbetrieb behauptet.

**Kalenderauftrag:** Vorhandenes Google-Calendar-OAuth und eigener Schreibkalender bleiben erhalten. Ein Play-Dienstkonto gewährt keinen privaten Google-Kalenderzugriff. Mangels bereitgestellter OAuth-Webclient-Konfiguration wird zusätzlich ein direkter Android-Leseweg für am Handy synchronisierte Google-Kalender eingerichtet: ausdrückliche Kalenderfreigabe und Auswahl am Gerät, dieselben lokalen Terminmodelle/Schreibqueue, keine Servicekontoschlüssel in der App. Echte Kontozustimmung kann nur der Nutzer am Gerät erteilen.

**Nachweisgrenze bei erweitertem Umfang:** Die grüne Zwischenprüfung auf `7c765c52b109efb2cb03f8ea3d288eae4dba2392` (1095 Logik-/277 Browser-/197 Nativefälle, CI42726629352) bleibt historischer Zwischenbeleg. Sie wird nicht für die nachfolgenden App-/Kotlin-/Kalenderänderungen als finale Gesamtprüfung ausgegeben. Code17 wurde daraus noch nicht signiert oder zu Google hochgeladen; finale gemeinsame Prüfungen folgen auf dem neuen eingefrorenen Stand.

## Integrierter Ausbau nach dem Folgeaudit (10.11.2026)

AB-03/AB-04/AB-07 und MO-04 sind im vorhandenen TS-/Kotlin-/Python-Vertrag umgesetzt: freie Uhrzeit mit bestätigter Zielzeitvorschau und Berliner Zeitumstellungen, privater Wenn-dann-Satz, eine vom Handy gewählte sanfte Abendfolge statt paralleler T30/T10-Serie, Morgenanzeige mit tatsächlichem Zielpunkt. Strenge Verlängerung bleibt hardwaregebunden am Handy; Pause, offenes Ende und echte Erledigungen werden erhalten.

PC-Verwaltung und Darstellung sind integriert: Hell/Dunkel/System, lokaler PC-Name, eigene Tastenkürzel mit Reservieren→dauerhaft Speichern→Aktivieren/Rollback, bestätigte lokale Datenlöschung mit Neustart, optionale Zeitpille und kurzer Kartenton mit Windows-Benachrichtigungszustand. Reset prüft Ordneridentität und Verknüpfungen vor jeder Dateilöschung, beendet Verbindungen und darf keinen geschlossenen Store wieder anlegen. Keine Windows-Lautstärke-/Nicht-stören-Änderung für den Kartenton.

Der Kalender-Nativteil liest nur explizit gewählte synchronisierte Google-Kalender nach READ_CALENDAR-Freigabe; Kalender-ID und Konto werden auch pro Ereigniszeile sowie nach dem Lesen erneut gebunden. Kein WRITE_CALENDAR, keine Kontoschlüssel. Android-Kompilierung und neun Kalender-JUnit sind grün. App-Auswahl, exklusive Gerätekalender-/OAuth-Quelle sowie Backup- und Navigations-/Schreibqueuegrenzen sind integriert und gezielt geprüft.

Optionale Relaymigration und Edge-Handler sind integriert; tatsächliche lokale PostgreSQL-/RLS-Prüfung 16/16 grün. Der zunächst echte SQL-Regexfehler ist korrigiert. PC-/Android-Transport, Einrichtung und signierter PC-Updatekanal sind jetzt integriert. Ein unabhängiger Review hat nach dem ersten grünen PC-Lauf noch alte Relaykontakte und verzögerte Bedienbefehle als echte Fehler gefunden: 90-Sekunden-Frischegrenzen, negative atomare Receipts und fortsetzbarer Empfang ohne falschen Morgenabschluss sind ergänzt. Der frühere 270er-PC-Lauf auf `6ece499` bleibt Zwischenbeleg; der neue gemeinsame Freeze erhält frische Gesamtläufe. Diese Zwischenprüfungen behaupten weder eine vollständige finale Gesamtsuite noch einen Live-Dienst, Gerätestest oder neuen Playupload. Siehe aktuelle [Testnachweise](ANKER_TESTNACHWEISE.md).

## Kopplung: QR-Fenster verschwindet sofort (10.11.2026)

**Nutzerbefund und tatsächliche Ursache:** Im installierten PC-Begleiter erscheint nach **Mit Handy koppeln** kein QR. `BridgeServer.ui_action(pair)` stellt einen QR-Render und unmittelbar danach zwei normale Statusrenders in dieselbe Tk-Queue. `DesktopUI._render` schließt das Fenster bei jedem Render ohne `pairingQr`; so verschwindet es noch im selben Queue-Durchlauf, spätestens beim regulären Engine-Tick. Zusätzlich liefert Android den vierstelligen Vergleichscode bereits, aber `PcCompanionPanel` zeigt ihn nicht an.

**Laufende Korrektur:** Eigener flüchtiger, zeitlich begrenzter UI-Lebenszyklus für das Kopplungsangebot, unabhängig von Plansnapshots; Ablauf/Schließen/Bestätigung/Ablehnung räumen es ab. Ein einzelner UI-Fehler darf die Queue nicht dauerhaft stoppen. Am Handy ausschließlich gültigen vierstelligen Code während der nativen offenen Kopplung anzeigen; nie speichern/exportieren oder veralteten Code im verbundenen Zustand zeigen. Paket **PC0.1.1**, Handy **1.5.0-rc.3 / Code17** für diese Fehlerkorrektur; bestehende Appkennung, B4, Protokoll3, Datenformat1, Wecker und Nutzerentscheidungen erhalten. Neue öffentliche Veröffentlichung nicht abgeleitet; Playupdate zunächst interner Entwurf, bestehender aktiver Code16 bleibt erhalten.

**Nachweise vorgesehen:** Reproduktion Button→Server→Queue, UI-Lebenszyklus und Fehlerfortsetzung; unabhängiger echter Tk/Xvfb-Versuch unter Linux mit ausschließlich synthetischen Kopplungsdaten, getrennt von echtem Windows. Produktionsbrowserprüfung der Handy-Kopplung und Paket-/Installerregression. Gerätehäkchen und alte Berichte bleiben unverändert. Root integriert nacheinander aus getrennten Arbeitsbäumen; kein parallel schreibender Claude.

**Zusätzliche ausdrückliche Nutzerwünsche während der Korrektur:** PC-Oberfläche mit abgerundeten, tastaturbedienbaren Buttons; verlässliche Aktionsrückmeldungen; passendes Grundfenster mit Monitor-/DPI-Anpassung und Scrollzugang bei wenig Platz. Manueller Abgleich am PC über den vorhandenen verschlüsselten LAN-Kanal, mit echtem Empfangszeitpunkt und Quellstand statt Erfolg aus bloßer Kopplung. Minimieren und X führen in den Infobereich; nur **Beenden** beendet. Tray- und Erinnerungsklick öffnen das Hauptfenster; fehlt das Tray, bleibt ein erreichbares Taskleistenfenster als Rückweg. Keine Supabase-Aktivierung für den lokalen Begleiter, keine fremden Apps oder neuen Konten. Der Nutzer erlaubt gemeinsame Arbeit mit Claude Code; aktuell sind weder Claude-Werkzeug noch CLI angeschlossen. Mehrere Codex-Prüfer arbeiten weiter in getrennten Bäumen. Eine ergänzende Liste offener Pflichtentwicklungen, bedingter Extras und Geräteprüfungen wird separat aus aktuellem Code/Plan abgeleitet; keine stillen neuen Featurezusagen.

**Historischer Zwischenstand vor der Umfangserweiterung:** Handy-Laufzeit war eingefroren auf `7c765c52b109efb2cb03f8ea3d288eae4dba2392`, Fingerprint `657180633146d0e7619f3e1b07a5dbcb7d8fb1ba136eeef61c13d73d7a346e2a`. Die nachfolgend ausdrücklich beauftragten Kalender-/PC-Erweiterungen verändern Appinputs. Der finale Stand benötigt daher einen neuen Freeze, frische Gesamtprüfungen und einen neuen sauberen Release-View; frühere Signiergates werden nicht gelockert.

**Ergänzender Soll-/Ist-Abgleich:** [Offene Entwicklungen](OFFENE_ENTWICKLUNGEN.md) korrigiert die zu breite frühere v7-Abschlussaussage. Insbesondere MO-04 (PC-Morgenanzeige) und AB-04 (Wenn-dann-Satz auf PC-Karten) sind trotz vorhandener Übertragungsfelder noch nicht vollständig dargestellt. Weitere Komfort-/Kannmodule sind getrennt aufgeführt. Die anschließende ausdrückliche Freigabe aller offenen Entwicklungen am Beginn dieses Plans erweitert diesen früheren Scope. Kostenpflichtige Dienste oder nicht vorhandene Kontozugänge werden dadurch nicht aktiviert.

## Google Play – Uploadworkflow nach Secret-Einrichtung (10.11.2026)

**Abgeschlossen – Kontoanbindung und identischen Bestand tatsächlich bestätigt:** [Lauf42721896696](https://github.com/frnkrm/anker/actions/runs/42721896696) auf `d1ff7b90035786e4d0411431dbac4d3a216c1041` ist mit beiden Jobs grün. `already-active`: Google bestätigt im internen Track genau den bereits aktiven `completed`-Release16 mit passender freigegebener Bundle-SHA. Kein neuer Upload, Trackwechsel oder Commit; keine öffentliche oder neue Testveröffentlichung durch diesen Auftrag. Die vorherigen roten Läufe waren Bestandsschutz vor dem damals noch unbekannten aktiven Release, kein Produkt-CI-Fehler. [Nachweis](PLAY_CODE16_KONTO_NACHWEIS.json). Testerlisten, Play-App-Signieridentität und konkrete Handyinstallation bleiben gesondert und unverändert. Die folgenden Versuchsbeschreibungen bleiben als Verlauf erhalten.

**Nutzerstand:** Die Play-Console-App wurde laut Nutzer angelegt; das angeleitete Repository-Secret `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` ist angelegt. Der ausdrückliche Uploadauftrag besteht weiter. Ein neuer GitHub-Workflow führt den bereits signierten Code16-Stand zunächst als internen Entwurf zu Google; keine öffentliche oder gestartete Testveröffentlichung daraus abgeleitet.

**Implementiert und lokal geprüft:** Zweijob-Workflow mit fester App-/CI-/Artefaktfreigabe, nach Diagnose und rein lesendem Bestandspfad 38 Upload-, 24 OAuth- und 30 Workflowtests (**92**), realer Actionlint-Prüfung und vollständiger echter AAB-Übergabeprüfung. Standard-Servicekonto-JWT-Bearer, feste Android-Publisher-Scope, keine Delegation oder zusätzliche IAM-Rollen; Secret/Token nur im jeweiligen Schritt. `internal`/`draft`, Idempotenz/Bestandserhalt, keine Mutationsretries, `ERROR_IF_IN_REVIEW` gegen Abbruch laufender Prüfungen, Readback statt Erfolg aus bloßem Commit. Appcode, Version, B4, Datenmodelle, 103 Geräteprüfungen und APK bleiben unverändert. [Ablauf, feste Grenzen und Prüfbezug](GOOGLE_PLAY_UPLOAD_WORKFLOW.md).

**Tatsächlicher Runner-/Google-Nachweis:** [Lauf42720560496](https://github.com/frnkrm/anker/actions/runs/42720560496), Quelle `55a383fb5ad9c62aa4233bce2f6958716326fef4`, main/push: Vorprüfungen, Secret-Verfügbarkeit und OAuth erfolgreich; lesender API-Zugriff erfolgt. Sicherer Stopp `EXISTING_RELEASE_CONFLICT` vor Bundleupload, Trackänderung und Commit. Der erste Fehler unterscheidet noch nicht zwischen aktivem Release und unerwarteter Entwurfsform; kein gespeicherter Draft behauptet. Ergänzung: eng gefilterte Trackzustände/Versionsnummern im Bericht und öffentliche Annotation, ohne Abschwächen der bestehenden Prüfungen. Ein zweiter tatsächlicher Versuch soll den konkreten Bestand klären.

**Zweiter tatsächlicher Versuch:** [Lauf42721343910](https://github.com/frnkrm/anker/actions/runs/42721343910), Quelle `19115e2a6b4ddab0c9f06480f591e007805a9fef`, bestätigt genau einen internen `completed`-Release mit Version16. Der damalige Draftpfad stoppt deshalb vor Upload/Änderung/Commit. Ergänzung: diesen bestehenden Einzelrelease ausschließlich bei passender Bundle-SHA als rein lesendes `already-active` bestätigen. Kein Herabsetzen auf Entwurf oder neue Veröffentlichung. Der tatsächliche Bundleidentitätsnachweis erfolgte im erfolgreichen abschließenden Runnerlauf; Geräteinstallation, Testerzugang und Googles App-Signierzertifikat werden nicht daraus abgeleitet.


## Google Play – Erstupload vorbereiten (09.11.2026)

**Neuer ausdrücklicher Auftrag:** Anker in das vorhandene Google-Play-Console-Konto hochladen. Nutzer bestätigt: Entwicklerkonto vorhanden, Anker noch nicht angelegt. Für diesen Auftrag ist ein unveröffentlichter interner Testentwurf vorgesehen; daraus wird keine öffentliche Storefreigabe, Zahlung oder private Schlüsselübertragung abgeleitet.

**Erledigt:** Aus dem unveränderten geprüften Code16-Stand ein Android App Bundle gebaut, mit vorhandenem B4 signiert und mit echtem Bundletool, unabhängigem JarFile-Verifier, Web-/DEX-/JNI-/16KB-Abgleich sowie tatsächlichem öffentlichen ZIP-Download geprüft. Die 197 frischen Code16-JUnit werden anhand identischer Inputs ausdrücklich wiederverwendet; kein neuer Testlauf behauptet. APK/Version/Signatur und Nutzerdaten unverändert. [Uploadpaket, Nachweise und genaue Grenzen](GOOGLE_PLAY_CODE16.md).

**Noch offen / tatsächlich blockiert:** Kein Google-Login oder Play-API-Kontozugriff eingerichtet, Google-Ziele vom aktiven Netzwerkproxy mit CONNECT 403 abgewiesen, kein Desktop-Bedienwerkzeug verfügbar. Google-Domain-Erweiterung nur als Entwurf gespeichert, nicht angewendet. Keine Console-App erstellt, kein authentifizierter Upload versucht, kein Release angelegt oder eingereicht. Die App-Signierung muss in der echten Console für den bestehenden B4-Schlüssel passend eingerichtet werden; ein JAR-signiertes Uploadbundle allein erledigt keine Play-App-Signing-Aufnahme. Kontoinhaberaktion/Zugang sind für die Fortsetzung notwendig.


## Code16 – Weckerverlauf, selektiver Debugexport und Schlafhinweis (09.11.2026)

**Auftrag und Baseline:** Der Nutzer hat einen nicht wahrgenommenen Morgenwecker sowie einen ausgebliebenen Rückweg aus einem Samsung-Spiel mit gedimmtem Touchschutz gemeldet. Er möchte ein lokales Log und einen Export mit selbst gewählten Log- und Einstellungsbereichen. Ausgang ist der abgeschlossene Code15-Stand `53aca2207479505a4cd4054aaa96f54ac15c9759`; Ziel **1.5.0-rc.2 / Code16**, weiterhin Anker und dieselbe App-Kennung. Der frühere Morgen lässt sich ohne damaliges Journal nicht nachträglich rekonstruieren. Samsung-Touchschutz ist ein plausibler Einfluss auf Display-/Vordergrundverhalten, keine bewiesene Ursache für einen ausgebliebenen Weckerton.

| Delta | Integration in den vorhandenen Ablauf | Konkreter Prüfnachweis / Gerätegrenze |
|---|---|---|
| Weckweg ist nachträglich nicht nachvollziehbar | `NativeDiagnosticModel`/`NativeDiagnosticJournal`: erlaubte technische Codes zu Planung, Zustellung, Dienst, Audio, Beenden und Systemänderungen; sieben Tage/800 Einträge. Eigene gerätegeschützte Preferences und begrenzte Schreibqueue, getrennt vom kritischen Alarmspeicher; `AlarmController` bleibt alleiniger Besitzer | `NativeDiagnosticModelTest.kt`, `NativePreferenceFilesTest.kt`; tatsächlichen Ton weiter in G1 beobachten. Aufzeichnung beginnt erst mit dem Update |
| Fehler nach erfolgreichem Playerstart bleiben ohne Ersatz | `AlarmService` behandelt `OnError` mit nächster Quelle/erzeugtem Ersatzton; nur aktuelle Player-/Alarmidentität, gültige Audiofreigabe und ursprüngliche Restlaufzeit erlauben weitere Wiedergabe | `AlarmPlaybackModelTest.kt`: veralteter Callback, Stopp, Austausch, fehlende Freigabe und Zeitlimit. Modelltest ersetzt keinen Android-MediaPlayer-/Hörversuch |
| Debugdaten sind bisher nur als breite Sicherung verfügbar | `core/diagnostics/` projiziert feste Freigaben, `platform/diagnostics.ts` liest verfügbare native Angaben, `/diagnose` liefert Auswahl/Vorschau/Dateiexport. Keine zweite Datenbank oder Planung; keine automatische Übertragung | `core/diagnostics/diagnostics.test.ts`, `platform/diagnostics.test.ts`, `e2e/diagnostic-export.spec.ts`: Bereichs-/Zeitwahl, fehlende/corrupte Daten, Datenschutz, Android-Lesegrenzen und Browserexport. G1 ergänzt die echte Dateiauswahl |
| Ein sichtbares, nicht interaktives Display kann als ausgeschaltet gelten; Vordergrundanforderung allein belegt keinen Erfolg | CPU-Wecktermin für den stummen Hinweis; Displayzustand getrennt von Interaktivität, unbekannter Displayzustand mit bestehender Interaktivitätsauskunft als Fallback. Tatsächliches `onDraw`, höchstens zwei automatische Öffnungsversuche, Vordergrunderfolg erst durch App-Resume | `BedtimePromptModelTest.kt`, `BedtimePromptDeliveryTest.kt`; G96/G101 vergleichen normalen Bildschirm, ausgeschaltet/gesperrt und freiwillig Samsung-Spiel-Touchschutz. Keine Schutzumgehung oder garantierte Spielminimierung |

**Exportentscheidung:** Standardmäßig letzte 24 Stunden, Wecker + stummer Schlafhinweis + Systemereignisse und aktueller technischer Status; alle Einstellungsgruppen abgewählt. Optional sieben Tage/eigener Zeitraum, Alltags-Erinnerungen/PC und getrennte Wecker-, Schlaf-, Routinen-, Erinnerungs-, Darstellungs- oder Wochenarbeitszeitstruktur. Kategorieabwahlen gelten auch für ihre aktuellen Statusdaten, und die Statuswahl kann vollständig entfallen. Keine privaten Texte, Aufgaben-/Schrittkennungen, Orte, Medikamenten-/Schlaf-/Health-Protokolle, QR-Inhalte, Schlüssel, Pins, Tokens oder Audio-URIs. Routinen enthalten nur Positionen, Dauern und Kernschrittflags. Die JSON-Datei enthält ein Auswahl-/Auslassungsmanifest und App-/Build-/Quellbezug; sie ist keine Datensicherung.

**Ehrliche Beleggrenzen:** Planung ≠ zugestelltes Wecksignal ≠ Playerstart ≠ hörbarer Ton ≠ Aufwachen. Angeforderter Vordergrund ≠ tatsächlich fortgesetzte App; gezeichnetes Fenster ≠ garantierte Sichtbarkeit über einem Systemfenster. Aktuelle Einstellungen/Status sind keine historische Konfiguration, `observedAt` kann später als das Ereignis liegen. Wartende/verworfene Journaleinträge, Prozessende, Aufbewahrung und Geräteuhrkorrekturen können Lücken hinterlassen; Fehlstellen beweisen keinen stummen Alarm.

**Status: implementiert, automatisch geprüft und bereitgestellt.** Quelle `4d8eaa1cd1dc463e3ce9032779d857a215d020fc`, Laufzeitkennung `9786f18293f2eb5d9c3e61098cb03c07ad8e3e5cebcaca0c1c583e0bd9ea5ada`, **1.5.0-rc.2 / Code16**, Name Anker und Paket `de.frnkrm.anker.mobile`. **1.095 Logik-/271 Browser-/197 frische Android-JUnit-/89 PC-Pythonfälle**, 5 Paket-/Installer-, 19 klassische PC-/36 Updatefälle grün; TypeScript und Build erfolgreich, Lint 0 Fehler/1 bestehende Warnung. [GitHub-CI](https://github.com/frnkrm/anker/actions/runs/42619085381) bestätigt den exakten main/push-Stand mit allen drei Jobs. Beide nativen Compile-/Manifestvarianten, Release-Lint und alle 68 im Browser geprüften Produktionsdateien bytegleich im APK; signierte Nutzdaten/16KB-Ausrichtung erneut geprüft. [Signierter Download](UPDATE_CODE16.md), [Gesamtnachweis](ANKER_CODE16_NACHWEIS.json). Kein neuer Schlüssel, Tag, Store-Release oder PC-Paket veröffentlicht. Ergebnisse der frühen Arbeitsbäume werden nicht zur Gesamtsuite addiert. **Echte Geräteprüfung bleibt offen:** Galaxy S26 Ultra, Ton, Spiel-Touchschutz, Display aus und Standby. Keine Beobachtung wird aus einem Playerstart oder Systemstatus erfunden; Code15-Belege bleiben historisch.

**Testumfang erhalten:** G1, G96 und G101 sind im bestehenden Katalog ergänzt; weiterhin genau 103 IDs, sechs kurze Updateprüfungen und sieben v7-Stationen G97–G103. Alte Ergebniszellen und lokale Berichte bleiben unverändert, keine neuen automatischen Geräte-Häkchen. Der geänderte Katalog ist in der geprüften Laufzeitkennung und APK enthalten; nach dem Freeze wurde er nicht verändert.

**Dokumentationsprüfung:** Der bestehende Katalog-/Berichtsparser-Test `src/core/deviceTests.test.ts` besteht mit **6/6 Fällen**. Separater Vergleich gegen `d894582`: alle 103 eindeutigen IDs und ihre bestehende Bereichsreihenfolge erhalten, nur Vorgehen/Erwartung von G1/G96/G101 angepasst, sämtliche historischen Ergebniszellen bytegleich; sieben v7-Stationen erhalten. `git diff --check` ohne Befund. Das sind Dokumentations-/Katalogprüfungen, keine Geräteergebnisse.

## v7-Updateauftrag – vollständiges Paket bereitstellen (09.11.2026)

Der Nutzer hat die durchgehende Fertigstellung und Updatebereitstellung jetzt ausdrücklich beauftragt. Ausgang ist der saubere lokale Abschluss `c996171`. Sicherung: `/workspace/.cache/anker/v7-followup/pre-update-c996171.tar.gz`, SHA256 `a516a9ee887843d07e8d17b8d93d74218fe14b71cde2c7cf2da297c78294ec13`. Der vorherige Abschnitt „keine neue APK“ dokumentiert den früheren, engeren Auftrag und blockiert diese neue Freigabe nicht.

**Abgeschlossen und bereitgestellt:** AB-05 (Abendlicht) und AB-06 (Handy-PC-Hinweise nur bei passender Bestätigung entlasten) ergänzen den vorhandenen Erinnerungsweg. MO-03 liefert freiwillige lokale Health-Connect-Schlafvorschläge; keine automatische Übernahme, keine Synchronisierung, eigene Einträge geschützt. Das Windows-Quellpaket hat einen geprüften Installations-/Start-/Updateweg und eine deterministische Paketprüfung. Android **1.5.0-rc.1 / Code15**, Name **Anker**, gleiche Paketkennung und tatsächlich geprüfte bestehende B4-Signatur. Nutzerdaten, Schlüssel und alte Geräteberichte bleiben erhalten. Umsetzung in getrennten Arbeitsbäumen, nacheinander nur durch Root integriert. [Geprüfte Downloads](UPDATE_V7_CODE15.md), [Gesamtnachweis](ANKER_V7_UPDATE_NACHWEIS.json).

**Gezielte Integration vor Gesamtprüfung:** 48 kombinierte Logik-/Store-/Facade-/Katalogfälle und sechs Produktionsbrowserfälle grün; darunter beide neuen Optionen, direkte Vorlauf-Eingabe und alle Einstellungsfelder einschließlich Begleitung bei 320/390 px sowie 100/160 Prozent Schrift. Fünf Paket-/Installerfälle mit vorhandenem PowerShell grün. Ein enger unabhängiger Review fand einen ACK-Wechsel während der Queue-Aufteilung und eine zu frühe Reaktivierung nach Uhr-Rückstellung. Ein gemeinsamer unveränderlicher Scheduler-Snapshot und eine Untergrenze am Originaltermin beheben beide; drei neue gezielte native Regressionen grün. Der erste neue Layouttest verwendete einen falschen Testdaten-Feldnamen und der erste lokale Installerlauf fand PowerShell ohne PATH-Ergänzung nicht; die Fehlprotokolle bleiben erhalten. Keine gelockerten Tests oder Retries. Jetzt folgt die frische gemeinsame Abschlussprüfung auf dem eingefrorenen integrierten Stand; die gezielten Zahlen werden nicht zur Gesamtsuite addiert.

**Liefer-Gates erfüllt:** Quelle `0c3ac21a537fa95e686de53ab95ca4476af9d39c`, Laufzeitkennung `0d550798869cb1d8c6c83a84a401b5bed422a60f3602f59a07d1775c865913ea`. **1.077 Logik-/267 Browser-/174 frische JUnit-/89 Python-/5 Paketfälle**, 19 PowerShell-/36 Updatefälle, TypeScript/Build/Lint grün (eine bekannte Warnung). Native: 680 Aufgaben frisch, beide Compile-/Manifestvarianten, Release-Lint und alle 66 Browser-Webdateien bytegleich im APK. [CI42607136664](https://github.com/frnkrm/anker/actions/runs/42607136664) bestätigt exakt diesen main/push-Stand, 1.077/267 und beide PC-OS-Jobs. APK mit demselben B4-Schlüssel signiert, v2/v3 und zusätzliche JAR-Signatur separat verifiziert, Payload/Metadaten/16KB unverändert geprüft. Neue Downloadbranches getrennt von main: `download-anker-v7-code15-20261109` und `download-anker-pc-v7-20261109`; beide vollständig im Browser heruntergeladen, CRC und sämtliche Dateien bytegleich. Keine Tags oder Store-Releases. Eine erfolgreiche Softwareprüfung setzt keine Geräte-Häkchen.

**Verbleibender Nutzerweg:** [Handy-ZIP](https://codeload.github.com/frnkrm/anker/zip/refs/heads/download-anker-v7-code15-20261109) entpacken, **Anker.apk → Aktualisieren**. Der vorhandene Code14-Download ist historisch. Die sieben bestehenden G97–G103 sind aktualisiert, 103 IDs und alte Berichte erhalten; echte Galaxy-/Windows-/LAN-/Audio-/Standby-/WoL-Prüfungen bleiben offen. Die damalige Anweisung weiter unten, erst eine v7-APK zu beauftragen, ist durch diesen abgeschlossenen ausdrücklichen Updateauftrag erledigt.

**Unverändert bedingte Extras:** PC-14 Relay setzt ausdrücklich eine eingerichtete Supabase-Instanz voraus; diese liegt nicht vor und wird durch einen APK-Auftrag nicht kostenpflichtig eingerichtet. MO-05 verlangt ausdrücklich nur eine Machbarkeitsnotiz, keine neue Licht-Hardware. Der Windows-Begleiter erhält einen vollständigen manuellen Updateweg; ein automatischer Download-/Ausführungskanal und eine kostenpflichtige Windows-Codesignatur werden nicht still aktiviert.

## Anker v7 – PC-Begleiter, Abend und Morgen (09.11.2026)

### Erneuter Auftragsabgleich und gezielte Folgekorrekturen

Der erneut angehängte Auftrag ist bytegleich (`3fbcae2adf023dcedb3e551070ac20522fc8f7e4d3167ee85f762868499f2554`). Ausgang dieses Folgeaudits ist `ad91ca2`; alle 368 Laufzeit-Eingaben und 63 Produktionsdateien stimmten vor Änderungen mit den bisherigen Nachweisen überein. Die bisherigen Abschlusszahlen darunter gelten weiterhin für ihren damaligen Stand, nicht als frische Prüfung der folgenden Korrekturen.

| Konkretes Delta | Integration ohne neue Planungsdatenbank | Neuer Nachweis |
|---|---|---|
| PC-Fortschrittsleiste verschwindet bei leerer Speicherfrist; Overlay ohne Phasentitel/Sekunden | Anzeige verwendet verbleibende Abendzeit bis zum Übergang, danach die echte Speicherfrist; Titel und Sekunden werden aktualisiert | Engine-geformte UI-Grenztests, echter 60→59→0-Verlauf ohne Windows-Systemwirkung |
| Verschiedene PC-/Bettzeiten überspringen T10 | Gewählte v7-Abendfolge über optionales `bedtimeSequence` an Bett binden; normaler PC-Stopp behält seine Zeit und vollständige Vorphasen | Beide Zeitmodi und Verlängerungen in denselben Python-/Wire-Prüfungen |
| Automatische PC-Nacht ohne Handy-Bett-QR verhindert QR-Verlängerung | Frischer authentifizierter PC-ACK ergänzt den bereits vorhandenen Handy-Nachtbeleg; QR, Zustimmung, Sitzung und ursprüngliche Frist bleiben verpflichtend | Native Gate-Grenzfälle, verspäteter ACK und verschlüsselte Serverfälle nach 04 Uhr |
| +15 Bettverlängerung erhält erneut Bildschirm-aus-Puffer | Explizites `extended.anchor=bed` auf vorhandenes `lateUntil` zurückführen; vorhandener Planner bleibt maßgeblich | Tatsächlicher Planner-Rundweg, Mitternacht, neue Handywahl und atomarer Retry/Replay |
| Morgen-Zombie verkleinert auch den Abend | Morgenumfang im vorhandenen Override/Fokus begrenzen; Abend-Fokus/IDs/Haken/Spielstand und alte Unterstützung erhalten | Planner-/Store- und bestehende Routine-Layoutfälle |
| Unerledigter Morgen verdrängt T30/T10/Hard-Cut | Bestehendes Morgenanzeigefenster beachten; offene Daten nicht erledigen oder löschen, echte Nachtbindung erhalten | Uhrverlauf bis zum Abend und persistierter offener Fokus |

**Status der Folgekorrekturen:** implementiert und gemeinsam lokal automatisch geprüft auf `7cccb464b6df0132b76abfbe991a5a16eb7136a5`, Laufzeitkennung `78f5e674939bed16a04877835c83efba5602a6f550b8879eca08ecb730b14590`. **1.043 Logik-/265 Browser-/167 frische Android-JUnit-/83 PC-Pythonfälle**, verschlüsselte Node↔Python-Schleife, 19 klassische PowerShell-/36 Updatefälle grün. Keine Browser-Retries, Flakies oder Skips; 369 Laufzeit-Eingaben und 63 tatsächlich geprüfte Produktionsdateien mit der nativen Prüfung bytegleich. TypeScript/Build grün, Lint ohne Fehler mit einer bekannten Warnung. [Frischer Gesamtnachweis](ANKER_V7_FOLGE_NACHWEIS.json), [Native-Inputs und Berichte](ANKER_V7_FOLGE_NATIVE_NACHWEIS.json), [Grenzen und Zuordnung](ANKER_TESTNACHWEISE.md#v7--folgeaudit-und-korrigierter-gemeinsamer-stand). G100–G102 wurden innerhalb der vorhandenen sieben Prüfcluster aktualisiert; keine neuen Testpflichten oder automatischen Geräte-Häkchen. Echte Samsung-/Windows-/LAN-/Audio-/Standbyprüfungen bleiben offen. Keine neue APK, Veröffentlichung, Signatur oder Version abgeleitet.

### Ursprünglicher v7-Abschluss vor den Folgekorrekturen

Die folgenden Ausgangs- und Abschlussangaben dokumentieren den ursprünglichen v7-Aufbau. Der aktuelle korrigierte Softwarestand und seine neu ausgeführten Prüfungen stehen darüber; frühere Nachweise werden nicht überschrieben.

**Phase 1 abgeschlossen; Phase 2–4 implementiert und lokal gemeinsam automatisch geprüft.** Ausgang `main`/`0084063345791302bb414d930ee066d777dc57cf`, App 1.4.0-rc.1/Code14. Root-Arbeitsbaum war sauber. Keine geltende AGENTS-Datei vorgefunden; kurze Verweisdatei neu angelegt. README, CLAUDE, Struktur, Anleitung, Changelog, aktueller Plan und v7-Anhang geprüft; bestehender Daten-/Wecker-/Fokus-/PC-Pfad an konkretem Code auditiert. Der Anhang liegt bytegleich unter `docs/auftraege/ANKER_ENTWICKLUNGSAUFTRAG_v7_PC.md`. Sicherung des getrackten Ausgangscodes: `/workspace/.cache/anker/v7/baseline-main-0084063.tar.gz`, SHA256 `fe04d501f291e97e3397fa5ac4f53725c936f94cfda078f122fbeea2ddf87f79`. Kein Export vom Handy, keine Änderung seiner Daten. **Kein Versionswechsel, neuer APK-Build zur Verteilung, Signieren, Push oder Release aus diesem Auftrag abgeleitet.**

**Arbeitsverzeichnis/Branch:** `/workspace/anker`, `entwicklung/anker-v7-pc`. Reine Baseline im detached Worktree `/workspace/anker-v7-baseline`. Kern, Android, PC-Begleiter, PC-Transport und UI schreiben ausschließlich in eigenen v7-Worktrees und werden nacheinander integriert. Keine parallelen schreibenden Agenten im selben Arbeitsbaum.

### Verbindliche Entscheidungen bei widersprechenden Vorgaben

| Konflikt | Gewählte Integration |
|---|---|
| Anhang Tauri/`desktop/`, direkter Auftrag bevorzugt Python/`pc-companion` | Python-Begleiter unter `pc-companion/`; bestehender TS/React-/Kotlin-App-Stack bleibt. Kein zweites Desktop-Produkt. |
| Anhang nur gepinntes HTTPS, direkt Echtzeit-WebSocket | WSS mit gepinntem TLS-Blattzertifikat, mDNS `_anker._tcp.local.` und REST-Healthcheck. Der Server unterstützt zusätzlich verschlüsseltes POST; Android nutzt WSS mit Reconnect und keinen automatischen REST-Datenfallback. Kein Klartext und kein Pflichtserver. |
| Anhang Wecker unverändert, direkt neue Morgenverkettung/Anti-Relapse | Bestehender AlarmController bleibt alleiniger Besitzer. Neue Optionen ausdrücklich aus; bestehende Vorwecker-/Wachheits-Identitäten, QR/Rechnen/Notfall und SmartWake-Absicherung bleiben. |
| Anhang keine roten Farben, direkt rote OLED-Nacht/Depletion-Timer | Optische Führungsvariante freiwillig; Rot bezeichnet Zustand/Restzeit, nie Verspätung oder Schuld. Normale Themen und Schriftwahl bleiben. |
| Anhang freie Verlängerung, direkt Hardware-Notverlängerung und Sperrwächter | Standardmodus erlaubt freie Verlängerung. Strenger Modus benötigt eigene Wahl am Handy und PC; signierte zeitlich begrenzte Notverlängerung nur nach Handy-Hardwareprüfung. Begleiter bleibt beendbar, keine Hardwaretasten-/Administrationssperre. |
| Direkter Beispielbefehl `shutdown /s /t 30` vs. Bestand schützt ungespeicherte Programme | Eigener 60-Sekunden-Speicherhinweis, danach optional `/s /t 0`, niemals `/f`. Windows-Anmeldung wird nicht fernentsperrt; Morgenabschluss beendet nur den Wieder-Sperrwächter. |
| Automatischer Fokusstart vs. „ersten Schritt nicht gestartet“ | Automatischer Countdown beweist keine reale Handlung. Auto-Zombie orientiert sich an ausbleibender bewusster Interaktion/Schrittbestätigung und ist gesondert abschaltbar. |
| Privater Brain-Dump vs. morgens am PC zeigen | Notiz im vorhandenen lokalen `tomorrowSteps`; PC-Übertragung nur mit eigenem Freigabeschalter. Standardmäßig nur Zeiten, Zustände und Schrittnummern. |

### Technische Delta-Matrix

Status: **V** vorhandenen Pfad wiederverwendet · **I** implementierter Codepfad · **T** automatisch geprüft; konkreter gemeinsamer Nachweis im Testprotokoll · **O** offen/zurückgestellt · **X** echte Geräte-/externe Prüfung. Automatische Ausführungen stehen ausschließlich im [Testprotokoll](ANKER_TESTNACHWEISE.md#v7--audit-baseline-und-gemeinsame-regression). Diese Matrix ist keine zweite Produktplanung.

| IDs | Bestand / Integration | Aktueller Status und Nachweis-Gate |
|---|---|---|
| P00 | Code14 eingefroren, Paketlock und 630 tatsächlich installierte Versionen geprüft | Abgeschlossen: 912/912 Vitest, 122/122 frische JUnit, 19 PC-/36 Updatefälle; Browser 247/248 mit erhaltenem Nachtlabel-Befund P00-B01. Keine grüne Baseline behauptet |
| PC-01/09/10/12, P02/P08 | Python `pc-companion/`, Tk/Tray, Windows-Adapter, DPAPI, Benutzer-Autostart und eigener CI-Pfad | I – Quellen und simulierbare Grenzen vorhanden. Kein signierter Windows-Installer; echte Installation, Skalierung und Systemeffekte X |
| PC-02/03/04, P01/P03 | `core/pcLink`, v3-Fixtures, AES-GCM/ECDH/HKDF, einmaliger QR+PC-Bestätigung, mDNS und gepinntes WSS | I – passende TS/Kotlin/Python-Verträge. Android-Daten über WSS+Reconnect; POST/v3/link nur zusätzlicher Serverendpunkt, kein behaupteter Native-Fallback |
| PC-05/08/13, P04/P06 | Handyplan/Revision → aktueller ACK; dauerhafte PC-Outbox → atomare Store-Wirkung/Receipts; native Geheimnisse außerhalb Backup/Sync | I – Empfang und Live-Verbindung getrennt, private Texte eigens freigegeben. Echte LAN-/Standby-Kopplung X |
| PC-06/07/11, P05 | Countdown/Schleier, optionale Sperre/Ducking, eigene mindestens 60 s Schonfrist; Altpaket-Konflikt verhindert Doppelwirkung | I – Windows-Adapter injizierbar, Normalmodus frei verlängerbar; begrenzter strenger Wächter nur gesondert gewählt. Vollbild/Session/Audio X |
| AB-01/02/03/04/07 | `tomorrowSteps`, `adjustDay` und vorhandener Abendübergang; PC-Speicherpunkt, Dämmerung und lokaler Wenn-dann-Plan | I – keine zweite Notiz-/Planungsdatenbank; Notiz-/Ereignis-/Verlängerungsfälle der Gesamtregression zuordnen |
| AB-05/06 | Zusätzliche Soll-Extras des Anhangs: Abendlichthinweis und Empfangs-abhängige Entlastung von Handy-PC-Hinweisen | O – gegenüber dem direkten 30/10-Minuten-Auftrag zurückgestellt: kein zusätzlicher Hinweisstapel und keine automatische Unterdrückung normaler Handy-Erinnerungen vor echter PC-Geräteprüfung. Die gewählte v7-T30/T10-Serie ersetzt bereits die alten doppelten Abendserien |
| MO-01/02/04, VI-01/02/03/04, P07 | Bewusste Licht-Vorlage, `/rhythmus` mit7/14 Tagen, bestehender Ring, Morgen-Countdown und Tray | I – Plan und tatsächliche Einträge getrennt; keine automatische Routinenänderung. Darstellung320 px/160 % automatisch, echte Skalierung X |
| Direkt: Circadian UI/Depletion | Vorhandene Tokens, FocusFrame und RingTimer statt neuer Timer-Engine | I – freiwilliges Cyan/Amber/OLED, maximal reduzierte Nachtansicht und reduzierte Bewegung; Farben erledigen nichts |
| Direkt: PaceKeeper/Schlafaudio | Lokale Stimme/Audiopriorität, `RoutinePaceKeeperService`, begrenzter `SleepAudioService` | I – Schwellen, Deduplizierung, Pause, Deadline und Alarmvorrang in Modellen prüfbar. Tatsächliche Stimme, Vibration, Ausblendung und Hörbarkeit X |
| Direkt: Zero-Gap/Anti-Relapse | V: QR→Fokus; I: dauerhafte atomare Morgenübergabe, nativer Einmalbeleg, Wieder-Klingeln über denselben AlarmController | I – DB-Fehler/Crash/Duplikat/04:00 ohne falschen Schrittabschluss. Ein-Tipp-Wachbestätigung, kein neuer Step-Counter. Echtes erneutes Klingeln X |
| Direkt: Zombie/Abendphasen | `core/guidance` als Planprojektion; essentielle Schrittflags, lokaler Nachtfakt und signierter QR-Notverlängerungsbeleg | I/T – keine Überschreibmigration; leere/ausgelassene Schritte erzeugen keinen echten Morgenabschluss. T30/T10 im bestehenden nativen Reminderpfad integriert; echte Zustellung X |
| PC-14/MO-03/MO-05, P09 | Relay/Health-Schlafimport/Lichtgeräte | O – Kann-Module bzw. Machbarkeitsnotiz; keine externe Aktivierung und keine zusätzliche Schlafberechtigung ohne eigenen Auftrag |
| P10 | Gemeinsame Regression und Abschlussdokumentation | I/T – Dokumentation, Setup/Vertrag und sieben Stationen97–103 vollständig; 1.017 Logik-/263 Browser-/161 frische Native-/72 Pythonfälle plus 19 PC-/36 Updatefälle grün, konkrete Quellbindung im Testprotokoll |

### Integration und verbleibende Gates

1. **P00 abgeschlossen:** eingefrorene Baseline mit unverändert erhaltenem Fehlerbeleg und unabhängigen Native-Inputs. Auf `npm ci` wurde im Baseline-Worktree bewusst verzichtet, um die gemeinsam genutzten installierten Abhängigkeiten nicht zu verändern; Lockhash und alle erforderlichen physischen Versionen wurden stattdessen geprüft. Dies ist als Abweichung protokolliert.
2. **P01–P07 implementiert und integriert:** ein Vertrag und ein Planner; native Belege erst nach durablem Store-Commit. Alle getrennten Worktrees nacheinander übernommen. Gemeinsame Logik-, Produktionsbrowser-, Python-/TLS- und frische Native-Prüfung bestanden; keine Modulzahlen zu einer angeblichen Gesamtsuite addiert.
3. **P08 Dokumentation/CI implementiert:** Python-Tests unter Linux und Windows als unabhängige Matrix konfiguriert; Linux mit gepinnten Abhängigkeiten ausgeführt. Eine konfigurierte Windows-CI ist noch keine tatsächlich ausgeführte Windowsprüfung. Benutzerinstallation ohne Admin/Firewalländerung dokumentiert. Neue Stationen nutzen vorhandene Testberichte, Historie und Export statt eines zweiten Modells.
4. **P09 zurückgestellt:** Relay, Health-Schlafimport, automatische Begleiter-Updates und echte Lichtgeräte bleiben ohne zusätzliche Aktivierung. Keine neue Schlafberechtigung oder kostenpflichtige Einrichtung.
5. **P10 Softwareprüfung abgeschlossen:** Lint/TypeScript/Produktionsbuild, 1.017 Vitest-/263 Browser-/72 Python-/161 frisch ausgeführte native Fälle, echte Node↔Python-TLS-Schleife sowie 19 PowerShell-/36 Updatefälle erfolgreich. Alle 63 geprüften Produktionsdateien bytegleich in der nativen Prüfung, 368 Laufzeit-Inputs abgeglichen; frühere Fehlerbelege erhalten. Quellen/Hashes im Testprotokoll und ANKER_V7_NACHWEIS.json.
6. **Echte Geräteprüfung X:** G97–G103 unter **v7 gemeinsam ausprobieren · 7 Stationen** verbinden Samsung und Windows. Alte G1–G96 und ihre Berichte bleiben unverändert. Installation, native Audio-/Hintergrund-/Sessionwirkung, LAN und WoL nur nach tatsächlich beobachtetem Versuch bestätigen.

**Bedienung/Architektur:** [PC_BEGLEITER.md](PC_BEGLEITER.md), [PC_LINK_PROTOKOLL.md](PC_LINK_PROTOKOLL.md). **Nächster Schritt:** Bereitstellung einer neuen v7-APK gesondert beauftragen und anschließend die sieben gemeinsamen Gerätecluster tatsächlich am Galaxy und Windows-PC prüfen. Der vorhandene Code14-Download enthält v7 noch nicht. Kein neuer Gerätebericht, Release oder Versionswechsel wird daraus abgeleitet.


## Gesamtauftrag v6: Baseline und aktueller Fortschritt

**UI-Gesamtauftrag Code 14, 08.11.2026 – implementiert und automatisch geprüft:** Beide UI-Aufträge zusammengeführt, drei Haupttabs und gebündelte Bereiche, gemeinsame Form-/Fokusbausteine, kompakte Routinen und rücknehmbare Listenänderungen. Anzeigename **Anker**, Version **1.4.0-rc.1 / Code 14**, bestehende Paketkennung und Signatur. Quelle `1e1f0218ddaf14fa25b4dff0d3d9a0cc6ffb324a`, Laufzeitkennung `46cc0637832d20687f2a246cd3dd13a69b08efde6f071f6756ab942aa86b3e87`. **912 Logikfälle, 248 Browserfälle in [grüner CI](https://github.com/frnkrm/anker/actions/runs/42451162451), 122 frisch ausgeführte native JUnit-Fälle, 36 Update-Mock-/19 PowerShell-Fälle und vier Parser erfolgreich; keine Browser-Skips oder Retries.** APK signiert, vollständig heruntergeladen und bytegleich geprüft. [Installation](INSTALLATION_ANKER_CODE14.md) · [Anforderungsmatrix und Abweichungen](UI_UEBERARBEITUNG_CODE14.md) · [Nachweis](ANKER_CODE14_NACHWEIS.json). Neue echte Geräteprüfungen bleiben offen; frühere Berichte und die folgenden Code-13-/E00-Absätze bleiben historische Belege.

**Abschluss RC6 / Code 13, 7. November 2026 – implementiert und automatisch geprüft:** Kompakte Routinekarten mit Dauer und Eingabe nebeneinander, sichtbarer Minimal-Version und Fußzeile für Griff, Pfeile und Entfernen. Normale Karten sind 220 Pixel hoch; Beschriftung und Einheit erhalten ihre echte Textbreite statt starrer Restspalten. Kein geänderter Planer-/Datenbestand. **875 Logik-/220 lokale und externe Browserfälle, 36 Signier-Mock-/19 PowerShell-Fälle grün, keine Skips oder Retries.** [CI28](https://github.com/frnkrm/anker/actions/runs/42405382711) auf exakt `855b0bef8c276f358ce4f7db5fa3ac1299ead2ae`, Quellkennung `4f90a1d9e60e53d1860cdbffdad95ee3b121ad5242ed629f32fbc7164c17399b`. Die 122 nativen JUnit-Fälle desselben RC6-Auftrags sind durch vollständige Native-/Test-/Dependencybytegleichheit wiederverwendet; alle drei DEX-Dateien und das binäre Manifest bleiben gleich, kein neuer Testlauf nach dem CSS-Fix behauptet. Release, gleiche B4-Signatur/v2/v3/16KB sowie [ZIP-Handydownload](INSTALLATION_ANKER_NEU.md) vollständig im Browser und bytegleich geprüft; [Nachweis](ANKER_NEU_RC6_NACHWEIS.json). G95 aktualisiert, frühere Testberichte erhalten. **Neue Samsung-Installation und Touchprüfung offen.** Die folgenden RC6-Absätze dokumentieren vorherige Zwischenstände.

**RC6-Nachkorrektur nach CI27:** Lokal 219/219, extern 218/219; ein echter Dauer-Umbruch bei 320 Pixeln/160 % Schrift wurde erkannt und bei 305 Pixeln verfügbarer Breite lokal rot reproduziert. Intrinsische Beschriftungs-/Einheitsspalten und das anpassbare Zahlenfeld beheben die feste Restbreite, ohne Texte, Touchflächen oder die Einzeiligkeitsprüfung zu verkleinern/lockern. 13 betroffene Produktionsfälle plus normalisierter Zusatzfall grün. Neue Gesamtprüfung umfasst220Fälle; Abschluss erst nach grüner CI. Native122Fälle werden für die unveränderten nativen/Test-/Abhängigkeitsinputs mit separatem Bytegleichheitsnachweis wiederverwendet, kein neuer Native-Testlauf behauptet. Neue Quellkennung `4f90a1d9e60e53d1860cdbffdad95ee3b121ad5242ed629f32fbc7164c17399b`.

**Kompakte Routinekarten, RC6 / Code 13, 7. November 2026 – implementiert:** Dauer mit direkter Eingabe und Einheit nebeneinander, sichtbare Minimal-Version und gemeinsame Fußzeile für Griff, Pfeile und Entfernen. Normale Karten sind 220 Pixel hoch, zwei Griffe ohne Scrollen erreichbar. Keine Änderung an Planer-, Speicher- oder Sortierlogik; Nutzerdaten bleiben erhalten. 875 Logikfälle und zwölf gezielte aktuelle Produktionsbrowserfälle grün; die bestehenden 13 Touchsortierfälle bestanden im ersten gemeinsamen Lauf. Tatsächliche Textgrenzen ergänzen die Flächenprüfung: kein umbrechender Griff, einzeiliges Dauer-Label, passende Einheit auch bei 320 Pixeln/160 % Schrift. Neue volle 219-Browserprüfung, frische native Prüfung und Remote-CI laufen noch; neue Samsung-Prüfung offen. Quellkennung `2d63c69417cc0620e97b43b1723768b1c043bac99bc2e46c0bf5e491abae4530`. G95 angepasst, keine neue Teststation. [Aufbau und Testpfade](UI_ROUTINEN_RC6.md).

**Download-Nachprüfung RC5, 7. November 2026:** Nutzer meldet eine volle Ladeleiste ohne gespeicherte APK. Raw-Datei erneut vollständig und mit richtiger Prüfsumme erreichbar, genaue Handyclient-Ursache offen. Der bevorzugte Download ist jetzt die ZIP des bestehenden Downloadbranches mit ausdrücklichem Attachment-Header: 21833772 Bytes, in Chromium vollständig gespeichert, CRC geprüft, enthaltene APK bytegleich mit der signierten Code12-Datei. Appcode, Signatur, Planer und Nutzerdaten unverändert; keine neue Version oder Release. [Download und Entpacken am Handy](INSTALLATION_ANKER_NEU.md). Tatsächlicher Samsung-Download bleibt bis Nutzerbericht offen; bisherige Geräteberichte unverändert.

**Erinnerungsantworten, RC5 / Code 12, 7. November 2026 – implementiert und automatisch geprüft:** Abend-Erledigt übernimmt offene aktuelle Planschritte, Vorwarnungen bestätigen dieselbe echte Handlung wie der Haupthinweis. Auf bestätigten Nutzerwunsch lässt Heute nicht offene Abend-Schritte für diesen Tag ohne neue Erledigt-Haken/XP entfallen; spätere echte Handlungen bleiben möglich. Listener-/Drain-Abschlussfehler und zurückkehrende Snooze-Stufen korrigiert, vorhandene atomare Queue/Receipts/Token wiederverwendet. **875 Logik-/215 vollständige Browser-/122 frische native JUnit-Fälle, 36 Signier-Mock-/19 PowerShell-Fälle grün, keine Skips oder Retries.** Beide AAR-/Kotlinvarianten, TypeScript, Lint, Release und echte APK-v2/v3-Signierung bestanden. [CI26](https://github.com/frnkrm/anker/actions/runs/42399563581) auf exakt `3ecbc198022eb89906a8e72107d245be7f8703bd`; Quellkennung `d3df94c5a1bc0ee42af11b87aaab7aca8eb8e8068618700b7ed9a6d1a480c96f`. [Signierter Handydownload](INSTALLATION_ANKER_NEU.md) vollständig erneut gelesen und bytegleich geprüft; [Nachweis](ANKER_NEU_RC5_NACHWEIS.json). G21/G67 erklären den gezielten Versuch, keine zusätzlichen Stationen oder automatischen Geräte-Häkchen. **Neue Samsung-Installation und echte Benachrichtigungsaktionen offen.** GitHub-Schlüsselübertragung beauftragt, aber wegen fehlender API-Netzfreigabe noch ausstehend. [Verhalten, Ursachen und Testpfade](KORREKTUR_ERINNERUNGSAKTIONEN_RC5.md).

**Neue Signierung und Handyinstallation, 7. November 2026 – implementiert und automatisch geprüft:** **Anker Neu 1.3.0-rc.4 / Code 11**, Paket `de.frnkrm.anker.mobile`, ist separat installierbar und mit dem ausdrücklich neu erzeugten Release-Schlüssel signiert. Die bisherige App bleibt erhalten; bewusster Restore übernimmt auch ältere eigene Einstellungen/Spielstände und erhält Berichtshistorie. Erste Planung und Fortschritt warten bis zur Einrichtung. **864 Logik-/211 Browser-/116 frische native JUnit-Fälle, 36 Update-Mockfälle grün**, keine Skips oder Retries. [CI](https://github.com/frnkrm/anker/actions/runs/42393476035) auf exakt `2fad314a8a131218df2fa62dfd545c82972a0b2b`; Quelle `46e13c2813340e5579d4351ebd35ec38d9d5de7976fe8fa625aa7c4f0bd04673`. Echte Signatur und öffentlicher APK-Download geprüft. [Handyinstallation und Datenübernahme](INSTALLATION_ANKER_NEU.md) · [Nachweis](ANKER_NEU_RC4_NACHWEIS.json). Neue Samsung-Installation, Übernahme und Zustellung bleiben als echte Geräteprüfungen offen. Privater Schlüssel nicht im Repo/Download; dauerhafte externe Sicherung noch offen. Historische RC3-Nachweise darunter bleiben erhalten.

**Updateprüfung und RC3-Erweiterungen, 7. November 2026:** Kompatible Abhängigkeiten, Audiofokus, Teilschritt-Timer, die Vorschau naher Arbeitsaufgaben und die Diagnose normaler Erinnerungen sind integriert. Hinzu kommen der bewusst gestartete stumme Schlafhinweis mit freiwilliger Fensterfreigabe, verständlichere und ausgerichtete Einstellungen, die rein lesende Zeitübersicht mit lokalem abgeleitetem `meta/time-catalog`-Cache sowie sechs Standardstationen und erhaltener Testberichtshistorie. Der manuelle GitHub-Updateweg nach einmaliger Signiereinrichtung und die Play-Roadmap sind vorbereitet; OCR, Hintergrundrauschen, größere Plattform-/TypeScript-Migrationen und neue Therapieinhalte bleiben bewusst zurückgestellt. **Finaler Stand: 1.3.0-rc.3 / Code 10, `20ee297dd7474ab500cc0d9f66396b60ad9141f8`; gemeinsame Prüfungen: 853 Logik-/209 Browser-/116 im selben RC3-Auftrag ausgeführte native JUnit-Fälle (für den Weblayoutfix mit identischen Inputs wiederverwendet), 19 PowerShell-Fälle und 34 Update-Mocktests grün; keine Skips oder Retries; CI: [vollständig grün](https://github.com/frnkrm/anker/actions/runs/42384529210) auf exakt `20ee297dd7474ab500cc0d9f66396b60ad9141f8`; Paket: [22207489 Bytes / geprüftes Update](UPDATE_RC3.md), SHA-256 `81aaea7818d58e254aacb215ec681132267003119a92c61c649c8f3e27833142`.** Neue Android-/Samsung-/Windowsprüfungen und echte Signierung/Installation werden nur nach tatsächlichem Nachweis bestätigt. [Überblick, Statusmatrix und nächste Handyschritte](UPDATEPRUEFUNG_RC3.md). Historische RC2- und Geräteberichte darunter bleiben mit ihrem bisherigen Buildbezug erhalten.

**Nachkorrektur 07.11.2026, implementiert und lokal geprüft:** Update **1.3.0-rc.2 / Code 9**, Quellkennung `b131b9b89e3d27fede35ec7d699950385d1917f2881e4445647fb7d46cb783f2`. Routinen lassen sich am Griff sortieren; stabile Messung, Abbruch, aktuelle Schritt-IDs und Speicherbestätigung bewahren Texte, Dauern und Minimal-Versionen. G95 führt direkt zu beiden Editoren. Der KI-Schalter erklärt fehlende Einrichtung und nächste Schritte, ohne Freigaben zu umgehen. **785 Logiktests und der vollständige Lauf mit 156 Browserfällen** grün, darunter 13 Routinen- und vier neue KI-Fälle; keine Skips oder Retries. Lint, TypeScript, Produktionsbuild und Android-Release-/Paketprüfungen bestanden. [GitHub-CI](https://github.com/frnkrm/anker/actions/runs/42314785412) auf `41b9521` vollständig grün:156 Browserfälle in4,3min. Öffentlicher ZIP-Download vollständig geprüft; echte Samsung-/Windows-/Anbieterprüfungen offen. E04–E09 bleiben implementiert. [Updateanleitung](UPDATE_ROUTINEN_RC2.md) · [Nachweis](KORREKTUREN_RC2_NACHWEIS.json).

**Aktuell 06.11.2026:** Die Softwareentwicklung E04–E09 ist abgeschlossen und gemeinsam geprüft. Update **1.3.0-rc.1 / Code 8**, Quellkennung `e8625c6f0443c315be57936c8b496037e4c5d72a8f917e8a6b23ae30925d843b`. [GitHub-CI21](https://github.com/frnkrm/anker/actions/runs/42289520357) ist für `240033c` vollständig grün: **139 Browserfälle**, Logik, Lint, TypeScript, PowerShell und Build. Lokal 780 Vitest-/87 native JUnit-/19 PowerShell-Fälle und Release-APK-Build grün. Zusätzliche gezielte Integration nach CI20:24/24 Fälle, keine Timeoutlockerung oder Skips. E09-Geräteanteil wie vom Nutzer gewünscht offen: zehn StationenG86–95, frühere Berichte erhalten. KI-/Verkehrsadapter implementiert, echte Anbieter nicht aktiviert; echte Android-/Windows-/Providerprüfungen offen. [Gemeinsames Update und PowerShell-Anleitung](UPDATE_E04_E09.md) · [Maschinenlesbarer Beleg](E04_E09_SOFTWARENACHWEIS.json). Historische Zwischenstände darunter bleiben als solche erhalten.

**E00 abgeschlossen:** tatsächlicher Branch `work`, HEAD `38da41ef78a68f3d5d9ea25e73e1d4cf946b9d36`, Ursprung `github.com/frnkrm/anker`, App `1.2.0-rc.1`. Vorhandene Änderungen und unversionierte Dateien sind Teil der Baseline, nicht zurückgesetzt. Kein Claude-Prozess festgestellt; nur der Hauptagent schreibt, Unteragent prüft lesend. Keine geltenden `AGENTS.md`/`AGENTS.override.md` an den übergeordneten oder relevanten Projektpfaden gefunden. `CLAUDE.md`, Projektanleitung, Struktur, Changelog, Plan und Fach­dokumentation gelesen.

**Sicherung vor Edits:** 221 Quelldateien samt vorhandenen Änderungen archiviert und jeden Inhalt anhand SHA-256 nachgelesen. Quellfingerabdruck `7062052bccfb03e8222d78f1980eead1e4543b899f03fbf9de4412be02b769d5`. Lokales Archiv/Logs: `/workspace/.cache/anker/e00-baseline-20261105T225426Z/`. Das ist eine Sicherung dieser Cloud-Arbeitskopie, kein Export der Daten vom Handy und keine dauerhafte externe Sicherung. Signierschlüssel und Windows-Ordner `D:\Projekt\Anker` liegen hier nicht vor. Keine Migration, Löschung oder Änderung bestehender Nutzerdaten für E00.

**Frische Baseline:** Lint, Typecheck, Produktionsbuild bestanden; 330 Vitest-Tests/22 Dateien, 20 Playwright-Tests, Android-Kotlin-Kompilierung und 44 ausdrücklich neu ausgeführte JUnit-Tests ohne Fehler/Skip. Befehle und Grenzen: [Testnachweise](ANKER_TESTNACHWEISE.md). Kein APK gebaut, kein Push/Release. Automatisierte Tests bestätigen weder zukünftige Hörbarkeit noch Sensorqualität auf der Matratze.

**Geräteberichte erhalten:** G1–59 bezeichnen die bestehenden Fälle in [GERAETETEST.md](GERAETETEST.md). Darunter sind echte Nutzerberichte aus früheren Builds, Teilresultate und offene Fälle. G47/48 bestätigen den AOD-Fix am 05.11.; die frühere pauschale Aussage „kein Handy-Test“ ist deshalb historisch. Keine neue Änderung gilt dadurch als am Gerät geprüft. Galaxy S26 Ultra laut Nutzer; genaue Android-/One-UI-Version offen.

### Delta-Matrix der E00-Baseline, vor E01

Status: **V** vorhanden und im genannten automatischen Umfang geprüft · **U** vorhanden, dafür kein spezifischer automatischer Nachweis · **T** teilweise · **F** fehlt · **K** Konflikt · **X** externe Voraussetzung. Ein V bedeutet nie automatisch „am Android-Gerät geprüft“. Prüfungen beziehen sich auf die E00-Baseline; Testdateien unter `src/`, Kotlin unter `android/app/src/`.

| IDs | Ist-Stand / konkrete Integration | Automatischer Nachweis / Gerät / nächstes Delta |
|---|---|---|
| AL-01 | T `AlarmModel`, `AlarmController`, `Receivers`: ein Besitzer, getrennte Arten | `AlarmModelTest` Identität/Duplikate; alte bereits unterwegs befindliche Intents nicht gegen aktuelle Occurrence geprüft → E01 |
| AL-02 | T `reconcile`, `AnkerPrefs`: native Folgetage/Direct Boot | JUnit Timeout/Boot/DST; G5 nur teilweise, G10–13 offen; keine Produktiv-Weckfreigabe |
| AL-03 | T Test und Snooze getrennt | JUnit Testisolation/1×Snooze; G3 bestätigt, G4 teilweise; fälliges Snooze trotz deaktiviertem Wecker → E01 |
| AL-04 | T `AlarmService`, Manifest, Diagnose | Build/Modelltests; G14–16/18 historisch bestätigt, G17 nicht geprüft; aktuelle offizielle API-Quellen vor Strategieänderung erforderlich |
| AL-05 | V `Alarm.tsx`, `buildAlarmConfig`, Einnahme separat | `alarm.test.ts`, `AlarmModelTest`; G6/7 offen |
| AL-06 | V `Alarm.tsx`, `qr.ts`, `stopped` mit Notfallweg | JUnit Wachheits-Check; G8/19 historisch bestätigt, Scanner-Ausfallvarianten offen |
| AL-07 | T `AlarmDiagnosis`, `Check`, Plugin | PendingIntent ist keine Zustellbestätigung; aktuell falsches Grün bei Exakt-Fallback möglich → E01 |
| AL-08 | T `wakeOverride`, `sleep.ts`, native Tagesausnahme | `flexible.test.ts`, JUnit einmalige Zeit; G36 bestätigt, G35 offen; alte Signale nach Verschieben → E01 |
| NO-01 | V `reminders/build`, `ReminderModel/Scheduler` | Slot/Rang/Relevanztests; G22/23 historisch, Gesamtbudget G21 offen |
| NO-02 | T Queue und sichtbare Slots getrennt | JUnit Vorrat/Snooze; alte Action-Buttons ohne Planrevision, Q16 offen → E02 |
| NO-03 | T Alarm reserviert Slot | JUnit höchstens3/Alarmplatz; G22 bestätigt, Kombination Mikrofon-Dienst geräteoffen |
| NO-04 | T `notifications.ts`: 14 Tage und Öffnen-Hinweis | `support.test.ts` Mehrtag/Horizont; G24/25 offen, keine autonome Regel nach Vorratsende |
| NO-05 | T Ruhezeiten, Priorität, Freizeit | `support.test.ts`, `flexible.test.ts`; G40 historisch, Fokus-/Freizeitmatrix teilweise |
| PR-01 | V `Static.Print`, `core/print` | `print.test.ts`, E2E Druckansicht; G27–30 historisch bestätigt |
| PR-02 | T Browser-/Android-Systemdialog | E2E + Build; G27/28/30 bestätigt; unabhängiger PDF-Fallback ohne Druckdienst fehlt |
| PR-03 | T Druck-CSS, A4/A5, QR nur gelesen | Printtests/E2E; G28/29 bestätigt; lange Routine/große Schrift als vollständige Matrix offen |
| TA-01 | T bestehende `InboxItem`, `WorkTask`, kein neues Taskmodell | Support/E2E; generische Unteraufgaben/Wiederholungsinstanzen/Statusdetails fehlen → E03 |
| TA-02 | T `Shell.InboxSheet`, Store `addInbox` | E2E Gedanke und zurück; ungespeicherter Draft bei Prozessende/Schnellzugriffe offen |
| TA-03 | V `taskDate`, `DayTasks`, `tasksFor`, gemeinsamer Abschluss | Supporttests Morgen/einmaliger Abschluss; G49 neue Wiedervorlage offen |
| TA-04 | T zentrale `support.nextAction` | Prioritäten/echte Begründungen getestet; Dauer-/Ort-/Energie-Fitting und aktiver Taskstatus fehlen |
| TA-05 | F persistente Aufgabenzerlegung | Kein Test; Stuck-Mikroschritte sind kein Unteraufgabenmodell, lokale Vorlagen zuerst |
| TA-06 | T `Work`, `ResumePoint`, Handover/Vorlagen | Support/E2E Arbeit; frei wählbare Task-Fokusblöcke fehlen |
| TA-07 | T `Stuck`, Wiedereinstieg | Stuck/Resume getestet; Resume verfällt nach8h/Plantag → längeren Wiederanlauf ermöglichen |
| TA-08 | T `Focus`-Zeitstempel, persistierter Aufräumtimer | Supporttimer/E2E Aufräumen; G31/32 historischer Puls, persistente Fokus-Pause/Tasktimer offen |
| TA-09 | T `routineLinks` und einzelne Vorlagen | Flexible T5; persönliche Dauerschätzung/allgemeine Wenn-dann-Regeln fehlen |
| FL-01 | T `DayOverride`, `Commitment`, ehrliche Routinezustände | Flexible T14; generische Taskzustände nur teilweise |
| FL-02 | V `TodayDifferent`, `adjustDay`, Vorschau | E2E Heute anders, klare Zeiteingabe; systematische Bedienmatrix offen |
| FL-03 | T Undo/echt Erledigtes erhalten | Flexible T8/T9/T14, E2E; keine formale Planrevision, Widget/Druck teilweise abweichend |
| FL-04 | V `planLegs`, Planer, `legAction` | Flexible Filmabend T2; vollständiger Handyablauf offen |
| FL-05 | T/K `Longer`, `openEnd`, `PcStop` | Flexible T3/E2E; G40 bestätigt; PC noch1×15/behaupteter Empfang → E04/IN-02 |
| FL-06 | V `backAt`, Rückkehr/Absage | Flexible T8/T9; neue Änderungen geräteoffen |
| FL-07 | T `coveredSteps`, `routineLinks`, `routineCompleted` | Flexible T5 ohne doppelte XP; allgemeine Bedarfsvorlagen teilweise |
| FL-08 | K `chapter.ts`: Nichtnutzung kann Kapitel neu starten | `game.test.ts` belegt den alten Strafpfad; angepasst ist neutral, aber Nichtnutzung noch nicht → E04, erworbenen Fortschritt bewahren |
| WO-01 | V `worktime`, `WorkControls`, Einstellungen | Worktime A/J/L, keine erfundene Ist-Zeit; nur G43/45 historisch berichtet |
| WO-02 | T eigenes Wochenprofil/Freitag, Tagesoverride | Worktime C/E2E Freitag; Startgrenze/Ortsregel nicht je Wochentag |
| WO-03 | V Start/Pause/Ende/Nachtrag/Undo | Store-Doppeltap/E2E; G42/44/46 offen |
| WO-04 | T `dayActual`: Vereinigungsintervalle | Worktime B/I; widersprüchliche Nachträge still vereinigt, Restpause nicht als untere Prognose markiert |
| WO-05 | V `latestInfo`, Morgenplan, `sleep` | Worktime A/D/E, Sleep-Puffer; G35/41 offen |
| WO-06 | T `forecastEnd`, `workStop`, Tagesoverride | Worktime B/F/K; G43 Pause bestätigt, Konfliktplatzierung teilweise |
| WO-07 | V `workKind`, Sessions, Einsatz-UI | Worktime G/H, E2E Sonntag; G45 Hinweis bestätigt, Nachtablauf offen |
| WO-08 | T/X abschaltbare `workHints`, `restConflict` | Worktime H/K; aktuelle Rechtsquellenprüfung extern, keine betriebliche Freigabe |
| WO-09 | T `weekSummary`, `WorkTime`, Planintegration | Worktime/E2E; Widget verwendet `nowView`, nicht vollständige nächste Aktion |
| TR-01 | T `Place`, `Commitment`, reale Ortskette | Flexible T7; Orteverwaltung fehlt, unbekannter Ort wird zu remote |
| TR-02 | T Kundenformular/`PlanWorkForm`, Puffer | Flexible T3, Worktime E; Quellen-Dubletten und unklarer Ort offen |
| TR-03 | V `travelMin`, `mapsUrl`, manuelle Ankunft | Flexible T6; G38/39 historisch bestätigt, keine Live-ETA behaupten |
| TR-04 | F/X kein Routenprovider | Anbieter/Kosten/Datenschutzentscheidung in E07, manueller Pfad vorhanden |
| TR-05 | F/X keine Verkehrsrequests/Revisionen | Erst nach Providerentscheidung; kein fingierter Integrationstest |
| TR-06 | T manuelle Fallbackbasis | Flexible T6 keine erfundene Abfahrt; echter Provider-Ausfallpfad fehlt |
| SL-01 | T `sleepInfo`, freiwilliges Schlafprotokoll | `sleepDiary.test.ts`, Flexible T3; G52 offen, Zeitabstand keine Schlafmessung |
| SL-02 | T `latestWake`, `morningNeed` inkl. Rechnerstart/Gym | `sleep.test.ts`, Worktime D/E; G35 tatsächliches Wecken offen |
| SL-03 | V neutrale Schlaf-/Terminkonflikte | Flexible T3, Worktime K; G40 historisch berichtet |
| SL-04 | T bestätigter Override → Kotlin | Flexible T4/T16/JUnit; G36 Rücknahme, G35 Klingeln offen; AL-08 gilt |
| SL-05 | V spätes Arbeitsende und feste Folgeankunft | Worktime K; realer Ablauf offen, keine Gesundheits-/Rechtsfreigabe |
| WX-01 | T `weather`, `WeatherCard`, Providerparser | Flexible T11; fehlende Werte fälschlich0, Ortswechsel lädt nicht neu, Zielortbezug fehlt |
| WX-02 | T Jacke/Regenregel, `items`, Vorbereitung | Flexible T11/Gymbag; Packvorlagenverwaltung fehlt |
| WX-03 | V `legAction`, manuelle Ankunft | Flexible T2; keine automatische Arbeitsbuchung |
| WX-04 | F/X keine Geofences | E08 erst nach gesonderter Entscheidung und Geräteprüfung |
| UX-01 | T ruhige Tokens/Karten/Einzelschritt | E2E Handlungsbudget; G34 historischer TalkBack/160%, Fokusfalle/Focus-Return in Sheets offen |
| UX-02 | T kurze Gründe, Capture, Stuck | E2E/Support; Fokus-Abschlusssprache bei nur übersprungenen Schritten teilweise falsch |
| UX-03 | T Onboarding, Modi, spätere Einstellungen | E2E/Migration; Kapazitätsfragen/fehlende Werte nicht systematisch geprüft |
| UX-04 | T `MainGoal`, Vorbereitung, kleine Hilfen | Planer/Support teilweise; eigener Zielkompass/flexible Haushaltstasks fehlen |
| UX-05 | T Homeoffice-Text zum Kopieren | Planertests; Clipboard-Erfolg trotz Fehler möglich, Share-Abbruchtest fehlt |
| UX-06 | T lokale7-/14-Tage-Probe | Kein spezifischer Aus/Löschen/Update-Test; max3 Lernpunkte fehlen |
| UX-07 | T `Static.Help`, `AskSomeone` | Kein aktueller Quellen-/Clipboardnachweis; keine externen Nachrichten gesendet |
| IN-01 | T alle bisherigen Bereiche erhalten | Bestehende330/20/44 Tests; kein pauschaler Vollständigkeitsnachweis |
| IN-02 | T/K `PcStop`, `export/pcstop`, `pushPcStop` | Exportinhalt getestet; kein Windowslauf/Empfangskanal, falscher Erfolg und15-Minuten-Limit |
| IN-03 | T `widgetEntries`, `AnkerWidget` | Datenschutztest kein Kunde/Anlass; Recovery/Aktualität/Neustart/Doppeltap offen |
| IN-04 | U begrenzter System-Fokusweg | Kein besonderer Integrationstest, kein eigener Blocker/ungefragte Zusatzrechte |
| IN-05 | T Sync/Kalender/Health optional | Pagination-/Sync-/Sporttests; echte Dienste nicht E2E geprüft, Google-Aktualität teilweise |
| IN-06 | T Settingsmigration, Store-Queue, Repositories, Backup | Store-Rennen/Repository-/Backup-Roundtrip; G26/33 historisch; aktuelle SQLite-/Updatefälle offen |
| IN-07 | T/X Wetter-/Maps-Herkunft dokumentiert | Core-Fallbacktests; aktuelle Bedingungen extern, Wetterparser0 ist kein echter Messwert |
| 03.4 | T kanonischer Store, sequenzielle Persistenz | Storetests; `effects.run()` noch parallel möglich → E03 mit Regression sequenzieren |
| 03.5 / Q82 | V Berlin-Planminuten, UTC-Istintervalle | `time.test.ts`, Worktime H, Kotlin DST; tatsächlicher Uhrwechsel am Gerät offen |
| Aktivitäts-Weckfenster / G53–59 | T optional, standardmäßig aus, Bewegung+Geräusch, keine Aufnahme | `smartWake.test.ts`, `SmartWakeModelTest` synthetisch; komplett geräteoffen, kein Schlafstadiennachweis |

### Etappen und nächster sicherer Schritt

| Etappe | Status / Gate |
|---|---|
| E00 Audit/Baseline/Delta | abgeschlossen; Nachweise oben und im Testprotokoll |
| E01 Wecker | sichere Delta-Umsetzung implementiert;340 Vitest-/29 Browser-/50 JUnit-Tests bestanden, Lint/Typecheck/Build bestanden. Details im Etappenergebnis und Testprotokoll. Geräte-Gate offen; keine neue Android-API-/Berechtigungsstrategie |
| E02 Erinnerungen/Druck | implementiert; aktuelle Nachweise und Hardwaregrenzen im E02-Ergebnis unten. NO-01–05/PR-01–03 im vorhandenen Modell integriert,74 geführte Gerätefälle insgesamt |
| E03 Zustände/Tasks/Recovery | implementiert und automatisch geprüft:499 Logik-/59 Browser-/73 Kotlinfälle, Release-APK rc.5/Code7; Remote-CI18 grün auf main5c898a8. Geführte G76–G85 ergänzt; echte Android-Prüfungen offen. Keine Freigabe aus einem Browsermock abgeleitet; Details unten |
| E04 Flexible Planung/Spiel | integriert und automatisch geprüft: atomare private Undo-Basis, echte Ist-Handlungen erhalten, freie Verlängerung/PC-Pause, Fokus→Heute anders, Tages-Coverage und Tagesdruck. Integrierter Stand550 Unit/29 gezielte Browserfälle; Windows/Server/Handy offen |
| E05 Arbeit | danach: Intervallkonflikte/Restprognose, Wochenprofil |
| E06 lokale Wege/Schlaf | danach: unklare Orte/Bedarf/Material, keine erfundenen Daten |
| E07 Wetter/Provider | externe Quellen und ggf. notwendige Entscheidung, offline Teilaufgaben möglich |
| E08 sensible Integrationen | nur nach gesonderter Freigabe, standardmäßig aus |
| E09 Gesamtregression | laufend Nachweise, am Ende vollständige Regression/Accessibility/Geräteprüfung |

Fehlende Hardware blockiert unabhängige sichere Offline-Arbeit nicht. E01 bleibt bis zu den echten Gerätetests **automatisch geprüft, Geräte-Gate offen**. Keine produktive Weckzuverlässigkeit behaupten. Aktuelle offizielle Android-/Leitlinien-/Providerseiten waren wegen Netzrichtlinie nicht abrufbar; Quellenprüfung als externe Voraussetzung führen, keine Umgehung/erfundene Recherche.

### E01 – Ergebnis der ersten sicheren Delta-Umsetzung (05.11.2026)

Bestehende Wecker-, Planer-, Zeit- und Datenmodelle wiederverwendet. Kein Schreiben durch andere Agenten, kein Push, Release oder APK. Alle ursprünglichen Quelldateien vorhanden; vorherige Abend-/Weckfenster- und Claude-Änderungen erhalten. Frühere Handyberichte bleiben historisch.

| Anforderung / Delta | Implementiert | Konkreter automatischer Nachweis | Android-Gerät |
|---|---|---|---|
| AL-01/AL-08, Q07/Q12: veraltete Signale | `AlarmMachine.firedScheduled` akzeptiert je Alarmart nur den aktuell gespeicherten positiven Termin; unbekannte Actions werden verworfen. Legacy ohne Action läuft durch Migration/Abgleich gespeicherter Termine | JUnit `alteOderFehlendeSignaleAendernKeineAktuelleAlarmart`, `aktuellerTerminKlingeltEinmalUndVerzoegertesDuplikatBleibtStill`, `nurExpliziteBekannteFireActionsSindWecksignale`; Controller/Receiver kompiliert | neue G60 offen; Android-Receiverzustellung selbst nicht per JUnit bewiesen |
| AL-02/AL-03, Q02/Q08: deaktiviertes fälliges Snooze | `reconcile` holt Snooze bei ausgeschaltetem Hauptwecker nicht nach; aktiviertes fälliges Snooze weiterhin genau einmal | reproduzierbarer Rotnachweis vor Fix; JUnit `abgeschalteterWeckerHoltAuchFaelligesSchlummernNichtNach`, `abgleichHoltFaelligesSchlummernEinmalNach` | G4/G10/G11/G61 offen für diesen Stand |
| AL-02, Q03/Q08: Boot und feste Absicherung | bestehende Planung erhalten; Boot-Nachholen und SmartWake-Fallback am produktiven Guard geprüft | JUnit `entsperrenNachGesperrtemStartBeendetNachgeholtenWeckerNicht`, `fixedScheduledBoundarySurvivesEarlyTimeoutAndBoot` | Folgetag, Direct Boot und G53–59 weiter offen |
| AL-07, Q09: ehrliche Diagnose | `alarmPlanningStatus` wird von Plattform und Diagnose geteilt, auch für Vorwecker. Ungenaues Scheduling, fehlender Exaktstatus und gemeldete Fehler sind kein Grün; keine Hörbarkeitszusage aus Token. Ursache eines ausgelassenen Termins bleibt unbekannt | `core/alarm.test.ts` „Ehrliche Weckerplanung“; native Brücke unverändert wiederverwendet | Rechtewechsel/Audio/Vollbild Q09–11 müssen am Gerät geprüft werden; requestbezogene native Quittierung bleibt eigenes Delta |
| Nutzerwunsch geführte Testseite / UX-03 | `/geraetetest`,63 bestehende/ergänzte G-Fälle, Anleitung, gezielte App-/Systemwege, bestehender separater Testalarm, Planvergleich, Rückkehrbanner. Nur bewusster Bericht, kein XP und keine Alarmregeländerung | `deviceTests.test.ts`, Store-Test ohne Planabgleich/XP,9 neue Browserfälle in `e2e/device-tests.spec.ts` | Teststart/Hauptzeitvergleich G1–3, AOD G47/48 neu prüfen; Seite G63 offen |
| IN-06, Q81/Q83: Berichte und Entwürfe erhalten | bestehendes `meta/local`, lokale Entwürfe beim Feldverlassen, JSON-Backup-Validierung, Export nur der Testberichte. Plattform, Datum, Appversion/Build, Teststand und Quellkennung; ältere Ergebnisse bleiben erhalten und zählen nicht als aktuell | alte Backups/fehlerhafte neue Felder/Roundtrip, Store-Schreibfehler, E2E Entwurf/Rückkehr/Export. Produktionskatalog enthält keine historischen Ergebniszellen | echte SQLite-/App-Update-Übernahme offen; Prozessabbruch mitten in unbestätigter Eingabe nicht abgesichert |
| Nutzerwunsch direkte Zeit-/Dauereingabe, UX-03/Q82 | `TimeStepper` verwendet vorhandenes `TimeField`; numerische `Stepper` direkt bearbeitbar. Nacht00:30 bleibt1470; manuelle Onboarding-/Settingszeiten geschützt. +/- bleiben | E2E direkte Eingabe/persistierte Nachtzuordnung/Neuberechnung/Onboarding/Leerwert/Grenzen/Dezimaldauer,320px bei160% Schrift | Android-Uhrzeit-/Tastaturbedienung G62 offen |

**Geräteführung:** aktueller Katalog G1–63 ist nicht die vollständige Umsetzung der84 Q-Szenarien. Weitere Q-Szenarien bleiben gemäß Delta-Matrix an ihren Etappen. Neue Prüfungen werden erst nach Nutzerbericht für konkreten Stand als Gerätebeobachtung geführt. Quellkennung ist keine APK-Prüfsumme und erfasst nicht jede native Ressource oder Buildumgebung.

**Bewusste Restgrenzen von E01:** offizielle aktuelle Android-Quellen und Geräteprüfung der bestehenden API-/Berechtigungsstrategie, native requestbezogene Planungsquittierung, alle neuen Hardwarefälle. Die Modellkorrekturen erlauben die nächste unabhängige E02-Arbeit, ersetzen aber keine Gerätefreigabe für produktives Wecken. Nächster Code-Schritt: veraltete Reminder-Actions reproduzieren und mit dem vorhandenen Relevanz-/Zustandsmodell absichern; keine zweite Task- oder Plan-Engine.

### Handy-Update vorbereiten (06.11.2026, Europe/Berlin)

Nutzer hat die App-JSON-Sicherung bestätigt und den öffentlichen Windows-Signierbericht geliefert: lokale Debugsignierung mit bestehendem `debug.keystore`, Alias `AndroidDebugKey`; Release-Konfiguration lokal leer. Der private Schlüssel wurde nicht angefordert oder übertragen. Das installierte Handy-Zertifikat ist damit noch nicht unabhängig ermittelt.

- Aktuellen Web-Build in die isolierte Android-Kopie synchronisiert; vollständiges `:app:assembleRelease` inklusive Release-Lint bestanden. Diese Buildvariante erzeugt hier ein **unsigniertes APK**, keine Veröffentlichung.
- Paket `de.frnkrm.anker`, Version `1.2.0-rc.1`, Code3; Quellkennung unverändert `2bb70a922b749bdd0c176c233d9380504275bb10e4535692b08e958644dcbabf`. ZIP-/ARM64-ELF-Ausrichtung für16-KB-Seiten geprüft.
- `scripts/sign-local-update.mjs` für lokale Signierung mit dem vorhandenen Schlüssel. Prüft Eingabe-SHA256, Paket/Version und den gemeldeten öffentlichen Zertifikatsfingerabdruck. Falls die alte lokale APK vorliegt, zusätzlicher Zertifikats-/Versionsvergleich; ein höherer alter Code stoppt den Vorgang. Kein Schlüssel wird angelegt, verändert oder hochgeladen; keine Installation.
- 7 echte kryptografische Integrationstests unter Linux bestanden: Erfolg mit/ohne alte APK, falscher Schlüssel, falsche Prüfsumme, höherer alter Versionscode, fehlender Schlüssel, falsches Paket. Dafür nur kurzlebige Testschlüssel verwendet und wieder entfernt. Windows-Ausführung und echte Installation weiterhin offen.
- Updatepaket `/workspace/artifacts/Anker-Update-E01-Windows.zip` enthält unsigniertes APK, einfachen CMD-Starter, Node-Helfer, Metadaten und kurze Anleitung. ZIP nach Erstellung entpackt/inhaltsgeprüft; keine privaten Schlüssel enthalten. Noch kein mit dem Nutzerschlüssel signiertes APK vorhanden.

**Nächster Nutzerschritt:** ZIP auf dem Windows-PC entpacken und `Update-signieren.cmd` starten. Danach nur die erzeugte `Anker-E01-Update.apk` über die vorhandene App installieren. Android prüft dabei zusätzlich die tatsächliche Updatekompatibilität. Bei Ablehnung App installiert lassen und Fehler auswerten. Anschließend zuerst Gerätefälle1–3. Nächste Code-Etappe bleibt E02; aktuelle Gerätefreigabe ist offen.

### Freigegebener Upload und Integration (06.11.2026)

Der Nutzer hat den öffentlichen Paket-Upload sowie Commit, Push und Merge aller bislang unpublizierten Appänderungen ausdrücklich freigegeben. Es wird kein Versionstag/GitHub-Release erzeugt. Der Paketbranch bleibt vom App-Hauptbranch getrennt.

- Paketbranch `download-anker-e01-20261106`, Commit `529d37590c14f4d1f26e53228a2a6481ab8a0b1d`, erfolgreich hochgeladen. Tatsächlicher öffentlicher HTTPS-Download: HTTP200,21699399Bytes, SHA256 `364d7d28537b747695e3ad8b73e2aa8539e6d4cad0c6f9d2b7f60ea7ca8446cd` vollständig nachgelesen.
- Download: `https://github.com/frnkrm/anker/raw/refs/heads/download-anker-e01-20261106/Anker-Update-E01-Windows.zip`. Die früheren Cloud-Dateilinks sind kein bestätigter Übertragungsweg und werden für dieses Paket nicht weiter verwendet.
- Öffentliche technische v6-Fassung enthält weiterhin alle71 Anforderungs-IDs. Persönliche Gesundheits-/Lebensangaben wurden generalisiert; das unveränderte private Original ist exakt per `.gitignore` ausgenommen und lokal erhalten.
- Frisch vor Integration: Lint/Typecheck bestanden,340 Vitest-/29 Browser-/50 Kotlin-Tests bestanden,0 Fehler/0 übersprungene Kotlin-Tests. Bytegleichheit der16 eigenen nativen Quell-/Test-/Manifestdateien zur Buildkopie bestätigt. Logs: `/workspace/.cache/anker/merge-validation-20261106/`.
- Zwei lesende Abschlussreviews fanden keine blockierende neue Regression. Ein nicht blockierender Textfall bleibt dokumentiert: Beim bewusst ausgeschalteten Hauptwecker kann eine beendete SmartWake-Messung noch den allgemeinen Hinweis auf den festen Wecker anzeigen; die eigentliche Planung und Diagnose sind korrekt ausgeschaltet. Späteren Text verbessern, keine Hardwarefreigabe daraus ableiten.

Gerätetests, lokale Windows-Signierung und echte Installation sind weiterhin offen. Die öffentliche Integration des geprüften Codes ist keine Bestätigung produktiver Weckzuverlässigkeit.

**Git-Integration abgeschlossen:** Appstand in Commit `ab686481641eab085ad844cd82ae9d45eaa6cfb7` auf `entwicklung/anker-e01` gesichert, gepusht und per Fast-forward in `main` übernommen. Der Remote-Abgleich bestätigt denselben Commit auf beiden Branches. Der Paketbranch bleibt separat auf `529d37590c14f4d1f26e53228a2a6481ab8a0b1d`. Arbeitsbaum nach der Integration sauber, privates Original weiterhin lokal und ignoriert. GitHub-CI für den veröffentlichten Stand ist gestartet; lokale Abschlussnachweise stehen oben, ein Remote-Erfolg wird nur nach tatsächlich abgeschlossenem Lauf behauptet.

### Signierhilfe2 – SDK-Abhängigkeit entfernen (06.11.2026)

Nutzer meldete unter Windows „Android-Buildwerkzeuge nicht gefunden“. Der erste Helfer verlangte ein lokal auffindbares SDK, obwohl für die fertige APK nur Signatur und Metadatenprüfung benötigt werden. Der Fehler wurde mit der alten Hilfe bei absichtlich entfernten SDK-Variablen und ohne lokale SDK-Konfiguration reproduziert.

- Die neue Hilfe benötigt Node, Java17+ und den vorhandenen Debugschlüssel. SDK-Suche und natives `aapt` entfallen. Java wird in `JAVA_HOME`, PATH und üblichen Installationsorten gesucht; nicht lesbare optionale Herstellerordner blockieren die Suche nicht.
- Portable Bibliothek `com.android.tools.build:apksig:8.13.0` unverändert, mit enthaltener Apache-2.0-Lizenz und Herkunftsnachweis. Eigener dünner Java-Helfer aus `scripts/AnkerApkTool.java`, kompiliert mit `--release 17`; kein eigener AXML-Parser. JAR/Klasse werden zusätzlich per SHA256 geprüft.
- APK-Prüfsumme, Paket, Zertifikat vor privatem Schlüsselzugriff und signiertes Ergebnis bleiben geprüft. Versionscodes werden vollständig als BigInt verglichen. Normale APK-Signaturen v1/v2/v3 und16-KB-Ausrichtung geprüft; keine inkrementelle Installation/v4-Sidecardatei nötig.
- Repro plus10 neue echte kryptografische Integrationsfälle bestanden. Darunter Erfolg mit/ohne vorherige APK bei fehlendem SDK, falscher Schlüssel/Prüfsumme/Paket, höherer und sehr großer alter Versionscode, fehlender Schlüssel sowie beschädigte JAR/Klasse. Nur kurzlebige Testschlüssel, unverändert und anschließend entfernt; unabhängiges SDK-Werkzeug nur als Testorakel.
- `Anker-Update-E01-Portable.zip`:22172417Bytes, SHA256 `1b46d36d431ecd4c5275ca0eacf1cd30a2202a19c6c81b36a2172abc914bb307`. Die App-APK im Paket bleibt bytegleich (`850e0844…`), Quellkennung2bb70a… unverändert. Keine App-/Planer-/Datenmodelländerung.

Der separate Downloadbranch wurde auf `8f1457daffc72742ff1d15560fb4a080133a119e` aktualisiert. Die neue portable ZIP ist öffentlich abrufbar; auch der bisherige Windows-Dateiname verweist im aktuellen Branch auf dasselbe korrigierte Paket. Der neue Download wurde vollständig über HTTPS gelesen und gegen Größe und SHA256 geprüft (HTTP200, bytegleich).

Windows-Ausführung und echte Installation sind weiterhin offen. Nächster Nutzerschritt: neues Paket vollständig in einen eigenen Ordner entpacken und dort den CMD-Starter ausführen; alte Signierhilfe nicht weiter verwenden. Keine Schlüsselübertragung oder Deinstallation.

### Update und Datenerhalt vom Nutzer bestätigt (06.11.2026)

Nach Bereitstellung der SDK-freien Signierhilfe hat der Nutzer die erfolgreiche Aktualisierung auf seinem Handy gemeldet. Auf Nachfrage bestätigte er ausdrücklich, dass die bisherigen Routinen, Einstellungen und der Spielstand vorhanden sind. Dies ist ein echter Nutzerbericht zur Installation und sichtbaren Datenübernahme, kein hier ausgeführter Windows-/Android-Test. Versions-/Quellkennung am Gerät und Signierprotokoll wurden nicht ausgelesen.

Die Installation allein bestätigt weder die weitere Weckerplanung (G12) noch einen der Klingel-, Sensor- oder Testseitenfälle. Diese bleiben für den aktuellen Stand offen. Nächster gemeinsamer Schritt: **Mehr → Gemeinsam testen → Erster Weckertest → Separaten Test in 10 Sekunden starten**, zunächst bei entsperrtem Handy. Den beobachteten Ausgang bewusst auf der Testseite speichern. Die unabhängige Code-Etappe E02 bleibt der nächste Entwicklungsschritt.

---

## E01-Nachbesserung und Übergang zu E02 (06.11.2026)

Nutzerbericht: Nach Start über Benachrichtigung/Widget führt jeder Seitenwechsel zurück zu Jetzt; normaler Appstart erlaubt Navigation. Ursache am produktiven Router reproduziert: `useNavigate` wechselt seine Identität und der Bridge-Effekt liest dadurch den von Android beibehaltenen Startlink erneut. `useEffectEvent` hält die Navigation aktuell, während Startlink/Listener nur einmal je Mount eingerichtet werden. Neue native Einstiege und Klingelereignisse bleiben aktiv.

Zusätzliche Nutzerentscheidung: Während einer bewusst gestarteten Messnacht den Vorwecker ausschalten und informieren. Umsetzung als `preWakePausedForTargetAt` im bestehenden nativen Alarmzustand, ohne Änderung der gespeicherten Vorwecker-Einstellung. Erfolgreicher Vordergrund-/Timerstart bzw. erfolgreiche Sensor-/Mikrofoninitialisierung gehen der Pause voraus. Gleicher Haupttermin bleibt auch nach Stop/Boot pausiert; neuer Termin löscht die Ausnahme. Fester Hauptwecker und Bestätigungsregeln bleiben erhalten. Brücke, Diagnose und sichtbare Info vor/nach Start sind angepasst.

**Nachweise:** alter Code scheitert am echten Browser-Navigationsablauf; neuer Stand besteht340 Vitest-,33 Browser- und54 Kotlin-Tests, Lint/Typecheck/Produktionsbuild sowie vollständigen unsignierten Release-APK-Build. Browser simuliert native API-Werte, kein Android-Sensor-/Dienstnachweis. Neue G64/65 offen. Appversion für das nächste Update:1.2.0-rc.2, Code4; noch kein neues Paket ausgeliefert. Logs: `/workspace/.cache/anker/navigation-fix/`.

**E02 jetzt ausdrücklich vollständig beauftragt:** NO-01–05 und PR-01–03 im vorhandenen Modell vervollständigen; Testseite ergänzen, geprüften Stand in main pushen und automatischen PowerShell-Updateweg liefern. Erneuter Appstart über das Symbol ist nur der vom Nutzer bestätigte Zwischenweg, kein Ersatz für den Navigationsfix. E02-Prüfung erfolgt parallel ausschließlich lesend bzw. in getrennten Arbeitsbäumen; keine konkurrierenden Schreibzugriffe auf denselben Baum.

## E02 – integriertes Ergebnis (06.11.2026)

Ausdrücklicher Auftrag für die gesamte Etappe, main-Push und neues lokales Updatepaket. Basis nach E01-Nachbesserung: `8b08fd7`. Teilaufgaben wurden in getrennten Worktrees umgesetzt und im Hauptbaum integriert; keine zwei schreibenden Agenten im selben Baum. Bestehende Planer, Tasks, Routinen, QR-Werte und Daten bleiben maßgeblich. Keine neuen Abhängigkeiten, Provider oder Gebühren.

| Anforderungen | Umsetzung im vorhandenen Weg | Automatischer Nachweis / Gerätefall |
|---|---|---|
| NO-01, Q13/14: Relevanz/Lebensdauer/Priorität | `reminders/build` und `ReminderLogic`: generische Texte, aktuelle logische Revision, getrennte Queue/Slots, Ablauf-/Stale-Pruning; höhere Wichtigkeit bleibt | Policy-/Modelltests; G21/66/68 offen |
| NO-02, Q16/17: alte und doppelte Aktionen | getrennter Zustellungstoken, Tokenhash in PendingIntent-Identität; Slot/Revision/Quelle vor Wirkung prüfen; native Slots/Queue/Aktion gemeinsam committen. Ausgang lesen, nach atomarem Store-`putMany` per ID ACK. Receipts bewahren echte Zeiten/XP, fehlgeschlagene Transaktion bleibt ohne RAM-Erfolg erneut versuchbar | Schreibfehler/Retry, paralleler Drain/UI-Eingabe, alte Revision, Doppeltap, ACK-Reihenfolge, Dexie-Rollback; G66/67 offen |
| NO-03, Q15: gemeinsames Budget | Alarm und Mikrofon-Dienst reservieren Platz; normale Karten nach Rang auf3 minus geschützte Anzeigen reduzieren. Reservierung vor Foreground-Post; Pflichtanzeigen nie löschen, fremde Apps unberührt | Modelltest0–3 Reservierungen, Lifecycle-Review und SDK-Kompilierung; physisches Budget G70 offen |
| NO-04, Q18: Mehrtag ohne Nachholsturm | mindestens14 vollständige Plantage bis04:00, weitere bekannte Sondertage datiert; neutrale Wochenregeln aus kanonischem `buildDayPlan` als Snapshot. Kotlin rechnet nur nächste Berliner Vorkommnisse, genau ein zukünftiger Eintrag je Regel. Highwater/Tokenledger gegen Rückstau/Zeitrückstellung. Regelzahl/Gültigkeit ehrlich in Diagnose |7 TS-Regeltests,9 Kotlin-Regeltests, zukünftige Ausnahmen/Nacht/DST; G24/25/71 offen |
| NO-05, Q19: Ruhe/Freizeit/Fokus | zentrale Policy pro tatsächlicher Stufe, Snooze erneut geprüft. Wichtige Anker behalten ihre Ausnahme, gewöhnliche Hinweise respektieren Fokus-Timerende, Freizeit/Fahrt und Modus. Fokusspiegel endet beim Seitenaustritt, keine fingierte Erledigung | Policytests, Native-`allowed`, Browser-Fokusspiegel; G68/69 offen |
| PR-01, Q20: tatsächlich erreichbare Auswahl | bestehende `PrintSheet` für Morgen/Abend/beide/QR/Haustür, direkte Fokus-/Weckerlinks; Test-Rückweg außerhalb des Druckinhalts | Auswahl-/Persistenz-/Navigationsfälle; G74 offen |
| PR-02, Q22: Dialog und unabhängige PDF | Fonts/Bilder/QR-Bereitschaft statt150ms; dedizierter lokaler Android-Druck-WebView, eigener `PdfDocument` ohne Druckdienst, bestehender Share-Weg. Haupt-WebView erhalten. Fehler/Abbruch melden keinen Ausdruck/Versand | Native-API-/SDK-Build, Browser-Brückensimulation/Fallback; G73 offen |
| PR-03, Q21: Papierqualität | A5/A4, skalierte Schrift, Checkboxen, einzelne Schritte paginiert, lange Einzeltexte und gleiche Titel erhalten; QR unverändert mit4 Modulen Ruhezone | reine Kotlin-Paginierung, Browser-PDF90 Schritte bei160%: A5 21/A4 9Seiten, alle Texte und kein Overlay; Papier-Scan G72/74 offen |

Der native Snapshot-Abgleich wird serialisiert und fasst schnelle Änderungen zusammen, damit ein älterer Plan keinen neueren überschreibt. Zusätzliche transaktionale Repository-Methode ist die kleinste Integration für Wirkung/Receipt/XP, kein zweites Datenmodell. Die übrige globale Effekt-Sequenzierung bleibt E03.

**Statusgrenzen:** implementiert und im dokumentierten automatischen Umfang geprüft. Android-SQLite-Transaktion, Receiver/PendingIntent-Zustellung, sichtbare Anzahl, Mikrofonstart, nativer Druck/PDF und Papier-QR bleiben auf dem Galaxy offen. Offizielle Android-Dokumentationsseiten waren durch die Netzrichtlinie gesperrt; keine aktuelle Webprüfung behauptet, vorhandene SDK36-APIs und tatsächliche Kompilierung genutzt. Neue Regeln kennen Änderungen erst nach erneutem App-Abgleich; keine unbekannten Termine, Live-Anpassungen oder Schlafphasen erfinden. Nächste Entwicklungsetappe E03.

**Übergabe:** Appänderungen in Quellcommit `f272c514772a32c4529b92088467851e7f940668` auf main integriert. E02-Paket separat auf `download-anker-e02-20261106`, Commit `bbbd844737c71f827095c8ba9cd1058d93d647d8`; kein Merge der Binärdatei in den Appbaum, kein Tag/Store-Release. Öffentlicher Download vollständig nachgelesen: HTTP200,21972987Bytes, SHA256 `5e754fa1de871ad8077a2925dd36e46b1cf3623f86e786420069afeec6cf22b5` stimmt. URL: `https://github.com/frnkrm/anker/raw/refs/heads/download-anker-e02-20261106/Anker-Update-E02.zip`.

Nächster Nutzerschritt: Download prüfen, entpacken und lokal mit dem vorhandenen Schlüssel signieren; die erzeugte `Anker-E02-Update.apk` über die bestehende App installieren. Danach zuerst Daten und G64 prüfen, dann **Gemeinsam testen → Erinnerungen & Druck prüfen**. Neue Gerätebeobachtungen erst nach tatsächlichem Bericht eintragen. Die private Auftragskopie ist weiterhin bytegleich und ignoriert.

**CI-Nachprüfung,06.11.2026, abgeschlossen:** Remote-Lauf13 scheiterte im kombinierten Playwright-Schritt; bereits Läufe7–12 zeigten dieselbe Grenze vor E02. Diagnose getrennt und öffentliche Fehlerannotation/-berichte ergänzt. Nachlauf14 liefert den konkreten Rotnachweis:33/39 bestanden, fünf voreilige Hard-Navigationen vor abgeschlossener Speicherung und ein Drucküberschriften-Überlauf. Speicherbedingungen in den Tests ergänzt (lokal5/5), Überschriften in der Druckansicht umbrechbar gemacht (Altcode bei320px rot, danach4/4 Druckfälle inklusive PDFs grün). Keine Erwartungen abgeschwächt oder Timeouts erhöht. **[Remote-Lauf15](https://github.com/frnkrm/anker/actions/runs/42152225401) auf main `e6e254b` vollständig erfolgreich,39/39 Browsertests und sämtliche übrigen Checks grün.** Details im Abschnitt „CI-Untersuchung nach E02“ der [Testnachweise](ANKER_TESTNACHWEISE.md). Ausgelieferte APK/Nutzerdaten unverändert; Web-Druckumbruch folgt im nächsten Appbuild, echte Android-Tests bleiben offen. Nächste Produktetappe bleibt E03.

## Aktuelle Nachbesserung: Android-Systemleisten (06.11.2026)

Nutzer bestätigt Überlagerung durch Uhr-/Akku-Leiste. `viewport-fit=contain` und synchroner SystemBars-Hinweis nutzen den bereits vorhandenen nativen Capacitor-Abstand für die gesamte App, einschließlich Testbegleitung und Fokus. Kein eigenes Insets-Modell, keine festen Pixelwerte, bestehende Tastaturbehandlung bleibt erhalten. Appversion1.2.0-rc.3/Code5; G75 ergänzt,75 geführte Fälle insgesamt. Implementiert;376 Logiktests, Lint/Typecheck/Build und **[CI16](https://github.com/frnkrm/anker/actions/runs/42191095861) mit40 Browserfällen vollständig grün**. Unsig­niertes APK erfolgreich gebaut; Paketversion, eingebettete Konfiguration und Webassets geprüft. Neues portables `Anker-Systemleisten-Update.zip` auf getrenntem Downloadbranch bereitgestellt und HTTPS-Download vollständig gegen SHA256 geprüft. Details im Abschnitt „Android-Systemleisten“ der [Testnachweise](ANKER_TESTNACHWEISE.md).

**Geräterückmeldung06.11.2026:** Nutzer bestätigt **„oben frei“** nach der Bitte zum ersten Sichttest auf Jetzt. Der gemeldete obere Überlagerungsfehler ist damit am Galaxy nicht mehr sichtbar; G75 bleibt als Teilprüfung geführt. Fokus, Tastatur, Rotation, Kameraaussparung und untere Systemnavigation sind nicht bestätigt. Installierte Buildkennung und Windows-Ausführung wurden nicht unabhängig ausgelesen. Der Bericht erfordert kein weiteres Update und ändert keine lokalen App-Häkchen oder Nutzerdaten. Nächste Produktetappe bleibt E03.

## E03 – initial umgesetzt und lokal automatisch geprüft (06.11.2026)

Ausdrückliche Freigabe „du kannst gerne schon mal mit E03 beginnen“. Startstand `34f8a87`, sauberer Hauptbaum; Entwicklungsbranch `entwicklung/anker-e03`. Quellsnapshot `/workspace/.cache/anker/e03/baseline-source.tar.gz`, SHA256 `8543d35dfe82701a5d493aad4676f0b6fb335d35092da8fdd4854c3e626f75a8`. Baseline376 Logik-/40 Browserfälle, App rc.3/Code5. Hauptagent schrieb allein im Integrationsbaum; Teilagenten ausschließlich in getrennten Worktrees. Bestehende Datenmodelle und Claude-Änderungen wiederverwendet, privates Original unverändert und ausgeschlossen.

| IDs | Implementiertes Delta im vorhandenen Modell | Konkrete automatische Nachweise / Grenze |
|---|---|---|
| TA-01/03,03.3 | Optionale gemeinsame TaskFields an InboxItem/WorkTask; ehrliche Zustände, stabile Unteraufgaben-/Wiederholungs-IDs. Gemeinsamer Abschluss/Undo. Inbox→Arbeit inklusive neutralem Tombstone atomar; Importkonflikt bewahrt beide Fassungen | `tasks.test.ts` (Core/Store), `tasks-ui.spec.ts`, `tasks.spec.ts`: Morgen→Tagesplan/Jetzt→gemeinsamer Abschluss/Undo, Transfer/Transaktionsfehler/Importkonflikt |
| TA-02 | Lokaler Capture-Entwurf mit tatsächlichem Fokuskontext, Pending-Guard und explizitem Notizspeichern. Berufliche Metadaten nur allgemein im synchronisierbaren Inboxrecord | `tasks.spec.ts`: Entwurf→Reload→Speichern→derselbe Schritt/Timer, Workkontext-Privacy. Vorhandener Widget-Capture bleibt; weitere Android-Launcher-Shortcuts bewusst später bei E08, keine zweite Startebene |
| TA-04 | Eine gemeinsame nextAction für aktive Priorität, passende Dauer, verfügbares Fenster, Fristen, frühesten Start, Kontext/Energie und Erholung. Widget verwendet dieselbe Auswahl mit neutraler Projektion | `taskSelection.test.ts`, `support.test.ts`, `widgetPrivacy.test.ts`, `tasks.spec.ts`; künftige Umschaltpunkte mitgeplant. Keine Standortmessung |
| TA-05/06 | Lokale Zerlegung mit Vorschau/Detailtiefe und erhaltenen echten Teilen; Fokus15/25/40/50, nächste Schritte und Notizen je Aufgabe. Fokus und Arbeitszeit getrennt | `tasks-ui.spec.ts`, `tasks.spec.ts`, Storefälle A→B→A, Undo, doppelte Wiederholung. Bestehende Arbeitsübergabe/Vorlagen bleiben; keine externen Nachrichten |
| TA-07/08 | Kein8h-Verfall, referenztreuer Wiedereinstieg, unabhängige persistente Fokus-/Hilfetimer. Starthilfe erst auf Start, Deadline/Pause, neutrale Zeitüberschreitung, geschützte deduplizierte Pulse | `focus.test.ts`, `recovery.test.ts`, sieben `recovery.spec.ts`-Fälle einschließlich alter Timerübernahme und verspäteter Brückenantwort. Prozessbeendigung/Sperren/Pulse am echten Handy offen |
| TA-09 | Freiwillige lokale, bestätigte Dauerproben; robuster Median als ausdrücklich anzuwendender Vorschlag, Aus/Reset und Undo ohne doppelte Proben | Core-/Store-/Lern-UI-Tests. Bestehende Ankommen-/Routinenverknüpfungen und kleine Tagesmodi wiederverwendet; keine zusätzliche allgemeine Regelengine, KI oder Sprachübertragung |
|03.4/IN-06 | Atomare Task-/Fokus-/Receiptaktionen vor RAM-Erfolg; serialisierter gemeinsamer lokaler/native Abgleich, langsame Extras getrennt, direkte Alarm-/Widgetaufrufe abgesichert. Import/Sync-Merge aktualisiert RAM vor nächster Bearbeitung; SQLite-Batches transaktional | Coalesced-/Effects-/Alarm-/Health-Tests, SQLite-/Repositorytests, zusätzliche Store-Regressionen: verspätete Antwort, Rollback, Import+Bearbeitung, Doppelbelohnung, native Wiederholung und alte Deadline-Aktion nach Undo |
| UX-01/02/03 | Bestehende Gedanken/Arbeit/Tag statt zusätzlicher Hauptnavigation. Aufgaben Start/Erledigt/Details; seltene Angaben darunter. Private Später-Aktion unter Plan & Optionen, „Ich bin abgedriftet“ als kurzer Rettungsweg | Browserprüfung Interaktionsbudget und320px/160%-Schrift; Capture/Recovery ohne Pflichtreflexion. Weitere Onboarding-/Personalisierungswünsche gehören zu späteren Etappen |
| Q34 / nötige FL-08-Voraussetzung | Automatischer Kapitelverlust bei Nichtnutzung entfernt; nur echte Erfolgstage zählen. Bestehende Versuche/Joker/XP/Abzeichen erhalten, keine erfundene Rückgewinnung |2 reale Nichtnutzungsfälle vorher rot;30 Spieleinheiten grün, Altbackup-Offlinefluss nach3 Tagen ohne Verlust. Weitere E04-Planungs-/Freizeitfunktionen nicht vorgezogen |

**Automatisches Gate:** Lint/Typecheck/Produktionsbuild erfolgreich;499 Vitest-Tests/40 Dateien und58 Playwright-Fälle vollständig grün, keine Skips. Frischer Produktionsbuild, eigener Port4195, System-Chromium155. Android-Release mit aktivem Lint gebaut und73 Kotlin-Tests in6 Suiten tatsächlich neu ausgeführt, keine Fehler/Skips. Testseite85 Fälle, darunter zehn neue geführte E03-Prüfwege G76–G85. Links ändern keine Einstellungen oder Tasks und starten keine Timer; Berichte nur nach bewusster Rückmeldung.

**Update:** App1.2.0-rc.4/Code6; Quellkennung `e4541ce7f2587af4796541c6da5d81396a5542819106b79ff75759ec8a37bb2e`. SDK-freie Signierhilfe unverändert, kein Nutzerschlüssel verwendet. Paket- und Prüfdetails im E03-Abschnitt der [Testnachweise](ANKER_TESTNACHWEISE.md).

**Statusgrenzen:** E03 implementiert und automatisch getestet; noch keine neue echte Android-Prüfung. G75 hat weiterhin ausschließlich die frühere obere Anzeige bestätigt. Fokus-Resume nach echter Prozessbeendigung, Hardwarepulse, native SQLite-Laufzeit, Widgets und sämtliche G76–G85 bleiben am Galaxy offen. Keine KI oder produktiven externen Dienste aktiviert; kein Release/Tag. Main-Übernahme und GitHub-CI werden nach Durchführung unten mit tatsächlichen IDs ergänzt. Nächste Produktetappe ist E04, hier nicht begonnen.

### E03-Nachbesserung nach Remote-CI17

Main `5e46b17` und initiales Update rc.4/Code6: lokal499/58/73 grün, aber [GitHub-CI17](https://github.com/frnkrm/anker/actions/runs/42254106105)57/58 rot. Ausschließlich der verspätete native Puls schlug fehl: URL bereits verlassen, React-Komponente vor dem Unmount noch aktiv. Keine Erwartungen abgeschwächt. Neuer deterministischer Plattformtest hält diesen Übergang fest und liefert am Altcode reproduzierbar1 statt0 Pulse. `useFocusPulse` bindet jetzt den gerenderten Routerpfad und vergleicht die Browseradresse vor und nach asynchronen Aufrufen. Session-/Off-/Alarm-/Sichtbarkeits-/Restzeitprüfungen bleiben.

**Abschluss rc.5/Code7:** Lint/Typecheck/499 Logikfälle, alle8 Recovery-Browserfälle und der vollständige frische59-Fälle-Lauf grün (2,6min,0 Skips/Flaky). Android-Release mit aktivem Lint und73 erneut ausgeführten Kotlinfällen grün. [Remote-CI18](https://github.com/frnkrm/anker/actions/runs/42255441031) für exakt `5c898a8448cca1bbfb030eff74ed3dd3a4fcf667` vollständig erfolgreich,59 Browserfälle/1,7min. Beide Codeetappen nach main übernommen und Remote-Refs geprüft; Abschlussdokumentation separat mit `[skip ci]`, unveränderte Appquellen.

Aktuelles [Update-ZIP](https://github.com/frnkrm/anker/raw/refs/heads/download-anker-e03-rc5-20261106/Anker-E03-Update.zip) auf getrenntem Downloadbranch `download-anker-e03-rc5-20261106`, Commit `736f2a7`. HTTPS200 vollständig erneut gelesen,21996214Bytes, SHA256 `8903450c1bf9a98d4e9d3e71c6ba3b24cb486274db1c2dc49f7564bdfa7ec5de`. Quellkennung `3b102c5d15afe9e4950e565697e811edb2d0e0bd9a8f832aacfb927b4d370a5b`. SDK-freie lokale Signierhilfe unverändert; keine Nutzerkeys/Windows-Signierung/Installation/Hardwaretests. Die initiale rc.4-Datei und ihre Nachweise bleiben als Verlauf erhalten, aktuelles Paket ist rc.5. Nächster kleiner Nutzerweg: signiertes Update installieren, Mehr→Gemeinsam testen→Aufgaben & Wiedereinstieg prüfen→G76. Keine Pflicht, alle85 Tests abzuarbeiten. E04 nicht begonnen.

## E04–E09 – Softwareentwicklung abgeschlossen, Geräteprüfung offen (06.11.2026)

Nutzerauftrag: alle verbleibenden Etappen entwickeln; echte Handytests ausdrücklich erst gemeinsam am Schluss. Vorhandene Commit-/Main-/Downloadfreigabe bleibt, keine Releases/Tags, kostenpflichtigen Aktivierungen oder externen Nachrichten. Neue sensible Funktionen werden entwickelt, aber erst auf ausdrückliche Einwilligung des jeweiligen App-Nutzers aktiv. Kein vorweggenommenes Geräte-Gate.

Baseline `59c530f8f012587d6d1533ad26227342dc60d875`, sauberer Hauptbaum, App rc.5/Code7. Archiv `/workspace/.cache/anker/e04-e09/baseline-source.tar.gz`, SHA256 `d7128621da7409121db12f1a201ace244b661e549499432008da29e8553e2b9a`,339 Einträge nach Entpackung gelesen. Frisch499 Logiktests/40 Dateien sowie Lint/Typecheck grün; letzte vollständige Browser-/Kotlin-/Remote-CI-Nachweise bleiben59/73/CI18. Privates Original vollständig gelesen und ausgeschlossen; bestehende Modelle/Claude-Änderungen erhalten. Hauptagent allein im Integrationsbaum `entwicklung/anker-e04-e09`; Teilagenten schreiben ausschließlich in sechs getrennten Worktrees. Integration/Gates in E04→E09-Reihenfolge, spätere unabhängige Vorarbeit parallel.

| Etappe | Tatsächliches noch offenes Delta | Integration / Nachweisziel |
|---|---|---|
| E04 FL/IN-02 | Undo sagt bislang auch alte Termine ab; zwei Transaktionen. Einmaliges15min-Limit, offenes Ende als falscher PC-Termin, unbestätigte Empfangsbehauptung. Fokus ohne Heute anders; Coverage-Override und Tagesdruck fehlen | atomare private Undo-Baseline, freie Verlängerung/PC-Pause, drei Hauptwege+Details, Vorabendquelle/Tagesoverride, gemeinsame Tagesinstanz-Druckdaten, passive Feieranzeige. Kapitelverlust seitE03 bereits beseitigt |
| E05 WO | Prognose kann Restarbeit ab vergangenem Wunschbeginn rechnen; widersprüchliche Nachträge still normalisiert, Undo kann spätere echte Arbeit löschen. Offene Pause/unbestätigte Langzeittimer, Tagesgrenze/Endwunsch und alte Korrekturen unvollständig | vorhandenes Intervallmodell validieren, atomare Korrektur/CAS-Undo, verlässliche Restprognose/Konflikte, optionales Wochenprofil erweitern, Datumsauswahl |
| E06 TR/SL | unklarer Ort wird als remote behandelt; früher Remote-/Kalendertermin und Kundenprep fehlen im Morgenbedarf, Ursprung/Rückweg falsch, Wecktoast vor nativer Bestätigung | offene Ortszustände, lokale Orte/Termindetails, richtige Kette, gemeinsamer rückwärts gerechneter Bedarf, explizit bestätigte native Übernahme |
| E07 WX/TR-Provider | fehlende Werte als0; alter Forecast unter neuer Stadt, späte Antworten, fehlendes Cachealter. Packvorlagen/Vorbereitetzustand fehlen. Wetterort in Syncsettings | validierte lokale Standortprofile/Ortswechselguards, echte Stundenfenster, lokale wiederverwendete Packitems. Vollständiger optionaler Verkehrsadapter mit geschütztem Backend und manueller Alternative; keine Provideraktivierung/Schlüssel im Client |
| E08 IN/optionale Extras | lokale Sprache, Geofencevorschläge und Launcherwege fehlen; Widgetsnapshot läuft nicht ab. Google fordert Schreibscope zu früh, unvollständige Seiten/HTTPfehler/Aktualität | bewusste lokale ASR/TTS, besuchsgebundene Ortvorschläge ohne Arbeitsbuchung, Widget-TTL/Schnellzugriffe, ehrliche Systemwege, Google-Lese-/Schreibwahl und Fehlerzustand. Vollständiger optionaler KI-Adapter mit editierbarer Vorschau; echte Verbindung ohne Konfiguration separat offen |
| E09 Qualität/UX/IN-06 | beschädigte Sicherung kann teilweise importieren, Speicherinitfehler wird still RAM. Export sensible Gruppen, Tastatur/Touch/Kontrast/ReducedMotion, Zielgrund/Erprobung unvollständig | kompatible Vorabvalidierung/Importvorschau, sichtbarer Speicherfehler+Retry, Datenschutzprojektion, A11y, höchstens drei lokale Lernpunkte, gemeinsame Regression und maximal zehn geführte Gerätestationen |

Vor UI-Arbeit mitgeteilt: Heute anders auch im Routinefokus; seltene Wege unter Weitere Möglichkeiten. Arbeitsdetails bleiben Arbeit & Gleitzeit, Wetter-/Packdetails Vorbereitung, keine neue Hauptnavigation pro Feature. Alle Geräteberichte bleiben erhalten; keine automatische Erledigung oder Testhäkchen. Alle Etappen sind jetzt integriert; neue Abschlusskorrekturen erhalten eigene Regressionen vor dem gemeinsamen finalen Gate.

### E04 – integriertes Ergebnis

Integrierte Codecommits `7603162` (PC-Protokoll), `5710282`/`96837ad` (atomare Tagesrücknahme und Ist-Erhalt), `7213062` (Bedienung/Tagesdruck); kleiner gemeinsamer Weckbestätigungsvertrag `311783c` als notwendige sichere Voraussetzung aus E06. Unabhängige Vorarbeit `af29472` (Zielgrund) und `6edb46d` (geschlossene Providerbasis) ebenfalls enthalten, keine reale Anbieteraktivierung.

**Implementiert:** nur zum Tages-Undo gehörende private Baseline in meta/local, gemeinsam mit Tageslog transaktional; vorhandene Termine und echte Fahrt/Ankunft/Arbeit/Stepabschlüsse erhalten. Wiederholte freie +30/+60/Uhrzeit/offene Abende, neue PC-Aufträge scheduled/paused mit stabiler Revision und Berliner Plantag. Kein03:59-Scheinauftrag/kein behaupteter PC-Empfang; Windows-Paket2 bewahrt heutige Pause offline, setzt alte Cache-Uhrzeit nicht auf neue Tage und bietet datumsgebundenen Abbruch ohneZwang. Neue Windows-/Serverversion für den Protokollweg nötig; kein Deployment ausgeführt. Heute anders auch im Fokus, drei Hauptwege und übrige Details; Öffnen erledigt nichts, Anwenden pausiert passend. Quellen der Vorabendabdeckung sichtbar und nur für heute übersteuerbar. Tagesinstanzdruck verwendet denselben Plan/Log, Vorlage bleibt wählbar. Rückfrage später erfindet keine Rückkehr. Spielrückmeldungen passiv statt blockierend; Nichtnutzungsverlust seitE03 bereits entfernt.

**Automatisch geprüft:**550 Vitest/47 Dateien, Lint/Typecheck grün im Integrationsbaum. Frischer Produktionsbrowser auf4213/System-Chromium155:29/29,0 Skips/Flaky (1,3min), darunter alle8 neuen E04-Fälle, neue Zielnotiz und bestehende Abend-/Druck-/Native-Navigations-/Recoveryregressionen. Rotnachweise:4 ursprüngliche Undo-Risiken,1 später bestätigter Schritt,3 PC-Publishfehler. Logs `e04-e09/e04-integrated-*` und `e04-browser*`; unabhängige E04-Belege unter `e04/`.

**Offen:** tatsächlicher Windows2-Scriptlauf/Systemaufgabe, Serverfunktionsversion2, PC-Empfang und alle neuen Android-Gerätetests. Keine Tests vom Nutzer verlangt. Nächster Integrationsschritt E05; Codes in getrennten Worktrees bleiben Vorarbeit bis Übernahme/Prüfung.

### E05 – integrierte Arbeitszeit und sichere Korrekturen

Code `82450dc`/`b41f6c6`/`f877be2`: bestehendes Intervallmodell und Wochenprofil erweitert, kein zweites Zeiterfassungsmodell. Laufende Pause zeigt eine untere Grenze oder ausdrücklich gewählte Endschätzung; Restarbeit beginnt nicht in der Vergangenheit. Widersprüchliche Nachträge werden sichtbar abgelehnt. Korrektur und Rücknahme sind atomar; eine spätere echte Buchung macht eine alte Rücknahme ungültig. Tagesabhängige Startgrenze und Feierabendwunsch bleiben optional, vorhandene Sollzeiten/Freitagwerte unverändert. Historische Tage und Nachtschichten sind ausdrücklich auswählbar, Endkorrekturen behalten den tatsächlichen Folgetag. Lange offene Abschnitte verlangen ein bestätigtes tatsächliches Ende. Einsatzänderung und Tagesplan verwenden dieselbe Rücknahme.

Frischer integrierter Stand:572 Vitest/49 Dateien, Lint/Typecheck grün (`e04-e09/e05-integrated-*`). Frischer Produktionsbrowser:19/19 E05-/bestehende Smoke-Fälle grün (`e05-browser.log`); der zusätzliche gefundene Nachtschicht-Kontextfehler nach04:00 wird vor dem Gesamtabschluss ebenfalls integriert und gezielt geprüft. Echte Arbeitszeitbedienung auf dem Galaxy bleibt wie beauftragt offen. Nächste Integration E06.

### E06 – integrierte lokale Orte, Wege und Morgenbedarf

Code `3313fe5` bis `5bdd3cf` plus bestätigter Weckvertrag ausE04. Lokale Orte besitzen getrennte Zweckfreigaben, unbekannt/Remote/Zuhause/vorOrt sind ausdrücklich verschieden. Tatsächliche Ortsfolgen berücksichtigen bestätigte Rückkehr und direkte Weiterfahrt; unbekannte Dauer bleibt offen. Harte Kalender-/Kundentermine einschließlich Remote und früher Termine gehen in denselben rückwärts gerechneten Morgenbedarf ein; Zusatzvorbereitung wird nur auf ausdrückliche Wahl als bereits enthalten behandelt. Kein zweiter Planer. Gemeinsame Termin-/Einsatzfelder, explizite Kalenderquellverknüpfung gegen Dubletten, Maps bleibt manuell. Jetzt-Aktionen markieren Ist-Zeiten atomar anhand der aktuellen Instanz. Weckvorschläge werden nur bewusst übernommen; Android-Erfolg erst nach nativer Bestätigung und mit geschützter Rücknahme bei Fehlern.

**Automatisch geprüft:**603 Vitest/52 Dateien, Lint/Typecheck,6/6 frische Produktionsbrowserfälle (4 Orte/Termine/Morgen/Maps plus2 Nachtschichten;35,3s,0Skip). `e04-e09/e06-*`. Zusätzlich PC-Nachbesserung `9683370`: echte fünf Minuten Schonfrist nach tatsächlicher Warnung, strikte ISO-Stempel, Pause/Legacy/Uhrrücksprung geprüft.19/19 isolierte PowerShell7.5.4-Fälle und4 Exportparser grün (`pc-proof-approved.log`); CI erhält eigenen verpflichtenden `test:pc`-Schritt. Das ist Linux-Scriptlogik mit simulierten Systemaktionen, keine Windows-/Abschaltbestätigung. Alle neuen Android-Geräteabläufe bleiben offen. Nächste Integration E07.

### E07 – Wetter, Packlisten und optionaler Verkehr integriert

`6c7e5df`/`fc5d02b`/`54b3063`: Wetterwerte vollständig prüfen, fehlend bleibt unbekannt, alter Ort und spät eintreffende Antwort werden nicht unter neuem Ort angezeigt. Stundenfenster richten sich nach konkretem Außenweg; Anbieter/Alter/Offlinecache bleiben sichtbar. Wetteraktivierung/Koordinaten liegen im lokalen Profil, Syncprojektion bereinigt den alten Settings-Ort in beide Richtungen. Abschließender zentraler Altbackup-/Load-Migrationsanschluss wird zusätzlich geprüft. Kundenorte verlassen das Gerät erst nach eigener Zweckfreigabe. Vorlagen für Kundenbesuch/Sport/Ausgehen und eigene Dinge nutzen dieselbe lokale Termininstanz; vorbereitet ist kein Routine-/Arbeitsabschluss. Offizielle Forecast-/Geocodingherkunft und unterschiedliche Lizenzen werden getrennt ausgewiesen.

Frisch6/6 Produktionsbrowserfälle inklusive320px/160%Schrift, Stadtwechsel/fehlendeWerte/Offline/Pack-Roundtrip (`e07-browser.log`,36,2s); Logiklauf629 Tests/55Dateien grün (`e07-unit.log`). Während dieses Zwischenlaufs wurden zwei unabhängige Assistance-Commits früh übernommen; deshalb zählt dies als Zwischenbeleg, der gesamte endgültige Stand wird erneut frisch geprüft. Providerbasis ist geschlossen/default-off, vollständiger Trafficadapter samt Vorschau und Revisionsschutz folgt vor E08-Abschluss. Tatsächliche Kosten-/Kontoeinrichtung bleibt bewusst offen. Keine neuen Handytests.

### E08 – optionale Funktionen integriert

Gemeinsame Anbieterbasis und KI-Eingabe `3617c1e`/`d304af1`, Verkehrsadapter `f5a3b80`/`c2d8afe`, Extras-/Google-/Native-/Geofencecode `74f3508` bis `eba0d7f`. Neue Vorschläge befinden sich in vorhandenen Aufgaben-/Termindetails, getrennte Freigaben unter Einstellungen → Optionale Vorschläge, keine neue Hauptnavigation. Lokales Diktieren startet nur bewusst und bleibt Entwurf; Vorlesen ist unabhängig optional. Android-On-Device-Erkennung ohne Cloudfallback, Mikrofon-/Sprachausgabe stoppt vor Aktivitäts-Weckmessung. Standorthinweise sind an konkreten Besuch/Ort/Koordinaten gebunden, verlangen separate Rechte, speichern niemals selbst Ankunft/Arbeit/Medikation. Jetzt zeigt optionalen Vorschlag; Tag bietet dieselbe bewusste Bestätigung. Widgetsnapshot läuft ab, Schnellzugriffe nutzen bestehende Capture-/Fokus-/Recoverywege. Google zunächst lesen, Schreibfreigabe separat; Pagination/Abbruch/Fehler/Aktualität ehrlich. Private automatische OS-Sicherungen/Transfers ausgeschlossen; manuelle Sicherung bleibt verfügbar, bestehende Cloudkopien werden dadurch nicht entfernt.

**Zwischengate:**689 Vitest/65Dateien, Lint/Typecheck grün;18/18 frische Produktionsbrowserflows für Sprache/Schnellzugriffe/Geofences/KI/Verkehr,0Skip (`e08-*`,1,1min). Nativeowner bestätigt87/87JUnit und echten Kotlincompile, der finale Root-APK-Build folgt nach E09. Browserbrücken und Anbieter sind kontrolliert simuliert; kein Gerät/echter Anbieter. Ein zusätzlicher Review hat Abbruch-/Payload- und Widerrufs-/Sync-Ränder reproduziert; diese werden vor dem endgültigen Gate behoben. Externe Schlüssel/Konten/Kosten-/Bedingungsfreigabe und alle Hardwaretests bleiben offen, sensible Dienste standardmäßig aus. Nächster Integrationsschritt E09.

### E09 – integrierte Datensicherheit, Bedienung und gemeinsame Tests

`167f2c6`/`d083e64`/`38ff7e5`/`78e6a1d`/`cbcb1fb`: Backupbatch vollständig vor Persistenz prüfen, Import mit Vorschau und bewusster Bestätigung. Fehlende Objektfelder aus Teilsicherungen bleiben erhalten; Import wird innerhalb der Storequeue gegen frische Daten vorbereitet. Sensible Exportgruppen wählbar, JSON ist eine unverschlüsselte manuelle Sicherung. Speicherinitialisierung meldet Fehler sichtbar und bietet Retry, kein stiller flüchtiger RAM-Ersatz. Ein echter Wecker bleibt bei Speicherfehler über eigenen Notfallweg erreichbar, keine fingierte Einnahme. Tastatur/Touch/Vorlesehilfe/Kontrast/reduzierte Bewegung verbessert. Eigener Aufgabengrund bleibt freiwillig.7-/14Tage-Probe zeigt höchstens drei lokale Lernpunkte, keine Nutzungsstrafe.

**Zwischengate:**725 Vitest/71Dateien, Lint/Typecheck;27/27 frische Produktionsbrowserfälle für Sicherung/Storage/A11y/Testbegleitung,0Skip (`e09-*`,1,4min). Testseite beginnt mit zehn Stationen G86–95 statt95 Pflichtfällen; bestehende Detailfälle und frühere Berichte bleiben erhalten. Jede Station hat direkte sichere Zielwege, Öffnen erzeugt weder Alltagshandlung noch Erfolgshäkchen. Weitere Abschlussreviewkorrekturen und Q84 laufen noch; finale Zahlen/CI/APK werden erst nach tatsächlichem Abschluss eingetragen. Sämtliche neuen Android-Gerätefälle sind offen.

### Gemeinsamer Abschlussreview – umgesetzte Regressionen

Nach der Etappenintegration wurden konkrete Fehler mit roten Regressionen belegt und behoben: tatsächliche PC-Schonfrist/strikte Zeitstempel; laufende Nachtschicht über04:00; Großschrift-Tageslinie; verspätete Anbieterantwort und unnötige Payloadfelder; synchroner KI-/Verkehrswiderruf; Syncfreigabe einschließlich wartender Storequeue und privater Settings/Arbeitsgedanken; Teilsicherung ohne Arbeitskopien; atomare Alt-Wettermigration und Importprojektion vor Commit; feste Termine im Krankmodus; knappe Büro-/Heim-/Anschlusswege; korrekter nächster Kalender-Morgen und Sommer-/Winterzeit-Schlafgelegenheit; wahrer Kopiererfolg; allgemeine Remote-Widgetbezeichnung. UX-05 ergänzt die ausdrücklich gewünschte lokale Kontaktwahl mit einmaliger freiwilliger Rückfrage, ohne Versandbehauptung. Alle Änderungen nutzen bestehende Plan-/Store-/Backupwege.

Frischer integrierter Crossflow:15/15 Browserfälle,0Skip,59,1s (`cross-review-browser.log`):3Homeoffice,3Q84,6Plan-/Copy-/DST,3Sync. Zusätzlich30 relevante Unit-/Import-/Consenttests und Typecheck grün. Alle beschriebenen Sync-/Persistenz-/PC-Ränder sind mit zusätzlichen Regressionen integriert; der Quellstand wird jetzt eingefroren und vollständig geprüft. Die71 Anforderungen sind in den Testnachweisen den tatsächlichen Softwarewegen, konkreten Tests und offenen Gerätestationen zugeordnet. Native Root-Quellen88/89bytegleich (nur generierte Modulpfade abweichend),87/87JUnit ohneSkip,196GradleTasks erneut ausgeführt (`android-native-check/BUILD_REPORT.md`). Kein Gerätetest daraus abgeleitet.

### Abschließender gemeinsamer Softwarelauf und Updatekandidat

Appcode eingefroren in `cd2c63c`, danach ausschließlich zwei bestehende E2E-Abläufe in `baad9f7` auf den neuen Ausklapper/Homeoffice-/Terminpfad nachgeführt und vor Save zusätzlich auf unveränderte Daten geprüft. Der erste vollständige Lauf fand genau diese3 veralteten Testannahmen (134/137grün); Appcode unverändert. Gezielter16/16-Lauf und danach der gesamte frische137/137-Lauf in4,2min grün,0Skip/Flaky/Retry. Die gebaute Quellkennung blieb bytegleich. Lint/Typecheck,780Vitest/80Dateien und19 echte Linux-PowerShell7.5.4-Fälle mit4Parsern grün. Nativer Sourceabgleich88Dateien (nur generierte Modulpfade ausgenommen),87JUnit ohneSkip, Releasebuild mit484tatsächlich ausgeführten Tasks/2m59s. Kein Signierschlüssel verwendet.

APK `de.frnkrm.anker`,1.3.0-rc.1/Code8, SHA256 `9fb488411de0c389a7ffa06a544a27065f1e9c85e1e440ed770774be8d0b9599`.67Webassets bytegleich, CSS/contain-Systemleistenfix erhalten; ZIP16KB-ausgerichtet, alle4ARM64ELFs16KB-ausgerichtet,16JNIBibliotheken bytegleich. Portable ZIP22137167Bytes, SHA256 `bff0a29aeaa9decd390001f1ff2de4306bb076f349c4cb5307ed844eff29b81e`,10Dateien, unveränderteSignierhilfe2. Noch keine Windows-Ausführung oder Installation dieses Updates, keine echte neue Geräteprüfung. Privates Original unverändert/ungetrackt; keineSchlüssel/Umgebungsdateien/APKs/ZIPs im Appbranch. Keine Tags/Releases/Deployments/Anbieteraktivierungen.

Main-Integration, öffentlicher Download und Remote-CI werden erst nach tatsächlichem Abschluss ergänzt. Nächster Nutzerschritt danach: Paket lokal signieren, über bestehende App installieren und mitStationG86 Datenvergleich beginnen; weitere Handytests erst dann gemeinsam.

### GitHub-CI19 – getrennte Testablaufkorrektur

Main `e59cc42` erfolgreich gepusht; [CI19](https://github.com/frnkrm/anker/actions/runs/42283981487) bestand Install/Lint/Typecheck/780Logik/PowerShell/Build, Browser132/137. Drei konkret nicht deterministische Testannahmen nachgewiesen: Bericht95 nach unverändertem0-Zähler vor tatsächlichem Commit neu geladen; zwei gehaltene Sync-Schreibvorgänge freigegeben, bevor lazy Tag-Navigation tatsächlich den alten Bereich unmountete. Neue Barrieren warten auf bestätigte Persistenz, kaltes Tag-DOM und echte Transaktionsabschlüsse; SW nur in dieser HTTP-Mockfixture blockiert. Neue positive IDB-Regressionsprüfung ergänzt. Appcode/Quellkennung unverändert, keine Timeoutlockerung/Skips.

Zwei Nachtfälle waren lokal wiederholt grün, die Browser156-Abweichung noch nicht erklärt. Verschärfte Prüfung enthält exakte Start-/Pause-/Uhrwerte, reine Projektion und datensparsame H1-Diagnose; gleiche5sFrist. Der nächste vollständige CI-Lauf entscheidet, kein Produktfix oder Erfolg vorweggenommen. Offizieller Browser156-Container konnte wegen gesperrtem Auslieferungshost nicht vollständig geladen werden, keine Netzrichtlinie umgangen. LokalerBrowser bleibt155, GitHub nutzt156. Downloadbranch `download-anker-e04-e09-rc1-20261106`/`699df5e` enthält bytegleiches Paket; HTTPS200/22137167Bytes/SHA256bff0a29a… vollständig bestätigt, Appcode weiterhin e862… . Kein neues Gerätetestresultat.

### CI20 – Ursache der verbleibenden Testabläufe belegt

[CI20](https://github.com/frnkrm/anker/actions/runs/42286857557),8506325:135/138Browserfälle grün; die zuvor reparierten Gerätebericht-/Sync-Schreibbarrieren bestanden. Die Nacht-Diagnose zeigte korrekte Uhr, gespeicherte Sitzung und aktive Coreprojektion, aber `/start` stattJetzt. Nacht- und Sync-Setup navigierten nach dem Klick hart weiter, bevor die asynchrone Ersteinrichtung gespeichert war. Echte gehaltene Settings-Schreibvorgänge reproduzieren das; die Tests warten nun vor Navigation auf Home-URL und persistiertes onboarded=true. Vier weitere direkte Testnavigationen derselben Klasse ebenfalls abgesichert.

Die Homeoffice-Rückfrage wurde mit echtem verzögertem IDB-Load reproduziert: Negativcheck schon im Loader bestanden, dann Uhrwechsel und alter Now-Mount, der die Rückfrage korrekt einmal verbrauchte; sofortiger zweiter Reload konnte sie folgerichtig nicht erneut anzeigen. Test wartet jetzt auf vollständiges Jetzt/persistierten Eintrag, verlässt Now vor dem Uhrwechsel und prüft danach genau eine Rückfrage sowie keine Wiederholung. Kein Produktcode/Fingerprint/APK geändert, keine Timeouts verlängert und keine Fälle übersprungen.

Integrierter Root-Ziellauf24/24 in45s grün,0Skip/Retry. Zusätzlich15wiederholte Nachtläufe,4Syncfälle und3Homeoffice-Fälle getrennt grün; neue physische IDB-Setupregression ergänzt. Nächster vollständiger CI-Lauf mit139Fällen ist das ausstehende Remote-Gate. LokalerLint0Fehler/1bestehendeRef-Cleanup-Warnung; Warnung nicht mit dem eigentlichen CI-Fehler verwechselt. Quellen unverändert e862… , vorhandene ZIP unverändert bff0a29a… .

### Endgültiger Remote-Abschluss und Übergabe

CI21 auf `240033c246892113ecd0650ffe2d673d34740b38` ist vollständig erfolgreich:139/139 Browserfälle in3,8min, gesamter Job5m55s, einschließlich npm-ci/Lint/Typecheck/Logik/PowerShell/Build. Die früheren CI19/20-Abweichungen wurden mit realen IDB-Schreib-/Ladebarrieren reproduziert und ausschließlich in den Testabläufen korrigiert. Appcode und APK blieben unverändert; ein neuer Versionscode oder erneutes Signierpaket war deshalb nicht nötig. Zwei Hinweise zu Actions-Node20-Migration und einer bestehenden Ref-Cleanup-Linterwarnung sind keine Testfehler;0Lintfehler.

Main ist integriert und gepusht. Downloadbranch `download-anker-e04-e09-rc1-20261106` stellt die unveränderte ZIP bereit:HTTPS200,22137167Bytes,SHA256bff0a29a… vollständig überprüft; Signierhilfe2 bytegleich. APK/Sourcekennung entsprechen den bestandenen Softwareprüfungen. Finale Dokumentationskorrekturen werden separat mit `[skip ci]` gesichert; sie verändern weder Appcode noch die geprüfte Quellkennung. Keine Tags, Store-Releases, Deployments, Anbieteraktivierung oder externe Nachrichten.

Nächster Nutzerschritt: den geprüften PowerShell-Block aus UPDATE_E04_E09.md ausführen, APK lokal mit bestehendem Schlüssel signieren und über die vorhandene App installieren. Danach StationG86 beginnen. Neue Gerätehäkchen werden erst nach tatsächlichem Bericht gespeichert. Sämtliche Softwareetappen sind entwickelt; offene Geräte-/Windows-/Anbieterwirkung bleibt ausdrücklich getrennt.

## Historischer Verlauf (Angaben gelten für den damaligen Stand)

Fortsetzbarer Stand. Status: `offen` · `implementiert` · `automatisch getestet` · `am Gerät verifiziert` · `blockiert`

**Am Gerät geprüft (04.11.2026, vom Nutzer gemeldet):** Wecker 1–3, 8, 14–16, 18, 19, einmalige Weckzeit und Termine 36, 38–40, Erinnerungen 22, 23, Druck 27–30, Alltag 31–34, Gleitzeit 43, 45. **Offen oder auffällig:** Vollbild erscheint bei 4 und 9 nicht von selbst, 4 und 5 nur teilweise gemeldet, die übrigen Punkte noch nicht getestet. Einzelheiten in [GERAETETEST.md](GERAETETEST.md).
Grüne Tests und ein Build zeigen nur, dass die reine Logik stimmt und der Code kompiliert. Handprüfung: [GERAETETEST.md](GERAETETEST.md).

Branch: `entwicklung/anker-2` (nicht gepusht).

## Ausgangslage (04.11.2026)

| Prüfung | Ergebnis vor Änderungen |
|---|---|
| Git | `main` sauber, lokal = `origin/main` (98f8e2d) |
| `npm test` | 106 Tests in 7 Dateien bestanden |
| `npm run lint`, `typecheck` | bestanden |
| `npm run android:debug` | bestanden |

## Audit-Befunde

| Befund | Ursache in 1.0.1 | Status |
|---|---|---|
| Testalarm verdrängt echten Wecker | Gleicher PendingIntent, Receiver löschte `alarmAt` und Schlummern | behoben, automatisch getestet |
| Test zählte als „wach“ | `stop()` setzte immer `wakeAt` | behoben, implementiert |
| Kein Folgetag ohne App | Nur JS plante nach | behoben, automatisch getestet |
| Doppelte Klingel-Instanz möglich | `onStartCommand` startete jedes Mal neu | behoben, implementiert |
| Zeitlimit nach Prozess-Neustart neu | Handler ab Neustart | behoben, Logik getestet |
| 48-h-Lücke | Plan an JS gebunden | behoben, Logik getestet |
| Meldungen ohne Obergrenze | Eigene ID je Stufe | behoben, Logik getestet |
| Inbox-Sackgasse | `taskDate` wurde nirgends gelesen | behoben, automatisch getestet |
| Handzeiten überschrieben | `applySchedule` ignorierte sie | behoben, automatisch getestet |
| PC-Stopp erzwingt | `shutdown /s /t N` impliziert `/f` | behoben, Skriptinhalt getestet, nicht unter Windows ausgeführt |
| Web-Sheets ohne fertige Animation | Bewegtes `animate-pop` | entfernt |

## Pakete

### A: Wecker

| Schritt | Status |
|---|---|
| Zustandsmaschine `AlarmModel.kt` | automatisch getestet |
| `AlarmController`, eigene Identität je Alarmart | implementiert, Codes getestet |
| Native Folgetagplanung, Konfigurationsspiegel | automatisch getestet |
| Abgleich: Stopp, Timeout, Neustart, Update, Zeit, Zeitzone, Rechte | implementiert, Logik getestet |
| Zeitumstellung, 04:00-Wechsel | automatisch getestet (Kotlin und TS mit gleichen Werten) |
| Verpasste Wecker: 30 min nachholen | automatisch getestet |
| Vorwecker, Wachheits-Check | automatisch getestet |
| Notfall-Stopp, Rechenaufgaben einstellbar | implementiert |
| Einnahmeprotokoll getrennt, lokal | automatisch getestet |
| Ton-Rückfall, Audiofokus, WakeLock, Ersatzmeldung | implementiert |
| Exakt-Recht | implementiert, Manifest gebaut |
| Direct Boot: Daten im Geräteschutz-Speicher, Beenden in der Meldung | implementiert, Grenze dokumentiert |
| Diagnose mit echten Android-Werten | implementiert |
| Temporäre Lautstärkeanhebung | bewusst nicht umgesetzt (Auftrag bevorzugt das) |
| Gerätematrix | **offen, braucht Handy** |

### B: Benachrichtigungen

| Schritt | Status |
|---|---|
| Slots, Rang, Warteschlange | automatisch getestet |
| Zustellung und Knöpfe ohne JS | implementiert |
| 14 Tage voraus, Hinweis am Ende, kein Stau | Logik getestet |
| Abräumen der Altlasten aus dem Plugin | implementiert |
| WorkManager | nicht nötig: je ein geplanter Alarm für den nächsten exakten und den nächsten ungenauen Eintrag |
| Am Gerät | **offen, braucht Handy** |

### C: Druck

| Schritt | Status |
|---|---|
| Auswahl, A5/A4, Druck-CSS | automatisch getestet (Vitest, Playwright, PDF im Browser) |
| Native Brücke `printPage` | implementiert, Dialog **am Gerät offen** |
| PDF-Export als Alternative ohne Druckdienst | offen: Anker verweist auf die Web-Version |
| QR auf Papier scannen | **offen, braucht Drucker und Handy** |

### D: ADHS-Kern

| Schritt | Status |
|---|---|
| D1 Modi, Abendvorschlag | automatisch getestet |
| D2 `nextAction()` mit Begründung | automatisch getestet |
| D3 Fokus-Puls, Timer per Zeitstempel | automatisch getestet, Vibration am Gerät offen |
| D4 Blitzableiter | automatisch getestet (E2E) |
| D5 Inbox im Tagesplan, eine Wahrheit | automatisch getestet |
| D6 „Ich hänge fest“ | Logik getestet, im Browser angesehen |
| D7 Arbeitsmodus, Übergabe, Vorlagen | automatisch getestet (Vitest, E2E) |
| D8 Handzeiten, „Tag neu sortieren“ | automatisch getestet |
| D9 Ankommen, Gericht aus eigener Liste | automatisch getestet |

### E: Oberfläche

| Schritt | Status |
|---|---|
| „Jetzt“: eine Hauptaktion, Rest unter „Mehr“ | automatisch getestet (E2E), im Browser angesehen |
| Fokus mit Gedanken-Knopf und Puls-Schalter | implementiert |
| Ruhigere Karten mit 1-px-Rahmen | implementiert |
| Kontrast, große Schrift, Screenreader | **nicht systematisch geprüft** |

### F: Reifegrad

| Schritt | Status |
|---|---|
| F1 PC-Stopp ohne Zwang, Android-Fokus verlinkt | Skriptinhalt getestet, nicht unter Windows ausgeführt |
| F1 Spracheingabe, eigene Ablenkungsblocker | bewusst nicht umgesetzt (keine neue Berechtigung) |
| F1 Widget | unverändert, zeigt bewusst keine Arbeitsinhalte |
| F2 Migration, Sicherung, lokale Daten vom Sync ausgenommen | automatisch getestet |
| F3 Freiwillige Probe | implementiert |
| F4 Hilfe-Hinweise, vertraute Person | implementiert |
| Doku | aktualisiert |

## v4: Flexibler Alltag

Vorrang hatte P0. Dessen Geräteprüfung steht noch aus, daher ist auch hier nichts am Gerät verifiziert. Semantik: [FLEXIBLE_PLANUNG.md](FLEXIBLE_PLANUNG.md).

### Delta gegen den Stand von v3

| Anforderung | Einordnung | Umsetzung |
|---|---|---|
| Eine nächste Aktion, Modi, Wiedereinstieg | schon durch v3 vorhanden | `nextAction()` erweitert, kein zweiter Planer |
| `DayOverride`, Homeoffice, Tagesarten | für v4 erweitern | gleiche Struktur, neue optionale Felder |
| Neutrale Zustände | für v4 erweitern | `StepResult` um `not-needed`, statt paralleler `Resolution` |
| Falsches „Abendroutine erledigt“ beim Überspringen | Konflikt, behoben | `routineCompleted` |
| Termine, Orte, Wege | neu nötig | `Commitment`, `Place`, `Leg` in `LocalData`, Kalender-Events bleiben getrennt |
| Einmalige Weckzeit | für v4 erweitern | `wakeOverrides` im bestehenden Wecker-Spiegel |
| Live-Verkehr, Geofencing | technisch begrenzt, optional | nicht umgesetzt, siehe unten |

### Stand

| Schritt | Status |
|---|---|
| A1 Heute anders, Undo, Änderungsliste | automatisch getestet (Vitest, E2E) |
| A2 Grund nie Pflicht, abschaltbar, Text erst nach Vorschau | implementiert, Vorschau per E2E getestet |
| A3 Neutrale Zustände, faires Spiel | automatisch getestet |
| A4 Soziale Termine, offene Rückkehr, stille Freizeit | automatisch getestet |
| A5 Tageszustände, Reihenfolge, Zurück zum Plan | automatisch getestet |
| B1 Wege ohne Umweg, B2 Kundentermin, „Nur morgen“ | automatisch getestet |
| B2 Gespeicherte Orte verwalten, Packlisten-Vorlagen | teilweise: Datenmodell und Planer fertig, **noch keine Eingabemaske** |
| B3 Stufe 1: Schätzung und Maps-Link | automatisch getestet |
| B3 Stufe 2: Live-Verkehr | **offen, braucht deine Entscheidung** (Google Routes ist kostenpflichtig, Key darf nicht ins APK) |
| C1–C3 Rückwärtsplanung, Schlafhinweis, einmaliger Wecker | automatisch getestet, Wecker am Gerät **offen** |
| C4 Länger wach, Freizeit ohne Pings | automatisch getestet |
| C4 Eine einzelne selbst gesetzte Erinnerung am Abend | offen |
| C5 Dusch-Regel und „für morgen schon erledigt“ | automatisch getestet |
| D1 Wetter, D2 Packliste im Termin | Logik getestet, Abfrageformat einmal live geprüft, Datenanzeige nicht E2E-getestet |
| E1 Bin los, Angekommen, Bin wieder da | implementiert |
| E2 Geofencing | **offen**, bewusst nicht ohne Gerätetest und Berechtigungsentscheidung |
| F2 Rückkehr-Abfrage, F3 Homeoffice-Vorlage, F4 eigene Puffer | implementiert |
| F1 Zielkompass aus eigenen Zielen, F3 einmalige Erinnerung, F6 „Nicht vergessen“ | offen |
| Durchgängig nur Gerät | **offen** |

## v5: Gleitzeit und Kundenarbeit

Eigenständiges Zusatzpaket. Regeln und Rechenwege: [GLEITZEIT.md](GLEITZEIT.md). Annahmen werden nicht geraten: Freitags-Soll, Wochenstunden, Vergütung und Betriebsregeln trägst du selbst ein oder sie bleiben offen.

### Delta gegen den Stand von v4

| Anforderung | Einordnung | Umsetzung |
|---|---|---|
| Wunsch-Beginn, Netto-Soll und Pause je Wochentag | schon vorhanden | `WorkDay.start`, `durationMin` (war schon netto), `pauseMin`. Keine zweite Tabelle |
| Spätester Beginn | neu | `settings.flex.latestStart`, Vorgabe 09:00 aus deinem Auftrag |
| Tagesabweichung | erweitern | `DayOverride` um `workStart`, `targetNetMin`, `pauseMin`, läuft über `adjustDay` |
| Geplante Einsätze | erweitern | `Commitment` um `workKind`, kein zweites Terminmodell |
| Ist-Zeiten | neu | `LocalData.workSessions`, lokal und ohne Sync, getrennt vom Plan |
| Prognose Feierabend | neu | `src/core/worktime.ts`, vom Planer genutzt |
| Hinweise zu Pause, Ruhezeit, Sonntag | neu | reine Informationen, abschaltbar, keine Rechtsauskunft |
| Losgehen-Meldung im Homeoffice, Ziel „Pünktlich los“ im Homeoffice | Fehler aus 1.0, behoben | `plan.leave` bleibt im Homeoffice leer |
| Heute anders, Termine, Wecker-Vorschlag, Nachrichtenentwurf | wiederverwendet | gleiche Abläufe, keine zweite Override-Engine |
| Neue Berechtigungen, APIs, nativer Code | nicht nötig | keine |

### Stand

| Schritt | Status |
|---|---|
| Rechenkern, Szenarien A bis L | automatisch getestet (Vitest) |
| Planer, nächste Aktion, Erinnerungen, Hinweise | automatisch getestet (Vitest) |
| Start, Pause, Feierabend, Nachtragen, Sonntagseinsatz, Später anfangen | automatisch getestet (E2E), im Browser angesehen |
| Einstellungen, Arbeitszeit-Seite | E2E und im Browser angesehen, nicht jeder Korrekturweg einzeln |
| Abgleich mit deinem Arbeitgeber-Stempel, Feiertage, Bezahlregeln | bewusst nicht umgesetzt |
| Packlisten und feste Orte für Einsätze | offen, gleiche Lücke wie in v4 |
| Am Gerät | **offen**, Punkte 41 bis 46 in [GERAETETEST.md](GERAETETEST.md) |

## Nächster Schritt

APK aufs Handy, Abschnitt „Wecker“ aus [GERAETETEST.md](GERAETETEST.md) durchgehen. Fehler dort haben Vorrang vor allem Weiteren.
