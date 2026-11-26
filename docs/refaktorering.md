# Refaktorering av kassan

## 1. Kodlukter jag hittade
Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

| Var (rad) | Lukt | Varför det är ett problem |
|---|---|---|
| 8 | Global state: `var nr` håller kvittonumret utanför funktionerna | `skapaKvitto` ger olika svar beroende på tidigare anrop, så den är svår att testa och förstå |
| 14-68 | `beraknaOrder` är 55 rader och gör allt: summa, mängdrabatt, moms, kodrabatt och avrundning | Man måste hålla allt i huvudet samtidigt, och en ändring av momsen kan råka förstöra rabatten |
| 14 och hela filen | Dåliga namn: `r`, `k`, `d`, `m`, `x`, `s`, `t`, `o`, `qq`, `rader2` | Man ser inte vad variablerna betyder utan att läsa hela funktionen |
| hela filen | `var` överallt | `var` gäller i hela funktionen och inte bara i blocket, det är gammal stil och lätt att göra fel med |
| 21, 25, 53, 93, 99 | `==` och `!=` istället för `===` och `!==` | `==` kan typkonvertera i tysthet, och det är lättare att slarva |
| 22, 41-43 och fler | Magiska tal: 10, 0.05, 0.1, 0.15, 100, 1.12 och 1.25 står rakt i koden | Ingen vet vad de betyder, och vill man ändra en moms måste man hitta alla ställen |
| 25-41 | Djup `if`-kedja med fyra nivåer för momsen, och tre grenar ger exakt samma sak (bakverk, lunch, dryck) | Svårt att läsa och samma uträkning är kopierad flera gånger |
| 51-56 | Rabattkoderna `"STUDENT"` och `"VÄNNER"` är hårdkodade strängar | En ny rabattkod kräver att man ändrar mitt i logiken |
| 47, 61-68 | `Math.round(x * 100) / 100` är upprepad åtta gånger | Samma kod på många ställen, ändrar man avrundningen måste man hitta alla |
| 76-87 | `.toFixed(2).replace(".", ",")` upprepas fem gånger i `skapaKvitto` | Duplicering, formateringen borde finnas på ett ställe |
| 72 | Raden som fyller ut kvittonumret med nollor är en nästlad ternary med `"00"` och `"0"` | Svår att läsa och siffrorna 10 och 100 är magiska |
| 90-119 | `sokRatter` filtrerar och sorterar i samma funktion, och sorteringen är en handskriven dubbel for-loop | Gör två saker, och det finns redan inbyggd sortering som man hellre borde kunna lita på |
| 14-69 | Beräkning och moms och rabatt ligger blandat i samma funktion | Man kan inte testa momsen eller rabatten var för sig |

## 2. Min plan för moduler
Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)

| Modul | Ansvar |
|---|---|
| `konstanter.ts` | Alla siffror och koder på ett ställe: momssatser, mängdrabatt, rabattkoder, gränsvärden |
| `avrunda.ts` | Avrunda till två decimaler (öre) |
| `moms.ts` | Räkna ut momsen som ingår i ett belopp, beroende på kategori |
| `rabatt.ts` | Mängdrabatten på en rad och rabatten från en rabattkod |
| `kvitto.ts` | Bygga kvittotexten och hålla kvittonumret |
| `sok.ts` | Filtrera och sortera maträtter |
| `kassa.ts` | Bara en fasad som re-exporterar de publika funktionerna. `beraknaOrder` hamnar i `order.ts`, så att kassa.ts blir kort |

Frågan jag utgick från var vad som ändras ihop. Ändras momsen rör det bara `moms.ts` och `konstanter.ts`. Ändras en rabatt rör det bara `rabatt.ts` och `konstanter.ts`.

## 3. Det jag valde bort
Vilka förbättringar övervägde jag men valde bort, och varför?

