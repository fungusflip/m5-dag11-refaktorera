// Dina egna tester för de moduler jag skapat. Ett eller flera test per modul.
import type { KassaRad } from "./typer";
import { test, assertEqual, assertTrue } from "./testlib";
import { avrunda } from "./avrunda";
import { momssatsFor, momsIngarI } from "./moms";
import { radsummaEfterMangdrabatt, kodrabatt } from "./rabatt";
import { beraknaOrder } from "./order";
import { skapaKvitto, nollstallKvittonummer } from "./kvitto";
import { sokRatter } from "./sok";
import { MOMS_LIVSMEDEL, MOMS_STANDARD } from "./konstanter";

// ---- avrunda.ts ----
test("avrunda: två decimaler", () => assertEqual(avrunda(3.4286), 3.43));
test("avrunda: heltal ändras inte", () => assertEqual(avrunda(70), 70));

// ---- konstanter.ts ----
test("konstanter: momssatserna är 12 och 25 procent", () => {
  assertEqual(MOMS_LIVSMEDEL, 0.12);
  assertEqual(MOMS_STANDARD, 0.25);
});

// ---- moms.ts ----
test("moms: bakverk, lunch och dryck har 12 %", () => {
  assertEqual(momssatsFor("bakverk"), 0.12);
  assertEqual(momssatsFor("lunch"), 0.12);
  assertEqual(momssatsFor("dryck"), 0.12);
});
test("moms: present och okänd kategori har 25 %", () => {
  assertEqual(momssatsFor("present"), 0.25);
  assertEqual(momssatsFor("nånting-annat"), 0.25);
});
test("moms: momsen ingår redan i priset", () => assertEqual(avrunda(momsIngarI(112, "bakverk")), 12));

// ---- rabatt.ts ----
test("rabatt: mängdrabatt först vid 10 st", () => {
  assertEqual(radsummaEfterMangdrabatt(100, 9), 100);
  assertEqual(radsummaEfterMangdrabatt(100, 10), 95);
});
test("rabatt: STUDENT ger 10 %", () => assertEqual(kodrabatt(200, "STUDENT"), 20));
test("rabatt: VÄNNER ger 15 % från 100 kr", () => {
  assertEqual(kodrabatt(99, "VÄNNER"), 0);
  assertEqual(kodrabatt(100, "VÄNNER"), 15);
});
test("rabatt: okänd kod ger ingen rabatt", () => assertEqual(kodrabatt(200, "FUSK"), 0));

// ---- order.ts ----
const bulle: KassaRad = { namn: "Kardemummabulle", pris: 35, antal: 2, kategori: "bakverk" };
test("order: delsumma och total med STUDENT", () => {
  const o = beraknaOrder([bulle], "STUDENT");
  assertEqual(o.delsumma, 70);
  assertEqual(o.rabatt, 7);
  assertEqual(o.total, 63);
});

// ---- kvitto.ts ----
test("kvitto: numret går över tre siffror utan att brytas", () => {
  nollstallKvittonummer();
  let kvitto = "";
  for (let i = 0; i < 1000; i++) kvitto = skapaKvitto([bulle], "");
  assertTrue(kvitto.includes("Kvitto nr 1000\n"));
});

// ---- sok.ts ----
const meny = [
  { namn: "Latte", kategori: "dryck" },
  { namn: "Bulle", kategori: "bakverk" },
];
test("sok: sorterar på namn", () => assertEqual(sokRatter(meny, "", "alla").map((r) => r.namn), ["Bulle", "Latte"]));

// ---- något skyddsnätet inte täcker ----
test("fynd: tom order med rabattkod ger 0 i moms, inte NaN", () => {
  const o = beraknaOrder([], "STUDENT");
  assertEqual(o.moms, 0);
  assertEqual(o.total, 0);
});
test("fynd: tomt filter (\"\") ger inga rätter, inte alla", () => {
  assertEqual(sokRatter(meny, "", "").length, 0);
});
test("fynd: mängdrabatten påverkar momsen också", () => {
  const o = beraknaOrder([{ namn: "Kaffe", pris: 32, antal: 10, kategori: "dryck" }], "");
  assertEqual(o.delsumma, 304);
  assertEqual(o.moms, 32.57);
});

