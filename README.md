# LANK

Hemsidan för guilden LANK, med raid-draft och dungeon-grupper inför Wrath of the Lich King.

- Sidan: https://sneefan.github.io/lank-draft/
- Moderator: öppna menyn uppe till höger, välj **Logga in som moderator** och ange lösenordet. Lösenordet behövs varje gång en enhet ska bli moderator, men inte när sidan laddas om. **Lämna moderatorläget** loggar ut, liksom `?mod=0` i adressen.
- Spelarna scannar QR-koden i draftens förberedelser med mobilen och väljer sitt namn. Koden leder direkt till draften (`#raid`).
- Synken går via Firebase Realtime Database (projekt `lank-draft`) med anonym inloggning. Firebase-configen ligger i `index.html` och är inte hemlig.

## Sidor

- **Start**: vad som händer just nu, vår raid (senast sparade roster), senaste nytt (skrivs av moderatorn) och alla funktioner med status.
- **Raid-draft** (`#raid`): draften i sex steg. När den är klar kan moderatorn trycka **Spara roster**.
- **Dungeon-rosters** (`#dungeons`): välj en sparad roster, markera vilka som är med och generera grupper med en tank, en healer och tre dps. Dra spelare mellan grupperna för att ändra själv. Knappen bredvid **Generera grupper** styr om grupperna slumpas eller sätts efter bästa comp, och hur de fylls. Alla ser samma grupper, men bara moderatorer kan ändra.

## Lägga till en funktion

Lägg till en rad i `TABS` och en `<section class="screen" id="s-<id>">` i `index.html`. Flikarna, menyn på mobilen, adressen och raden på startsidan följer med automatiskt. När det blir fler än fem funktioner på datorn, eller två på mobilen, hamnar resten under **Mer**.
