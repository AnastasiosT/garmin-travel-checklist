# Reise & Listen (Garmin Enduro 3)

Connect-IQ-App mit Checklisten, Reisehelfer und Live-Flugstatus (aviationstack).

## Bedienung

**Hauptmenü:** Reise, darunter deine Checklisten (mit Fortschritt).

**Checkliste:** Eintrag antippen oder Start drücken = abhaken. Ganz unten "Zurücksetzen".
Wenn alles erledigt ist, vibriert die Uhr zweimal.

**Reise:**
- Wischen oder hoch/runter: zwischen Flügen wechseln
- Tippen oder Start: Live-Status laden (Verspätung, neue Abflugzeit, Terminal, Gate, Gepäckband)
- Zurück: Menü

**Glance:** Bis 14 Tage vor Abflug Strecke + Countdown (+ Verspätung), sonst Fortschritt der ersten Liste.

## Einrichten

1. VS Code + Extension "Monkey C" installieren
2. Connect IQ SDK Manager von developer.garmin.com laden, aktuelles SDK und das Gerät "Enduro 3" herunterladen
3. In VS Code: `Monkey C: Generate a Developer Key` (einmalig)
4. Ordner `ReiseListen` öffnen, `Run > Run Without Debugging` startet den Simulator
   - Einstellungen im Simulator: `File > Edit Persistent Storage > Edit Application.Properties data`
5. Für die Uhr: `Monkey C: Build for Device` → Enduro 3 → `.prg` per USB nach `GARMIN/APPS` kopieren
   (Mac: per OpenMTP oder Android File Transfer, die Uhr nutzt MTP)

## Wichtig: Einstellungen und Sideload

Die App-Einstellungen in der Garmin-Connect-App gibt es nur für Apps aus dem Connect IQ Store.
Bei einer per USB kopierten `.prg` hast du zwei Wege:

- **Beta-App (empfohlen):** Im Connect IQ Developer-Portal die `.iq` als *Beta App* hochladen
  (`Monkey C: Export Project`). Beta-Apps sind nur für dich sichtbar, du installierst sie normal aus dem Store
  und kannst alles bequem in Garmin Connect einstellen.
- **Standardwerte:** Werte direkt in `resources/settings/settings.xml` eintragen und neu bauen.

## Felder

| Feld | Beispiel |
|---|---|
| Flugnummer | `KL1234` (IATA, Leerzeichen egal) |
| Strecke | `STR-AMS` |
| Abflug Ortszeit | `14.11.2026 06:00` oder `2026-11-14 06:00` |
| UTC-Versatz Abflugort | Stuttgart/Amsterdam im Winter `+1`, Kuala Lumpur `+8`, Indien `+5:30` |
| Heimat-Zeitzone | `+1` (Sommerzeit: `+2`) |
| Listen-Einträge | `Reisepass,Ladekabel,Powerbank` |

Der Versatz ist fest, Sommerzeit stellst du selbst um.

## Live-Status (aviationstack)

1. Kostenlosen Key auf aviationstack.com holen und unter "aviationstack API-Key" eintragen
2. Free-Plan: 100 Requests pro Monat, deshalb lädt die App nur auf Tippen, nie automatisch
3. Letzter Stand wird gespeichert und bleibt offline sichtbar ("Stand HH:MM")
4. Die Anfrage läuft über dein Handy, ohne Bluetooth-Verbindung zum Handy geht es nicht

Hinweis: aviationstack liefert Zeiten in Ortszeit des Flughafens, auch wenn `+00:00` dahintersteht.
Die App zeigt deshalb nur HH:MM daraus an.
