// De rekenregels van de teller. Eleventy gebruikt dit bestand bij het bouwen en
// de browser gebruikt het opnieuw, zodat het getal ook zonder nieuwe build klopt.

// De datum van vandaag in Nederland, als "2027-01-31".
export function vandaagInNederland(nu = new Date()) {
  const deel = Object.fromEntries(
    new Intl.DateTimeFormat("en", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(nu)
      .map(({ type, value }) => [type, value]),
  );
  return `${deel.year}-${deel.month}-${deel.day}`;
}

export function dagenTussen(van, tot) {
  return Math.round((Date.parse(tot) - Date.parse(van)) / 86_400_000);
}

const inDagen = (getal) => `${getal} ${getal === 1 ? "dag" : "dagen"}`;

// sinds: datum van het laatste lek, of de startdatum als er nog geen lek is
// record: langste afgesloten periode zonder lek
export function tellerstand({ sinds, record, heeftLek, vandaag }) {
  const verschil = dagenTussen(sinds, vandaag);
  const getal = Math.abs(verschil);
  const dagen = getal === 1 ? "dag" : "dagen";

  // "nadruk" is het deel van de zin dat in het rode vlak staat.
  let [tekst, nadruk] = [`${dagen} zonder`, "gepubliceerd datalek"];
  if (verschil < 0) [tekst, nadruk] = [`${dagen} tot we beginnen met`, "tellen"];
  else if (heeftLek) [tekst, nadruk] = [`${dagen} sinds het laatste`, "gepubliceerde datalek"];

  return {
    begonnen: verschil >= 0,
    getal,
    tekst,
    nadruk,
    record: inDagen(Math.max(record, verschil, 0)),
  };
}

const maanden = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];

// Hoeveel lekken er deze maand in het nieuws kwamen, met een grap die meegroeit.
// Tot vier volgt de grap het bekende rijtje incident, toeval, patroon, verdacht.
// datums: alle lekdatums als "2027-01-31"
export function dezeMaand(datums, vandaag) {
  const maand = vandaag.slice(0, 7);
  const aantal = datums.filter((datum) => datum.startsWith(maand)).length;
  const grap =
    aantal === 0 ? "Verdacht droog." :
    aantal === 1 ? "Een incident." :
    aantal === 2 ? "Toeval." :
    aantal === 3 ? "Dat is een patroon." :
    aantal === 4 ? "Ronduit verdacht." :
    aantal < 10 ? "Het lekt als een vergiet." :
    "Daarmee is de satire eigenlijk overbodig.";
  const naam = maanden[Number(maand.slice(5)) - 1];
  return `Lekken in ${naam}: ${aantal}. ${grap}`;
}

if (typeof document !== "undefined") {
  const teller = document.querySelector("[data-sinds]");

  const werkBij = () => {
    const vandaag = vandaagInNederland();
    const { begonnen, ...stand } = tellerstand({
      sinds: teller.dataset.sinds,
      record: Number(teller.dataset.record),
      heeftLek: teller.dataset.heeftLek === "true",
      vandaag,
    });
    stand.maand = dezeMaand(teller.dataset.datums.split(",").filter(Boolean), vandaag);
    for (const [naam, waarde] of Object.entries(stand)) {
      const element = document.querySelector(`[data-teller="${naam}"]`);
      if (element.textContent !== String(waarde)) element.textContent = waarde;
    }
    // De uitnodiging om een lek toe te voegen verschijnt pas als we tellen.
    document.querySelector("[data-na-start]").hidden = !begonnen;
  };

  werkBij();
  setInterval(werkBij, 60_000); // ook goed als de pagina over middernacht open blijft
}
