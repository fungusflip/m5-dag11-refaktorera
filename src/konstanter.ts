// Alla siffror och koder som kassan använder. Momssatserna och koderna är påhittade för övningen.

// Moms (andel av priset utan moms)
export const MOMS_LIVSMEDEL = 0.12;
export const MOMS_STANDARD = 0.25;

// Kategorier som har livsmedelsmoms. Allt annat (till exempel present) får standardmoms.
export const LIVSMEDELSKATEGORIER = ["bakverk", "lunch", "dryck"];

// Mängdrabatt på en rad
export const MANGDRABATT_FRAN_ANTAL = 10;
export const MANGDRABATT_ANDEL = 0.05;

// Rabattkoder
export const KOD_STUDENT = "STUDENT";
export const RABATT_STUDENT = 0.1;
export const KOD_VANNER = "VÄNNER";
export const RABATT_VANNER = 0.15;
export const VANNER_MIN_SUMMA = 100;

// Avrundning till öre
export const ORE_PER_KRONA = 100;

// Antal decimaler när belopp visas på kvittot
export const DECIMALER = 2;

// Kvittonumret fylls ut med nollor till tre siffror
export const KVITTONUMMER_BREDD = 3;

// Filtervärde som betyder "alla kategorier"
export const FILTER_ALLA = "alla";
