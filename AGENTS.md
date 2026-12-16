# Instructies voor AI-hulpmiddelen

Satirische, statische site (Eleventy) die telt hoeveel dagen geleden er een datalek in het nieuws was. Alles is in het Nederlands: site, teksten, commits en foutmeldingen. Houd de opzet klein en voeg geen dependencies toe zonder overleg.

## Een datalek toevoegen

Maak één bestand `datalekken/jjjj-mm-dd-organisatie.md`:

```markdown
---
datum: 2027-01-14
organisatie: Gemeente X
bron: https://nieuwssite.nl/artikel
getroffen: 48000
---
Een of twee zinnen: wat er lekte, met een droge grap.
```

- `datum`: de dag waarop het lek in het nieuws kwam, niet de dag van het lek zelf.
- `bron`: verplicht. Een bericht van een betrouwbaar nieuwsmedium of van de organisatie zelf. Open de link en controleer dat datum, organisatie en aantal daar echt staan.
- `getroffen`: een heel getal zonder punten. Noemt de bron geen aantal, laat de regel dan weg. Schat nooit.
- Controleer eerst of het lek niet al in de map staat. Nieuws over een bestaand lek is geen nieuw lek.

## Redactieregels

- De feiten zijn neutraal en kloppen met de bron. De satire zit alleen in de toon.
- Verzin nooit een datalek, bron, citaat of getal. Geen betrouwbare bron betekent geen bestand.
- De grap gaat over de organisatie, nooit over slachtoffers of individuele medewerkers.
- Neem geen gelekte gegevens op, en ook geen links ernaartoe.
- Schrijf eigen tekst en kopieer geen zinnen uit het nieuwsbericht.
- `voorbeeld: true` is alleen voor verzonnen voorbeelden. Die komen nooit op de echte site. Haal die regel er dus niet af, en zet hem niet bij een echt lek.

## Commando's

| Commando | Doel |
| --- | --- |
| `npm start` | Voorvertoning met voorbeelden op poort 8080. Doet voor 2027 alsof het 1 maart 2027 is. |
| `npm run definitief` | De site zoals hij online komt, op poort 8081. |
| `npm test` | Test de berekening van de teller. |
| `npm run build` | Bouwt de echte site en controleert alle datalekken. |

Draai `npm test` en `npm run build` voor elke commit. De build stopt met een melding bij een ontbrekend veld, een ongeldige bron, een aantal met punten, of een datum in de toekomst of voor de startdatum. Pas dan het bestand aan, niet de controle.

Elke push naar `main` zet de site meteen online.

## Niet aanpassen zonder overleg

- De start van de telling op 1-1-2027 (`startdatum` in `_data/site.js`).
- De workflow in `.github/workflows/`. Pages publiceert via GitHub Actions, dus voeg geen `CNAME` of `.nojekyll` toe.
- De licenties: MIT voor de code, CC BY 4.0 voor `datalekken/`, en de licenties bij de lettertypes.
- De lettertypes in `assets/fonts/`. Die staan bewust op de site zelf. Laad niets van Google Fonts of andere externe diensten.

## Goed om te weten

- `assets/teller.js` draait zowel bij het bouwen als in de browser. Daardoor klopt het getal elke dag zonder nieuwe build. Houd dat zo.
- "Vandaag" is altijd de datum in Nederland, niet UTC.
