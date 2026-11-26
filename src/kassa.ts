// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Order, Sokbar } from "./typer";
import { MANGDRABATT_FRAN_ANTAL, MANGDRABATT_ANDEL, MOMS_LIVSMEDEL, MOMS_STANDARD, LIVSMEDELSKATEGORIER, KOD_STUDENT, RABATT_STUDENT, KOD_VANNER, RABATT_VANNER, VANNER_MIN_SUMMA, ORE_PER_KRONA, KVITTONUMMER_BREDD, DECIMALER, FILTER_ALLA } from "./konstanter";

let kvittonummer = 0;

export function nollstallKvittonummer(): void {
  kvittonummer = 0;
}

export function beraknaOrder(rader: KassaRad[], rabattkod: string): Order {
  let delsumma = 0;
  let moms = 0;
  let rabatt = 0;
  const radsummor: { namn: string; summa: number }[] = [];
  for (let i = 0; i < rader.length; i++) {
    const rad = rader[i];
    let radsumma = rad.pris * rad.antal;
    if (rad.antal >= MANGDRABATT_FRAN_ANTAL) {
      radsumma = radsumma - radsumma * MANGDRABATT_ANDEL;
    }
    delsumma = delsumma + radsumma;
    const momssats = LIVSMEDELSKATEGORIER.includes(rad.kategori) ? MOMS_LIVSMEDEL : MOMS_STANDARD;
    moms = moms + radsumma * momssats / (1 + momssats);
    radsummor.push({ namn: rad.namn, summa: Math.round(radsumma * ORE_PER_KRONA) / ORE_PER_KRONA });
  }
  if (rabattkod === KOD_STUDENT) {
    rabatt = delsumma * RABATT_STUDENT;
  } else if (rabattkod === KOD_VANNER) {
    if (delsumma >= VANNER_MIN_SUMMA) {
      rabatt = delsumma * RABATT_VANNER;
    } else {
      rabatt = 0;
    }
  } else {
    rabatt = 0;
  }
  let momsEfterRabatt = moms - moms * (rabatt / delsumma);
  if (delsumma === 0) {
    momsEfterRabatt = 0;
  }
  const total = delsumma - rabatt;
  return {
    delsumma: Math.round(delsumma * ORE_PER_KRONA) / ORE_PER_KRONA,
    rabatt: Math.round(rabatt * ORE_PER_KRONA) / ORE_PER_KRONA,
    moms: Math.round(momsEfterRabatt * ORE_PER_KRONA) / ORE_PER_KRONA,
    total: Math.round(total * ORE_PER_KRONA) / ORE_PER_KRONA,
    rader: radsummor,
  };
}

export function skapaKvitto(rader: KassaRad[], rabattkod: string): string {
  kvittonummer = kvittonummer + 1;
  const order = beraknaOrder(rader, rabattkod);
  let kvitto = "KAFÉ KARDEMUMMA\n";
  kvitto = kvitto + "Kvitto nr " + String(kvittonummer).padStart(KVITTONUMMER_BREDD, "0") + "\n";
  kvitto = kvitto + "----------------\n";
  for (let i = 0; i < order.rader.length; i++) {
    const summaText = order.rader[i].summa.toFixed(DECIMALER).replace(".", ",");
    kvitto = kvitto + order.rader[i].namn + ": " + summaText + " kr\n";
  }
  kvitto = kvitto + "----------------\n";
  kvitto = kvitto + "Delsumma: " + order.delsumma.toFixed(DECIMALER).replace(".", ",") + " kr\n";
  if (order.rabatt > 0) {
    kvitto = kvitto + "Rabatt: -" + order.rabatt.toFixed(DECIMALER).replace(".", ",") + " kr\n";
  }
  kvitto = kvitto + "Varav moms: " + order.moms.toFixed(DECIMALER).replace(".", ",") + " kr\n";
  kvitto = kvitto + "Att betala: " + order.total.toFixed(DECIMALER).replace(".", ",") + " kr";
  return kvitto;
}

export function sokRatter<T extends Sokbar>(ratter: T[], sokText: string, kategori?: string | null): T[] {
  const traffar: T[] = [];
  const sokning = sokText.trim().toLowerCase();
  for (let i = 0; i < ratter.length; i++) {
    let matchar = true;
    if (sokning !== "") {
      if (ratter[i].namn.toLowerCase().indexOf(sokning) === -1) {
        matchar = false;
      }
    }
    if (kategori !== undefined && kategori !== null && kategori !== FILTER_ALLA) {
      if (ratter[i].kategori !== kategori) {
        matchar = false;
      }
    }
    if (matchar) {
      traffar.push(ratter[i]);
    }
  }
  for (let a = 0; a < traffar.length; a++) {
    for (let b = a + 1; b < traffar.length; b++) {
      if (traffar[a].namn.localeCompare(traffar[b].namn, "sv") > 0) {
        const temp = traffar[a];
        traffar[a] = traffar[b];
        traffar[b] = temp;
      }
    }
  }
  return traffar;
}
