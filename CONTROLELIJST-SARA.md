# CONTROLELIJST-SARA — alle opmerkingen van Sara als algemene regels

Gemaakt op 1 december 2026, op verzoek van Sara; bijgewerkt dezelfde dag. Elke opmerking van Sara over 1 les is hier een **soort fout** geworden, die in **elke** les kan voorkomen.

**Hoe je deze lijst gebruikt**
- Alleen opmerkingen van Sara **vanaf 27 oktober 2026** (over de nieuwe en de gouden lessen) tellen mee.
- Spreken opmerkingen elkaar tegen, dan geldt altijd haar **nieuwste** besluit. Is niet zeker wat geldt, dan staat het onderaan bij **Vragen voor Sara**; niet gokken.
- Bij elke bouw en elke controle loop je **alle** regels na, in **alle** gouden lessen (later alle lessen). Zoek op wat Sara **bedoelt**, niet alleen op dezelfde woorden.
- **De S-nummers blijven altijd bij dezelfde regel.** Daarom staan ze per onderwerp niet op volgorde. Een nieuwe regel krijgt het volgende vrije nummer (nu S92). Een vervallen nummer wordt nooit opnieuw gebruikt.
- **per les** = je kunt het in een les zien of horen. **werkwijze** = gaat over hoe Claude en de helpers werken.
- Bron: datum van Sara's opmerking en/of het regelnummer in BOUWREGELS.md (BR) of FOUTEN-VOORBEELDEN.md (F).
- Zinnenbestanden van de gouden lessen: `src/components/les/lessen/*gouden*` en `*extra*`. Zoek alleen in zinnen die Bliepo zegt of die in beeld komen (commentaar in de code telt niet).

---

## A. Tekst en zinnen

**S1. Bij een rijtje zegt Bliepo "noem", bij 1 ding "zeg".** — per les
Gaat het om meer dingen op volgorde (dagen, huisnummers, getallen, maanden, kralen op een rij), dan is het "noem". Bij 1 ding mag "zeg" ("Wijs elke appel aan en zeg het getal"). Nooit "benoem".
- Andere vormen: "Zeg de dagen van de week hardop." · "Ik loop terug en zeg elk nummer." · "Zeg de getallen van 1 tot 10."
- Controle: zoek `zeg`, `zegt`, `benoem` in de zinnenbestanden; kijk per zin of het over een rijtje gaat.
- Bron: 29 nov en 1 dec (gesprek); BR 15.69 (aanvulling); F36.

**S2. Alleen gewone woorden die een kind van groep 3 en 4 kent. Goed Nederlands is niet genoeg: het mag ook niet raar of stijf klinken.** — per les
Toets: zou een juf of ouder dit zo tegen een kind van 6 of 7 zeggen? Schooltermen ("samen", "erbij", "over") blijven overal hetzelfde.
- Andere vormen: "linkerdeel", "rechterdeel", "2 delen en 1 totaal" (Splitsen extra) · "satellieten" (Rekenmix 4) · "rooster", "natellen", "linksboven", "groepen", "soort ding".
- Controle: lees elke zin hardop; vergelijk met WOORDEN-GROEP3.md; laat een aparte taalkeurder meelezen.
- Bron: 29 nov; 19 nov; 18 nov; 8 nov; BR 15.69, 14.28, 14.33, 15.36; F5, F17, F32.

**S3. Zeg dat iets "ontbreekt", niet dat het "mist".** — per les
Voor een plek waar iets niet is, gebruikt Bliepo "ontbreekt" (zoals een juf).
- Andere vormen: "In deze straat mist steeds een huisnummer." · "Welk getal mist er?" · "Er mist een kraal in de ketting."
- Controle: zoek `mist`, `missen`, `ontbr` in de zinnenbestanden.
- Bron: 17 nov en 29 nov ("missen moet ontbreken worden").

**S4. Elke zin klopt op zichzelf.** — per les
Geen zin die begint met een los "En" zonder zin ervoor, geen halve of omgedraaide zin.
- Andere vormen: "En welke kraal komt er nu?" · "Verander de stippen onder." · "Kom, samen tellen we ze." · "Sla er geen peer over."
- Controle: zoek zinnen die beginnen met `"En `; lees elke zin los, zonder de zin ervoor.
- Bron: 19 nov; 18 nov; F17; BR 15.36.

**S5. Lidwoord, enkelvoud en meervoud kloppen bij elk getal, ook bij 0, 1 en zonder naam.** — per les
Laat de code het lidwoord en het meervoud kiezen; laat een deel weg als het 0 is.
- Andere vormen: "1 stippen" · "de kleinste ijsje" · "Daarop liggen er nog 0." · "Goed zo,!" (naam ontbreekt).
- Controle: speel elke les met de kleinste getallen (0 en 1) en zonder naam; kijk naar elke zin.
- Bron: BR 14.2, 15.48; KEUZES Ronde 51 (19 nov).

**S6. Een getal na "met" alleen als het er echt op zit of staat.** — per les
"Het huis met 6" en "de tafel met 4 borden" kloppen. Anders zeg je wat het kind ziet.
- Andere vormen: "het fruit met 8" · "de boom met 5" (5 appels liggen ernaast) · "de kleur met 4".
- Controle: zoek ` met {` en ` met ${` in de zinnenbestanden; kijk of het getal echt op dat ding staat.
- Bron: 30 nov; BR 15.74; F34.

**S7. Hoeveelheden altijd met cijfers, overal hetzelfde.** — per les
"Er komt steeds 1 bij", "Tel 1 terug". Het lidwoord blijft "een" ("een munt").
- Andere vormen: "één appel" naast "1 appel" in dezelfde les · "Tel twee terug." · "drie keer".
- Controle: zoek `één|twee|drie|vier|vijf|zes|zeven|acht|negen|tien` in de zinnenbestanden; kijk per zin of het een hoeveelheid is.
- Bron: 3 en 4 nov; BR 3.20.

**S8. Geen tekens die groep 3 niet kent.** — per les
Geen streepjes op letters voor nadruk (é, ó, á) en geen "×". "hè" mag.
- Andere vormen: "Tel de peren én de pruimen." · "vóór", "ná" · "4 × appel" in een lijstje.
- Controle: zoek `[éóáú]` en `×` in zinnen en in beeld.
- Bron: 20 nov; F22; KEUZES Ronde 53 punt 1.

**S9. Het werkwoord past bij wat het kind echt doet.** — per les
Moet het kind kijken, dan "kijk". "Luister" alleen als het kind iets hoort. "Tik" alleen als tikken werkt.
- Andere vormen: "Luister naar de tijd." (kind moet kijken) · "Tel mee." (kind telt zelf) · "Nu maak je een lijstje." (het lijstje staat er al) · "Tik op het fruit." (kind kiest met knoppen).
- Controle: zoek `luister`, `hoor`, `tel mee`, `maak`; vergelijk met wat er op dat moment werkt.
- Bron: 8 nov; 18 nov; F6; BR 14.35, 15.36.

**S10. Elke keer dat de les op het kind wacht, staat er een duidelijke vraag of opdracht in beeld.** — per les
Het kind weet altijd **wat** het moet doen en **waar**: een vraag met "?" of "Tik op …", "Kies …", "Sleep …". Een kijkzin of "Probeer het nog eens." is geen opdracht.
- Andere vormen: "In deze les kijk je hoeveel er op een boterham zit." en dan wachten · "Welk getal is evenveel?" (kind snapt niet wat) · "Weet jij al hoe dat gaat?" · na een hint komt de vraag niet terug.
- Controle: `scripts/vraag-aanwezig-controle.mjs` (in de speelcontrole, melding F16); foto op elk wachtmoment, ook aan het begin en na een hint.
- Bron: 1 nov; 18 nov; F16; BR 15.36, 15.37.

