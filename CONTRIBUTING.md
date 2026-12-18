# Arbeitsweise im Repository

Jede Änderung läuft nachvollziehbar über **Jira-Ticket → Branch → Commits → Pull Request → Review → Merge**.
Direkte Änderungen an `main` sind gesperrt.

## 1. Ticket

Arbeit beginnt immer mit einem Jira-Ticket im Projekt **MS** (z. B. `MS-48`).
Gibt es kein Ticket, zuerst eines anlegen oder bei der Projektleitung nachfragen.

## 2. Branch

Für jedes Ticket genau ein Branch, immer vom aktuellen `main`:

```bash
git checkout main
git pull
git checkout -b MS-48-kleine-bildschirme
```

**Regel für Branch-Namen:** `MS-<Nummer>-<kurze-beschreibung>`

- beginnt mit der Ticketnummer in Großbuchstaben, z. B. `MS-48`
- danach Kleinbuchstaben, Ziffern und Bindestriche, keine Umlaute und keine Leerzeichen
- Beispiele: `MS-27-frontend-grundgeruest`, `MS-33-login-entra-id`, `MS-38-kursimport`

## 3. Commits

**Regel für Commit-Nachrichten:** `MS-<Nummer> <was geändert wurde>`

```text
MS-48 Navigation für Handy angepasst
MS-38 Kursimport mit Wiederholung bei HTTP 429
```

- Ticketnummer immer am Anfang
- kurz und auf Deutsch beschreiben, was sich geändert hat
- lieber mehrere kleine Commits als einen großen

Durch die Ticketnummer erscheinen Branch, Commits und Pull Request automatisch im Jira-Ticket unter „Entwicklung“.

## 4. Pull Request

```bash
git push -u origin MS-48-kleine-bildschirme
```

Danach auf GitHub „Compare & pull request“ öffnen.

- **Titel:** `MS-<Nummer> <Ticket-Titel>`, z. B. `MS-48 Darstellung auf kleinen Bildschirmen`
- Die Vorlage füllt die Beschreibung vor: Ticket verlinken, Änderungen kurz beschreiben, Checkliste abhaken.
- Noch nicht fertig? Als **Draft** öffnen.
- Jeder Pull Request bekommt automatisch eine Vorschau-Umgebung in Azure (sobald das Deployment eingerichtet ist). Den Link postet der Workflow in den Pull Request.

## 5. Review

- Vor dem Merge ist **mindestens ein Approve** einer anderen Person nötig. Die eigene Änderung kann man nicht selbst freigeben.
- Neue Commits nach einem Approve machen das Review ungültig, dann ist ein erneutes Approve nötig.
- Alle Review-Kommentare müssen beantwortet bzw. auf „Resolved“ gesetzt sein.
- Die automatische Prüfung (Ticketnummer in Branch, Titel und Commits) muss grün sein.
- Bei Änderungen an Azure, Deployment oder Datenbank reviewt der Technical Lead (Ewa).

**So reviewt man:** Reiter „Files changed“ durchgehen, Kommentare an Zeilen setzen, dann
„Review changes“ → **Approve** oder **Request changes** → „Submit review“.

## 6. Merge

- Merge durch die Autorin oder den Autor des Pull Requests, sobald das Approve da ist und alle Prüfungen grün sind.
- Ist `main` inzwischen weiter, zuerst „Update branch“ klicken.
- Der Branch wird nach dem Merge automatisch gelöscht.
- Danach das Jira-Ticket auf „Fertig“ setzen und die Zeit buchen.

## Was nie ins Repository gehört

- Passwörter, API-Schlüssel, Verbindungszeichenfolgen, Deployment-Token
- Dateien `.env` (sind in `.gitignore` ausgeschlossen, Vorlage nur als `.env.example` ohne echte Werte)

Schlüssel liegen in Azure Key Vault bzw. als GitHub-Secret. Ist doch einmal ein Schlüssel committet worden:
sofort dem Technical Lead melden, der Schlüssel wird beim Anbieter ungültig gemacht und neu erzeugt.
Löschen im nächsten Commit reicht nicht, weil er in der Git-Historie bleibt.

## Spickzettel

| Schritt | Befehl / Aktion |
|---|---|
| Neuen Stand holen | `git checkout main` und `git pull` |
| Branch anlegen | `git checkout -b MS-<Nr>-<beschreibung>` |
| Änderungen speichern | `git add .` und `git commit -m "MS-<Nr> <was geändert wurde>"` |
| Hochladen | `git push -u origin MS-<Nr>-<beschreibung>` |
| Pull Request | auf GitHub „Compare & pull request“ |
| Nach dem Merge | `git checkout main`, `git pull`, Jira-Ticket auf „Fertig“ |
