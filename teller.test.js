import assert from "node:assert/strict";
import { test } from "node:test";
import { dagenTussen, tellerstand, vandaagInNederland } from "./assets/teller.js";

test("de dag wisselt om middernacht Nederlandse tijd", () => {
  assert.equal(vandaagInNederland(new Date("2026-12-31T22:59:00Z")), "2026-12-31");
  assert.equal(vandaagInNederland(new Date("2026-12-31T23:00:00Z")), "2027-01-01");
});

test("zomertijd telt geen dag te veel of te weinig", () => {
  assert.equal(dagenTussen("2027-03-27", "2027-03-29"), 2);
});

const zonderLek = { sinds: "2027-01-01", record: 0, heeftLek: false };

test("aftellen voor de start, daarna tellen vanaf 0", () => {
  assert.deepEqual(tellerstand({ ...zonderLek, vandaag: "2026-12-31" }), {
    begonnen: false, getal: 1, tekst: "dag tot we beginnen met", nadruk: "tellen", record: "0 dagen",
  });
  const eersteDag = tellerstand({ ...zonderLek, vandaag: "2027-01-01" });
  assert.equal(eersteDag.getal, 0);
  assert.equal(eersteDag.begonnen, true);
  assert.equal(tellerstand({ ...zonderLek, vandaag: "2027-01-11" }).getal, 10);
});

test("de lopende periode kan het record verbreken", () => {
  const lek = { sinds: "2027-02-01", record: 20, heeftLek: true };
  assert.equal(tellerstand({ ...lek, vandaag: "2027-02-11" }).record, "20 dagen");
  assert.equal(tellerstand({ ...lek, vandaag: "2027-03-01" }).record, "28 dagen");
});
