// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// De anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

import type { Sokbar } from "./typer";
import { FILTER_ALLA } from "./konstanter";

export { beraknaOrder } from "./order";
export { skapaKvitto, nollstallKvittonummer } from "./kvitto";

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
