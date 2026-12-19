# Anleitung: Die Webseite auf GitHub veröffentlichen und pflegen

Alles geht im Browser. Du brauchst kein Programm und kein Terminal.

GitHub Pages ist für öffentliche Projekte kostenlos. Die Seite ist danach unter
`https://DEIN-BENUTZERNAME.github.io/sc-real-wien/` erreichbar. Eine eigene Domain kannst du später verbinden (Teil 5).

---

## Teil 1: Einmalig einrichten

### 1. GitHub-Konto anlegen
Auf **github.com** auf „Sign up“ klicken und ein Konto anlegen. Tipp: Nimm einen Vereinsnamen als Benutzernamen,
z. B. `screalwien`. Dann lautet die Adresse später `screalwien.github.io/sc-real-wien`.

### 2. Neues Repository anlegen
Ein „Repository“ ist der Ordner, in dem die Webseite auf GitHub liegt.

1. Rechts oben auf **+** und dann **New repository** klicken.
2. Bei **Repository name** `sc-real-wien` eintragen.
3. **Public** auswählen. Nur öffentliche Repositorys bekommen GitHub Pages kostenlos.
4. Sonst nichts ankreuzen, dann **Create repository** klicken.

> Wenn du einen anderen Namen wählst, musst du in der Datei `_config.yml` die Zeile
> `baseurl: "/sc-real-wien"` auf deinen Namen ändern, sonst fehlen Bilder und Design.

### 3. Dateien hochladen
1. Im neuen Repository auf den Link **uploading an existing file** klicken.
2. Im Finder den Ordner **webseite** öffnen und **den Inhalt** des Ordners (nicht den Ordner selbst) in das
   Browserfenster ziehen.
   Wichtig: Der Mac versteckt Dateien, die mit einem Punkt beginnen (`.gitignore`, `.pages.yml`).
   Drück im Finder **Cmd + Shift + .**, dann siehst du sie und kannst sie mitziehen.
3. Warten, bis alle Dateien geladen sind. Dann unten auf **Commit changes** klicken.

### 4. GitHub Pages einschalten
1. Im Repository oben auf **Settings** klicken, dann links auf **Pages**.
2. Unter **Build and deployment** und **Source** die Option **Deploy from a branch** wählen.
3. Bei **Branch** `main` und `/ (root)` auswählen und auf **Save** klicken.
4. Ein bis zwei Minuten warten und die Seite neu laden. Oben erscheint dann der Link zu deiner Webseite.

Unter dem Reiter **Actions** siehst du bei jeder Änderung, ob die Seite fertig gebaut wurde
(grüner Haken) oder ob ein Fehler passiert ist (rotes X).

---

### 5. Größere Änderungen hochladen: GitHub Desktop

Beim Hochladen im Browser gehen Ordner leicht verloren: Wer Dateien über „choose your files“ auswählt,
bekommt sie alle in den Hauptordner, und die Seite lässt sich dann nicht mehr bauen. Für mehrere Dateien
auf einmal daher **GitHub Desktop** verwenden:

1. Einmalig: GitHub Desktop von **desktop.github.com** installieren, anmelden und das Repository
   `screalwien` klonen (**File → Clone repository**, Speicherort `Dokumente/GitHub`).
2. Die geänderten Dateien in den Ordner `Dokumente/GitHub/screalwien` kopieren, jeweils in den
   passenden Unterordner. Den versteckten Ordner `.git` nie löschen.
3. In GitHub Desktop erscheinen links alle Änderungen. Unten bei **Summary** kurz beschreiben,
   was geändert wurde, dann **Commit to main** und oben **Push origin** klicken.
4. Nach 1–2 Minuten ist die Seite aktuell. Unter **Actions** auf github.com zeigt ein grünes Häkchen,
   dass alles geklappt hat; ein rotes X heißt, dass die Seite nicht gebaut werden konnte und die alte
   Fassung online bleibt.

---

## Teil 2: News oder Spielbericht schreiben

Jeder Beitrag ist eine eigene Datei im Ordner `_posts`.

1. Im Repository den Ordner `_posts` öffnen.
2. Auf **Add file** und dann **Create new file** klicken.
3. Als Dateinamen **Datum und Titel** eintragen, ohne Umlaute und Leerzeichen, z. B.
   `2027-03-13-sieg-gegen-alte-donau.md`
4. Diesen Text einfügen und anpassen:

```
---
title: 2:1-Sieg zum Frühjahrsauftakt
kategorie: Spielbericht
mannschaft: Kampfmannschaft
kurz: Ein Satz, der in der Übersicht unter dem Titel steht.
bild: /assets/img/news/auftakt.jpg
bild_alt: Jubel nach dem Siegtor
spiel:
  heim: FC Alte Donau
  gast: SC Real Wien
  tore_heim: 1
  tore_gast: 2
---

Hier steht der Text. Ein Absatz pro Gedanke, dazwischen eine Leerzeile.

**Fett** schreibst du so, einen Link so: [Tabelle](/screalwien/mannschaften/kampfmannschaft/)
```

