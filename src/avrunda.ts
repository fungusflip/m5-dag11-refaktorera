import { ORE_PER_KRONA } from "./konstanter";

// Avrundar ett belopp till hela ören (två decimaler).
export function avrunda(belopp: number): number {
  return Math.round(belopp * ORE_PER_KRONA) / ORE_PER_KRONA;
}
