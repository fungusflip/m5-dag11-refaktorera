import { LIVSMEDELSKATEGORIER, MOMS_LIVSMEDEL, MOMS_STANDARD } from "./konstanter";

// Momssatsen för en kategori. Bakverk, lunch och dryck har livsmedelsmoms, allt annat standardmoms.
export function momssatsFor(kategori: string): number {
  return LIVSMEDELSKATEGORIER.includes(kategori) ? MOMS_LIVSMEDEL : MOMS_STANDARD;
}

// Momsen som redan ingår i ett belopp. Räkneordningen (belopp * sats / (1 + sats)) är med flit
// densamma som innan, för flyttal kan ge andra ören om man byter ordning.
export function momsIngarI(belopp: number, kategori: string): number {
  const sats = momssatsFor(kategori);
  return belopp * sats / (1 + sats);
}