**S11. Geen vage plekken: wijs zo precies aan dat er maar 1 antwoord kan zijn.** — per les
Zeg ook waar iets staat ("de 14 op de getallenlijn").
- Andere vormen: "Welk getal zie je aan de bovenkant van de klok?" (12 of 1) · "Tik jij de 14 aan?" (waar?) · "het huis ernaast" (welke kant?).
- Controle: lees elke vraag en hint; kun je 2 dingen aanwijzen die passen, dan is het fout.
- Bron: 29 nov; BR 15.67, 15.68; F30, F31.

**S12. Bij goed hoort het kind duidelijk dat het goed koos, en waarom.** — per les
"Ja, 17 is het goede antwoord." Niet alleen het getal herhalen. (Goed in 1 keer mag soms stil blijven, zie S48.)
- Andere vormen: "Ja, 17 is evenveel." · "Er liggen 17 kralen." · "Je zag dat het evenveel is."
- Controle: lees alle reacties bij goed; staat er "goed", "klopt" of iets met dezelfde betekenis in?
- Bron: 29 nov; BR 15.65; F27.

**S13. Bliepo zegt niets wat niet klopt met wat er gebeurde of gaat gebeuren.** — per les
Geen belofte die niet volgt, geen "weer" of "steeds beter" als dat niet zo is.
- Andere vormen: "Kom, we kijken samen." en daarna komt alleen een hint · "De laatste vraag, en weer een groen scherm!" terwijl de vraag ervoor mis was · "Het gaat steeds beter: al 3 goed!" bij de eerste 3 vragen.
- Controle: speel met wisselend goed en fout; kijk of elke zin klopt met wat er net gebeurde.
- Bron: KEUZES Ronde 51 (besluit Sara 19 nov); WEGGEHAALD 30 nov; BR 14.4.

**S14. Woorden passen bij wat in beeld staat. Verandert het beeld, dan verandert de zin mee.** — per les
1 woord per ding, overal hetzelfde.
- Andere vormen: "de bel" voor een rondje met parels · "de zon gaat onder" bij een volle zon · "de wagon in het rondje" terwijl er nu een rand om staat.
- Controle: na elke beeldwijziging zoek je de oude woorden in de zinnen; vergelijk zin en foto.
- Bron: 28 okt; 7 nov; WEGGEHAALD 30 nov; BR 3.12, 14.4.

**S15. Dezelfde vraag maar 1 keer vóór het kind kan antwoorden, ook niet met andere woorden.** — per les
- Andere vormen: "Welke kleur komt steeds na rood?" en meteen "Welke kraal komt na de rode kraal?" · na een hint eerst een losse slotvraag en dan de vraag weer · het voorbeeld uit de uitleg meteen nog eens als eerste opgave.
- Controle: speel de gewone route, de route na Nee en de route na een fout; let op 2 vragen achter elkaar zonder antwoord ertussen.
- Bron: 4 nov; BR 3.23 (met aanvulling).

**S16. Niets wordt 2 keer gezegd, en een getal staat niet 2 keer achter elkaar.** — per les
Tenzij het echt bij de les hoort. Een tik op de zin om hem opnieuw te horen mag.
- Andere vormen: "Hoi, hoi" · "1 … 1" bij samen tellen · "12. Samen telden we 12." · "We tellen ze 1 voor 1."
- Controle: `node scripts/stem-dubbel-controle.mjs` en de F8-controle in de speelcontrole; zoek in zinnen naar hetzelfde getal 2 keer kort na elkaar.
- Bron: 10 nov; 17 nov; 12 nov (regels voor controleur); BR 15.29; F8.

**S17. Geen standaardzinnen: Bliepo wisselt af, en zegt nooit 2 keer achter elkaar dezelfde zin.** — per les
Reacties, lof en aanmoediging: 3 tot 5 varianten per situatie. Instructies en samen doen: 2 tot 3 varianten. Alleen het kleine vaste rijtje uit BLIEPO-KARAKTER.md mag terugkomen.
- Andere vormen: bij elke fout "Ah, ik snap wat je dacht." · bij elke fout "Kom, ik tel met je mee." · overal "Niet helemaal, probeer het nog eens."
- Controle: speel 3 fouten achter elkaar in 1 les; laat een script tellen welke zin vaak terugkomt.
- Bron: 4 nov; 17 nov; BR 5.11, 3.11.

**S18. Nooit "fout", "slecht" of "nagekeken"; nooit streng of verwijtend.** — per les
- Andere vormen: "Nagekeken: …" · "12 is te weinig." (klonk streng) · "Dat is fout." · "Klaar! Wat heb jij het goed gedaan!" bij bijna alles mis (zie S22).
- Controle: zoek `fout`, `slecht`, `nagekeken` in de zinnenbestanden (niet in commentaar); lees de zinnen bij een fout.
- Bron: 18 en 19 nov; 26 nov; BR 15.45, 15.56, 5.3; F23.

**S19. In gouden lessen altijd eigen zinnen: nooit een zin van Synthesis kopiëren of vertalen.** — per les
Inspiratie voor het soort reactie mag. Ook niets letterlijk van Squla of Junior Einstein.
- Andere vormen: "7? Ik tel er meer." · "Wat gebeurt er als ik de tegels omdraai?" · een vertaalde tutorzin uit een draaiboek.
- Controle: vergelijk nieuwe zinnen met SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW; zoek in WIJZIGINGEN-ZINNEN-*.md naar "van Synthesis".
- Bron: 19 nov; BR 15.41, 11.5. (Vervangt het besluit van 17 nov dat vertalen mocht.)

**S20. De naam van het kind hooguit 2 keer per les, en nooit bij een fout.** — per les
Zonder naam klopt de zin ook.
- Andere vormen: naam bij elke lofzin · naam in een hint · "Ja {naam}, zo is het!" wordt "Ja zo is het!" zonder naam.
- Controle: speel een hele les en tel de naam; speel ook zonder naam.
- Bron: 9 nov (ronde 15); BR 15.13, 3.17.

**S21. Knoppen niet steeds uitleggen: alleen de eerste keer, en nooit in een hint.** — per les
- Andere vormen: "Tik daarna op het vinkje." bij elke vraag · "Tik op de pijl en ik doe het voor." · "Weet je het niet? Tik dan op het vraagteken."
- Controle: zoek `vinkje`, `pijl`, `vraagteken`, `knop` in de zinnen; staat het in een hint of na de eerste keer, dan is het fout.
- Bron: 30 okt; 8 nov; BR 3.15, 14.15.

**S22. De eindzin past bij hoe het ging, en Bliepo noemt de kleur nooit.** — per les
4 trappen op het percentage goed in 1 keer; alleen de standaardzinnen uit `src/components/les/eindzinnen.ts`. Weinig goed = de inzet prijzen of warm en eerlijk, geen lof voor de uitslag.
- Andere vormen: "Wat heb jij het goed gedaan!" bij 20% · "Knap hoor!" bij 40% · "Je kaart is groen!"
- Controle: speel met 100%, ±80%, ±50% en ±20% goed (`?snel=p72` op de voorbeeldpagina); lees de eindzin.
- Bron: 26 en 27 nov; BR 15.56, 15.57; F23.

---

## B. Kleuren

**S37. Een getal heeft dezelfde kleur als de dingen die het telt.** — per les
In de zin, in de som en op de tegel dezelfde kleur. Een getal dat nergens naar verwijst is wit; een sleepvak is neutraal. Kleur verklapt nooit het antwoord. Bij voorwerpen kleurt het hele voorwerp, eten houdt zijn echte kleur.
- Andere vormen: "7" blauw bij 7 rode stippen · "4" groen bij 4 blauwe kralen · 13 en 14 wit terwijl ze voorwerpen tellen · een gekleurde som die nergens naar wijst.
- Controle: zet foto en zin naast elkaar; zoek getallen zonder `{n:…}` in de zinnen.
- Bron: 30 okt; 1 nov; 2 nov; 12 nov; 29 nov; BR 2.1, 2.2, 14.22, 14.27, 15.62; F24.

