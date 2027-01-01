# Edycja strony (GitHub Pages)

Wersję firmware i listę dokumentów zmieniasz w jednym pliku: **`site.json`**.
Na GitHubie: otwórz `site.json` → ołówek → popraw → **Commit changes**. Strona odświeży się
po 1–2 minutach (w przeglądarce Ctrl+F5).

```json
{
  "version": "1.1.3",
  "docs": [
    {
      "title": "User manual",
      "text": "Krótki opis.",
      "label": "PDF · English",
      "file": "docs/PrintScale-manual-EN-v4.pdf"
    },
    {
      "title": { "en": "STL files", "pl": "Pliki STL" },
      "text": { "en": "Enclosure parts.", "pl": "Części obudowy." },
      "label": "STL",
      "file": "STL/"
    }
  ]
}
```

- `version` – pokazuje się na stronie głównej i w instalatorze.
- `docs` – karty w sekcji Dokumenty, w tej kolejności. `title`, `text` i `label` to zwykły
  napis (ten sam w obu językach) albo `{ "en": "...", "pl": "..." }`.
  `file` – ścieżka w repozytorium (np. `docs/plik.pdf`, `STL/`) albo pełny adres `https://…`.
- Wymagane: `version`, a w każdym dokumencie `title` i `file`.

Po każdej zmianie GitHub sprawdza plik (zakładka **Actions**, „Sprawdź site.json”).
Czerwony krzyżyk przy commicie = błąd (brak przecinka, cudzysłowu albo plik nie istnieje);
w szczegółach jest numer linii. Do czasu poprawki strona pokazuje wartości zapasowe
wpisane w HTML, więc nic się nie psuje.

Nie z `site.json`: wersja w `README.md` (1 linia) i pliki `flash/` (z `make_release.py`).
