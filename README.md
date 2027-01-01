# PrintScale

Filament spool scale with an NFC reader (OpenPrintTag) and a 5" touch screen.
Waga szpul filamentu z czytnikiem NFC (OpenPrintTag) i ekranem dotykowym 5".

Created by **Colorful3DWorld** (c) 2026 · [colorful3dworld.web.app](https://colorful3dworld.web.app) ·
Instagram [@colorful3dworld](https://www.instagram.com/colorful3dworld/) · colorful3dworld@gmail.com

Current version: **1.1.3** · [English](#english) · [Polski](#polski)

---

## English

### Features
- spool weighing with net filament mass (empty spool profiles, one-tap taring),
- NFC ISO 15693 tags in the OpenPrintTag format: read and write (material, colour,
  temperatures, usage),
- [Spoolman](https://github.com/Donkie/Spoolman) integration: remaining filament goes to your spool
  database, matched by the NFC tag,
- weighing of finished prints on the optional adapter (up to 2 kg),
- history of the last 20 weighings, clock, light/dark theme, English and Polish UI,
- Wi-Fi updates for the display and the hub, checked automatically once a week.

### Manual
[User manual (PDF, English)](docs/PrintScale-manual-EN-v4.pdf)

### Hardware
| Module | Part |
|---|---|
| Display | VIEWE UEDX80480050E-WB-A (ESP32-S3, 800×480, GT911 touch) |
| Hub | WEMOS LOLIN32 Lite (ESP32) |
| Scale | load cell + HX711 |
| NFC | PN5180 (ISO 15693) |

### Enclosure (3D print)

![PrintScale with a spool](assets/hero_spool.jpg)

Compact enclosure, 150 × 157 × 113 mm: the spool stands in a cradle on the load cell, the NFC reader
sits in the rear fin, and an optional adapter turns it into a scale for finished prints (up to 2 kg).
STL files in two variants (direct screws / heat-set inserts): [STL/](STL/). For your own scale only –
see the license below.

Assembly: [illustrated guide (PDF)](docs/PrintScale-assembly-EN.pdf) ·
[interactive tutorial](https://addiq.github.io/PrintScale/docs/printscale-tutorial.html)

### Hub wiring (LOLIN32 Lite)
| Signal | Hub GPIO | To |
|---|---|---|
| UART TX | 17 | display RX (GPIO18) |
| UART RX | 16 | display TX (GPIO17) |
| GND | GND | display GND |
| PN5180 SCK / MOSI / MISO | 18 / 23 / 19 | |
| PN5180 NSS / BUSY / RST | 5 / 4 / 13 | |
| HX711 DOUT / SCK | 26 / 27 | |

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

### Weighing prints
Put the adapter on the empty scale, choose the "None (gross)" profile, tap **ZERO**, place the print
and wait for "stable". After removing the adapter tap **ZERO** again and pick your spool profile.

### Updates
- The scale checks for updates once a week (Settings → Update → "Check automatically").
  A new version shows a message and a ⬇ icon next to the clock.
- Settings → Update → **Check** → **Update**. The hub is updated first (through the
  display), then the display. Do not power off during the update.
- If a new version does not start properly, the device returns to the previous one and
  tells you so.

### Spoolman (optional)
Needs Spoolman **0.27 or newer** in the same network.
1. Settings → Spoolman: enter the address (e.g. `192.168.1.10`, port 7912 is the default) and
   turn on "Send weighings to Spoolman". The status should say "Connected".
2. Put a spool with an NFC tag on the scale, open the **Spool** tab → **Link in Spoolman** and choose the
   spool from the list. An OpenPrintTag can also create a new spool ("New from tag").
3. From now on **SAVE** on the Scale screen also updates that spool. Spoolman gets the net and
   empty spool mass exactly as shown on the scale.

Before saving to a spool picked from the list, the scale shows its name with the current and new
mass and asks you to confirm.

No tag? In the Spool tab choose **Save to spool without tag**. To add a new spool, tap
**New spool** on that list, choose a similar one (used-up spools are listed too) and put the new
spool on the scale. For an unused spool enter only how much filament it should have; the scale
works out the empty spool mass. For a partly used one enter the empty spool mass instead.
You can change the name or colour: the scale then adds a new filament to Spoolman with the
remaining data (material, temperatures…) copied from the chosen one.

Weighings saved without Wi-Fi
are sent later; for each spool only the latest one counts. Spoolman has no login, so do not
expose it to the internet.

### Language
Settings → Display → "Język / Language", then restart the display (the scale offers it).

### Factory reset
Settings → Information → "Restore factory settings" and type the code **2137**.
Display settings and Wi-Fi are reset; the hub calibration, profiles and history stay.

### License
Free for personal, non-commercial use. No selling, redistribution outside this
repository or modification of the firmware. STL print files: print them for your own
scale only – no modifying, sharing or selling the files or the prints. See
[LICENSE](LICENSE) or https://addiq.github.io/PrintScale/license.html.

---

## Polski

### Co potrafi
- ważenie szpuli i masa netto filamentu (profile pustych szpul, tarowanie na ekranie),
- odczyt i zapis tagów NFC ISO 15693 w formacie OpenPrintTag (materiał, kolor,
  temperatury, zużycie),
- współpraca ze [Spoolmanem](https://github.com/Donkie/Spoolman): ilość filamentu trafia do Twojej
  bazy szpul, rozpoznanej po tagu NFC,
- ważenie gotowych wydruków na opcjonalnym adapterze (do 2 kg),
- historia ostatnich 20 ważeń, zegar, motyw jasny/ciemny, interfejs po polsku i angielsku,
- aktualizacje przez Wi-Fi (wyświetlacz i hub), sprawdzane automatycznie raz w tygodniu.

### Instrukcja
[Instrukcja użytkownika (PDF, polski)](docs/PrintScale-instrukcja-PL-v4.pdf)

### Sprzęt
| Moduł | Element |
|---|---|
| Wyświetlacz | VIEWE UEDX80480050E-WB-A (ESP32-S3, 800×480, dotyk GT911) |
| Hub | WEMOS LOLIN32 Lite (ESP32) |
| Waga | belka tensometryczna + HX711 |
| NFC | PN5180 (ISO 15693) |

### Obudowa (druk 3D)

![Waga PrintScale z adapterem do wydruków](assets/hero_adapter.jpg)

Kompaktowa obudowa 150 × 157 × 113 mm: szpula stoi w kołysce na belce, czytnik NFC siedzi w tylnej
płetwie, a opcjonalny adapter robi z niej wagę do gotowych wydruków (do 2 kg). Pliki STL w dwóch
wariantach (śruby / wtopki): [STL/](STL/). Tylko dla własnej wagi – patrz licencja niżej.

Montaż: [instrukcja rysunkowa (PDF)](docs/PrintScale-montaz-PL.pdf) ·
[tutorial krok po kroku](https://addiq.github.io/PrintScale/docs/printscale-tutorial.html)

### Połączenia huba (LOLIN32 Lite)
| Sygnał | GPIO huba | Dokąd |
|---|---|---|
| UART TX | 17 | RX wyświetlacza (GPIO18) |
| UART RX | 16 | TX wyświetlacza (GPIO17) |
| GND | GND | GND wyświetlacza |
| PN5180 SCK / MOSI / MISO | 18 / 23 / 19 | |
| PN5180 NSS / BUSY / RST | 5 / 4 / 13 | |
| HX711 DOUT / SCK | 26 / 27 | |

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

### Ważenie wydruków
Załóż adapter na pustą wagę, wybierz profil „Brak (brutto)”, naciśnij **ZERO**, połóż wydruk
i poczekaj na „stabilny”. Po zdjęciu adaptera naciśnij **ZERO** jeszcze raz i wybierz profil szpuli.

### Aktualizacje
- Waga sama sprawdza aktualizacje raz w tygodniu (Ustawienia → Aktualizacja →
  „Sprawdzaj automatycznie”). Nowa wersja = komunikat i ikona ⬇ obok zegara.
- Ustawienia → Aktualizacja → **Sprawdź** → **Aktualizuj**. Najpierw hub (przez
  wyświetlacz), potem wyświetlacz. Nie wyłączaj zasilania w trakcie.
- Jeśli nowa wersja nie ruszy poprawnie, urządzenie wróci do poprzedniej i o tym poinformuje.

### Spoolman (opcjonalnie)
Potrzebny Spoolman **0.27 lub nowszy** w tej samej sieci.
1. Ustawienia → Spoolman: wpisz adres (np. `192.168.1.10`, domyślny port to 7912) i włącz
   „Wysyłaj ważenia do Spoolmana”. Stan powinien pokazać „Połączono”.
2. Wstaw do wagi szpulę z tagiem NFC, otwórz zakładkę **Szpula** → **Przypisz w Spoolmanie** i wybierz
   szpulę z listy. Z OpenPrintTag możesz też utworzyć nową („Nowa z taga”).
3. Od teraz **ZAPISZ** na ekranie Waga aktualizuje też tę szpulę. Spoolman dostaje masę netto
   i masę pustej szpuli dokładnie takie, jak na ekranie wagi.

Przed zapisem do szpuli wybranej z listy waga pokazuje jej nazwę oraz obecną i nową masę i prosi
o potwierdzenie.

Szpula bez taga? W zakładce Szpula wybierz **Zapisz do szpuli bez taga**. Żeby dodać nową,
stuknij na tej liście **Nowa szpula**, wybierz podobną (widać też zużyte) i wstaw nową szpulę do
wagi. Dla nieużywanej podajesz tylko, ile ma mieć filamentu – masę pustej szpuli waga wyliczy.
Dla napoczętej podajesz masę pustej szpuli. Możesz też zmienić nazwę lub kolor: waga doda wtedy
w Spoolmanie nowy filament, a resztę danych (materiał, temperatury…) skopiuje z wybranego.

Ważenia zapisane bez
Wi-Fi wyślą się później; dla każdej szpuli liczy się tylko najnowsze. Spoolman nie ma logowania,
więc nie wystawiaj go do internetu.

### Język
Ustawienia → Ekran → „Język / Language”, potem restart wyświetlacza (waga to zaproponuje).

### Ustawienia fabryczne
Ustawienia → Informacje → „Przywróć ustawienia fabryczne” i przepisz kod **2137**.
Ustawienia wyświetlacza i Wi-Fi wracają do fabrycznych; kalibracja huba, profile
i historia zostają.

### Licencja
Darmowe do użytku prywatnego, niekomercyjnego. Bez sprzedaży, rozpowszechniania poza
tym repozytorium i modyfikacji firmware. Pliki STL: wydruk tylko dla własnej wagi –
bez modyfikowania, udostępniania i sprzedaży plików ani wydruków. Szczegóły: [LICENCJA.md](LICENCJA.md) albo
https://addiq.github.io/PrintScale/license.html.