**S48. Alleen Bliepo's scherm kleurt: rood 1,5 seconde bij nog niet goed, groen 1 seconde bij goed, ook na samen doen.** — per les
Goed in 1 keer mag soms (±1 op 3) alleen het groene scherm zonder zin zijn, nooit 2 keer achter elkaar en nooit bij het eerste goede antwoord. Goed na hulp krijgt altijd een zin.
- Andere vormen: geen groen scherm na samen tellen · stil na een tweede poging · stil bij de eerste vraag.
- Controle: `ALLEFOUT=1 node scripts/speelcontrole.mjs` (kijk bij GOED-REACTIE naar `goed-na-hulp`).
- Bron: 8 nov; 19 nov; BR 5.3, 15.39, 15.49; F20.

**S33. Elke les heeft dezelfde donkerblauwe achtergrond.** — per les
- Andere vormen: de klokles fel blauw · een eigen wereld-achtergrond (zee, sterrenhemel) · een witte of lichte achtergrond.
- Controle: zet foto's van alle lessen naast elkaar.
- Bron: 30 nov; BR 1.12.

**S38. Eigen vormgeving: niet precies hetzelfde als Synthesis of Junior Einstein.** — per les
Hun gedrag mag het voorbeeld zijn, hun uiterlijk niet.
- Andere vormen: tegel 1 rood zoals bij Synthesis (nu gewisseld) · een rondje in het midden van de blokken · een afspeelknop die op die van Synthesis lijkt.
- Controle: leg een foto van onze les naast het draaiboek of de schermfoto van Synthesis.
- Bron: 18 nov; 19 nov; 26 nov; 28 nov; BR 15.58.

---

## C. Plek op het scherm

**S34. Antwoordknoppen staan op een vaste plek: rechts onder Bliepo's zin, óf in het midden onder het plaatje waar dat past.** — per les
In het midden alleen waar het past (zoals bij Meten en bij munten), ruim naast elkaar; ze hoeven niet precies in het midden. In 1 les springen ze niet heen en weer. Knoppen zijn wit met zwarte tekst.
- Andere vormen: bij "Welk getal is dit?" links en bij de volgende vraag rechts · keuzes linksonder bij Vormen · zwarte knoppen met witte cijfers.
- Controle: foto van elke keuzevraag in de les; staan ze steeds op dezelfde soort plek?
- Bron: 18 nov; 29 en 30 nov; BR 15.72 (gaat voor 15.32), 2.3; F12.

**S35. Bliepo's tekst en de opdracht staan rechtsboven bij Bliepo, niet los bovenaan in het vlak, en nooit 2 keer tegelijk in beeld.** — per les
- Andere vormen: "Zoek nog een manier om 7 te splitsen." bij Bliepo én als kop boven het vlak · "Kleine wijzer op de 3" als kop boven de klok · de opdracht linksboven, half achter een cirkel.
- Controle: `scripts/dubbele-tekst-controle.mjs` (in de speelcontrole, F11); foto bij elke opdracht.
- Bron: 17 nov; 29 nov; BR 15.31, 15.63; F11, F28.

**S26. Niets ligt over iets anders.** — per les
Geen vinkje, kaartje, knop, Bliepo of wijzer over tekst, over elkaar of over iets waar het kind op moet tikken.
- Andere vormen: groene vinkje over de wagon ernaast · kaartjes over de tekst en de pijl (Meten) · vinkje over het naambordje · Bliepo over de tekst · grote wijzer over de 12 · balk over de sleutel.
- Controle: foto op de 4 laptopmaten; vergelijk de rechthoeken van knopen en vinkjes tijdens het naspelen.
- Bron: 6 nov; 10 nov; 20 nov; 24 nov; 29 nov; BR 15.70, 15.30, 1.15; F9, F33.

**S36. Het goede antwoord staat niet steeds op dezelfde plek.** — per les
- Andere vormen: altijd links · strikt om en om · bij koppelen steeds recht tegenover elkaar.
- Controle: noteer per keuzevraag de plek van het goede antwoord; zie je een patroon?
- Bron: 7 nov; BR 1.23.

**S40. Een som breekt nooit af, en losse cijfers lees je nooit als 1 groot getal.** — per les
- Andere vormen: "Hoeveel is 7 − / 4?" op 2 regels · een somknop die afbreekt · "3" en "2" die als "32" gelezen kunnen worden.
- Controle: foto op de smalste maat; kijk naar elke som.
- Bron: 7 nov; 19 nov; KEUZES Ronde 4 en Ronde 52.

**S41. Eén ding tegelijk in beeld, niet te vol.** — per les
- Andere vormen: eindscherm met kaart plus "Volgende les", "Terug", "Nog een keer", pijl en huisje · de vraag "hoeveel samen?" terwijl "3 + 5 = 8" al staat · 4 klokken die er hetzelfde uitzien, zodat je niet weet welke de vraag is.
- Controle: foto per stap; zie je in 1 oogopslag wat de vraag is?
- Bron: 7 nov; 26 nov ("te veel op het scherm"); BR 1.14, 15.55.

**S39. Wat het kind moet zien of lezen, blijft lang genoeg staan.** — per les
- Andere vormen: de maan flitst maar even in beeld · de vraag verdwijnt terwijl Bliepo de kaartjes voorleest · "1 appel." vervangt de opdracht tijdens hardop tellen.
- Controle: foto's elke 0,5 s rond het moment; staat het er minstens tot Bliepo klaar is?
- Bron: 7 nov; 19 nov; BR 15.47; F16 (oorzaak 3), F19.

**S31. Alles is groot genoeg en apart te zien, zonder inzoomen.** — per les
Gebruik de ruimte; elk ding apart telbaar; gelijke dingen even groot.
- Andere vormen: munten van 1 en 2 euro niet uit elkaar te houden · dagnamen op de wagons te klein · voorwerpen klein onderin een hoog vak · een vinkje op de ene kaart kleiner dan op de andere.
- Controle: foto op laptopmaat; kun je alles lezen en tellen zonder in te zoomen?
- Bron: 1 nov; 7 nov; 21 nov; BR 1.24, 14.23, 1.10.

---

## D. Uitleg en denkfouten

**S50. Bliepo probeert de denkfout van het kind te begrijpen en reageert daarop.** — per les
Elke vraag heeft een fouttabel. Is de denkfout niet duidelijk, dan een algemene hint: verzin geen reden.
- Andere vormen: een algemene zin terwijl de denkfout duidelijk is · een hint die bij een ander fout antwoord hoort · een verzonnen reden.
- Controle: kies bij elke vraag elk fout antwoord minstens 1 keer; vergelijk de reactie met de fouttabel.
- Bron: 4 nov; 8 nov (vijfde ronde); BR 15.9, 14.36, 14.37.

**S51. Doet een kind iets andersom, dan zegt Bliepo duidelijk dat het andersom is en wat waar hoort.** — per les
Elke denkfout die een kind echt kan maken, krijgt een eigen duidelijke zin.
- Andere vormen: 3 en 5 in de verkeerde vakken · 2 kaarten verwisseld bij op volgorde leggen · 10 kiezen als de wijzer op de 2 staat (spiegelbeeld) · de grote en kleine wijzer verwisseld.
- Controle: doe bij elke vraag met 2 delen of 2 plekken expres andersom.
- Bron: 9 nov; 29 nov; BR 15.64, 15.13; F26.

**S52. Een hint verklapt nooit het antwoord, wijst naar precies 1 keuze en klopt didactisch.** — per les
Niet elke vraag heeft een hint; verzin er geen.
- Andere vormen: een pijl die op het antwoord eindigt · "Op het goede plaatje ligt niets anders erbij." (past op 2 vakken) · een teller die het antwoord al laat zien · een hint die het antwoord zegt.
- Controle: lees elke hint naast de keuzes; past hij op meer dan 1 keuze of zegt hij het antwoord?
- Bron: 4 nov; 8 nov; 9 nov; BR 15.17, 14.31, 15.20; F1.

