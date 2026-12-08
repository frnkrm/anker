# Anker-Diagnose: interner Play-Test

Dieser Zweig enthält den lokalen Diagnoseexport. Keine Play-Freigabe, keine
Änderung an Produktions- oder Testerzugängen, kein neues Zertifikat.

## Ausgangslage

- Die installierte Play-App behält ihre Paketkennung `de.frnkrm.anker.mobile`.
- Franky hat am 08.12.2026 den höchsten bereits verwendeten Play-
  Versionscode als 18 bestätigt. Dieser Quellzweig bindet daher Code 19 /
  1.5.0-rc.5. Das reserviert und veröffentlicht nichts in Google Play.
  Vor einem späteren Upload die aktuelle Bundle-Historie und den internen
  Track erneut abgleichen; bei einer Kollision anhalten.
- Die vorhandenen Code-18-Prüf- und Uploadworkflows sind an alte Quellen,
  Artefakte und Prüfwerte gebunden. Nicht für diesen Zweig wiederholen.
  Der manuelle Android-Updateworkflow baut eine APK, kein Play-AAB.

## Freigabekette für den nächsten Build

1. Diesen Code-19-Stand auf dem Diagnose-Zweig per CI prüfen. Android und
   Web-Build verwenden 1.5.0-rc.5; Paketkennung und Signing bleiben erhalten.
2. Neuer unveränderlicher App-Commit mit eigenem grünen CI-Beleg.
   Einen neuen AAB-Prüflauf nach dem bestehenden Prepare/Sign/Verify-Muster
   mit exakt dieser Quelle und der neuen Version binden. Keine historischen
   Freigabemanifeste überschreiben. Unsigned- und Signed-Hash, Paketkennung,
   Version und den von Play erwarteten Uploadzertifikat-Fingerabdruck prüfen.
   Signierwerte bleiben bei GitHub, niemals in Chat, Quellcode oder Logs.
3. Das geprüfte Bundle nur für den bereits vorhandenen internen Track
   vorbereiten. Der alte Service-Account-Upload scheiterte mit HTTP 403;
   die Play Console war der bestätigte Ausweichweg. Ohne belegten Zugriff
   den Upload nicht als vorbereitetes Bundle oder veröffentlicht ausgeben.
   Keine öffentliche Veröffentlichung oder Neuinstallation.

## Abnahme auf dem Handy, sobald das Update verfügbar ist

Anker aus dem internen Play-Track aktualisieren, vorhandene Daten behalten.
Unter **Mehr → Diagnose teilen** den App-Verlauf einschalten. Eine normale
App-Aktion ausführen, Anker neu öffnen und die Diagnose der letzten sieben
Tage teilen. In der JSON müssen neue technische Ereignisse sichtbar sein;
Kalendertexte und andere private Inhalte dürfen nicht enthalten sein. Der
Export bleibt beim Nutzer, bis er ihn selbst anhängt.

Der Quellcode wurde lokal mit Typprüfung, Lint, Produktions-Web-Build,
1.447 Vitest-Tests und vier Chromium-Exporttests (zwei mit simulierter
Android-Brücke) geprüft. Dies belegt noch keinen neuen Play-Build und
keinen echten Gerätetest.
