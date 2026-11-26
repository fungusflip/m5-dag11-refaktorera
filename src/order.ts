import type { KassaRad, Order } from "./typer";
import { avrunda } from "./avrunda";
import { momsIngarI } from "./moms";
import { radsummaEfterMangdrabatt, kodrabatt } from "./rabatt";

// Räknar ut delsumma, rabatt, moms och total för en order.
export function beraknaOrder(rader: KassaRad[], rabattkod: string): Order {
  let delsumma = 0;
  let moms = 0;
  const radsummor: { namn: string; summa: number }[] = [];
  for (let i = 0; i < rader.length; i++) {
    const rad = rader[i];
    const radsumma = radsummaEfterMangdrabatt(rad.pris * rad.antal, rad.antal);
    delsumma = delsumma + radsumma;
    moms = moms + momsIngarI(radsumma, rad.kategori);
    radsummor.push({ namn: rad.namn, summa: avrunda(radsumma) });
  }
  const rabatt = kodrabatt(delsumma, rabattkod);
  let momsEfterRabatt = moms - moms * (rabatt / delsumma);
  if (delsumma === 0) {
    momsEfterRabatt = 0;
  }
  const total = delsumma - rabatt;
  return {
    delsumma: avrunda(delsumma),
    rabatt: avrunda(rabatt),
    moms: avrunda(momsEfterRabatt),
    total: avrunda(total),
    rader: radsummor,
  };
}
