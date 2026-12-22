# LANK – Pick of the Lich

Class & role draft för LANK inför Wrath of the Lich King.

- Sidan: https://sneefan.github.io/lank-draft/
- Moderator: tryck på knappen **Moderator** uppe till höger och ange lösenordet. Enheten kommer ihåg det. `?mod=0` i slutet av adressen loggar ut.
- Spelarna scannar QR-koden på startsidan med mobilen och väljer sitt namn.
- Synken går via Firebase Realtime Database (projekt `lank-draft`) med anonym inloggning. Firebase-configen ligger i `index.html` och är inte hemlig.

## Flikar

- **Raid-draft**: draften. När den är klar kan moderatorn trycka **Spara roster**.
- **Dungeon-rosters** (`#dungeons`): välj en sparad roster, markera aktiva spelare och generera grupper med en tank, en healer och tre dps. Dra spelare mellan grupperna för att ändra själv. Kugghjulet styr om grupperna slumpas eller sätts efter bästa comp, och hur de fylls. Alla ser samma grupper, men bara moderatorer kan ändra.
