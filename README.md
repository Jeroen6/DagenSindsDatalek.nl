# dagensindsdatalek.nl

Satirische teller: hoeveel dagen is het geleden dat er een datalek in het nieuws was? We tellen vanaf 1 januari 2027.

## Een datalek toevoegen

Maak in de map `datalekken/` een nieuw bestand, bijvoorbeeld `2027-01-14-gemeente-x.md`:

```markdown
---
datum: 2027-01-14
organisatie: Gemeente X
bron: https://nieuwssite.nl/artikel
getroffen: 48000
---
Korte omschrijving, met of zonder droge grap.
```

- `datum` is de dag waarop het lek in het nieuws kwam, niet de dag van het lek zelf.
- `getroffen` is het aantal personen, zonder punten. Onbekend? Laat de regel weg.
- Staat er een dubbele punt in de naam van de organisatie? Zet de naam dan tussen aanhalingstekens.

Na een push naar `main` bouwt GitHub de site opnieuw. Teller, record, lijst en RSS passen zich vanzelf aan. Klopt er iets niet in het bestand, dan stopt de build met een melding en blijft de oude versie online.

## Lokaal bekijken

Je hebt [Node.js](https://nodejs.org) nodig. De eerste keer:

```powershell
npm install
```

Daarna:

```powershell
npm start
```

Open http://localhost:8080. Wijzigingen zie je meteen. Stoppen doe je met Ctrl+C.

Lokaal zie je ook de bestanden met `voorbeeld: true`. Die zijn verzonnen en komen nooit op de echte site. Zolang het nog geen 2027 is, doet de lokale versie alsof het 1 maart 2027 is, zodat er iets te tellen valt.

### De definitieve versie bekijken

```powershell
npm run definitief
```

Open http://localhost:8081. Dit is de site zoals GitHub hem publiceert: zonder voorbeelden en met de echte datum. Na een wijziging stop je hem met Ctrl+C en start je hem opnieuw.

## Online zetten

1. Maak op GitHub een lege openbare repository en push deze map naar `main`.
2. Kies in de repository **Settings → Pages → Source: GitHub Actions**.
3. Start de workflow opnieuw via **Actions** als de eerste keer mislukte omdat stap 2 nog niet gedaan was.
4. Vul bij **Settings → Pages → Custom domain** `dagensindsdatalek.nl` in en stel bij je domeinprovider de DNS in volgens [de uitleg van GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Waar staat wat?

| Plek | Wat |
| --- | --- |
| `datalekken/` | Eén bestand per datalek |
| `index.njk` | De homepage |
| `assets/stijl.css` | De vormgeving |
| `assets/teller.js` | De berekening van de teller |
| `_data/site.js` | Titel, adres en startdatum |
| `eleventy.config.js` | Instellingen en controles van de sitebouwer ([Eleventy](https://www.11ty.dev)) |

## Licentie

- De lijst met datalekken (alles in `datalekken/`) valt onder [CC BY 4.0](datalekken/LICENSE). Hergebruik mag, met vermelding van dagensindsdatalek.nl.
- De code valt onder [MIT](LICENSE).
- De lettertypes in `assets/fonts/` hebben hun eigen licentie (SIL Open Font License), die ernaast staat.

Met een pull request ga je ermee akkoord dat je bijdrage onder dezelfde licentie wordt gepubliceerd.