**S53. Twee pogingen: 1e keer mis = hint en nog 1 keer; 2e keer mis = uitleg en samen voordoen, daarna gaat de les door.** — per les
Nooit stoppen, nooit naar het menu, nooit eindeloos opnieuw, geen pauze, nergens een "Weet ik niet"-knop of vraagtekenknop.
- Andere vormen: een 3e poging · een pauzescherm na veel fouten · een "Weet ik niet"-knop die terugkomt na het terugzetten van een backup.
- Controle: speel elke vraag met 2 keer mis; zoek `weet ik niet` en `vraagteken` in de lessen.
- Bron: 4 nov; 7 nov; 9 nov; BR 15.11, 15.18, 1.27.

**S54. Samen doen na een fout kan niet verkeerd gaan.** — per les
Wat Bliepo al neerlegt, zit op slot. Doet het kind ±20 seconden niets, dan maakt Bliepo het af. Nooit "goed" na een verkeerde stand.
- Andere vormen: het kind sleept een pion in het vak dat Bliepo al vulde · "goed" terwijl de vakken niet kloppen · de les blijft hangen als het kind niets doet.
- Controle: doe tijdens samen doen expres iets fout en wacht daarna 20 seconden.
- Bron: 29 nov; BR 15.66; F29.

**S55. Elke vraag heeft 1 juist antwoord, óf alle juiste antwoorden worden goed gerekend.** — per les
De som en de afleiders kloppen.
- Andere vormen: boeken én blokjes zijn allebei goed, maar maar 1 telt · 2 goede splitsingen, maar maar 1 telt · een foute keuze die toch ook klopt.
- Controle: reken elke vraag zelf na; probeer elk juist antwoord.
- Bron: 8 nov; BR 14.30, 11.2, 11.9; F2, F5.

**S56. Foute antwoordkeuzes: die van Squla blijven altijd; een eigen foute keuze mag alleen als hij een duidelijke denkfout laat zien.** — per les
Leerdoel, getallen en het juiste antwoord blijven gelijk; een kind van groep 3 snapt het woord; elke eigen keuze staat in KEUZES-VOOR-SARA.md.
- Andere vormen: een keuze weghalen omdat hij "verzonnen" lijkt (schelpen en knopen) · een keuze buiten het bereik van de les · een woord als keuze dat groep 3 niet kent.
- Controle: vergelijk de keuzes met de oude Squla-les en KEUZES-VOOR-SARA.md (Ronde 50).
- Bron: 7 nov; 19 nov; BR 15.44, 11.5, 14.14.

**S57. Het hulphandje komt vanzelf na ±6 seconden stilte bij een opdracht, nooit als knop en niet bij keuzevragen.** — per les
Het is de mooie witte hand uit Magnific (`public/hulphand/hulphand-wijs.png`).
- Andere vormen: een hulpknop · de oude vinger · alleen 2 witte streepjes in plaats van een hand.
- Controle: wacht bij elke tik- en sleepopdracht 6 seconden; foto op normale grootte en ingezoomd.
- Bron: 8 nov; 9 nov; 17 nov; BR 15.19.

**S58. Een uitleg is heel precies: waar kijk je, wat ligt daar (met het getal), en hoe wordt dat samen het antwoord.** — per les
Bij elke stap licht precies dat deel op.
- Andere vormen: "Hier liggen er 13." zonder te zeggen hoe · bij de koekjes niet zeggen dat de bovenste rij 10 is · een uitleg zonder oplichten per stap.
- Controle: speel de uitleg na Nee en na 2 keer mis; staat er bij elke stap waar, wat en hoe?
- Bron: 29 nov; BR 15.67; F30.

**S59. Niets verschijnt zomaar: komt er iets nieuws in beeld, dan zegt Bliepo eerst waarom en wat het met het vorige te maken heeft.** — per les
- Andere vormen: midden in een klokvraag rolt een getallenlijn uit · een machine verschijnt zonder uitleg · een nieuw plaatje komt midden in een opgave.
- Controle: speel elke route (ook na 2 keer mis); let op elk nieuw ding in beeld.
- Bron: 29 nov; 12 nov (uitleg over de machine); BR 15.68; F31.

**S60. De uitleg na Nee volgt de 6 stappen, gaat over het voorbeeld van het begin en verklapt geen latere vraag.** — per les
- Andere vormen: de beginzin zegt "half 4" maar het voorbeeld toont half 3 · de uitleg is een blok zinnen met alleen een vraag aan het eind · de uitleg gebruikt een latere vraag als voorbeeld.
- Controle: kies Nee en speel de uitleg; vergelijk met het voorbeeld.
- Bron: 4 nov; BR 4.5, 14.13, 14.21, 14.29.

**S61. Het begin: geen aparte groet; groet en startvraag samen; een eigen beginzin die klopt met de vragen.** — per les
De startvraag komt alleen in een onderwerp waar Synthesis hem heeft. Ja = een proef van 2 (2 keer mis = toch de uitleg).
- Andere vormen: 3 seconden alleen "Hoi! Fijn dat je er bent." · een standaard beginzin ("Vandaag leer je munten herkennen. Kun je dit al?") · "van groot naar klein" terwijl de vragen "kleinst" vragen.
- Controle: open elke les via het overzicht; lees het begin en vergelijk met vraag 1.
- Bron: 2 nov; 7 nov; 10 nov; 19 nov; BR hoofdstuk 4, 4.3; F16 (oorzaak 5).

**S62. Bliepo begint meteen te praten. Alleen als de browser het geluid tegenhoudt, staat er 1 grote afspeelknop.** — per les
- Andere vormen: "Tik op het scherm. Dan begint Bliepo." · een knop terwijl je via het overzicht opende · de les flitst eerst even in beeld voor de knop.
- Controle: open via het lesoverzicht (geen knop) en via een geplakte link (alleen de knop).
- Bron: 18 en 19 nov; BR 15.38.

**S63. De inhoud blijft van Squla; extra opdrachtjes alleen als Synthesis ze in dat onderwerp ook heeft.** — per les
Niets weglaten, niets veranderen, geen eigen vragen. Duidelijke fouten mag je klein herstellen en noteren.
- Andere vormen: een eigen bonusvraag die Synthesis niet heeft · een vraag weglaten · getallen buiten het Squla-bereik.
- Controle: `npm run inhoudsvergelijk`; vergelijk met de oude Squla-les en KEUZES-VOOR-SARA.md.
- Bron: 9 nov; BR 15.22, 15.26, 1.26.

---

## E. Oplichten

**S43. Wat Bliepo noemt, krijgt alleen een felle rand, precies om dat deel.** — per les
Geen rondje om een heel voorwerp, geen vlek of gloed eroverheen, de rest wordt niet zachter. Gaat de volgende zin over iets anders, dan verhuist het licht mee. Dit geldt ook voor de klok.
- Andere vormen: een rondje om de hele doos terwijl Bliepo het over de ballen heeft · het andere fruit wordt dof bij samen tellen · een oranje vlak (capsule) om de wijzer.
- Controle: foto op elk moment dat Bliepo iets noemt; staat de rand om precies dat ding?
- Bron: 4 nov; 6 nov; 29 nov ("alleen de randen mogen heel sterk opgelicht worden"); BR 15.61; F25; 1 dec (ja: ook de klok krijgt de felle rand).

**S44. Licht alleen terwijl Bliepo erover praat, 1 ding tegelijk, en weg als het het antwoord verklapt.** — per les
- Andere vormen: het licht blijft om de wijzer als Bliepo al over de andere praat · 2 dingen tegelijk opgelicht · licht om het goede antwoord tijdens de vraag.
- Controle: foto's tijdens elke uitleg; tel hoeveel dingen tegelijk oplichten.
- Bron: 6 nov; BR 7.8 (a–c), 12.13.

**S45. Dingen die al gloeien (huizen, wagons): de gloed blijft, het genoemde ding wordt even groter en krijgt een dikke witte rand.** — per les
Het mag daarbij over niets anders vallen.
- Andere vormen: een rood rondje om een wagon · een gloeiend huis dat nog meer gloed krijgt zodat je het verschil niet ziet · een vergroot huis dat over het huis ernaast valt.
- Controle: foto bij elke zin over een huis of wagon (Dagen, Tijd, Huisnummers).
- Bron: 29 en 30 nov (keuze B); BR 15.73.

