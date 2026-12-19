# Instructies voor AI-hulpmiddelen

Satirische, statische site (Eleventy) die telt hoeveel dagen geleden er een datalek in het nieuws was. Alles is in het Nederlands: site, teksten, commits en foutmeldingen. Houd de opzet klein en voeg geen dependencies toe zonder overleg.

## Wat telt mee

Alleen datalekken die in het Nederlandse nieuws kwamen en waarbij Nederlanders zijn getroffen. Een Nederlandse bron die alleen over buitenlandse getroffenen schrijft, of die niet zegt of er Nederlanders bij zijn, telt niet mee. We kunnen de hele wereld niet bijhouden.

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
- `bron`: verplicht. Een bericht van een betrouwbaar Nederlands nieuwsmedium of van de organisatie zelf, waaruit blijkt dat er Nederlanders zijn getroffen. Meer bronnen? Zet ze als lijst onder elkaar (`- https://...`); de eerste is de hoofdbron. Open de link en controleer dat datum, organisatie en aantal daar echt staan.
- `getroffen`: een heel getal zonder punten. Noemt de bron geen aantal, laat de regel dan weg. Schat nooit.
- Controleer eerst op duplicaten, zie hieronder.

## Duplicaatcheck

Doe dit voor je een bestand maakt:

1. Zoek op de organisatie en op elke genoemde leverancier of dienstverlener, bijvoorbeeld `git grep -i "bazaarvoice" -- datalekken/`. Zoek ook op andere schrijfwijzen (VodafoneZiggo/Ziggo, Booking/Booking.com).
2. Kijk of de `bron` al in een ander bestand staat: `git grep -F "<link>" -- datalekken/`.
3. Gaat het om hetzelfde incident als een bestaand bestand, dan is het geen nieuw lek. Denk aan een update met meer getroffenen, een later bericht van dezelfde organisatie, of een ander nieuwsmedium over hetzelfde lek. Pas dan hooguit het bestaande bestand aan, alleen als de bron dat onderbouwt, en houd de oorspronkelijke `datum`.
4. Een hack bij één leverancier is één lek, ook als meerdere organisaties hun klanten waarschuwen. Het telt op de dag van het eerste nieuwsbericht. Zet de leverancier in `organisatie` met de getroffen organisaties tussen haakjes, bijvoorbeeld `Yotpo (Marie-Stella-Maris, IKEA)`. Meldt later nog een organisatie zich, vul dan alleen die lijst aan.
5. Twijfel je? Maak geen bestand en vraag het na.

## Redactieregels

- De feiten zijn neutraal en kloppen met de bron. De satire zit alleen in de toon.
- Verzin nooit een datalek, bron, citaat of getal. Geen betrouwbare bron betekent geen bestand.
- De grap gaat over de organisatie, nooit over slachtoffers of individuele medewerkers.
- Neem geen gelekte gegevens op, en ook geen links ernaartoe.
- Schrijf eigen tekst en kopieer geen zinnen uit het nieuwsbericht.

## Commando's

| Commando | Doel |
| --- | --- |
| `npm start` | Voorvertoning op poort 8080, ververst bij elke wijziging. |
| `npm test` | Test de berekening van de teller. |
| `npm run build` | Bouwt de echte site en controleert alle datalekken. |

Draai `npm test` en `npm run build` voor elke commit. De build stopt met een melding bij een ontbrekend veld, een ongeldige bron, een aantal met punten, of een datum in de toekomst of voor de startdatum. Pas dan het bestand aan, niet de controle.

Elke push naar `main` zet de site meteen online.

## Niet aanpassen zonder overleg

- De start van de telling op 1-12-2026 (`startdatum` in `_data/site.js`).
- De workflow in `.github/workflows/`. Pages publiceert via GitHub Actions, dus voeg geen `CNAME` of `.nojekyll` toe.
- De licenties: MIT voor de code, CC BY 4.0 voor `datalekken/`, en de licenties bij de lettertypes.
- De lettertypes in `assets/fonts/`. Die staan bewust op de site zelf. Laad niets van Google Fonts of andere externe diensten.

## Goed om te weten

- `assets/teller.js` draait zowel bij het bouwen als in de browser. Daardoor klopt het getal elke dag zonder nieuwe build. Houd dat zo.
- "Vandaag" is altijd de datum in Nederland, niet UTC.
