# Stimmgerät

Stimmgerät für Gitarre und andere Saiteninstrumente als Web-App – läuft komplett im Browser, ohne Server und ohne Konto.
Nutzbar unter **https://stimmgeraet.werner.hamburg** (auf dem Handy „Zum Home-Bildschirm“ hinzufügen, danach auch offline).

*Guitar tuner as a web app – runs entirely in the browser, no server, no account.*

- Mikrofon wird nur lokal im Browser ausgewertet, es wird nichts übertragen oder gespeichert.
- Passt sich leisen Mikrofonen an (z. B. iPad); in den Einstellungen lassen sich Messwerte einblenden.
- Stimmungen: Standard, Drop D, Drop C♯, Drop C, Drop H, Double Drop D, Open E, Open C u. a.
- Referenzton (Saitenklang) zum Mitstimmen.
- Eigene Stimmungen für andere Saiteninstrumente (3–8 Saiten, C1–C6, z. B. Ukulele oder Kontrabass) anlegen und per Link teilen; gespeichert nur im eigenen Browser.

## Herkunft dieses Repos

Dieses Repo enthält nur die fertig gebauten Dateien zur Auslieferung über GitHub Pages.
Entwickelt wird das Stimmgerät im (privaten) Repo `wernerberHH/spiele` unter `stimmgeraet/`;
die Dateien hier sind eine unveränderte Kopie von `public/stimmgeraet/` aus dessen `main`.

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App (Logik, Schriften, Symbol eingebettet) |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `manifest.webmanifest`, `*.png` | Angaben und Symbole für „Zum Home-Bildschirm“ |
| `CNAME` | eigene Domain für GitHub Pages |
| `.nojekyll` | Pages liefert die Dateien unverändert aus |

Lizenz: MIT (siehe `LICENSE`).
