# Garmin Travel Checklist

A Connect IQ app for the Garmin Enduro 3 that combines packing checklists with a flight companion. The checklists, countdowns and in-flight view work offline. The watch interface is in German, and the app appears there as **Reise+Listen**.

## Features

| Feature | Menu entry | What it does |
|---|---|---|
| Trips | Reise | Up to 8 flights with countdown, gate, seat and booking code |
| Live status | Reise, then tap | Delay, new departure time, terminal, gate and baggage belt |
| In-flight view | Im Flug | Remaining distance, speed, altitude and estimated arrival from GPS |
| Weather | Wetter | Forecast and local time at the next destination |
| Checklists | your list names | Up to 3 lists with saved progress |
| Past flights | Vergangene Flüge | Flights that left more than 3 hours ago |
| Boarding alerts | runs in background | Reminders 60, 30, 15 and 5 minutes before boarding |
| Glance | glance list | Next flight within 14 days, otherwise progress of the first list |

Boarding time is estimated: 30 minutes before departure, or 45 minutes on routes over 3,500 km.

## Controls

- **Checklist:** tap an item or press Start to tick it off. The reset option is at the bottom. The watch vibrates when a list is complete.
- **Trips:** swipe or press Up/Down to switch flights. Tap or press Start to load the live status.

## Live status sources

The app only requests flight status when you tap, never automatically, and only from 24 hours before departure. It picks the source by flight:

| Flight | Source |
|---|---|
| Departing from AMS | Schiphol Public Flight API |
| Other KLM and Air France flights | Air France-KLM Open Data |
| Other flights arriving at AMS | Schiphol Public Flight API |
| Everything else | AirLabs, with aviationstack as fallback |

A source without a key is skipped. Weather comes from Open-Meteo and needs no key.

Requests go through the phone, so the watch must be connected to it. The last result stays visible offline.

## Build and install

1. Install VS Code and Garmin's **Monkey C** extension.
2. Install the Connect IQ SDK Manager and download the current SDK plus the **Enduro 3** device.
3. Run `Monkey C: Generate a Developer Key` once. Keep the key outside this repo.
4. Press `Ctrl+F5` to run the app in the simulator.

Then choose how to install it on the watch:

- **Private beta app (recommended):** run `Monkey C: Export Project`, upload the `.iq` file at apps.garmin.com and tick **Beta App**. Flights, lists and keys can then be edited on the phone in the app settings.
- **USB:** run `Monkey C: Build for Device` and copy the `.prg` to `GARMIN/Apps`. Settings can't be edited on the phone this way, so set the defaults in `resources/settings/settings.xml` and rebuild.

## Settings

| Setting | Example |
|---|---|
| Flight number | `KL1234` |
| Route | `STR-AMS` |
| Departure, local time | `14.11.2026 06:00` or `2026-11-14 06:00` |
| UTC offset at departure airport | `+1`, `-5`, `+5:30` |
| Home time zone | `+1` |
| List items | `Passport,Charger,Power bank` |
| Boarding passes | Barcode text (IATA BCBP), several separated by `\|` |

A boarding pass fills in the seat and booking code. If its flight isn't in the list yet, the app adds it without a departure time.

UTC offsets are fixed, so adjust them yourself for daylight saving time.

## Limitations

- Weather, long-haul detection and remaining distance only work for airports listed in `source/Airports.mc`.
- Never commit API keys. Enter them in the app settings.

## Troubleshooting

Create an empty file `GARMIN/Apps/LOGS/REISELISTEN.TXT` on the watch. The app then writes its log there.