- Göra `skapaKvitto` ren genom att skicka in kvittonumret. Då måste testerna ändras och det får jag inte. Det är den frivilliga steg 9, jag lämnar det.
- Byta ut sorteringen i `sokRatter` mot `Array.sort`. Handskrivna sorteringen byter plats på ett annat sätt än den inbyggda när två namn är lika, så jag vågar inte garantera samma ordning. Jag flyttar den som den är.
- Räkna om momsen "snyggare", till exempel `s * (0.12 / 1.12)`. Flyttal kan ge andra ören, så jag behåller `s * 0.12 / 1.12`.
- Fixa att tom order gör `rab / d` till 0/0. Det rättas av en rad efteråt, så resultatet blir rätt. Jag rör det inte men skriver ner det som fynd.


## 4. Stegen jag tog
Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
|---|---|---|
| Kodlukter, plan och bortvalt i dokumentet | Ja, ingen kod ändrad | Fyller i kodlukter, modulplan och bortvalda förbättringar i refaktoreringsdokumentet |
| `var` till `const`/`let`, `==` till `===` | Ja | Byter var mot const och let och == mot === i kassan |
| Bättre variabelnamn | Ja | Ger variablerna begripliga namn i kassan, utan att flytta något |
| Magiska tal till `konstanter.ts` | Ja | Flyttar magiska tal och rabattkoder till konstanter.ts |
| `avrunda.ts` | Ja | Plockar ut avrundning till avrunda.ts |
| `moms.ts` | Ja | Plockar ut momsberäkning till moms.ts |
| `rabatt.ts` | Ja | Plockar ut mängdrabatt och rabattkoder till rabatt.ts |
| `order.ts` och `kvitto.ts` | Ja | Plockar ut orderberäkning till order.ts och kvittot till kvitto.ts |
| `sok.ts`, `kassa.ts` blir fasad | Ja | Plockar ut sökning och sortering till sok.ts, kassa.ts är nu en fasad |
| Egna tester i `tests-moduler.ts` | Ja, 50 av 50 | Skriver tester för modulerna i tests-moduler.ts, med tre fynd |

Testerna kördes via `tests.html` i Vite efter varje steg, och `npm run typecheck` var tyst.

## 5. Före och efter
- Längsta funktionen före (rader): 55 (`beraknaOrder`)
- Längsta funktionen efter (rader): 30 (`sokRatter` i `sok.ts`). `beraknaOrder` är nu 25 rader.
- Antal magiska tal före / efter: cirka 28 / 0. Det som finns kvar i logiken är 0, 1 och -1, som jag inte räknar som magiska.
- Fick jag ändra något i testerna? Nej. `git diff src/tests.ts` är tom.

## 6. Reflektion
Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?

Svårast var att hålla mig till att bara flytta och inte "förbättra". Momsen och avrundningen kändes som att de kunde skrivas snyggare, men flyttal ger andra ören om ordningen ändras, så jag behöll `belopp * sats / (1 + sats)`. Jag kollade också att `1 + 0.12` är exakt samma tal som `1.12`.

Det som blev bättre är att varje fil gör en sak. `kassa.ts` är nio rader. Vill man ändra en moms eller lägga till en rabattkod rör man `konstanter.ts`. Typerna hjälpte när jag flyttade kod: om jag glömde en import eller skickade fel argument sa `npm run typecheck` det direkt, innan jag ens körde testerna.

Annorlunda: jag skulle skriva modultesterna först, innan jag flyttade koden. Och jag lät kvittonumret ligga kvar som global state i `kvitto.ts`, eftersom testerna anropar `nollstallKvittonummer`. Det är nästa sak att ta tag i.

### Fynd (beteenden jag tycker är konstiga, men som jag inte ändrade)
- En tom order med rabattkod räknar `rabatt / delsumma` som 0 / 0, vilket blir NaN. Det rättas av en rad efteråt som sätter momsen till 0, så svaret blir rätt av en slump. Jag skrev ett test för det.
- Filtret `""` (tom sträng) ger inga rätter alls, medan `undefined`, `null` och `"alla"` ger alla. Det borde man fråga teamet om.
- Mängdrabatten sänker priset på raden, och därmed också momsen. Det kan vara rätt, men man bör kontrollera det.
- `"VÄNNER"` ger bara rabatt från 100 kr, men `"STUDENT"` ger rabatt på allt, även små belopp.
- Kvittonumret är global state, så `skapaKvitto` ger olika resultat för samma indata.