**S46. Na een tik van het kind komt er niets om de keuze: geen rood, geen gloed, geen rondje. Een gekozen groep krijgt alleen een vinkje.** — per les
Het vinkje heeft geen witte rand en geen lichte achtergrond; nog een tik haalt het weg.
- Andere vormen: een rood rondje dat even flitst bij een foute keuze · een gele gloed om een gekozen kaartje (Meten) · een vinkje met witte rand en lichte achtergrond.
- Controle: tik bij elke keuzevraag expres fout en goed; foto direct na de tik.
- Bron: 7 nov; 8 nov; 19 nov ("bij Meten alleen een vinkje"); 20 nov; BR 7.6, 7.8a, 5.3.

**S47. Wat het kind aantikt, licht op en wordt daarna echt gebruikt.** — per les
- Andere vormen: de 14 op de getallenlijn licht niet op na de tik · het kind tikt een getal aan en daarna gebeurt er niets mee · een tikbaar ding dat niets doet.
- Controle: tik op alles wat tikbaar is; kijk of het oplicht en of Bliepo er iets mee doet.
- Bron: 29 nov; BR 15.67, 15.68; F30, F31.

**S49. De woorden lichten woord voor woord op, precies met de stem mee.** — per les
- Andere vormen: de hele zin wordt in 1 keer wit · een witte zin wordt weer grijs · de woorden lopen achter op de stem.
- Controle: `node scripts/test-woord-oplichten.mjs` en `scripts/test-wit-blijft-wit.mjs`.
- Bron: 11 nov; BR 3.7; F7, F10. (De precieze timing met Ruth komt pas aan het eind.)

---

## F. Beloningen en einde

**S70. Sleutels en sterren: een sleutel alleen bij goed in 1 keer, nooit afgepakt, 1 per vraag; altijd een ster voor het afmaken.** — per les
- Andere vormen: een sleutel na een hint · een sleutel minder na een fout · een tweede sleutel voor dezelfde vraag bij opnieuw spelen.
- Controle: speel met goed, mis en opnieuw; tel de sleutels.
- Bron: 21 en 26 nov; BR 15.52.

**S69. Het eindscherm: 1 ding tegelijk; eerst de eindzin, dan "Tik op de kaart."; afscheid pas na de tik.** — per les
Geen extra knoppen; het rondje is alleen een ring; geen pijl op de kaart.
- Andere vormen: "Tot snel!" en daarna toch nog een opdracht · knoppen "Volgende les" en "Terug" · een wit vlak of vinkje in het rondje.
- Controle: speel tot het einde; foto van elke stap van het eindscherm.
- Bron: 19 nov; 26 en 27 nov; BR 15.50, 15.55, 15.57.

**S67. Opnieuw doen mag altijd; het oude resultaat blijft of wordt beter; na de beste kleur zonder uitleg.** — per les
- Andere vormen: de kleur wordt slechter bij een herhaling · de uitleg komt terug na een perfecte les · een tweede ster voor dezelfde les zonder herhaling.
- Controle: speel een les af, speel hem opnieuw (ook na 95% of meer), kijk naar rondje, kleur en sterren.
- Bron: 28 nov; BR 15.59, 15.60.

---

## G. Beeld

**S23. Geen mensen, geen ogen of gezichtjes; dieren weinig en met simpele stippen als ogen.** — per les
Bliepo is de enige figuur. Haal je een mens weg, loop dan ook de zinnen na.
- Andere vormen: poppetjes bij de pizza · fruit met een snoetje · "Wie is het zwaarst?", "Mama heeft …", "Sam en Noor".
- Controle: foto van elke vraag; zoek `wie`, `mama`, `papa`, `hij`, `zij` in de zinnen.
- Bron: 31 okt; BR 1.1–1.3, 14.1.

**S24. Geen kader, wit vak, witte rand of halo om plaatjes. Vakken mogen alleen om keuzes waar het kind op tikt.** — per les
Een zachte gloed die bij het plaatje zelf hoort (stijl B) mag. Uitzondering: de dikke witte rand bij oplichten van huizen en wagons (S45).
- Andere vormen: groot wit kader om een pizzabord · lichte omtrek om alle voorwerpen en de tafel · een vinkje met witte rand en lichte achtergrond · officieel geld met kader.
- Controle: foto op de donkere achtergrond, ingezoomd; kijk naar randen om voorwerpen.
- Bron: 31 okt; 18 nov; 20 nov; BR 1.4, 1.18, 15.33; F13. (Gaat voor het besluit van 12 nov "lichte rand bij Rekentaal".)

**S25. Niets zweeft: elk voorwerp zit echt IN of OP zijn ondergrond, en niets steekt door een lijn.** — per les
- Andere vormen: voorwerpen boven de schaal van de weegschaal · kaartjes boven de kassa in plaats van op de toonbank · een bus zonder grond eronder · ballen door de dakrand · potloden rechtop op hun punt.
- Controle: `scripts/zweef-controle.mjs` en een foto per vraag; kijk of elk ding zijn ondergrond raakt.
- Bron: 1 nov; 7 nov; 18 nov; 19 nov; 20 nov; BR 15.34, 14.23; F4, F14, F18.

**S27. Elk plaatje doet iets in de opdracht. Losse versiering mag weg, maar antwoordkeuzes en alles waar Bliepo over praat nooit.** — per les
Iets is alleen losse versiering als het kind er niet op kan tikken, het niet in de vraag of de zinnen voorkomt en het niet bij goed of fout gebruikt wordt.
- Andere vormen: een losse bus naast de klok · een schatkaart die even in beeld komt · een bed in de klokles · een spaarpot bij de geldvraag.
- Controle: foto per vraag: kun je zeggen waarom elk ding er staat? Wat weg is, staat in WEGGEHAALD.md.
- Bron: 1 nov; 2 nov; 7 nov; BR 1.22, 1.25, 14.25.

**S28. De scène past bij de les en bij het gewone leven: geen disco, feest, dansen of muziek.** — per les
- Andere vormen: discobal en luidsprekers · een draaitafel · "dansende sommen".
- Ballonnen, feesthoedjes en slingers mogen blijven (Sara, 1 dec).
- Controle: `grep -rniE "disco|luidspreker|draaitafel|discobal" src/components/les/*/*gouden*` moet leeg zijn (behalve "luidsprekertje" van de knop).
- Bron: 18 nov; BR 15.35; F15.

**S29. Een plaatje lijkt echt op wat Bliepo noemt, en hetzelfde ding ziet er overal hetzelfde uit.** — per les
- Andere vormen: een schelp die niet op een schelp lijkt · een olifant met rare rondjes · een plaatje dat op iets anders lijkt. (De pruim blijft zoals hij is: Sara, 1 dec.)
- Controle: foto naast het woord in de zin; vergelijk hetzelfde ding in verschillende lessen.
- Bron: 30 okt; 31 okt; BR 1.8, 1.9, 14.7; KEUZES Ronde 53 punt 4.

**S30. Plaatjes zijn mooi, scherp en glanzend (stijl B), gemaakt met Magnific, en zien er niet AI-achtig of zelfgetekend uit.** — per les
- Andere vormen: uitgerekte plaatjes (de vlam van een kaars rekt mee) · een vage foto · een zelf getekende weegschaal of een onscherp kleed · clipart.
- Controle: foto ingezoomd; vraag bij elk plaatje: komt het uit Magnific, glanst het, is het scherp?
- Bron: 1 nov; 7 nov; 18 nov; 29 nov ("alles moet scherp zijn"); BR 1.5, 1.19.

**S32. Vervang je een plaatje, dan is het oude echt weg en kijk je alles erop en erin opnieuw na.** — per les
- Andere vormen: de ballen staan nog achter de nieuwe eieren · boeken zweven boven een nieuwe plank · de kleur in de zin past niet meer bij het nieuwe plaatje.
- Controle: foto vóór en na de vervanging; zoek het oude plaatje en de oude kleur in de les.
- Bron: 29 nov; BR 14.17, 14.10.

---

