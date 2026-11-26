import {
  KOD_STUDENT, KOD_VANNER, MANGDRABATT_ANDEL, MANGDRABATT_FRAN_ANTAL,
  RABATT_STUDENT, RABATT_VANNER, VANNER_MIN_SUMMA,
} from "./konstanter";

// Summan för en rad efter mängdrabatt (5 % när man köper 10 eller fler).
export function radsummaEfterMangdrabatt(radsumma: number, antal: number): number {
  if (antal >= MANGDRABATT_FRAN_ANTAL) {
    return radsumma - radsumma * MANGDRABATT_ANDEL;
  }
  return radsumma;
}

// Rabatten i kronor för en rabattkod. Okänd kod ger ingen rabatt.
export function kodrabatt(delsumma: number, rabattkod: string): number {
  if (rabattkod === KOD_STUDENT) {
    return delsumma * RABATT_STUDENT;
  }
  if (rabattkod === KOD_VANNER && delsumma >= VANNER_MIN_SUMMA) {
    return delsumma * RABATT_VANNER;
  }
  return 0;
}
