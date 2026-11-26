// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { KassaRad, Order, Sokbar } from "./typer";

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
    if (rad.antal >= 10) {
      radsumma = radsumma - radsumma * 0.05;
    }
    delsumma = delsumma + radsumma;
    if (rad.kategori === "present") {
      moms = moms + radsumma * 0.25 / 1.25;
    } else {
      if (rad.kategori === "bakverk") {
        moms = moms + radsumma * 0.12 / 1.12;
      } else {
        if (rad.kategori === "lunch") {
          moms = moms + radsumma * 0.12 / 1.12;
        } else {
          if (rad.kategori === "dryck") {
            moms = moms + radsumma * 0.12 / 1.12;
          } else {
            moms = moms + radsumma * 0.25 / 1.25;
          }
        }
      }
    }
    radsummor.push({ namn: rad.namn, summa: Math.round(radsumma * 100) / 100 });
  }
  if (rabattkod === "STUDENT") {
    rabatt = delsumma * 0.1;
  } else if (rabattkod === "VÄNNER") {
    if (delsumma >= 100) {
      rabatt = delsumma * 0.15;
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
    delsumma: Math.round(delsumma * 100) / 100,
    rabatt: Math.round(rabatt * 100) / 100,
    moms: Math.round(momsEfterRabatt * 100) / 100,
    total: Math.round(total * 100) / 100,
    rader: radsummor,
  };
}

export function skapaKvitto(rader: KassaRad[], rabattkod: string): string {
  kvittonummer = kvittonummer + 1;
  const order = beraknaOrder(rader, rabattkod);
  let kvitto = "KAFÉ KARDEMUMMA\n";
  kvitto = kvitto + "Kvitto nr " + (kvittonummer < 10 ? "00" + kvittonummer : kvittonummer < 100 ? "0" + kvittonummer : kvittonummer) + "\n";
  kvitto = kvitto + "----------------\n";
  for (let i = 0; i < order.rader.length; i++) {
    const summaText = order.rader[i].summa.toFixed(2).replace(".", ",");
    kvitto = kvitto + order.rader[i].namn + ": " + summaText + " kr\n";
  }
  kvitto = kvitto + "----------------\n";
  kvitto = kvitto + "Delsumma: " + order.delsumma.toFixed(2).replace(".", ",") + " kr\n";
  if (order.rabatt > 0) {
    kvitto = kvitto + "Rabatt: -" + order.rabatt.toFixed(2).replace(".", ",") + " kr\n";
  }
  kvitto = kvitto + "Varav moms: " + order.moms.toFixed(2).replace(".", ",") + " kr\n";
  kvitto = kvitto + "Att betala: " + order.total.toFixed(2).replace(".", ",") + " kr";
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
    if (kategori !== undefined && kategori !== null && kategori !== "alla") {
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