**S84. Eerst zoeken in de beeldbibliotheek; wat al gemaakt is, nooit opnieuw maken.** — werkwijze
Elk plaatje staat in BEELDBIBLIOTHEEK.md met pad, duidelijke naam, wat erop staat en welke les het gebruikt. Zoek daar altijd eerst vóór je iets nieuws maakt. Elk nieuw plaatje komt er meteen bij. Niets verplaatsen, hernoemen of verwijderen.
- Andere vormen: een tweede appel maken terwijl `appel.png` al bestaat · een nieuw plaatje dat niet in de bibliotheek komt · een plaatje hernoemen zodat de code het niet meer vindt.
- Controle: staat elk plaatje dat een les gebruikt in BEELDBIBLIOTHEEK.md? Bestaat er al een plaatje met dezelfde inhoud?
- Bron: 1 dec (Sara).

**S85. Nieuwe plaatjes zoveel mogelijk via Magnific in onze stijl; de plaatjes die nu in de gouden lessen staan blijven.** — per les
Alles wat nu in de gouden lessen staat is goed: niets vervangen, ook de klok niet. Nieuwe plaatjes (ook bij het ombouwen) maak je in Magnific: voorwerpen (stippen, blokjes, ballen, fruit) en ook dingen die bewegen, bijvoorbeeld een getallenlijn als plaatje waarop de code de getallen zet en laat oplichten. Alleen getallen, tekst en het oplichten blijven in code. Dit gaat voor oudere regels "rekenmateriaal in code" (BR 1.6, 1.7), voor nieuwe plaatjes.
- Andere vormen: een bestaand plaatje in een gouden les opnieuw maken · stippen of blokjes voor een nieuwe les zelf in code tekenen · een getal in het plaatje laten bakken in plaats van in code.
- Controle: bij elk nieuw plaatje: komt het uit Magnific, staat het in BEELDBIBLIOTHEEK.md, en staan getallen en tekst in code?
- Bron: 18 nov; 1 dec (Sara).

## H. Geluid

**S42. Geluid: alleen de vaste zachte geluiden, eerst het geluid en dan de zin, nooit een zoemer.** — per les
Geen geluid van Synthesis of een ander platform. Het eindscherm gebruikt feest-1.
- Andere vormen: een fout-geluidje of buzzer · een geluid door Bliepo's stem heen · een geluid gekopieerd van een ander platform.
- Controle: luister één les met goed, fout en eind; kijk welke bestanden uit `public/geluiden/` spelen.
- Bron: 8 nov; 19 nov; 26 nov; BR 15.40, 6.8.

---

## I. Verdergaan en knoppen

**S64. De pijl werkt zoals bij Synthesis.** — per les
In beeld terwijl Bliepo gewone tekst zegt, rechts onder de tekst. Een tik stopt de stem meteen. Na ±0,7 seconde gaat de les vanzelf door. Geen pijl bij een vraag, opdracht, hulphandje of eindkaart, en nooit boven een leeg tekstvak.
- Andere vormen: de pijl knippert weg en komt terug · de pijl staat al onder de oude vraag · de les wacht op een tik terwijl dat niet hoeft · een pijl boven een leeg vak.
- Controle: `METER=1 … node scripts/speelcontrole.mjs` en `node scripts/bliepo-gedrag-meting.mjs`.
- Bron: 10 nov; 20 nov; BR 15.27, 15.51; F21.

**S65. Een tekst komt maar 1 keer in beeld en springt niet.** — per les
- Andere vormen: een zin verdwijnt en komt hetzelfde terug met een pijl · het tekstblok schuift van boven naar beneden · een zin wordt gedimd en daarna weer wit.
- Controle: de F7-meter (elke 50–100 ms) en foto's; kijk of niets meer dan 2 px verspringt.
- Bron: 10 nov; BR 15.28, 15.30; F7, F9.

**S66. Verdergaan waar je was: het kind komt terug bij de stap waar het was, ook midden in de uitleg.** — per les
Alleen "welkom terug", geen stap overslaan, de balk springt niet vooruit, geen 2e sleutel. Een uitlegvraag telt nergens mee.
- Andere vormen: de laatste uitlegstap wordt overgeslagen · de balk springt van 15% naar 21% · een uitlegvraag geeft al de beste kleur.
- Controle: `scripts/hervat-controle.mjs` (als Testkind, op een wegwerpkopie); ga weg op verschillende plekken.
- Bron: 28 nov; 30 nov; BR 15.53, 15.75; F35.

**S68. De voortgangsbalk gaat nooit terug, loopt door tijdens de uitleg, is vol aan het eind en raakt niets.** — per les
- Andere vormen: de balk is niet vol aan het eind · de balk gaat terug na een fout · de balk raakt de sleutel of de pijl.
- Controle: foto aan het begin, halverwege en aan het eind van elke les.
- Bron: 24 nov; 28 nov; BR 15.54.

---

## J. Werkwijze

**S71. Elke opmerking van Sara is een soort fout.** — werkwijze
Maak er meteen een algemene regel van in deze lijst (met 2 of 3 andere vormen), loop alle gouden lessen erop na op bedoeling, en zeg in hoeveel lessen je dezelfde fout vond.
- Andere vormen: "noem" alleen bij Dagen doorgevoerd en niet bij Huisnummers · een woord vervangen in 1 les en niet zoeken naar dezelfde soort zin · alleen zoeken op precies hetzelfde woord.
- Controle: bij elke wijziging na een opmerking: staat de regel hier, en is er een verslag per les?
- Bron: 8 nov; 1 dec; BR 14.34 (vaste afspraak bovenaan).

**S72. Claude controleert alles zelf; Sara controleert niets. Zeg nooit "alles is gedaan" zonder bewijs.** — werkwijze
Elke les helemaal spelen, ook met foute antwoorden, met foto's; een aparte keurder die niet meebouwde.
- Andere vormen: "het is opgelost" zonder foto · alleen de code lezen zonder het scherm te zien · een fout die Sara zelf moet vinden.
- Controle: is er per les een foto of meetuitslag bij elke gemelde reparatie?
- Bron: 1 nov; 7 nov; 29 nov ("je maakt teveel fouten"); 30 nov; 1 dec; BR 12.2, 12.3.

**S73. Bundel de wijzigingen per les; de keurder kijkt alleen naar wat veranderd is, plus 1 volledige controle per les aan het eind.** — werkwijze
Niet na elke kleine wijziging alles opnieuw testen.
- Andere vormen: na elke reparatie alle 21 lessen opnieuw · een keurder die alles opnieuw keurt terwijl er 1 ding veranderde · testen voordat alle punten af zijn.
- Controle: kijk in het verslag of er per les 1 volledige controle aan het eind was.
- Bron: 6 nov; 7 nov; 19 nov; 27 nov.

**S74. Nooit gokken: altijd het echte antwoord geven. Wat niet gezien is, staat onder NIET GEZIEN.** — werkwijze
- Andere vormen: een antwoord bij Squla of Synthesis raden · een tijd schatten en opschrijven alsof hij gemeten is · een draaiboek afmaken met aannames.
- Controle: staat bij elk verslag wat wel en niet gezien is?
- Bron: 5 nov; 8 nov; BR 12.12, 15.24.

**S75. Kleine keuzes beslist Claude zelf en meldt ze daarna; grote stappen alleen met toestemming.** — werkwijze
Zelf: opmaak, volgorde, een kleurtje, hoe een uitleg het best werkt. Vragen: iets weghalen, content in de database, betaald tegoed, online zetten, oude lessen, en het ombouwen van de andere lessen.
- Andere vormen: wachten op Sara voor een kleine keuze · zelf beginnen met ombouwen · een vraag tussendoor die in KEUZES-VOOR-SARA.md hoort.
- Controle: staan gemaakte keuzes in KEUZES-VOOR-SARA.md?
- Bron: 7 nov; 17 nov; 1 dec; BR 12.10.

