# Repository-Einstellungen (einmalig, nur durch den Owner-Account)

Diese Einstellungen setzen die Regeln aus [CONTRIBUTING.md](../CONTRIBUTING.md) technisch durch.
Das Repository gehört einem persönlichen GitHub-Account. Dort gibt es nur einen **Owner** und **Collaborators**,
eine Admin-Rolle lässt sich nicht vergeben. Die Einstellungen auf dieser Seite nimmt deshalb Elisabeth vor.

**Reihenfolge beachten:** Erst den Pull Request mit dem Grundgerüst (MS-27) und danach den Pull Request mit
diesen Regeln mergen, **dann** den Schutz für `main` aktivieren. Sonst wartet ein offener Pull Request auf eine
Prüfung, die es auf seinem Branch noch nicht gibt.

## 1. Teammitglieder einladen

Settings → Collaborators → „Add people“. Eine Rolle wird nicht abgefragt, Collaborators haben immer Schreibzugriff.
Alle 8 Teammitglieder brauchen Schreibzugriff. Die Eingeladenen müssen die Einladung per E-Mail bestätigen.

| Person | Rolle im Team | GitHub-Name | Zugriff |
|---|---|---|---|
| Elisabeth Bezverkha | Projektleitung | ebzvk22 | Owner |
| Ewa Posnjak | Technical Lead | ewaposnjak | Collaborator |
| Souhaib Boujemoui | Requirements & QA Lead | Souhaib317 | Collaborator |
| L. Cordes | Frontend Lead | luisacordes2002-droid | Collaborator |
| F. Ipkin | Frontend/UX | fatmaipk | Collaborator |
| S. Habtemichael | Sentiment Analyst | Sesinaa | Collaborator |
| N. Keleta | Backend | *fehlt noch* | – |
| M. Ahmadi | Data Engineer | *fehlt noch* | – |

GitHub-Secrets für das Azure-Deployment dürfen auch
Collaborators anlegen, z. B. mit `gh secret set`. Das übernimmt der Technical Lead.

## 2. Allgemeine Einstellungen

Settings → General → Abschnitt „Pull Requests“:

- [x] Allow merge commits
- [x] Always suggest updating pull request branches
- [x] Automatically delete head branches

## 3. Schutz für `main` (Ruleset)

Die Regeln liegen versioniert in [`docs/rulesets/main-schutz.json`](rulesets/main-schutz.json):

| Regel | Wirkung |
|---|---|
| Pull Request erforderlich | Kein direkter Push auf `main` |
| 1 Approve | Mindestens ein Review einer anderen Person vor dem Merge |
| Veraltete Reviews verwerfen | Neue Commits nach dem Approve brauchen ein neues Approve |
| Kommentare auflösen | Offene Review-Kommentare blockieren den Merge |
| Statusprüfung „Ticketnummer pruefen“ | Branch, Titel und Commits müssen mit `MS-<Nr>` beginnen |
| Kein Force-Push, kein Löschen | Die Historie von `main` bleibt erhalten |

**Variante A, Oberfläche:** Settings → Rules → Rulesets → „New ruleset“ → **„Import a ruleset“** →
Datei `docs/rulesets/main-schutz.json` hochladen → „Create“.

**Variante B, Terminal** (im Repository-Ordner, mit GitHub CLI angemeldet):

```bash
gh api -X POST repos/ebzvk22/wip2-market-sentiment/rulesets --input docs/rulesets/main-schutz.json
```

## 4. Schlüssel-Schutz

Settings → Code security → **Secret Protection** bzw. „Secret scanning“ und **„Push protection“** aktivieren
(für öffentliche Repositories kostenlos). Damit lehnt GitHub einen Push ab, der erkennbar einen Schlüssel enthält (LN-05).

## 5. Prüfen

- Direkter Push auf `main` wird abgelehnt:
  `git push origin main` → Fehlermeldung „Changes must be made through a pull request“
- In einem Test-Pull-Request ist „Merge“ erst nach einem Approve und grüner Prüfung möglich.
- Settings → Collaborators zeigt alle 8 Teammitglieder.
