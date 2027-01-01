# Werkruimte-regels voor `tijdlijn-aarde`

## Gouden regel — Nooit rechtstreeks naar `main` pushen zonder Vercel Preview & review

Push **nooit** rechtstreeks naar `main` zonder voorafgaande preview én uitdrukkelijke goedkeuring van de gebruiker: `main` publiceert direct live naar **Vercel** (https://tijdlijn-aarde.vercel.app/) en **GitHub Pages** (https://g0nuts.github.io/tijdlijn-aarde/).

Gebruik **geen** apart, samengevoegd HTML-artifact meer als preview — test en review altijd de **echte repository-bestanden** (inclusief `styles.css`, `js/*.js` en `images/*.jpg`) via een **Pull Request + Vercel Preview-URL**.

## Verplichte stappen bij wijzigingen

Volg bij elke wijziging aan de site of het lesmateriaal deze stappen (zie ook de skill `preview-en-push`):

1. **Syntax & bestanden controleren**:
   - Controleer alle JavaScript-bestanden met `node --check js/*.js`.
2. **Interne Chromebook-controle (`1366×620`)**:
   - Controleer gewijzigde pagina's via een tijdelijke lokale server in de agent-browser op `1366×620` (en zo nodig `1200×580`) op `0` consolefouten en `0` horizontale overflow, leg schermafbeeldingen vast en stop de tijdelijke server daarna weer.
3. **Preview-branch & Pull Request (Vercel Preview)**:
   - Maak een aparte branch aan (bijv. `preview/<korte-naam>`), commit de wijzigingen en push die preview-branch naar GitHub (de beveiligingshook in `.agents/hooks.json` vraagt hierbij om bevestiging).
   - Open een Pull Request naar `main` via `gh pr create`.
   - Wacht tot Vercel automatisch een **Vercel Preview-URL** heeft uitgerold en haal deze op (via PR-comments/checks of `gh api repos/G0nuts/tijdlijn-aarde/deployments`).
   - Maak een klikbare URL-bladwijzer (`Reis door de Tijd — Vercel Preview.url.json`, `UserFacing: true`) zodat de gebruiker de echte app direct in de eigen browser kan testen.
4. **Review-artifact aanbieden (`RequestFeedback: true`) en stoppen**:
   - Maak of update `review_voor_push.md` met `UserFacing: true` en `RequestFeedback: true` (zodat de **Proceed / Goedkeuren**-knop verschijnt) met:
     - een korte samenvatting van de wijzigingen in duidelijke taal,
     - de klikbare **Vercel Preview-URL** én link naar de Pull Request,
     - `git status --short` en `git diff --stat`,
     - resultaten van `node --check` en Chromebook-check (`1366×620`) + schermafbeeldingen.
   - **Stop en wacht op akkoord** voordat de Pull Request naar `main` wordt samengevoegd.

## Na goedkeuring (Live zetten op `main`)

1. Merge de Pull Request naar `main` (bijv. `gh pr merge --squash --delete-branch`).
2. Controleer dat zowel de **Vercel Production**-deployment (https://tijdlijn-aarde.vercel.app/) als **GitHub Pages** (`gh api repos/G0nuts/tijdlijn-aarde/pages/builds/latest --jq '{status, error}'`) netjes zijn bijgewerkt.

## Projectafspraken

- **Doelgroep & taal**: Nederlands, begrijpelijk en prikkelend voor leerlingen van ca. 10–12 jaar.
- **Doelapparaat**: 11,6"-school-Chromebooks (`1366×620` bruikbare browserhoogte, vlotte toetsenbord- en trackpadbediening).
- **Afbeeldingen**: lichte progressieve JPEG's onder `images/`.
- **Architectuur**: pure HTML5, CSS3 en Vanilla JS zonder build-stap of externe runtime-afhankelijkheden.
