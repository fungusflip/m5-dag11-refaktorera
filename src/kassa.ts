// Kafé Kardemummas kassa. Den här filen är bara en fasad som re-exporterar de tre publika
// funktionerna (och nollstallKvittonummer) från modulerna, så att testerna fungerar som förut.
// OBS: momssatserna och koderna är påhittade för övningen.

export { beraknaOrder } from "./order";
export { skapaKvitto, nollstallKvittonummer } from "./kvitto";
export { sokRatter } from "./sok";
