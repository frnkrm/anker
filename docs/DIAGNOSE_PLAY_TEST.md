# Anker-Diagnose: interner Play-Test

Dieser Zweig enthält den lokalen Diagnoseexport. Keine Play-Freigabe, keine
Änderung an Produktions- oder Testerzugängen, kein neues Zertifikat.

## Ausgangslage

- Die installierte Play-App behält ihre Paketkennung `de.frnkrm.anker.mobile`.
- Zuletzt belegt: Code 18 (1.5.0-rc.4) war am 19.11.2026 intern verfügbar.
  Vor der Versionsbindung in der Play Console den internen Track und den
  höchsten bereits verwendeten Versionscode im App Bundle Explorer frisch
  prüfen. Code 19 ist nur dann der Kandidat, wenn 18 weiterhin der höchste
  Code ist. Dieser Zweig reserviert keinen Versionscode.
- Die vorhandenen Code-18-Prüf- und Uploadworkflows sind an alte Quellen,
  Artefakte und Prüfwerte gebunden. Nicht für diesen Zweig wiederholen.
  Der manuelle Android-Updateworkflow baut eine APK, kein Play-AAB.

## Freigabekette für den nächsten Build

1. Diagnosen-Zweig per CI prüfen und Versionscode nach Play-Readback binden.
   Versionswerte in Android, Web-Build und Capacitor gemeinsam halten.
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
