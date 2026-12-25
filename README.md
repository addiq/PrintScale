# PrintScale

Filament spool scale with an NFC reader (OpenPrintTag) and a 5" touch screen.
Waga szpul filamentu z czytnikiem NFC (OpenPrintTag) i ekranem dotykowym 5".

Created by **Colorful3DWorld** (c) 2026 · [colorful3dworld.web.app](https://colorful3dworld.web.app) ·
Instagram [@colorful3dworld](https://www.instagram.com/colorful3dworld/) · colorful3dworld@gmail.com

Current version: **1.0.2** · [English](#english) · [Polski](#polski)

---

## English

### Features
- spool weighing with net filament mass (empty spool profiles, tare button),
- NFC ISO 15693 tags in the OpenPrintTag format: read and write (material, colour,
  temperatures, usage),
- history of the last 20 weighings, clock, light/dark theme, English and Polish UI,
- Wi-Fi updates for the display and the hub, checked automatically once a week.

### Manual
[User manual (PDF, English)](docs/PrintScale-manual-EN-v2.pdf)

### Hardware
| Module | Part |
|---|---|
| Display | VIEWE UEDX80480050E-WB-A (ESP32-S3, 800×480, GT911 touch) |
| Hub | WEMOS LOLIN32 Lite (ESP32) |
| Scale | load cell + HX711 |
| NFC | PN5180 (ISO 15693) |

### Hub wiring (LOLIN32 Lite)
| Signal | Hub GPIO | To |
|---|---|---|
| UART TX | 17 | display RX (GPIO18) |
| UART RX | 16 | display TX (GPIO17) |
| GND | GND | display GND |
| PN5180 SCK / MOSI / MISO | 18 / 23 / 19 | |
| PN5180 NSS / BUSY / RST | 5 / 4 / 13 | |
| HX711 DOUT / SCK | 26 / 27 | |
| TARE button (to GND) | 32 | short = zero, 3 s = calibration |
| Buzzer | 25 | |

Display–hub link: 3 wires (TX, RX, GND), 921600 bps.

### First installation
1. Open **https://addiq.github.io/PrintScale/flash/** in Chrome or Edge on a computer.
2. Connect the **hub** over USB, click "Install" for the hub, tick "Erase device".
3. Do the same for the **display**.
4. Start the scale. The first screen has a **Polski / English** button; the wizard then
   guides you through calibration (empty scale, then a known weight). Set up Wi-Fi in
   Settings afterwards.

No port in the browser: install the CH340/CP210x driver (Windows) or put the board into
download mode (hold BOOT, press RESET).

### Updates
- The scale checks for updates once a week (Settings → Update → "Check automatically").
  A new version shows a message and a ⬇ icon next to the clock.
- Settings → Update → **Check** → **Update**. The hub is updated first (through the
  display), then the display. Do not power off during the update.
- If a new version does not start properly, the device returns to the previous one and
  tells you so.

### Language
Settings → Display → "Język / Language", then restart the display (the scale offers it).

### Factory reset
Settings → Information → "Restore factory settings" and type the code **2137**.
Display settings and Wi-Fi are reset; the hub calibration, profiles and history stay.

### License
Free for personal, non-commercial use. No selling, redistribution outside this
repository or modification of the firmware. See [LICENSE](LICENSE).

---

## Polski

### Co potrafi
- ważenie szpuli i masa netto filamentu (profile pustych szpul, przycisk tary),
- odczyt i zapis tagów NFC ISO 15693 w formacie OpenPrintTag (materiał, kolor,
  temperatury, zużycie),
- historia ostatnich 20 ważeń, zegar, motyw jasny/ciemny, interfejs po polsku i angielsku,
- aktualizacje przez Wi-Fi (wyświetlacz i hub), sprawdzane automatycznie raz w tygodniu.

### Instrukcja
[Instrukcja użytkownika (PDF, polski)](docs/PrintScale-instrukcja-PL-v2.pdf)

### Sprzęt
| Moduł | Element |
|---|---|
| Wyświetlacz | VIEWE UEDX80480050E-WB-A (ESP32-S3, 800×480, dotyk GT911) |
| Hub | WEMOS LOLIN32 Lite (ESP32) |
| Waga | belka tensometryczna + HX711 |
| NFC | PN5180 (ISO 15693) |

### Połączenia huba (LOLIN32 Lite)
| Sygnał | GPIO huba | Dokąd |
|---|---|---|
| UART TX | 17 | RX wyświetlacza (GPIO18) |
| UART RX | 16 | TX wyświetlacza (GPIO17) |
| GND | GND | GND wyświetlacza |
| PN5180 SCK / MOSI / MISO | 18 / 23 / 19 | |
| PN5180 NSS / BUSY / RST | 5 / 4 / 13 | |
| HX711 DOUT / SCK | 26 / 27 | |
| Przycisk TARA (do GND) | 32 | krótko = zero, 3 s = kalibracja |
| Buzzer | 25 | |

Łącze wyświetlacz–hub: 3 przewody (TX, RX, GND), 921600 bps.

### Instalacja (pierwszy raz)
1. Otwórz w Chrome lub Edge na komputerze: **https://addiq.github.io/PrintScale/flash/**
2. Podłącz kablem USB **hub**, kliknij „Install” przy hubie, zaznacz „Erase device”.
3. To samo dla **wyświetlacza**.
4. Uruchom wagę. Na pierwszym ekranie jest przycisk **Polski / English**; potem kreator
   poprowadzi przez kalibrację (pusta waga, potem znany ciężarek). Wi-Fi ustawisz
   w Ustawieniach.

Brak portu w przeglądarce: zainstaluj sterownik CH340/CP210x (Windows) albo wprowadź
płytkę w tryb wgrywania (trzymając BOOT naciśnij RESET).

### Aktualizacje
- Waga sama sprawdza aktualizacje raz w tygodniu (Ustawienia → Aktualizacja →
  „Sprawdzaj automatycznie”). Nowa wersja = komunikat i ikona ⬇ obok zegara.
- Ustawienia → Aktualizacja → **Sprawdź** → **Aktualizuj**. Najpierw hub (przez
  wyświetlacz), potem wyświetlacz. Nie wyłączaj zasilania w trakcie.
- Jeśli nowa wersja nie ruszy poprawnie, urządzenie wróci do poprzedniej i o tym poinformuje.

### Język
Ustawienia → Ekran → „Język / Language”, potem restart wyświetlacza (waga to zaproponuje).

### Ustawienia fabryczne
Ustawienia → Informacje → „Przywróć ustawienia fabryczne” i przepisz kod **2137**.
Ustawienia wyświetlacza i Wi-Fi wracają do fabrycznych; kalibracja huba, profile
i historia zostają.

### Licencja
Darmowe do użytku prywatnego, niekomercyjnego. Bez sprzedaży, rozpowszechniania poza
tym repozytorium i modyfikacji firmware. Szczegóły: [LICENSE](LICENSE).
