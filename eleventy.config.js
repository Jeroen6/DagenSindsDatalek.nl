import { readFileSync } from "node:fs";
import { dagenTussen, tellerstand, vandaagInNederland } from "./assets/teller.js";
import site from "./_data/site.js";

// `npm start` toont ook de voorbeelden; `npm run build` (de echte site) niet.
const isVoorvertoning = process.env.ELEVENTY_RUN_MODE === "serve";

const echteDatum = vandaagInNederland();
const doetAlsof = isVoorvertoning && echteDatum < site.startdatum;
const vandaag = () => (doetAlsof ? site.voorbeeldVandaag : vandaagInNederland());

const alsDatum = (waarde) =>
  waarde instanceof Date ? waarde.toISOString().slice(0, 10) : String(waarde ?? "");

// Geeft een begrijpelijke foutmelding als een .md-bestand niet klopt.
function controleer(lek) {
  const { datum, organisatie, bron, getroffen } = lek.data;
  const iso = alsDatum(datum);
  const fout = (melding) => {
    throw new Error(`${lek.inputPath}: ${melding}`);
  };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(Date.parse(iso)))
    fout('"datum" ontbreekt of is ongeldig, gebruik jjjj-mm-dd');
  if (iso < site.startdatum) fout(`"datum" ligt voor ${site.startdatum}, de start van de telling`);
  if (iso > vandaag()) fout('"datum" ligt in de toekomst');
  if (!organisatie) fout('"organisatie" ontbreekt');
  if (!/^https?:\/\//.test(bron ?? "")) fout('"bron" moet een link zijn die begint met https://');
  // YAML leest 12.000 als 12, dus kijk ook naar wat er letterlijk staat.
  const metPunt = /^getroffen:\s*\d+\./m.test(readFileSync(lek.inputPath, "utf8"));
  if (getroffen != null && (metPunt || !Number.isInteger(getroffen)))
    fout('"getroffen" moet een heel getal zonder punten zijn, of laat de regel weg');
}

export default function (eleventyConfig) {
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add(".github/**");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("CNAME");

  // Geen HTML in de .md-bestanden: handig als anderen een lek insturen.
  eleventyConfig.amendLibrary("md", (md) => md.set({ html: false }));

  // Alle datalekken, nieuwste eerst.
  eleventyConfig.addCollection("datalekken", (api) => {
    const lekken = api
      .getFilteredByGlob("datalekken/*.md")
      .filter(
        ({ data }) => !data.voorbeeld || (isVoorvertoning && alsDatum(data.datum) <= vandaag()),
      );
    lekken.forEach(controleer);
    return lekken.sort(
      (a, b) =>
        alsDatum(b.data.datum).localeCompare(alsDatum(a.data.datum)) ||
        a.inputPath.localeCompare(b.inputPath),
    );
  });

  eleventyConfig.addFilter("teller", (lekken) => {
    const datums = [site.startdatum, ...lekken.map((lek) => alsDatum(lek.data.datum)).reverse()];
    const periodes = datums.slice(1).map((datum, i) => dagenTussen(datums[i], datum));
    const basis = {
      sinds: datums.at(-1),
      record: Math.max(0, ...periodes),
      heeftLek: lekken.length > 0,
    };
    // Per lek: hoeveel dagen het daarvoor stil was. Nieuwste eerst, net als de lijst.
    const gaten = periodes.reverse();
    return {
      ...basis,
      gaten,
      doetAlsof: doetAlsof ? vandaag() : "",
      nu: tellerstand({ ...basis, vandaag: vandaag() }),
    };
  });

  eleventyConfig.addFilter("iso", alsDatum);
  eleventyConfig.addFilter("leesbareDatum", (datum) =>
    new Date(alsDatum(datum)).toLocaleDateString("nl-NL", { dateStyle: "long", timeZone: "UTC" }),
  );
  eleventyConfig.addFilter("rssDatum", (datum) => new Date(alsDatum(datum)).toUTCString());
  eleventyConfig.addFilter("getal", (getal) => getal.toLocaleString("nl-NL"));
}

export const config = {
  markdownTemplateEngine: false, // {{ }} in een .md-bestand is gewoon tekst
};
