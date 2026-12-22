/* Guide: Utgarde Keep. The format is described at the top of guides.js.
   Facts are checked against several sources (listed in `sources`); the text is our own.
   {a|b} in a text = normal|heroic. **bold**. Roles: T tank, H healer, M melee dps, R ranged dps. */
LankGuides.add({
slug:'utgarde-keep',
hero:'uk-hero.webp',
lead:'Den första dungeonen i Northrend. Tre bossar, en eldvägg och en vrykul som inte nöjer sig med att dö en gång.',
facts:[
  ['Var','Howling Fjord, 58, 50'],
  ['Nivå','{68 till 72, lagom vid 70|80, ingen nyckel krävs}'],
  ['Grupp','1 tank, 1 healer, 3 dps'],
  ['Bossar','3']
],
maps:[
  {n:'Nedre våningen',img:'uk-map1.webp',w:700,h:570,path:'M548 430L486 215Q470 190 505 175Q545 140 520 90Q480 40 425 55Q385 75 345 105L215 125L95 205L130 270M130 400L62 430L130 508L220 510L320 470'},
  {n:'Tunneln och trapporna',img:'uk-map2.webp',w:700,h:620,path:'M110 400L160 360L245 340L265 500L350 530L440 430L422 310L392 240L350 120'},
  {n:'Terrassen',img:'uk-map3.webp',w:750,h:490,path:'M125 230L85 125L170 115L270 78Q312 78 312 120L318 200L335 238L470 165'}
],
stops:[

/* ------------------------------------------------------------------ before */
{id:'start',n:'Innan ni går in',short:'Förbered',kind:'intro',
 sum:'Fem minuter här sparar en wipe på sista bossen.',
 role:{
  T:['Du styr tempot. Dra en grupp i taget tills du vet hur healern mår, dungeonen är kort och ni förlorar inget på det.','Allt med svärd ska titta bort från gruppen: drakarna, Ingvar, allihop.','Lär dig en sak utantill: **när Ingvar castar Smash ska du inte stå framför honom.**'],
  H:['De farligaste ögonblicken är **Frost Tomb** på första bossen och **hela fas 2** på sista.','Lär dig sluta casta när Ingvar vrålar. En heal i fel sekund ger 6 till 8 sekunders tystnad.','Ta reda på vem som kan ta bort curse innan ni går in. Kan ingen det blir sista bossen dyrare för dig.'],
  M:['Stå **bakom** allt som är större än du. Drakar andas eld framåt och Ingvar slår framåt.','Du är den som slår sönder istombar snabbast och den som kan interrupta. Använd det.','På Ingvar är du den som dör först om du sover. Din skada spelar mindre roll än att du lever.'],
  R:['Du har oftast bäst läge att **se** vad som händer: istombar, bomber och yxan på sista bossen.','Runecasters och Spiritualists dör först. Säg till vem du skjuter på.','Håll koll på din threat i början av varje pull. Tanken har ofta tre eller fler mål.']
 },
 check:[
  ['','Hämtat quests **utanför** ingången. Defender Mordun står utanför och går lätt att missa.'],
  ['','Ätit mat och tagit med vatten eller potions. Mellan Ingvars två faser går det inte att äta eller dricka.'],
  ['','Bestämt vem som sätter crowd control på Runecasters.'],
  ['','Bestämt vem som tar bort curse på Ingvar (Mage, Druid eller Resto Shaman).'],
  ['T','Heroic: **535 defense** så att bossarna inte kan critta dig. Druider får samma skydd från talangen Survival of the Fittest.'],
  ['T','Heroic: sikta på 22 000 hp eller mer med buffar. Med mindre går det, men dra då färre åt gången.'],
  ['H','Slagit på castbar för ditt target eller focus, så att du ser vrålen på Ingvar i tid.'],
  ['H','Lagt en knapp för att ta bort curse, disease och magic om din klass kan det.'],
  ['M','Heroic: runt **197 hit rating** (6 %) så att dina specialattacker inte missar bossar på nivå 82.'],
  ['M','Bestämt vem som interruptar först på Dalronn och vem som tar nästa.'],
  ['R','Gjort ett macro för tomben: /target Frost Tomb'],
  ['R','Pets: stäng av Growl och ha en knapp för att kalla tillbaka peten.'],
  ['TH','Fixat skydd mot shadow om någon har det: Shadow Resistance Aura eller Shadow Protection. Alla tre bossarna gör shadow-skada.']
 ],
 more:[
  {h:'Så kommer ni dit',t:['Båten från **Menethil Harbor** i Wetlands går till Valgarde i Howling Fjord. Från Valgarde är det en kort bit upp till fästningen mitt på kartan, runt 58, 50. Meeting stone står precis utanför.','Gå inte fel: Utgarde Pinnacle ligger på andra sidan samma fästning och är en dungeon för nivå 80.']},
  {h:'Quests för Alliance',list:[
   ['Fresh Legs','Scout Valory i Wyrmskull Village. Leder er till Defender Mordun. Själva kedjan börjar hos Vice Admiral Keller i Valgarde.'],
   ['Into Utgarde!','Defender Mordun. Döda Ingvar och ta hans huvud till Keller i Valgarde. Belöning: en av tre ringar.'],
   ['Disarmament','Defender Mordun. Plocka 5 Vrykul Weapons som ligger på nedre våningen, så ta dem **före** andra bossen. Belöning: ett av fyra halsband.']
  ]},
  {h:'Heroic, i korthet',hc:true,t:['Ingvars Smash gör upp till 43 000 och dödar vem som helst i en smäll. På normal är taket 17 000.','Dalronn börjar kalla på skelett, och skeletten hos Keleseth får en sköld.','Istomben gör fem gånger så mycket skada: 2 000 i sekunden i stället för 400.','Första gången är det klokt att gå igenom normal med samma grupp.']}
 ]},

/* ------------------------------------------------------------------ 1 forge */
{id:'smedjan',n:'Furnace of Hate',short:'Smedjan',sub:'Entrén och smedjan',map:0,pin:[530,128],
 sum:'En lång korridor och sedan en rund smedja där en eldvägg spärrar vägen.',
 route:['Korridoren in: små grupper av Ironhelms. Bra uppvärmning.','I smedjan spärrar elden den korta vägen. Gå **till höger** runt rummet.','Varje smedja har sin grupp. När gruppen är död slocknar elden där. Ta även den sista, annars får ni gå hela varvet igen om någon dör.','Tre Weaponsmiths patrullerar mellan städen. Vänta in dem, dra dem inte ovanpå en annan grupp.'],
 role:{
  T:['Dra smederna mot korridoren du kom ifrån, så att patrullen inte kommer med.','Weaponsmiths **stunnar dig 5 sekunder** och kan ta ditt vapen. Ha en defensiv knapp redo när du har två av dem.','Metalworkers blir farliga när de enragear. Säg till att gruppen dödar dem en i taget.'],
  H:['Skadan på tanken kommer i vågor när en Weaponsmith stunnar. Ligg steget före just då.','Ironhelms ger en **Ringing Slap** som bryter din cast och låser den i 5 sekunder. Stå inte i melee.','Forge Masters eld träffar allt inom 8 yards. Räkna med gruppskada om melee står kvar.'],
  M:['Fokusera ett mål i taget. Metalworkers som enragear samtidigt är det som dödar tanken här.','Interrupta eller stunna gärna, men **slösa inte stun på Ironhelm**: han läker sig när han blir stunnad.','Gå ur Forge Masters eld om du inte är hans mål.'],
  R:['Stå kvar i dörröppningen eller korridoren tills tanken har samlat gruppen.','Vänta med stor AoE tills enraget på Metalworkers är under kontroll.','Håll 8 yards till Forge Master, så träffar hans eld dig aldrig.']
 },
 mobs:[
  {n:'Dragonflayer Ironhelm',ic:'ability_warrior_decisivestrike',w:'Ringing Slap bryter en cast i 5 sekunder. Second Wind läker honom när han blir stunnad eller rotad.',d:{H:'Håll avstånd så att du inte blir avbruten.',M:'Spara stuns till någon annan.',R:'Håll avstånd så att du inte blir avbruten.'}},
  {n:'Dragonflayer Metalworker',ic:'ability_warrior_sunder',w:'Enrage: 10 % mer skada och 30 % snabbare slag. Sunder Armor gör tanken mjukare för varje slag.',d:{T:'Ta dem en i taget när det går.',H:'Skadan ökar mot slutet av varje Metalworker.',M:'Ett mål i taget. Enrage går att ta bort med Anesthetic Poison.',R:'Ett mål i taget. Tranquilizing Shot tar bort enraget.'}},
  {n:'Dragonflayer Weaponsmith',ic:'ability_thunderbolt',w:'Concussion Blow stunnar i 5 sekunder, Disarm tar vapnet i 5 sekunder och Cleave träffar den som står bredvid.',d:{T:'Vänd honom från gruppen. Använd en cooldown om du blir stunnad av flera.',H:'Fyll på tanken direkt när stunnen kommer.',M:'Stå bakom, annars träffar Cleave dig.'}},
  {n:'Dragonflayer Forge Master',ic:'spell_fire_fireball',w:'Burning Brand bränner alla inom 8 yards, och den som träffas tar mer eldskada i 12 sekunder.',d:{T:'Håll honom borta från casters.',H:'Gruppskada på alla i melee.',M:'Gå ut om du har lite hp.',R:'Stå längre bort än 8 yards.'}}
 ]},

/* ------------------------------------------------------------------ 2 pens */
{id:'drakstallet',n:'Dragonflayer Pens',short:'Drakstallet',sub:'Drakstallet',map:0,pin:[205,128],img:'uk-drake.webp',
 sum:'Drakarna är den hårdaste trashen i hela dungeonen. En i taget, alltid med nosen från gruppen.',
 route:['Håll er längs ena väggen och ta en drake eller handler-grupp i taget.','Döda skötaren före draken om de kommer tillsammans. Det är han som gör draken farlig.','Dörren i andra änden leder ner till Reavers\' Hall och första bossen.'],
 role:{
  T:['**Vänd draken bort från gruppen** innan någon börjar slå. Elden går rakt framåt.','Ställ dig med ryggen mot en vägg. Knock Away kastar dig annars in i nästa grupp.','Handlers sänker din fysiska skada med 75 % i 5 sekunder. Bygg threat tidigt, innan det kommer.'],
  H:['Draken slår hårdast av all trash här. Rend tickar på tanken efteråt, så sluta inte heala när draken är död.','När en Handler piskar upp draken slår den mer än dubbelt så fort i 15 sekunder. Det är då du behöver dina stora heals.','Stå inte bakom tanken. Där landar elden.'],
  M:['Stå vid **sidan eller bakom** draken. Aldrig framför.','Handler först, drake sedan.','Vänta en sekund i början, tanken behöver vända draken.'],
  R:['Handler först, drake sedan.','Stå åt sidan, inte bakom tanken.','Handlers kastar vapen på vem som helst. Det gör ont men är inte farligt om du är full.']
 },
 mobs:[
  {n:'Enslaved Proto-Drake',ic:'inv_misc_head_dragon_red',w:'Flame Breath i en kon framåt, Knock Away som slår iväg och Rend som blöder i 15 sekunder.',d:{T:'Nosen bort från gruppen, din rygg mot en vägg.',H:'Högst skada på tanken av all trash. Rend tickar vidare.',M:'Sidan eller bakom.',R:'Stå aldrig i linje med nosen.'}},
  {n:'Proto-Drake Handler',ic:'spell_nature_bloodlust',w:'Unholy Rage ger en drake 120 % snabbare slag i 15 sekunder. Debilitating Strike sänker målets fysiska skada med 75 % i 5 sekunder.',prio:'Döda före draken',d:{T:'Bygg threat innan strejken kommer.',H:'Rage på draken betyder tung skada på tanken.',M:'Ditt första mål.',R:'Ditt första mål.'}}
 ]},

/* ------------------------------------------------------------------ 3 keleseth */
{id:'keleseth',n:'Prince Keleseth',short:'Keleseth',sub:'Boss 1, Reavers\' Hall',boss:1,map:0,pin:[138,338],img:'uk-keleseth.webp',
 sum:'Slå sönder istomben, samla skeletten, döda prinsen. I den ordningen.',
 route:['Vakterna i hallen först: Ironhelms, Runecasters och Strategists. Sätt crowd control på Runecastern och ta resten.','Se till att alla är fulla innan ni drar bossen.'],
 role:{
  T:['Ta Keleseth direkt och håll honom **stilla**. Då hamnar istombar och skelett på samma ställe.','Skeletten kommer några sekunder in i striden. Samla dem på dig med AoE, de går annars på healern.','Byt inte till tomben. Det gör dps. Är det du som är fångad: en Paladin kan bubbla sig ut.'],
  H:['Frost Tomb gör **{400|2 000} i sekunden i 20 sekunder**, alltså {8 000|40 000} om ingen hjälper till. Heala den som sitter fast tills isen är borta.','Tomben kan ta dig också. Ropa direkt, annars står tanken utan heal.','Stå nära tanken men inte ovanpå skeletten.'],
  M:['**Byt till Frost Tomb i samma sekund som den kommer.** Det är din viktigaste uppgift här.','Därefter Keleseth. Skeletten dör på köpet om du har cleave, men jaga dem inte.','De reser sig efter ungefär 20 sekunder ändå, så skada på skelett är nästan alltid bortkastad.'],
  R:['**Byt till Frost Tomb direkt.** Du når den oftast före melee.','Frost-skada biter inte på tomben. Frost Mage och Frost DK får använda något annat.','Stå inom räckhåll för varandra, så når alla tomben utan att springa.']
 },
 arena:{shape:'hall',f:[
  {n:'Pullen',c:'Tanken håller bossen stilla mitt i hallen. Resten står samlade, inte utspridda.',p:{B:[80,46],T:[95,51],H:[108,64],M:[66,38],M2:[66,55],R:[118,46]},you:{T:'Stå still. Allt annat blir lättare då.',H:'Nära nog att nå alla.',M:'Bakom bossen.',R:'Nära healern, inte ensam i ett hörn.'}},
  {n:'Skeletten',c:'Några sekunder in kommer fyra till fem skelett springande. Tanken plockar upp dem.',p:{B:[80,46],T:[95,51],H:[108,64],M:[66,38],M2:[66,55],R:[118,46],S1:[95,38],S2:[106,48],S3:[104,56],S4:[91,63]},fx:[['ring',93,50,14]],you:{T:'AoE direkt. De siktar gärna på healern.',H:'Får du ett skelett på dig: spring till tanken, inte bort.',M:'Slå vidare på bossen. Cleave räcker.',R:'AoE om du har, annars bossen.'}},
  {n:'Frost Tomb',c:'En slumpad spelare fryser fast i 20 sekunder. Alla dps byter mål.',p:{B:[80,46],T:[95,51],H:[103,69],M:[106,35],M2:[110,58],R:[118,46],S1:[95,38],S2:[105,50],S3:[84,62],S4:[93,64]},ice:'R',fx:[['hit',106,35,118,46],['hit',110,58,118,46],['heal',103,69,118,46]],you:{T:'Håll bossen. Isen är inte ditt jobb.',H:'Heala den i isen, håll ett öga på tanken.',M:'Slå på isen nu.',R:'Är det du som sitter där: vänta. Är det någon annan: skjut isen.'}},
  {n:'De reser sig',c:'Efter ungefär 20 sekunder reser sig skeletten där de föll. Dog de vid tanken är det inget problem.',p:{B:[80,46],T:[95,51],H:[108,64],M:[66,38],M2:[66,55],R:[118,46],S1:[95,38],S2:[105,50],S3:[84,62],S4:[93,64]},fx:[['ring',93,52,13]],you:{T:'Var redo med AoE igen.',H:'Stå inte där skeletten dog.',M:'Bossen. De försvinner när han dör.',R:'Bossen. De försvinner när han dör.'}}
 ]},
 phases:[{n:'Hela striden',ab:[
  {n:'Frost Tomb',ic:'spell_frost_frost',tag:'Byt mål',w:'Fryser en slumpad spelare i 20 sekunder.',num:'{400|2 000} frost-skada i sekunden',cd:'ungefär var 15:e till 20:e sekund',d:{T:'Kan drabba dig också. Divine Shield tar dig ut, men avbryt den direkt så att du inte tappar bossen.',H:'Heala den som sitter fast. Fångas du själv är det dps som räddar er.',M:'Byt mål direkt. Slå sönder isen.',R:'Byt mål direkt. Frost-skada fungerar inte.'}},
  {n:'Vrykul Skeletons',ic:'spell_shadow_raisedead',tag:'Samla',w:'Fyra till fem skelett dyker upp en gång, tidigt. De har lite hp och reser sig ungefär 20 sekunder efter att de dött, tills Keleseth är död.',d:{T:'Samla dem på dig och håll dem i samma hög.',H:'De går på dig om tanken missar dem. Spring till tanken.',M:'Ignorera dem om du inte cleavar gratis.',R:'AoE när de står samlade, annars bossen.'}},
  {n:'Decrepify',ic:'spell_shadow_unholystrength',tag:'Dispel: disease',w:'Skeletten sänker din Strength och gör dig 30 % långsammare i 10 sekunder.',d:{T:'Gör dig långsammare och svagare. Inte farligt i sig.',H:'Ta bort den från tanken om du hinner. Låg prioritet.'}},
  {n:'Bone Armor',ic:'spell_holy_powerwordbarrier',tag:'Dispel: magic',h:true,w:'Skeletten kan lägga på en sköld som suger upp runt 8 000 skada.',d:{T:'Shield Slam eller en annan offensiv dispel tar bort den.',R:'Purge, Spellsteal eller Dispel Magic tar bort den.'}},
  {n:'Shadow Bolt',ic:'spell_shadow_shadowbolt',tag:'Tål',w:'Castas hela tiden, oftast på tanken. Räkna inte med att kunna interrupta den.',num:'{3 000 till 4 000|6 000 till 8 000} shadow-skada',d:{T:'Din jämna skada i striden. Shadow Resistance hjälper.',H:'Det här är tankens grundskada. Planera för den även när någon sitter i is.'}}
 ]}],
 wipes:[
  ['H','Healern fryser fast och ingen byter till isen. Tanken dör ungefär tio sekunder senare.'],
  ['T','Tanken flyttar runt bossen. Då reser sig skeletten på olika ställen och går på healern.'],
  ['MR','Alla slår på skeletten i stället för isen. Skeletten kommer tillbaka, det gör inte din healer.']
 ],
 ach:{n:'On The Rocks',ic:'ability_mage_coldasice',h:true,w:'Döda Keleseth på heroic utan att en enda Frost Tomb slås sönder.',t:'Ta med två som kan heala, för den fångade tar runt 40 000 på 20 sekunder. Ingen AoE nära isen. Den som sitter fast får inte dö, och de flesta rapporter säger att Ice Block och trinkets förstör försöket.'},
 tips:[
  ['paladin','','**Divine Shield** tar dig ur isen. Cleanse tar bort Decrepify. Holy Wrath träffar alla skelett.'],
  ['mage','','**Ice Block** tar dig ur isen. Som Frost: använd Fire Blast eller Arcane-skada på tomben, frost gör ingenting.'],
  ['deathknight','','Isen är immun mot frost. Använd **Obliterate** i stället för Frost Strike och Howling Blast. Death and Decay håller skeletten samlade.'],
  ['warrior','T','Shockwave och Thunder Clap samlar skeletten. Shield Slam tar bort Bone Armor på heroic.'],
  ['warrior','M','Du kan Charge eller Intercept till isen. Whirlwind och Cleave tar skeletten på köpet.'],
  ['druid','T','Swipe plockar upp alla skelett. Stå still så att de dör på samma ställe.'],
  ['druid','H','Lägg dina HoTs på den som sitter i isen, så är händerna fria till tanken.'],
  ['druid','M','Swipe tar skeletten i farten, men byt till Shred på isen direkt.'],
  ['druid','R','Starfall och Hurricane tar skeletten. Starfire på isen.'],
  ['priest','H','Power Word: Shield på den i isen köper dig två heals till tanken. Du kan ta bort Decrepify.'],
  ['priest','R','Dina DoTs tickar på bossen medan du skjuter isen. Dispel Magic tar Bone Armor på heroic.'],
  ['shaman','H','Riptide på den i isen, Chain Heal på resten. Cleansing Totem sköter Decrepify.'],
  ['shaman','MR','**Purge** tar bort Bone Armor på heroic. Undvik Frost Shock på isen.'],
  ['hunter','','Volley på skeletten när de står samlade. Ett macro med /target Frost Tomb gör dig först på isen.'],
  ['rogue','','Fan of Knives tar skeletten på köpet. Sprint till isen om den är långt bort.'],
  ['warlock','','Seed of Corruption på skeletten vid tanken. Peten kan slå på isen medan du castar.']
 ],
 loot:{n:[
   ['Keleseth\'s Blade of Evocation','inv_weapon_shortblade_46',0,'Dolk. +233 spell power, 24 int, 31 spirit','HR',['priest','mage','warlock','druid','shaman']],
   ['Reinforced Velvet Helm','inv_helmet_107',0,'Tyg, huvud. 48 sta, 49 int, 43 spirit, 51 spell power','HR',['priest','mage','warlock']],
   ['Dragon Stabler\'s Gauntlets','inv_gauntlets_10',0,'Mail, händer. 32 agi, 48 sta, 32 int, 64 attack power','MR',['hunter','shaman']]],
  h:[
   ['Infantry Assault Blade','inv_sword_97',0,'Enhandssvärd. 24 str, 49 sta, 33 defense, 19 expertise','T',['warrior','paladin','deathknight']],
   ['Strategist\'s Belt','inv_belt_34',0,'Plate, midja. 52 str, 73 sta, 56 haste, röd sockel','M',['warrior','paladin','deathknight']],
   ['Battlemap Hide Helm','inv_helmet_104',0,'Läder, huvud. 45 sta, 54 int, 45 crit, 91 spell power, meta och gul sockel','HR',['druid']],
   ['Wand of the San\'layn','inv_wand_18',0,'Wand. 14 hit, 34 haste, 21 spell power','HR',['priest','mage','warlock']]]},
 copy:'Keleseth: alla dps byter till Frost Tomb direkt. Tanken står still och samlar skeletten. Skeletten reser sig efter 20 sek, slösa inte skada på dem. Frost-skada biter inte på isen.'},

/* ------------------------------------------------------------------ 4 tunnel */
{id:'tunneln',n:'Tunneln och Njorn Stair',short:'Tunneln',sub:'Mot andra bossen',map:0,pin:[130,505],also:[1,245,340],
 sum:'Många små fiender i trånga gångar, och hundar i trappan som inte bryr sig om vem som är tank.',
 route:['Tunneln är full av ghouls och geists med en Overseer mitt i. Samla dem och använd AoE.','Uppför trappan: Ironhelms, Runecasters och Strategists, med Savage Worgs i släptåg.','En patrull går i den stora trappan. Vänta in den och ta gruppen längst upp efteråt.','Plocka upp Vrykul Weapons till questen här om ni inte redan har fem.'],
 role:{
  T:['Ghouls och geists dör av AoE. Lägg din egentliga kraft på **Overseern**, han chargar iväg.','Worgs och geists låser sig på en spelare. Du kan inte alltid ta tillbaka dem, så hjälp till att döda dem i stället.','Lägger en Runecaster en sköld på en fiende: Shield Slam tar bort den om du är Warrior.'],
  H:['**Fixate.** Geists och worgs kan välja dig. Spring till tanken och låt dps ta dem.','Strategisten sätter en bomb på någon. På heroic gör den **runt 8 000** eldskada, så håll alla över 9 000 hp.','Overseern stunnar i 2 sekunder efter charge. Kommer han på dig kan du inte heala just då.'],
  M:['Overseer är ditt mål i tunneln, smådjuren dör av AoE ändå.','I trappan: **Runecaster först**, sedan Strategist.','Rogue och Druid: worgs ser stealth mycket bättre än andra. Räkna med att bli upptäckt.'],
  R:['AoE i tunneln när tanken har samlat ihop dem. Inte innan.','I trappan: **Runecaster först**, eller crowd control på honom.','Rensa undan geists och worgs från healern. Det är oftast du som ser dem.']
 },
 mobs:[
  {n:'Dragonflayer Runecaster',ic:'spell_holy_sealofprotection',prio:'Döda eller crowd control först',w:'Njord\'s Rune of Protection skyddar en fiende mot {50 000|100 000} skada i 8 sekunder. Rune of Flame bränner alla nära honom varannan sekund.',d:{T:'Sätt din threat här först.',H:'Rune of Flame bränner melee. Skölden är magic och går att ta bort.',M:'Första mål. Får någon annan skölden: byt mål i 8 sekunder.',R:'Första mål. Polymorph, Hex, Freezing Trap eller Repentance fungerar. Skölden är magic: Purge, Spellsteal eller Dispel Magic.'}},
  {n:'Dragonflayer Strategist',ic:'spell_shadow_mindbomb',w:'Ticking Time Bomb smäller med eld {och gör lite skada|för 7 400 till 8 600}. Hurl Dagger på avstånd och Blind i upp till 3 sekunder.',d:{T:'Han blindar gärna den som ligger tvåa på threat, inte dig.',H:'Håll den med bomben hög. Blind räknas som poison.',M:'Har du bomben: ta två steg från de andra.',R:'Har du bomben: ta två steg från de andra.'}},
  {n:'Dragonflayer Overseer',ic:'ability_warrior_charge',w:'Chargar en spelare och stunnar i 2 sekunder. Battle Shout ger alla fiender runt honom 500 mer attack power.',d:{T:'Följ efter när han chargar. Ha taunt redo.',H:'Kan charga dig. Stå inte ensam.',M:'Ditt huvudmål i tunneln.',R:'Ditt huvudmål när smådjuren är döda.'}},
  {n:'Savage Worg och Frenzied Geist',ic:'ability_hunter_pet_wolf',w:'Lite hp, men de låser sig på en spelare i stället för tanken.',d:{T:'Ta dem med AoE när de springer förbi.',H:'Spring till tanken om de väljer dig.',M:'Hjälp den som blir jagad.',R:'Stunna, rota eller döda dem innan de når healern.'}},
  {n:'Tunneling Ghoul',ic:'ability_ghoulfrenzy',w:'Svag, men sänker Strength och gör dig långsammare.',d:{T:'Samla och AoE:a.',M:'AoE.',R:'AoE.'}}
 ]},

/* ------------------------------------------------------------------ 5 skarvald & dalronn */
{id:'skarvald-dalronn',n:'Skarvald och Dalronn',short:'Skarvald & Dalronn',sub:'Boss 2, tunneln',boss:2,map:1,pin:[433,392],img:'uk-skarvald.webp',img2:'uk-dalronn.webp',
 sum:'Två bossar samtidigt. Den som dör först kommer tillbaka som spöke, så få ner båda nästan lika långt.',
 route:['Bossarna står sida vid sida och kommer tillsammans. Rensa rummet först.'],
 order:['Dalronn ner till ungefär 15 %','Skarvald ner till ungefär 15 %','Döda **Dalronn**','Döda **Skarvald**'],
 orderWhy:'Skarvald ska aldrig dö först. Hans spöke fortsätter charga och slå på vem det vill, och det går inte att tanka. Dalronns spöke skjuter bara Shadow Bolts, och det går att heala sig igenom.',
 role:{
  T:['Ta **båda** direkt och håll dem ihop. Skarvald är den som slår hårt.','Efter varje charge springer Skarvald tillbaka till den som har mest threat. Se till att det är du.','Dalronn skjuter på vem han vill. Det är inte ett threatproblem, så jaga honom inte.'],
  H:['Stå **inom 5 yards från Skarvald** med resten av gruppen. Då har han ingen att charga.','Shadow Bolts går på slumpade spelare hela tiden. Håll alla en bit över {4 000|6 000} hp.','När den första dör börjar det svåraste partiet. Spara mana och en cooldown till spöket.'],
  M:['**Interrupta Dalronn.** På heroic är Summon Skeletons viktigast, sedan Shadow Bolt.','Följ ordningen nedan. Dör Skarvald först kan hans spöke döda healern.','Står ni bakom båda bossarna kan du cleava ner dem jämnt.'],
  R:['Stå **tätt ihop** med gruppen, inte på maxavstånd. Skarvald chargar den som står för långt bort.','Följ ordningen nedan och sluta med DoTs på Skarvald i tid, så att han inte dör först.','På heroic: ta skeletten så fort de kommer. De går på healern.']
 },
 arena:{shape:'cave',f:[
  {n:'Utgångsläge',c:'Hela gruppen står tätt vid bossarna. Skarvald behöver minst 5 yards för att charga.',p:{B:[71,46],B2:[90,46],T:[80,60],H:[95,62],M:[64,32],M2:[82,31],R:[105,51]},fx:[['safe',82,48,30]],you:{T:'Båda bossarna framför dig.',H:'Innanför ringen, även om det känns fel.',M:'Bakom bossarna, nära Dalronn för interrupts.',R:'Innanför ringen. Inte på maxavstånd.'}},
  {n:'Charge',c:'Står någon utanför ringen chargar Skarvald dit, slår och stunnar i 2 sekunder.',p:{B:[122,30],B2:[90,46],T:[80,60],H:[95,62],M:[64,32],M2:[82,31],R:[133,24]},fx:[['safe',82,48,30],['bad',74,45,120,31]],you:{T:'Han kommer tillbaka till dig om du har mest threat.',H:'Heala målet direkt. Tyg tål bara två.',M:'Stå kvar. Han kommer tillbaka.',R:'Det här är du om du står för långt bort.'}},
  {n:'Skelett',h:true,c:'På heroic kallar Dalronn på två skelett med jämna mellanrum. Casten tar 2 sekunder.',p:{B:[71,46],B2:[90,46],T:[77,61],H:[97,63],M:[64,32],M2:[82,31],R:[106,51],S1:[89,59],S2:[87,67]},fx:[['ring',84,61,14]],you:{T:'Plocka upp dem med AoE.',H:'De går på dig. Stå kvar vid tanken.',M:'Interrupta casten så kommer de inte alls.',R:'Döda dem före bossarna.'}},
  {n:'Spöket',c:'Dalronn är död men skjuter vidare som spöke. Det går inte att skada, så alla går på Skarvald.',p:{B:[71,46],B2:[90,46],T:[74,61],H:[95,62],M:[56,40],M2:[72,30],R:[105,51]},ghost:'B2',fx:[['safe',82,48,30],['bad',92,47,103,50]],you:{T:'Håll Skarvald. Spöket kan du inte påverka.',H:'Slumpad skada på alla. Använd din cooldown nu.',M:'Allt på Skarvald.',R:'Allt på Skarvald.'}}
 ]},
 phases:[{n:'Skarvald the Constructor',img:'uk-skarvald.webp',ab:[
  {n:'Charge',ic:'ability_warrior_charge',tag:'Undvik',w:'Chargar en slumpad spelare som står 5 till 30 yards bort och stunnar i 2 sekunder.',cd:'ungefär var 5:e till 10:e sekund',d:{T:'Han springer tillbaka till dig. Slå honom direkt när han är framme.',H:'Stå inom 5 yards. Hamnar du utanför är du ett av hans mål.',M:'Du står redan rätt.',R:'Stå inom 5 yards från honom.'}},
  {n:'Enrage',ic:'spell_shadow_unholyfrenzy',tag:'Dispel: enrage',w:'30 % snabbare slag och 10 % mer skada i 10 sekunder.',cd:'ungefär var 20:e till 30:e sekund',d:{T:'Bra läge för en defensiv cooldown.',H:'Tio sekunder med tyngre skada på tanken.',M:'Är du Rogue kan Anesthetic Poison ta bort det.',R:'Är du Hunter tar Tranquilizing Shot bort det.'}},
  {n:'Stone Strike',ic:'ability_kick',tag:'Tål',w:'Vanlig vapenskada och ett slag som knuffar bort målet.',d:{T:'Stå med ryggen mot en vägg så att du inte flyger iväg.'}}
 ]},{n:'Dalronn the Controller',img:'uk-dalronn.webp',ab:[
  {n:'Summon Skeletons',ic:'spell_deathknight_armyofthedead',tag:'Interrupt',h:true,w:'Kallar fram två skelett. 2 sekunders cast.',cd:'ungefär var 10:e till 30:e sekund',d:{T:'Kommer de fram: samla dem direkt.',H:'De går på dig. Shackle eller Turn Evil om din klass har det.',M:'Viktigaste interrupten i striden.',R:'Interrupta om du kan, annars döda dem först.'}},
  {n:'Shadow Bolt',ic:'spell_shadow_shadowbolt',tag:'Interrupt',w:'Skjuter på slumpade spelare nästan utan paus.',num:'{2 700 till 3 300|4 050 till 4 950} shadow-skada',d:{H:'Den jämna gruppskadan. Den fortsätter även när han är spöke.',M:'Interrupta när Summon Skeletons inte är på väg.',R:'Interrupta om din klass kan.'}},
  {n:'Debilitate',ic:'spell_shadow_destructivesoul',tag:'Går inte att dispella',w:'Halverar målets slag-, cast- och springhastighet i 8 sekunder.',num:'750 shadow-skada varannan sekund',d:{H:'På dig: använd snabba heals och instants tills den går av. På andra: 3 000 skada totalt.',T:'På dig: threat går långsammare. Säg till dps.',R:'Använd instants tills den går av.'}}
 ]}],
 wipes:[
  ['HR','Någon står på maxavstånd. Två charges i rad dödar de flesta i tyg.'],
  ['MR','Skarvald råkar dö först. Hans spöke väljer healern och går inte att taunta.'],
  ['TH','Skeletten på heroic får springa fritt i tio sekunder.']
 ],
 note:'Källorna är inte överens om charge på heroic. Speldatan säger att han behöver 5 yards även där, men flera gamla guider säger att gränsen försvinner. Blir ni chargade fast ni står tätt: låt ranged stå långt bort i stället, så tappar han tid på att springa.',
 tips:[
  ['rogue','','**Kick** på Dalronn är din viktigaste knapp. Anesthetic Poison kan ta bort Skarvalds Enrage.'],
  ['warrior','T','Shield Bash på Dalronn. Shockwave när skeletten kommer på heroic.'],
  ['warrior','M','**Pummel** på Dalronn. Sweeping Strikes, Whirlwind och Cleave får ner båda jämnt.'],
  ['deathknight','','**Mind Freeze** och Strangulate på Dalronn. Som tank: Death and Decay under båda.'],
  ['shaman','','**Grounding Totem** äter upp en Shadow Bolt, även från spöket. Wind Shear interruptar.'],
  ['mage','','**Counterspell** på Summon Skeletons. Kom inte för långt bort, du tål inte två charges.'],
  ['hunter','','**Tranquilizing Shot** på Skarvalds Enrage. Du har ett minsta avstånd, så stå precis på gränsen och inte längre bort.'],
  ['priest','H','Shadow Protection före pull. Shackle Undead håller ett skelett borta på heroic.'],
  ['priest','R','**Silence** på Dalronn. Se upp med DoTs på Skarvald mot slutet.'],
  ['warlock','','Felhunterns **Spell Lock** interruptar Dalronn. Se upp med DoTs på Skarvald mot slutet.'],
  ['paladin','T','Shadow Resistance Aura. Holy Wrath och Consecration tar skeletten.'],
  ['paladin','H','Shadow Resistance Aura om ingen annan har det. Beacon på tanken, heala den som chargas.'],
  ['paladin','M','Shadow Resistance Aura. Divine Storm träffar båda.'],
  ['druid','T','Swipe håller båda. Feral Charge interruptar Dalronn om du är en bit bort.'],
  ['druid','H','Rejuvenation på alla är rätt här, skadan är slumpad.'],
  ['druid','M','Stå bakom Dalronn och följ ordningen. Rip på Skarvald sent kan döda honom för tidigt.'],
  ['druid','R','Moonfire på båda i början. Sluta med DoTs på Skarvald när han närmar sig 20 %.']
 ],
 loot:{n:[
   ['Arm Blade of Augelmir','inv_weapon_hand_09',0,'Fist weapon, main hand. 18 sta, 39 crit','M',['rogue','shaman']],
   ['Skarvald\'s Dragonskin Habergeon','inv_chest_leather_08',0,'Läder, bröst. 60 agi, 45 sta, 25 haste, 80 attack power','MT',['rogue','druid']],
   ['Chestplate of the Northern Lights','inv_chest_chain_15',0,'Plate, bröst. 52 sta, 55 int, 47 spell power, 15 mp5','H',['paladin']]],
  h:[
   ['Dagger of Betrayal','inv_weapon_shortblade_72',0,'Dolk. 24 agi, 28 sta, 32 hit, 66 attack power','MR',['rogue','hunter','shaman']],
   ['Bindings of the Tunneler','inv_bracer_02',0,'Läder, handleder. 31 agi, 67 sta, 25 expertise, 84 attack power','TM',['druid','rogue']],
   ['Dalronn\'s Jerkin','inv_chest_chain_04',0,'Mail, bröst. 67 sta, 56 int, 91 spell power, 31 mp5, blå sockel','HR',['shaman']],
   ['Helmet of the Constructor','inv_helmet_130',0,'Plate, huvud. 46 sta, 52 int, 62 crit, 70 spell power, meta och röd sockel','H',['paladin']]]},
 copy:'Skarvald och Dalronn: stå tätt, inom 5 yards från Skarvald. Dalronn till 15 %, Skarvald till 15 %, döda Dalronn, döda Skarvald. Skarvald får INTE dö först. Interrupta Dalronn.'},

/* ------------------------------------------------------------------ 6 nidvar */
{id:'nidvar',n:'Nidvar Stair och terrassen',short:'Nidvar Stair',sub:'Upp mot Ingvar',map:1,pin:[372,165],also:[2,270,78],
 sum:'Dungeonens starkaste vrykul, nu med healers. Sista biten går utomhus.',
 route:['Rummet efter bossen: grupper med Bonecrushers, Heartsplitters och Spiritualists. En grupp i taget.','I trappan upp går det att smyga förbi en grupp om alla håller sig tätt mot pelaren.','Utomhus: ta gruppen, sedan landar en **Proto-Drake Rider** och spärrar vägen.','Efter bron står Ingvar. Stanna före bron och fyll på hp och mana.'],
 role:{
  T:['Bonecrushers snurrar och **stunnar alla nära dem i 2 sekunder**. Använd en cooldown om du har två.','Heartsplitters sänker din rustning med {15|30} %. Då gör allt annat ondare.','Ryttaren på terrassen är svår att träffa med enskilda slag. Använd Cleave, Shockwave, Thunder Clap eller liknande.'],
  H:['Skadan på tanken är som högst på trash här. Kom in med full mana.','Heartsplitters kastar vapen på avstånd för **{runt 2 000|runt 6 000}**. Det kan träffa dig.','Drick före bron. Nästa chans kommer efter Ingvar.'],
  M:['**Spiritualist först.** Interrupta Healing Wave.','Bonecrushers snurr stunnar dig också. Gå ut om du har lite hp.','På terrassen: slå på **ryttaren**, inte på draken.'],
  R:['**Spiritualist först**, sedan Runecaster. Interrupta Healing Wave om du kan.','Heartsplitters kastar på avstånd, så avstånd skyddar inte dig här.','På terrassen: skjut **ryttaren**, inte draken.']
 },
 mobs:[
  {n:'Dragonflayer Spiritualist',ic:'spell_nature_healingwavegreater',prio:'Döda först',w:'Healing Wave på sina vänner, Lightning Bolt och Flame Shock på er.',d:{T:'Dra in henne till dig med line of sight om hon står kvar.',H:'Flame Shock tickar i 12 sekunder och är magic.',M:'Första mål. Interrupta Healing Wave.',R:'Första mål. Interrupta Healing Wave.'}},
  {n:'Dragonflayer Bonecrusher',ic:'ability_whirlwind',w:'Knockdown Spin skadar och stunnar alla nära i 2 sekunder. Head Crack sänker Stamina i {15|20} sekunder.',d:{T:'Räkna med att inte kunna blocka under stunnen.',H:'Stunnen är tillfället då tanken sjunker fort.',M:'Gå ut ur snurren om du inte är full.'}},
  {n:'Dragonflayer Heartsplitter',ic:'spell_shadow_vampiricaura',w:'Piercing Jab sänker rustningen med {15|30} % i 20 sekunder. Kastar vapen för {1 900 till 2 100|5 700 till 6 300}.',d:{T:'Dra honom till dig med line of sight så att han slutar kasta.',H:'Kan träffa vem som helst på avstånd.',R:'Håll dig full. Du är ofta målet.'}},
  {n:'Proto-Drake Rider',ic:'inv_weapon_halberd_03',w:'Samma attacker som en Heartsplitter, men från ryggen på en drake. Landar framför er på terrassen.',d:{T:'Cleave och AoE träffar honom bättre än enskilda slag.',M:'Markera ryttaren, inte draken.',R:'Markera ryttaren, inte draken.'}}
 ]},

/* ------------------------------------------------------------------ 7 ingvar */
{id:'ingvar',n:'Ingvar the Plunderer',short:'Ingvar',sub:'Boss 3, Tyr\'s Terrace',boss:3,map:2,pin:[515,143],img:'uk-ingvar.webp',
 sum:'Han dör två gånger. Gå ur Smash, sluta casta när han vrålar och spara allt till andra gången.',
 route:['Han står på den runda plattformen efter bron. Ät, drick och buffa **innan** ni går ut på den.','Bestäm vem som tar bort curse och vilken sida healern ställer sig på.'],
 role:{
  T:['Vänd honom **bort från gruppen** hela striden. Ha en pelare nära.','**Smash: gå igenom honom** till andra sidan. Casten är 3 sekunder och han vänder sig inte under tiden. {Den gör 13 000 till 17 000|Den gör 37 000 till 43 000 och dödar dig}.','Spara dina cooldowns till **starten av fas 2**. Då slår han hårdast och börjar med ett vrål.'],
  H:['**Sluta casta när han vrålar.** 2 sekunders cast. Blir du träffad mitt i en heal är du låst i 6 sekunder i fas 1 och 8 i fas 2.','I fas 2: **heala inte någon som har Woe Strike** om du inte måste. Varje direkt heal skadar dig.','Mellan faserna har du drygt 20 sekunder. Fyll på alla, använd Innervate eller liknande.'],
  M:['Stå **bakom honom**, alltid. Cleave och Smash går framåt.','Vid Smash springer tanken igenom honom mot dig. **Flytta dig inte framför** när han vänder.','Fas 2: hamnar yxan i melee, **ut direkt**. Den snurrar i 10 sekunder och träffar allt inom 5 yards.'],
  R:['Stå en bra bit bort, närmast bron. Smash når bara 10 yards.','**Sluta casta när han vrålar**, annars är du låst i 6 till 8 sekunder.','Fas 2: får du yxan på dig, **gå därifrån**, och inte mot healern. Spara dina cooldowns hit.']
 },
 arena:{shape:'terrace',f:[
  {n:'Fas 1',c:'Tanken längst in, Ingvar med ryggen mot gruppen. Healer och ranged närmast bron.',p:{B:[108,50],T:[123,50],H:[82,60],M:[98,38],M2:[98,62],R:[80,41]},fx:[['cleave',110,50,0]],you:{T:'Ansiktet mot dig, ryggen mot gruppen.',H:'Nära en pelare, inom räckhåll för tanken.',M:'Rakt bakom honom.',R:'Långt bak, men inte ute på bron så att healern tappar dig.'}},
  {n:'Smash',c:'3 sekunders cast. Allt i konen framför honom träffas, 10 yards ut. Han vänder sig inte medan han castar.',p:{B:[108,50],T:[94,50],H:[74,60],M:[88,37],M2:[88,63],R:[76,37]},fx:[['cone',110,50,0,26],['go',122,50,100,50]],you:{T:'Gå igenom honom nu. Vänd tillbaka honom efteråt.',H:'Du är säker. Ladda en heal till efteråt.',M:'Ge tanken plats. Gå inte runt till framsidan.',R:'Du är säker. Skjut vidare.'}},
  {n:'Vrålet',c:'Staggering Roar når 60 yards. Alla som castar när det landar blir låsta.',p:{B:[108,50],T:[123,50],H:[77,66],M:[98,38],M2:[98,62],R:[80,41]},fx:[['roar',108,50]],you:{T:'Healern är tyst en sekund. En liten cooldown hjälper.',H:'Släpp casten. Instants fungerar tills vrålet landar. En pelare emellan kan skydda.',M:'Slå vidare.',R:'Släpp casten i två sekunder.'}},
  {n:'Annhylde',c:'Ingvar dör och Annhylde väcker honom igen. Det tar drygt 20 sekunder och går inte att stoppa.',p:{B:[108,50],T:[123,53],H:[86,60],M:[98,38],M2:[100,64],R:[84,44],A:[108,22]},fx:[['beam',108,30,108,46]],down:'B',you:{T:'Ställ dig på din plats igen. Ha en cooldown redo.',H:'Fyll på alla. Bandage och Healthstones hjälper dig.',M:'Bandagera dig. Stå redo bakom.',R:'Mana, cooldowns, avstånd.'}},
  {n:'Fas 2 börjar',c:'Han reser sig med full hp och vrålar nästan direkt. Nu är nästan all skada shadow.',p:{B:[108,50],T:[123,50],H:[77,66],M:[98,38],M2:[98,62],R:[80,41]},fx:[['roar',108,50]],undead:true,you:{T:'Cooldown nu.',H:'Börja inte med en lång heal. Vänta ut vrålet.',M:'Allt du har, men håll dig bakom.',R:'Vänta ut vrålet, sedan allt du har.'}},
  {n:'Shadow Axe',c:'Yxan flyger till en slumpad spelare och snurrar där i 10 sekunder. Farlig inom 5 yards.',p:{B:[108,50],T:[123,50],H:[82,64],M:[98,38],M2:[98,62],R:[72,38],X:[86,34]},fx:[['axe',86,34,12],['go',85,36,74,38]],undead:true,you:{T:'Landar den på melee: flytta Ingvar därifrån.',H:'Heala målet, men gå inte dit.',M:'Landar den här: ut, och kom tillbaka när tanken flyttat honom.',R:'Flytta dig direkt, bort från healern.'}},
  {n:'Dark Smash',c:'Som Smash, men alla andra tar också skada och slås omkull i 2 sekunder.',p:{B:[108,50],T:[94,50],H:[78,65],M:[88,37],M2:[88,63],R:[76,36]},fx:[['cone',110,50,0,26],['go',122,50,100,50],['roar',108,50]],undead:true,you:{T:'Gå igenom honom, precis som förut.',H:'Du är omkull i 2 sekunder. Se till att tanken är full innan.',M:'Bakom honom, över {3 000|5 000} hp.',R:'En pelare emellan minskar skadan.'}}
 ]},
 phases:[{n:'Fas 1: levande',img:'uk-ingvar.webp',ab:[
  {n:'Smash',ic:'spell_paladin_hammerofwrath',tag:'Dödlig',bad:true,w:'3 sekunders cast. Träffar allt i en kon 10 yards framför honom.',num:'{13 000 till 17 000|37 000 till 43 000} fysisk skada',cd:'ungefär var 12:e till 16:e sekund',d:{T:'Gå igenom honom till andra sidan. En pelare emellan fungerar också.',M:'Håll dig bakom. Tanken kommer mot dig, så lämna plats.',H:'Når dig inte om du står längre bort än 10 yards.'}},
  {n:'Staggering Roar',ic:'ability_warrior_rallyingcry',tag:'Sluta casta',w:'2 sekunders cast. Träffar alla inom 60 yards och låser den som castar i 6 sekunder.',num:'{2 200 till 2 800|2 600 till 3 400} fysisk skada',cd:'ungefär var 20:e sekund',d:{T:'Räkna med en lucka i healingen.',H:'Avbryt din cast. Lägg en HoT eller sköld innan.',R:'Avbryt din cast.'}},
  {n:'Enrage',ic:'ability_warrior_rampage',tag:'Dispel: enrage',w:'Han blir {5|10} % snabbare för varje gång och växer. Därför ska fas 1 inte dra ut på tiden.',d:{T:'Ju längre fas 1 tar, desto hårdare slår han.',H:'Skadan på tanken ökar hela fasen.',M:'Är du Rogue kan Anesthetic Poison ta bort den.',R:'Är du Hunter tar Tranquilizing Shot bort den.'}},
  {n:'Cleave',ic:'ability_warrior_cleave',tag:'Stå bakom',w:'Träffar tanken och den som står närmast framför honom med 150 % av ett vanligt slag.',d:{T:'Vänd honom bort från alla.',M:'Stå bakom honom.'}}
 ]},{n:'Annhylde väcker honom',img:'uk-annhylde.webp',ab:[
  {n:'Pausen',ic:'spell_nature_wispsplode',tag:'Förbered',w:'Drygt 20 sekunder. Ni är fortfarande i strid, så mat och vatten fungerar inte. Hans gamla debuffs försvinner.',d:{T:'Ställ dig rätt och ha en cooldown redo.',H:'Fyll på alla. Innervate, Divine Plea, Shadowfiend eller Mana Tide nu.',M:'Bandage, Healthstone, tillbaka bakom honom.',R:'Healthstone, mana, och spara cooldowns tills han står upp.'}}
 ]},{n:'Fas 2: odöd',img:'uk-ingvar.webp',undead:true,ab:[
  {n:'Dark Smash',ic:'spell_shadow_twilight',tag:'Dödlig',bad:true,w:'Samma kon som Smash, fast shadow. Alla andra tar mindre skada och slås omkull i 2 sekunder.',num:'{8 800 till 11 200|26 000 till 34 000} i konen, {1 800 till 2 200|3 500 till 4 500} på alla',cd:'ungefär var 12:e till 16:e sekund',d:{T:'Gå igenom honom, precis som i fas 1.',H:'Se till att alla tål smällen innan den kommer. En pelare skyddar dig, men då når du kanske inte tanken.',M:'Bakom honom. Du åker omkull ändå.',R:'Ställ en pelare emellan om det går.'}},
  {n:'Dreadful Roar',ic:'spell_shadow_coneofsilence',tag:'Sluta casta',w:'Kommer nästan direkt när han reser sig. Låser casters i 8 sekunder, och varje vrål gör att ni tar mer shadow-skada.',num:'{3 100 till 3 900|5 300 till 6 800} shadow-skada',cd:'ungefär var 20:e sekund',d:{T:'Varje vrål gör nästa farligare. Fasen är ett lopp.',H:'Avbryt din cast. Åtta sekunders tystnad är oftast en wipe.',M:'Mer skada för varje vrål. Tryck på.',R:'Avbryt din cast. Sedan all skada du har.'}},
  {n:'Shadow Axe',ic:'spell_shadow_shadowmend',tag:'Flytta dig',w:'Kastar yxan på en slumpad spelare. Den snurrar i 10 sekunder och träffar alla inom 5 yards.',num:'{runt 2 000|upp till 4 500} shadow-skada i sekunden',cd:'ungefär var 30:e sekund',d:{T:'Landar den hos melee: dra Ingvar åt sidan.',H:'Gå ur den direkt om den är på dig. Den är farligare än en utebliven heal.',M:'Ut ur den. Ingen skada är värd det.',R:'Flytta dig genast, bort från de andra.'}},
  {n:'Woe Strike',ic:'spell_shadow_chilltouch',tag:'Dispel: curse',w:'Slår dubbelt så hårt som vanligt och lägger en curse i 10 sekunder. Den som healar målet tar skada av varje direkt heal.',num:'{900 till 1 100|upp till 2 250} shadow-skada per heal',cd:'ungefär var 10:e till 14:e sekund',d:{T:'Säg till när du har den. En egen cooldown hjälper healern.',H:'Ta bort den om du kan. Annars: få, stora heals i stället för många små.',R:'Är du Mage eller Balance Druid: ta bort den från tanken direkt.'}}
 ]}],
 wipes:[
  ['T','Tanken tror att det går att överleva Smash på heroic. Det gör det inte.'],
  ['H','Healern blir låst av första vrålet i fas 2, precis när skadan är som störst.'],
  ['MR','Alla använder sina cooldowns i fas 1 och har inget kvar när han reser sig.'],
  ['M','Melee står kvar i yxan två sekunder för länge.'],
  ['R','En pet utan skötare vänder Ingvar mot gruppen. Kalla tillbaka den före Smash.']
 ],
 tips:[
  ['mage','','**Remove Curse** på tanken så fort Woe Strike kommer. Det är din viktigaste knapp i fas 2. Spara cooldowns till fas 2.'],
  ['druid','H','**Remove Curse** på Woe Strike. Lägg HoTs före vrålet. Cursen reagerar på direkta heals.'],
  ['druid','R','**Remove Curse** på tanken. Du kan ge healern Innervate när Annhylde kommer.'],
  ['druid','T','Barkskin och Survival Instincts i början av fas 2. Du kan inte ta bort curse i bear form.'],
  ['druid','M','Rip och Rake tickar medan du flyttar dig. Ge healern Innervate när Annhylde kommer.'],
  ['shaman','H','**Cleanse Spirit** tar bort Woe Strike. Mana Tide när Annhylde kommer. Earth Shield före vrålet.'],
  ['shaman','MR','Spara Heroism till fas 2, efter första vrålet.'],
  ['priest','H','Shadow Protection före pull. Power Word: Shield är ingen direkt heal, så den är bra på någon med Woe Strike. Shadowfiend i fas 2.'],
  ['priest','R','Vampiric Embrace håller gruppen uppe i fas 2. Dispersion om yxan eller Dark Smash är nära att döda dig.'],
  ['paladin','T','Shadow Resistance Aura. Spara Divine Protection till fas 2. Du kan **inte** ta bort curse.'],
  ['paladin','H','Shadow Resistance Aura och Divine Plea när Annhylde kommer. Du kan **inte** ta bort curse, så få, stora Holy Lights.'],
  ['paladin','M','**Exorcism** crittar alltid på odöda, alltså i hela fas 2. Hand of Sacrifice på tanken hjälper.'],
  ['deathknight','T','**Anti-Magic Shell** i fas 2, nästan all skada är shadow. Icebound Fortitude när han reser sig.'],
  ['deathknight','M','**Anti-Magic Shell** mot Dark Smash och yxan. Använd inte Army of the Dead, de vänder honom mot gruppen.'],
  ['warrior','T','**Shield Wall** när han reser sig. Vid Smash går du igenom honom och vänder dig om direkt på andra sidan.'],
  ['warrior','M','Spara Recklessness eller Bladestorm till fas 2. Intercept tar dig tillbaka efter yxan.'],
  ['rogue','','**Cloak of Shadows** mot Dark Smash eller yxan i fas 2. Anesthetic Poison kan ta bort Enrage i fas 1.'],
  ['hunter','','**Tranquilizing Shot** på Enrage i fas 1. Kalla tillbaka peten före varje Smash.'],
  ['warlock','','**Shadow Ward** och en Healthstone till alla före pull. Kalla tillbaka peten före varje Smash.']
 ],
 loot:{n:[
   ['Ingvar\'s Monolithic Cleaver','inv_axe_81',0,'Tvåhandsyxa. 56 str, 70 hit','M',['warrior','paladin','deathknight']],
   ['Holistic Patchwork Breeches','inv_pants_leather_13',0,'Läder, ben. 45 sta, 35 int, 55 spirit, 47 spell power','HR',['druid']],
   ['Overlaid Chain Spaulders','inv_shoulder_77',0,'Mail, axlar. 39 sta, 41 int, 35 spell power, 11 mp5','HR',['shaman']]],
  h:[
   ['Staggering Legplates','inv_pants_plate_02',1,'Plate, ben. 83 str, 109 sta, 80 hit, röd och gul sockel','MT',['warrior','paladin','deathknight']],
   ['Sharp-Barbed Leather Belt','inv_belt_24',1,'Läder, midja. 45 agi, 75 sta, 43 expertise, 132 attack power, blå sockel','TM',['druid','rogue']],
   ['Drake-Mounted Crossbow','inv_weapon_crossbow_28',1,'Armborst. 29 agi, 26 crit, 56 attack power','RM',['hunter','rogue','warrior']],
   ['Annhylde\'s Ring','inv_jewelry_ring_79',1,'Ring. 50 sta, 33 int, 49 haste, 59 spell power','HR',['priest','mage','warlock','druid','shaman','paladin']],
   ['Unsmashable Heavy Band','inv_jewelry_ring_ahnqiraj_01',0,'Ring. 43 str, 64 sta, 30 defense, 81 block value','T',['warrior','paladin','deathknight']],
   ['Plunderer\'s Helmet','inv_helmet_121',0,'Mail, huvud. 60 agi, 42 sta, 27 int, 36 crit, 124 attack power, meta och röd sockel','MR',['hunter','shaman']],
   ['Enraged Feral Staff','inv_staff_71',0,'Stav. 78 agi, 117 sta, 700 armor, 1 604 feral attack power','TM',['druid']],
   ['Breeches of the Caller','inv_pants_cloth_19',0,'Tyg, ben. 58 sta, 74 int, 52 spirit, 73 spell power','HR',['priest','mage','warlock']]]},
 copy:'Ingvar: tanken går IGENOM honom vid Smash, melee bakom. Sluta casta när han vrålar. Han reser sig igen: spara cooldowns till fas 2. Ta bort curse (Woe Strike) från tanken. Yxan: flytta dig direkt.'},

/* ------------------------------------------------------------------ loot */
{id:'loot',n:'Loot och belöningar',short:'Loot',kind:'loot',
 sum:'Allt som bossarna kan släppa och som passar dig.',
 extra:{n:['Itemen på normal har item level 155 och kräver nivå 70.','Från trash: Skein Woven Mantle och Vrykul Shackles.'],
  h:['Itemen på heroic har item level 200. De fyra lila kommer alla från Ingvar.','Bossarna ger också emblem. Vilken sort beror på vilken phase servern är i.','Ingvar släpper en Frozen Orb och kan släppa Design: Fierce Monarch Topaz till Jewelcrafting.','Från trash: Runecaster\'s Mantle (tyg) och Tattered Castle Drape (tankcape, går att sälja).']}},

/* ------------------------------------------------------------------ quiz */
{id:'quiz',n:'Testa dig själv',short:'Quiz',kind:'quiz',
 sum:'Några lägen som avgör om ni klarar det. Frågorna är valda efter din roll.',
 q:[
  {r:'MR',q:'Keleseth fryser fast din healer. Fem skelett springer runt tanken. Vad gör du?',a:['Slår på istomben direkt','AoE:ar skeletten så att tanken får luft','Fortsätter på bossen, den som fryser klarar sig'],y:'Isen håller i 20 sekunder och under tiden healar ingen. Skeletten reser sig ändå.'},
  {r:'T',q:'Du har Keleseth och ser att din Mage fryser fast. Vad gör du?',a:['Står kvar och håller boss och skelett','Byter till isen, du är närmast','Drar bossen bort från isen'],y:'Dps tar isen. Flyttar du bossen reser sig skeletten på fel ställe nästa gång.'},
  {r:'H',q:'En dps sitter i Frost Tomb på heroic. Hur mycket skada hinner den göra om ingen slår sönder isen?',a:['Runt 40 000','Runt 8 000','Ingen, den håller bara fast'],y:'2 000 i sekunden i 20 sekunder. Heala den som sitter fast och ropa på dps.'},
  {r:'HR',q:'Var står du på Skarvald och Dalronn?',a:['Tätt ihop med gruppen, inom 5 yards från Skarvald','På maxavstånd','Bakom närmaste pelare'],y:'Skarvald chargar den som står för långt bort. Står alla nära har han ingen att charga.'},
  {r:'MR',q:'Skarvald har 12 % kvar och Dalronn 14 %. Vem dör först?',a:['Dalronn','Skarvald','Spelar ingen roll'],y:'Skarvalds spöke chargar och slår på vem det vill och går inte att tanka. Dalronns spöke är lättare att heala sig igenom.'},
  {r:'T',q:'Skarvald chargar iväg till din Priest. Vad gör du?',a:['Ser till att ligga högst på threat, han kommer tillbaka','Släpper Dalronn och springer efter','Använder Shield Wall'],y:'Efter en charge springer han tillbaka till den som har mest threat.'},
  {r:'T',q:'Ingvar börjar casta Smash. Du har 3 sekunder. Vad gör du?',a:['Går igenom honom till andra sidan','Backar rakt bakåt och hoppas att det räcker','Blockar och ber healern spamma'],y:'Han vänder sig inte under casten, så bakom honom är du säker direkt.'},
  {r:'M',q:'Tanken springer igenom Ingvar under Smash. Vad gör du?',a:['Lämnar plats och håller mig borta från framsidan','Springer åt andra hållet, till framsidan','Fortsätter på samma fläck i alla lägen'],y:'Konen går åt det håll han tittade när casten började. Du ska vara på samma sida som tanken.'},
  {r:'HR',q:'Du är halvvägs in i en lång cast och Ingvar börjar vråla. Vad gör du?',a:['Avbryter casten','Hinner klart, det är 2 sekunder kvar','Byter mål och börjar om'],y:'Landar vrålet medan du castar är du låst i 6 sekunder i fas 1 och 8 sekunder i fas 2.'},
  {r:'THMR',q:'Ingvar dör. Vad händer sedan?',a:['Han reser sig odöd med full hp efter drygt 20 sekunder','Striden är över och ni lootar','Annhylde landar och blir en fjärde boss'],y:'Annhylde väcker honom och försvinner. Fyll på hp och mana, men mat och vatten går inte att använda.'},
  {r:'H',q:'Tanken har Woe Strike och du är Paladin. Vad gör du?',a:['Healar med få, stora heals tills någon tar bort den','Cleansar den','Spammar små heals så fort det går'],y:'Woe Strike är en curse och Paladins kan inte ta bort curse. Varje direkt heal skadar dig, så gör dem få.'},
  {r:'MR',q:'När använder du dina stora cooldowns på Ingvar?',a:['I fas 2, efter första vrålet','Direkt vid pull','När han har 20 % kvar i fas 1'],y:'Varje vrål i fas 2 gör att ni tar mer shadow-skada. Ju kortare fas 2, desto färre som dör.'},
  {r:'THMR',q:'Shadow Axe landar på dig. Vad gör du?',a:['Går ur den direkt, bort från de andra','Står kvar, den försvinner strax','Springer till healern'],y:'Den snurrar i 10 sekunder och träffar alla inom 5 yards. Springer du till healern dör ni båda.'},
  {r:'MR',q:'En Runecaster lägger en gyllene sköld på ditt mål. Vad gör du?',a:['Byter mål, eller tar bort skölden om jag kan','Slår hårdare','Väntar 30 sekunder'],y:'Skölden tål 50 000 på normal och 100 000 på heroic, men bara i 8 sekunder. Den är magic och går att ta bort.'}
 ]}
],
sources:[
  ['Wowhead WotLK, speldata för spells och items','https://www.wowhead.com/wotlk/zone=206'],
  ['Icy Veins: Utgarde Keep','https://www.icy-veins.com/wotlk-classic/utgarde-keep-dungeon-guide'],
  ['Warcraft Wiki: Utgarde Keep','https://warcraft.wiki.gg/wiki/Utgarde_Keep_(instance)'],
  ['Ten Ton Hammer: bossar och trash','https://www.tentonhammer.com/guides/utgarde-keep-bosses']
],
sourceNote:'Texten är vår egen. Siffror och förmågor är jämförda mellan källorna. Tiderna mellan förmågor är ungefärliga och kommer från öppna serverprojekt, inte från Blizzard.'
});
