import type { KassaRad } from "./typer";
import { beraknaOrder } from "./order";
import { KVITTONUMMER_BREDD, DECIMALER } from "./konstanter";

// Kvittonumret är global state (en av sakerna jag skrivit ner som lukt). Det ligger kvar
// här så att beteendet blir exakt som förut.
let kvittonummer = 0;

export function nollstallKvittonummer(): void {
  kvittonummer = 0;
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