**S76. Een nieuw ontwerp eerst als 1 voorbeeld met foto's laten zien en op akkoord wachten.** — werkwijze
Geldt alleen waar Sara om akkoord vraagt (nieuw uiterlijk, nieuw scherm).
- Andere vormen: de voortgangsbalk meteen in alle lessen · het eindscherm meteen overal · een nieuwe indeling overal voor Sara het zag.
- Controle: is er een voorbeeld met foto's en een akkoord van Sara?
- Bron: 1 nov; 2 nov; 24 nov; 26 nov; 27 nov.

**S77. Niets weghalen zonder akkoord; wat weg is, staat in WEGGEHAALD.md met de reden.** — werkwijze
Vergelijk elke les vóór en na een aanpassing.
- Andere vormen: foute keuzes (schelpen, knopen) weggehaald als "versiering" · een veld dat stil verdwijnt · een oude zin vervangen zonder notitie.
- Controle: `npm run inhoudsvergelijk`; staat elke verwijdering in WEGGEHAALD.md?
- Bron: 7 nov; BR 1.25, 1.26; CLAUDE.md harde regel 1 en 3.

**S78. Doe alleen wat gevraagd is, in de lessen die genoemd zijn.** — werkwijze
Eerst alleen in de gouden lessen; oude lessen van vóór 27 oktober en concepten nooit.
- Andere vormen: "alleen de tekst boven Bliepo" werd een heel lesscherm · een zinnenronde in alle lessen in plaats van alleen de gouden · "alleen Rekentaal" werd alle lessen.
- Controle: noem in elk verslag welke lessen zijn veranderd.
- Bron: 30 okt; 17 nov; 18 nov; BR 12.10, 12.6.

**S79. Maximaal 2 helpers tegelijk (op Opus) en maximaal 1 Chrome-test tegelijk; een test zonder voortgang wordt na 30 minuten gestopt.** — werkwijze
Ruim oude Chrome-vensters, shells en testmappen op.
- Andere vormen: 3 keurders met elk een Chrome · een test die uren op 0% staat · 26 oude shells die nog draaien.
- Controle: kijk voor je iets start hoeveel helpers en Chrome-processen er lopen (`scripts/een-chrome.sh`).
- Bron: 7 nov; 18 nov; 20 nov; 27 nov.

**S80. Pas aan het eind van het hele project: de vloeiendheidsmeting, de stem van Ruth en online zetten.** — werkwijze
Tot die tijd geen meting, geen nieuwe Ruth-opnames, geen betaald tegoed en niets online.
- Andere vormen: een snelheidstest tussendoor · Ruth-opnames van zinnen die nog veranderen · "even online zetten zodat Sara het ziet".
- Controle: geen vloeiend-taak in de lijst; geen tegoed gebruikt; alles alleen op de laptop of de back-upbranch.
- Bron: 17, 18 en 19 nov; BR bovenaan.

**S81. Testen alleen met het profiel Testkind; back-ups alleen op de branch backup-squla.** — werkwijze
- Andere vormen: tikken in het profiel van een echt kind · een back-up op main · iets online zetten als back-up.
- Controle: kijk naar het profiel in de link (`naam=Testkind`) en de branch bij elke commit.
- Bron: 30 okt; 7 nov; BR 12.1, 12.7.

**S82. Houd Sara op de hoogte in korte zinnen, en houd de laptop wakker bij lang werk.** — werkwijze
Zeg wat je doet, meld als iets vastloopt, en stuur een melding naar haar telefoon als iets klaar is.
- Andere vormen: uren niets laten horen · de laptop valt uit omdat caffeinate niet draait · een lange technische uitleg.
- Controle: `pgrep -fl caffeinate` en `pmset -g assertions` bij lang werk.
- Bron: 6 nov; 7 nov; 9 nov; 30 nov.

**S83. Elk besluit komt meteen in de regels; het nieuwste besluit gaat voor, en het oude wordt als vervallen gemarkeerd.** — werkwijze
In BOUWREGELS.md, LESRECEPT.md en (voor zinnen) BLIEPO-KARAKTER.md, en in deze lijst.
- Andere vormen: een besluit dat alleen in het gesprek staat · een oude regel die nog als geldig staat · twee regels die elkaar tegenspreken.
- Controle: zoek het besluit op in BOUWREGELS.md; staat bij de oude regel "vervallen" of "vervangen"?
- Bron: 8 nov; 19 nov; BR 13.5.


**S86. Hoeveelheid tekst en lettertype zoals Synthesis.** — per les
Zinnen die bij elkaar horen staan samen op 1 scherm en lichten per woord op terwijl Bliepo praat. Niet meer dan 3 korte zinnen tegelijk (meestal 2); een opdracht = 1 stuk. Nieuwe tekst = het oude scherm gaat leeg. Lettertype: Work Sans (gratis, SIL OFL).
- Andere vormen: een groet + uitleg + vraag van 4 zinnen · een stuk dat eerst alleen verschijnt en daarna het vervolg apart · 5 zinnen in een opdracht.
- Controle: tel de zinnen per scherm in de schermenlijst van de speelcontrole; kijk of het vervolg op hetzelfde scherm komt.
- Bron: Sara 2 dec 2026 (na het spelen van Synthesis); `output/nakijken/ronde4/SYNTHESIS-TEKST-EN-LETTERTYPE.md`.

**S87. De antwoordkeuzes verschillen van elkaar en blijven binnen wat het kind kan tellen.** — per les
Bij een meerkeuzevraag zijn de foute keuzes niet steeds de getallen vlak naast het goede antwoord (5, 6, 7 of 1, 2, 3). Er is afwisseling: soms dichtbij, soms iets verder weg, soms een andere soort fout (bijvoorbeeld de getallen van de som zelf). Maar alles blijft binnen het getalbereik van de les en wat het kind kan tellen: bij een les tot 10 staat er nooit 80. Het goede antwoord blijft precies hetzelfde.
- Andere vormen: bij elke vraag van een les dezelfde rij van 3 opeenvolgende getallen · een keuze die buiten het getalbereik van de les valt (80 bij tot 10) · een foute keuze die zo dichtbij ligt dat het kind hem niet van het goede antwoord kan onderscheiden (tijd: 3 uur, 3 uur 5, 4 uur) · bij woorden of plaatjes: drie keuzes die er bijna hetzelfde uitzien.
- Controle: loop per les alle meerkeuzevragen na (zinnenbestand en lesbestand). Kijk of de foute keuzes verschillen van vraag tot vraag, of ze in het bereik van de les blijven, en of elke foute keuze nog een eigen hint in de fouttabel heeft.
- Bron: Sara 2 dec 2026 ("veel antwoorden zijn 5 6 7 of 1 2 3, dat is bij elke opdracht zo; ook niet 80 bij een les tot 10").

**S88. Bij verbinden: laat zien wat goed en wat fout is, en leg elke foute verbinding apart uit.** — per les met een verbind-opdracht (Plussommen, Minsommen, Geld)
Heeft het kind meerdere verbindingen gemaakt, dan wordt na het nakijken duidelijk welke goed zijn (groene lijn, blijft staan) en welke fout zijn (duidelijk anders getekend, bijvoorbeeld oranje). Bliepo legt elke foute verbinding apart en specifiek uit (welke som, wat het antwoord echt is of hoe je het uitrekent), niet alleen de eerste. Staan er veel fouten, dan eerst de korte benoeming van alle foute sommen, daarna de uitleg stap voor stap.
- Andere vormen: alleen de eerste foute som wordt genoemd terwijl er meer fout zijn · alle lijnen blijven even wit na het nakijken · bij 3 van 4 goed weet het kind niet welke ene fout was · in andere opdrachten waar meerdere antwoorden tegelijk worden gegeven (slepen van meerdere kaarten, meerdere tegels) wordt maar 1 fout uitgelegd.
- Controle: speel met 1 goede en rest foute verbindingen, en met alles fout; kijk of elke verbinding de juiste kleur heeft en of elke foute som aan bod komt.
- Bron: Sara 2 dec 2026 (schermfoto Plussommen, verbinden).