5. Unten auf **Commit changes** klicken. Nach etwa einer Minute ist der Beitrag online.

Hinweise:
- Bei normalen News die Zeilen `mannschaft` und `spiel` einfach weglassen und `kategorie: News` schreiben.
- Ohne Foto die Zeilen `bild` und `bild_alt` weglassen. Dann erscheint das Wappen.
- **Fotos hochladen:** Ordner `assets/img` öffnen, dann **Add file** und **Upload files**. Fotos vorher
  verkleinern (etwa 1600 Pixel breit). Am Mac geht das in der Vorschau-App unter Werkzeuge → Größenkorrektur.

---

## Teil 3: Ergebnisse, Spielplan und Tabelle aktualisieren

Die Daten stehen in `_data/km.yml` (Kampfmannschaft), `_data/reserve.yml` (U23) und
`_data/nachwuchs.yml` (alle Nachwuchsteams). Datei öffnen und auf den **Stift** (Edit) klicken.

- **Leiste „Nächste Spiele“ auf der Startseite:** Sie nimmt automatisch alle Spiele ohne Ergebnis aus diesen
  drei Dateien, sortiert sie nach Datum und blendet Vergangenes aus. Testspiele und Turniere von KM und U23
  stehen jeweils unter `testspiele:`. Bei einem Turnier steht statt `heim`/`gast` die Zeile `turnier: "Name"`.
- **Neues Nachwuchsteam:** In `_data/nachwuchs.yml` einen Block `- name: "U10"` mit `liga:` und `spiele:` ergänzen,
  am besten einen vorhandenen Block kopieren.

- **Ergebnis eintragen:** Beim Spiel `tore_heim: null` und `tore_gast: null` durch die Tore ersetzen,
  z. B. `tore_heim: 2`. Das Spiel wandert dann automatisch von „Frühjahr“ zu den Ergebnissen.
- **Tabelle:** Nach jeder Runde die Zahlen aus der offiziellen Tabelle auf oefb.at übernehmen
  und die Zeile `stand:` anpassen (z. B. `nach der 14. Runde`).
- **Einrückung beachten:** Die Leerzeichen am Zeilenanfang gehören dazu. Wenn nach dem Speichern unter
  **Actions** ein rotes X erscheint, stimmt meistens eine Einrückung nicht.

Warum nicht automatisch von oefb.at? Der ÖFB bietet keine freie Schnittstelle an. Eine automatische
Übernahme ließe sich später als Erweiterung bauen.

---

## Teil 4 (empfohlen): Bequemer pflegen mit Pages CMS

Wenn mehrere Leute News schreiben sollen, ist ein Editor mit Formularen angenehmer als das Bearbeiten von Dateien.

1. **pagescms.org** öffnen und mit dem GitHub-Konto anmelden.
2. Das Repository `sc-real-wien` auswählen.
3. Links erscheinen **News & Spielberichte**, **Tabelle und Spiele**, **Kader** usw. als Formulare.
   Die Einstellungen dafür sind schon in der Datei `.pages.yml` hinterlegt.

Weitere Personen lädst du in GitHub unter **Settings → Collaborators** ein. Sie brauchen dafür ein eigenes GitHub-Konto.

Hinweis: Pages CMS entfernt beim Speichern die Kommentarzeilen (`# …`) aus den Datendateien. Das ist kein Problem.

---

## Teil 5: Eigene Domain (später)

1. Domain bei einem Anbieter kaufen, z. B. `screalwien.at`. Eine .at-Domain kostet etwa 10 bis 20 € pro Jahr.
2. In GitHub unter **Settings → Pages → Custom domain** `www.screalwien.at` eintragen und speichern.
3. Beim Domain-Anbieter in der DNS-Verwaltung eintragen:
   - **CNAME**-Eintrag: `www` zeigt auf `DEIN-BENUTZERNAME.github.io`
   - **A**-Einträge für die Domain ohne www: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. In `_config.yml` `baseurl: ""` setzen und bei `url:` `https://www.screalwien.at` eintragen.
5. Nach einigen Stunden in den Pages-Einstellungen **Enforce HTTPS** anhaken.

---

## Vor dem Livegang: Checkliste

- [ ] `_data/verein.yml`: echte Adresse, E-Mail, Telefon, ZVR-Zahl, Vorstand, Trainingszeiten
- [ ] `_data/kader.yml`: echter Kader und Trainerteam
- [ ] `_data/km.yml` und `_data/reserve.yml`: echte Tabelle und echter Spielplan
- [ ] `_data/sponsoren.yml`: echte Sponsoren (Logos nach `assets/img/sponsoren/`)
- [ ] Beispiel-Beiträge in `_posts` löschen oder durch echte ersetzen
- [ ] Texte auf „Über uns“ (`verein.md`) prüfen. Die Gründungsgeschichte ist erfunden.
- [ ] Impressum und Datenschutz prüfen (lassen)
- [ ] Fotos: Einverständnis der abgebildeten Spieler einholen
- [ ] In `_config.yml` `beispieldaten: false` setzen, dann verschwindet der rote Hinweisbalken
