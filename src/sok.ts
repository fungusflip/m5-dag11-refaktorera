import type { Sokbar } from "./typer";
import { FILTER_ALLA } from "./konstanter";

// Söker i maträtternas namn (del av ord, versaler spelar ingen roll), filtrerar på kategori
// och sorterar på svenska. Sorteringen är handskriven som förut, eftersom den inbyggda
// sorteringen kan ordna lika namn i en annan ordning.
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