**S92. Goed Nederlands: woorden die kloppen met de grammatica.** — per les
- Sara (2 dec 2026, Plus bakkerij beginscherm): "Vandaag tellen we lekkers uit de bakkerij" is geen correct Nederlands. "Lekkers" is niet telbaar; zeg "wat lekkers" of "lekkernijen". Sara vroeg ook of dat wat Claude had gedaan grammaticaal klopte: nee, dat klopte niet.
- Regel: elke zin die Bliepo zegt of die op het scherm staat moet grammaticaal kloppen en natuurlijk klinken. Gebruik alleen woorden die kinderen en leerkrachten echt zo zeggen.
- Andere gezichten van dezelfde fout: een niet-telbaar woord als meervoud ("lekkers", "fruiten", "geld-en"); een verkeerd lidwoord (de/het); een bijwoord waar een zelfstandig naamwoord hoort ("lekker" voor "lekkers"); een werkwoord dat niet bij het zelfstandig naamwoord past ("tellen we eten" voor "tellen we het eten"); een zin die vertaald klinkt.
- Controle: een aparte taalcontroleur leest alle zinnen van alle lessen (ook hints, reacties, uitleg, eindzinnen) en meldt twijfelgevallen met een betere zin.

**S91. Algemene lofzinnen: alleen de 86 zinnen van Sara, en niets robotachtigs.** — per les
- Sara (2 dec 2026): alle algemene lofzinnen staan letterlijk in `LOFZINNEN.md`. Bliepo praat als een echte, ervaren basisschoolleerkracht: warm, rustig, niet overdreven, niet kinderachtig. Hij is een robot om te zien, maar zegt nooit iets over zijn geheugen, groene scherm, robotbrein of robotgeluiden.
- Regel: alleen zinnen uit LOFZINNEN.md als algemene lof; niets erbij verzinnen, niets veranderen. Per les geen lofzin 2 keer, naam hooguit 2 keer, hooguit 1 algemene lofzin per antwoordmoment, 3-op-rij hooguit 2 keer (na 3, 5 of 7, zonder het aantal te noemen), moeilijke vraag hooguit 1 keer, "snel" terughoudend en nooit een beloning. Eindscherm per percentage (100 / 70–<100 / 40–<70; onder 40 geen lof). Inhoudelijke feedback ("Ja, 3 en 4 is samen 7") blijft.
- Andere gezichten van dezelfde fout: "Dat zet ik in mijn geheugen", "Mijn scherm wordt groen", "Even kijken… ja, goed!", "Bliep!", "Ik heb het nagekeken" (robot-uitspraken); een lofzin die niet past bij wat het kind deed; lof bij onder 40%.
- Controle: zoek op betekenis in alle zinnenbestanden (ook reacties, hints, afscheid, eindzinnen) naar geheugen, scherm/groen, robot, brein, piep/bliep, batterij.

**S90. Bliepo's reactie past bij wat het kind deed.** — per les
- Sara (2 dec 2026, Getallenlijn): een kind tikt "Nee" op "Kun jij dit al?" en Bliepo zegt "Fijn, ik help je op weg." Dat is niet gepast: "Fijn" is blij en past bij "Ja", niet bij "Nee".
- Regel: elke reactie klinkt passend bij het antwoord. Na "Nee" of "weet ik niet": rustig en geruststellend ("Geeft niks, we doen het samen."), nooit blij of lovend (Fijn, Mooi, Prima, Super, Wat goed). Na een fout antwoord geen lof; na een goed antwoord geen "Bijna". Na "Ja": blij mag.
- Andere gezichten van dezelfde fout: "Wat goed!" na een fout; "Fijn dat je het weet" na Nee; "Goed zo" terwijl het kind niets goeds deed; een lofwoord in een variant die ook na een fout of Nee kan komen.
- Controle: lees elke zin die na Nee/fout/hint komt, ook elke variant.
- **Na "Nee" bij de vraag aan het begin: altijd een van de 34 zinnen van Sara (3 dec: 2 dec 2026)** in `src/components/les/lessen/nee-zinnen.ts` (`kiesNee`). Elke keer een andere; niet dezelfde in dezelfde les en zo mogelijk niet in de laatste 10 die het kind kreeg. Zinnen met "voordoen / uitleggen / laten zien" (`voor: true`) alleen als Bliepo daarna écht eerst zelf voordoet (`doetVoor: true`). Gebruikt in Getallenlijn, Klok en Splitsen; elke nieuwe les met een ja/nee-vraag gebruikt dit ook.

**S89. Wat Bliepo noemt, licht op. En alleen dat.** — per les
Zegt Bliepo "hier", "daar", "dit taartje", "deze rij" of een getal, dan licht precies dat groepje of voorwerp op, op het moment dat het woord klinkt (en niet het andere groepje). Het licht blijft niet hangen als Bliepo daarna iets anders zegt (bijvoorbeeld "Kom, we tellen samen" zonder dat er iets oplicht). Dit geldt ook in de leesstand (`&lezen=1`, 1 klik per stuk), bij de hint na een fout, bij de uitleg na de 2e fout en bij samen tellen.
- Andere vormen: "hier" en "daar" lichten allebei tegelijk op · het licht van de vorige zin blijft staan · er licht niets op terwijl Bliepo een voorwerp noemt · het licht komt te vroeg of te laat (voor of na het woord) · bij "dit/deze" licht het verkeerde voorwerp op.
- Controle: speel elke les met goede en foute antwoorden (ook de 2e fout, en `&lezen=1` met klikken) en kijk bij elk stuk waarin Bliepo "hier", "daar", "dit" of een voorwerp noemt of dat precies dat ding oplicht en dat het licht weg is bij het volgende stuk. Streng, ook bij het ombouwen van de andere 117 lessen.
- Bron: Sara 2 dec 2026 (schermfoto Plus bakkerij, "taartje hier"/"taartje daar", een na laatste opdracht; ook bij het ombouwen streng controleren).

---

## Vragen voor Sara

Geen open vragen meer. Sara beantwoordde ze op 1 december 2026: de klok krijgt de felle rand (S43); de plaatjes blijven, nieuwe via Magnific (S85); ballonnen, feesthoedjes en slingers mogen blijven (S28); de pruim blijft (S29). Op de vraag over "duidelijke vierkanten" (18 nov) kwam geen antwoord: daar verandert niets, alles blijft zoals het is.

---

## Vervallen nummers

Geen. Alle 85 regels steunen op opmerkingen of besluiten van Sara vanaf 27 oktober 2026. Alleen het deel over het teken "÷" in S8 is eruit gehaald (dat kwam uit oktober, vóór 27 oktober).

---

## Tellingen en bronnen

- **92 regels** (S1 t/m S92): 74 per les, 14 werkwijze. Allemaal met een bron vanaf 27 oktober 2026.
- **Opgelost met het nieuwste besluit:** het aantal vragen per les (de inhoud blijft die van Squla, er komt niets bij: S63; het verzoek van 26 nov om 10 tot 15 vragen heeft Sara zelf ingetrokken), de plek van de keuzes (S34, 30 nov), de witte rand (S24, 18 nov), de zinnen van Synthesis (S19, 19 nov), de naam van het kind (S20, 9 nov), helpers (S79, 27 nov). Telefoon en tablet blijven een latere fase; alleen "te kleine dingen groter" (S31) geldt nu.
- **Niet als regel opgenomen** (te weinig context, geen regel uit te halen): "die je begon bij 40 en telde 7 verder" (4 nov) en "Plussommen 'Tik ze weer aan.'" (19 nov; is als losse reparatie al gedaan).
- **Gelezen:** BOUWREGELS.md, FOUTEN-VOORBEELDEN.md (F1 t/m F36), KEUZES-VOOR-SARA.md (besluiten van Sara, Ronde 46 t/m 53), WEGGEHAALD.md, de geheugenbestanden, en Sara's eigen berichten uit 3 gesprekken: `8097bf69` (5 nov, helemaal), `b6c90e02` (5 nov, helemaal) en `898e19d0` (27 okt t/m 1 dec: 1 nov t/m 1 dec helemaal, 27 t/m 31 okt de korte berichten).
- Niet meegenomen: het bodycam-onderzoek, en sleutels of andere privégegevens uit de berichten.
