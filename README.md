# LANK

Hemsidan för guilden LANK, med sign up, class- och spec-draft, dungeon-grupper och guider inför Wrath of the Lich King.

- Sidan: https://sneefan.github.io/lank-draft/
- Moderator: öppna menyn uppe till höger, välj **Logga in som moderator** och ange lösenordet. Lösenordet behövs varje gång en enhet ska bli moderator, men inte när sidan laddas om. **Lämna moderatorläget** loggar ut, liksom `?mod=0` i adressen.
- Spelarna scannar QR-koden i draftens förberedelser med mobilen och väljer sitt namn. Koden leder direkt till draften (`#raid`).
- Synken går via Firebase Realtime Database (projekt `lank-draft`) med anonym inloggning. Firebase-configen ligger i `index.html` och är inte hemlig.

## Sidor

- **Hem**: vad som händer just nu, hur allt går till i fyra steg, nedräkningen till WotLK och senaste nytt (skrivs av moderatorn).
- **Sign up** (`#signup`): namn och att man vill vara med när WotLK kommer. Där syns hela line-upen, med class och spec för dem som är draftade. Var och en ändrar eller tar bort sin egen anmälan, moderatorn kan ta bort alla. Moderatorns sida lägger in de anmälda på lediga platser i draften, de som inte får plats väntar under namnen.
- **Tools** (`#tools`) samlar verktygen:
  - **Class & Spec Draft** (`#raid`): draften i sex steg. När den är klar kan moderatorn trycka **Spara roster**.
  - **Dungeon Groups** (`#dungeons`): välj en sparad roster, markera vilka som är med och generera grupper med en tank, en healer och tre dps. Dra spelare mellan grupperna för att ändra själv. Knappen bredvid **Generera grupper** styr om grupperna slumpas eller sätts efter bästa comp, och hur de fylls. Alla ser samma grupper, men bara moderatorer kan ändra.

Besökaren väljer vem hen är en gång per enhet (`lank-me` i webbläsaren). `meName()` ger namnet och `myDraft()` roll, class och spec, från den färdiga draften eller annars den senast sparade rostern. Guiderna följer det.

- **Guides** (`#guides`): guider till dungeons och raider. Läsaren väljer roll (tank, healer, melee eller ranged), klass och normal eller heroic, och ser då bara det som gäller. Valet sparas på enheten.
- **Class Guides** (`#guides/classes`): en guide per spec, med samma fem delar: Introduction, Quick Start, Rotation, Talents & Glyphs och Gear.

## Svenska och engelska

Flaggorna i sidhuvudet byter språk. Valet sparas på enheten, svenska är standard, och skärmarna i en draft kan ha olika språk. Båda texterna står bredvid varandra i koden (`lang.js` förklarar mer):

- `tr('svenska','english')` i kod som ritar sidan, aldrig i en konstant.
- `L('svenska','english')` i data, till exempel guiderna. En vanlig sträng är samma text på båda språken.

## Lägga till en guide

En guide är en fil, `guides/<slug>.js`, och bilder i `guides/img/`. Utgå från `guides/utgarde-keep.js`, formatet beskrivs överst i `guides/guides.js`. Sätt sedan `ready:1`, `hero` och `t` på guidens rad i `guides/catalog.js`, där också alla phases står. Öka `?v=` på guides-filerna i `index.html` när något i `guides/` ändras, så att ingen får en gammal version.

Alla guider följer samma standard, oavsett om det är en dungeon eller raid, 10 eller 25 spelare. Varje sida har fyra delar i samma ordning, och sidan bygger dem själv av fälten i guidens fil:

1. **Introduction**: vad striden går ut på, typ, svårighet 1 till 5, tidsgräns, vad ni ska ha med (`sum`, `about`) och vägen dit (`route`).
2. **Quick Strats**: högst tre korta punkter per roll (`role`), klasstips (`tips`) och en kort version för chatten (`copy`).
3. **Mechanics & Strategy**: ordning, skiss, förmågor per fas, fiender, vanliga misstag och achievement (`order`, `arena`, `phases`, `mobs`, `wipes`, `ach`).
4. **Loot**: `loot`, eller `noloot` med en mening om var looten finns i stället.

En boss är en sida. Är faserna helt olika strider delas bossen upp med `parts`, se Malygos i `guides/the-eye-of-eternity.js`. Rubrikerna är på engelska i båda språken.

För en raid: `raid:true` och `modes` för 10 och 25 spelare, `guides/the-obsidian-sanctum.js` är mönstret. Har den flera flyglar delar `wings` upp listan, se `guides/naxxramas.js`.

Loot skrivs bara som item-id, `loot:{n:[...],h:[...]}`. Namn, värden, vem ett item passar och BiS ligger i `guides/items.js`, som skrivs av ett skript och aldrig ändras för hand:

    git clone --depth 1 https://github.com/wowsims/wotlk /tmp/wowsims
    python3 tools/guide-items.py /tmp/wowsims --icons

Kör skriptet när en guide har fått nya item. Data och BiS-listor för phase 1 kommer från WowSims (MIT).

## Class Guides

Adresserna är `#guides/<class>` och `#guides/<class>/<spec>`. Varje klass har två filer:

- `guides/classes/<class>.js`: texterna, på båda språken. Formatet beskrivs överst i `guides/classes.js`.
- `guides/classes/data/<class>.js`: talanger, glyphs, items och tooltips. Skrivs av ett skript och ändras aldrig för hand.

Nämner en text en ny spell eller en ny flask, kör skriptet igen. Det stannar om namnet inte finns:

    python3 tools/class-data.py /tmp/wowsims --icons

Vilka builds och listor som används står i `SPECS` i skriptet. För en ny phase byter man `p1` mot WowSims nästa lista.

## Lägga till en funktion

Lägg till en rad i `TABS`, eller i `TOOLS` om den hör hemma under Tools (med `menu` får den en panel när man hovrar, som Guides) och en `<section class="screen" id="s-<id>">` i `index.html`. Flikarna, menyn på mobilen och adressen följer med automatiskt. Stegen på startsidan står i `howHtml()`. När det blir fler än fyra funktioner på datorn, eller tre på mobilen, hamnar resten under **Mer**.

**Startsidan (Hem) och guiderna är dolda för alla utom inloggade moderatorer.** `MOD_ONLY` i `index.html` säger vilka sidor det gäller: ta bort `'start'` eller `'guides'` ur listan för att öppna sidan för alla. Så länge Hem är dold öppnas sajten direkt på draften. Filerna i `guides/` ligger fortfarande öppet på webben.
