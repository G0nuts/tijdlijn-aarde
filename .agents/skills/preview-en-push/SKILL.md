---
name: preview-en-push
description: >-
  Voert de vaste Preview-en-Review-vóór-Live workflow uit voor tijdlijn-aarde via
  Pull Request en Vercel Preview: syntaxcheck, 11-inch Chromebook controle,
  preview-branch + PR met echte Vercel Preview-URL, review-artifact met
  goedkeuringsknop en pas daarna merge naar main. Gebruik bij verzoeken om een
  preview, review of publicatie naar GitHub/Vercel.
---

# Preview en Review via Pull Request + Vercel (`tijdlijn-aarde`)

Gebruik deze vaste procedure bij elke wijziging aan de site, zodat de gebruiker altijd de **echte repository-versie** (met `styles.css`, `js/*.js` en alle `images/*.jpg`) interactief kan testen op een eigen **Vercel Preview-URL** voordat `main` (https://tijdlijn-aarde.vercel.app/ en https://g0nuts.github.io/tijdlijn-aarde/) wordt bijgewerkt.

Gebruik **geen** apart HTML-artifact (`tijdlijn_aarde_interactief.html`) meer als preview.

## Fase 1: Controleren & Chromebook-check (`1366×620`)

1. Voer `node --check js/*.js` uit en controleer eventuele nieuwe bestanden onder `images/`.
2. Start indien nodig tijdelijk een lokale webserver in de projectroot (`python3 -m http.server 8080`, `IsDaemon: true`), controleer de gewijzigde pagina's in de browser op **`1366×620`** (`0` consolefouten, `0` horizontale overflow), maak schermafbeeldingen en stop de tijdelijke webserver daarna weer.

## Fase 2: Preview-branch, Pull Request & Vercel Preview-URL

1. Zorg dat je op een schone preview-branch werkt (nooit rechtstreeks op `main`):
   ```bash
   git checkout -b preview/<korte-naam>
   git add -A
   git commit -m "<duidelijke Nederlandse commit-boodschap>"
   git push -u origin preview/<korte-naam>
   ```
   *(De hook in `.agents/hooks.json` vraagt bij `git push` om bevestiging.)*
2. Open een Pull Request naar `main`:
   ```bash
   gh pr create --base main --title "<titel>" --body "<samenvatting>"
   ```
3. Haal de automatische **Vercel Preview-URL** op (via `gh pr view --json comments,statusCheckRollup` of `gh api repos/G0nuts/tijdlijn-aarde/deployments`).
4. Maak de klikbare URL-bladwijzer `Reis door de Tijd — Vercel Preview.url.json` (`UserFacing: true`) met die Preview-URL.
5. Maak of update `review_voor_push.md` met `UserFacing: true` en **`RequestFeedback: true`**:
   - Korte samenvatting van de wijzigingen,
   - De **Vercel Preview-URL** en de link naar de Pull Request,
   - `git diff --stat main...HEAD` en de uitkomst van `node --check` + Chromebook-check (`1366×620`) met schermafbeeldingen.
6. **Stop hier** en wacht op akkoord (klik op **Proceed** of schriftelijke goedkeuring).

## Fase 3: Na goedkeuring samenvoegen naar `main`

1. Merge de Pull Request naar `main` en ruim de preview-branch op:
   ```bash
   gh pr merge --squash --delete-branch
   git checkout main && git pull origin main
   ```
2. Controleer dat Vercel Production en GitHub Pages netjes zijn bijgewerkt:
   ```bash
   gh api repos/G0nuts/tijdlijn-aarde/deployments --jq '.[:3] | map({environment, sha: .sha[0:7], created_at})'
   gh api repos/G0nuts/tijdlijn-aarde/pages/builds/latest --jq '{status, error}'
   ```
3. Meld de live URL's (https://tijdlijn-aarde.vercel.app/ en https://g0nuts.github.io/tijdlijn-aarde/) aan de gebruiker.
