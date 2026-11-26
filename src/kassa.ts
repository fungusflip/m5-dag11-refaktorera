// Kafé Kardemummas kassa. Det fungerar, men koden är en röra.
// Ditt jobb idag: göra den ren UTAN att ändra vad den gör. Testerna i tests.ts är ditt skyddsnät.
// Kassan är nu bara en fasad som re-exporterar funktionerna från modulerna.
// Testerna anropar bara de tre exporterade funktionerna nedan, så allt inuti får du bygga om.
// OBS: momssatserna och koderna är påhittade för övningen.

export { beraknaOrder } from "./order";
export { skapaKvitto, nollstallKvittonummer } from "./kvitto";
export { sokRatter } from "./sok";
