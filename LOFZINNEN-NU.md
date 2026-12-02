# Lofzinnen van Bliepo nu (21 gouden lessen)

Gemaakt op 2 december 2026. Alleen opgezocht in de code; er is niets veranderd.

## Wat staat hier?

Alle zinnen die Bliepo nu zegt als het kind iets **goed** doet, in de 21 gouden lessen. Dus:

- lof na een goed antwoord in 1 keer ("Goed zo!");
- de zin die daarna komt en zegt wat er goed was ("Ja, 3 en 4 zijn samen 7.");
- lof na een goed antwoord na een fout ("Ja, nu is het goed.");
- lof na samen doen, als het kind de laatste stap zelf deed ("Goed zo! De trein is weer heel.");
- lof bij de proef (Ja-route), in de uitleg (Nee-route), bij speciale momenten (eerste, laatste, 3 op rij);
- lof op het eindscherm als het over hoe het ging gaat.

Niet: hints, uitleg na een fout, foutzinnen, groeten, Nee-zinnen, "Tik op de kaart." en afscheid.

**Zo werkt het nu:** bij goed in 1 keer zegt Bliepo meestal 2 zinnen: eerst een **algemene lofzin** (tabel A), dan
een **zin die bij de vraag past** (tabel B). Bij ongeveer 1 op de 3 goede antwoorden zegt hij niets (alleen het groene
scherm; `stilte-bij-goed.ts`). Na een fout en dan goed zegt hij 1 korte zin uit BEVESTIG (tabel A).

**Plaatshouders:** `{n}` = een aantal, `{a}` en `{b}` = de 2 getallen van de som, `{som}` = de uitkomst, `{dag}` = een
dag, `{naam}` = de naam van het kind, enzovoort. Zinnen die alleen verschillen in getal, dag of voorwerp staan 1 keer,
met plaatshouders. `(robot)` = een robotzin die hooguit af en toe komt.

**Kolommen:** "Plekken" = in hoeveel lijsten in de code de zin staat. "Lessen" = in welke lessen hij te horen is.
"Waar" = bestand en regelnummer (de bestanden staan in `src/components/les/lessen/`, behalve `eindzinnen.ts` in
`src/components/les/`).

## Samenvatting

- **663 verschillende lofzinnen** in totaal, uit **146 lijsten**.
  - **95 algemene** lofzinnen (tabel A). Daarvan staan er **79 in alle 21 lessen** (de gedeelde rijtjes: 40 LOF,
    4 eerste, 4 laatste, 4 drie op rij, 8 met naam, 10 na een fout, 9 op het eindscherm). De rest hoort bij 1 les
    (klok: moeilijk en snel; proef in klok, getallenlijn en splitsen).
  - **568 lofzinnen die bij de vraag passen** (tabel B).
- Elke les heeft dus 79 gedeelde zinnen, plus eigen zinnen (zie de controle per les onderaan).
- **Beginwoorden** (geteld in de lijsten): "Ja," 168 keer, "Precies" 86, "Dat klopt" 55, "Zie je" 50, "En {n}!" 26,
  "Goed zo!" 21, "Inderdaad" 12, "Kijk" 10, "Samen" 7, "Mooi" 6, "Klopt" 5. Bijna elk reactie-rijtje van 7 zinnen
  heeft dezelfde vorm: 2 keer "Ja, …", 2 zonder beginwoord, "Zie je, …" (robot), "Precies, …", "Dat klopt, …".

### De 15 die het vaakst voorkomen (in de meeste lijsten)

Let op: de 79 gedeelde zinnen staan in alle 21 lessen, maar elk in 1 lijst. Hieronder telt het aantal lijsten.

1. "En {n}! Nu hebben we ze samen allemaal geteld." — 4 plek(ken), rekenmix1, rekenmix4, tellen, tellen-extra
2. "En {n}! Zoveel {dingen} zijn het." — 4 plek(ken), rekenmix1, rekenmix4, tellen, tellen-extra
3. "En de laatste is {n}. Zoveel {dingen} zijn het." — 4 plek(ken), rekenmix1, rekenmix4, tellen, tellen-extra
4. "Het zijn er {n}." — 4 plek(ken), rekenmix1, rekenmix4, tellen, tellen-extra
5. "Inderdaad, je telde tot {n}." — 4 plek(ken), rekenmix1, rekenmix4, tellen, tellen-extra
6. "En {n}! Dat had jij ook gekozen." — 3 plek(ken), rekenmix1, rekenmix4, tellen
7. "En {n}! Zie je? Jouw getal klopt." — 3 plek(ken), rekenmix1, rekenmix4, tellen
8. "En de laatste is {n}. Jij had het goed geteld." — 3 plek(ken), rekenmix1, rekenmix4, tellen
9. "Het zijn er echt {n}. Dat koos jij ook." — 3 plek(ken), rekenmix1, rekenmix4, tellen
10. "Ja, er zijn er {n}." — 3 plek(ken), rekenmix1, rekenmix4, tellen
11. "Ja, je hebt ze allemaal geteld: {n}." — 3 plek(ken), rekenmix1, rekenmix4, tellen
12. "Je hebt er {n} geteld." — 3 plek(ken), rekenmix1, rekenmix4, tellen
13. "Zie je wel? Het zijn er {n}. Jij had het goed geteld." — 3 plek(ken), rekenmix1, rekenmix4, tellen
14. "Zie je? Het zijn er {n}. Dat had jij ook gekozen." — 3 plek(ken), rekenmix1, rekenmix4, tellen
15. "{a} + {b} = {som}." — 3 plek(ken), plussommen, plussommen-extra

## A. Algemene lofzinnen (passen bij elke vraag)

| # | Zin | Plekken | Lessen | Moment | Waar |
|---|---|---|---|---|---|
| 1 | {naam}, dat is helemaal goed! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 2 | {naam}, dat zet ik in mijn geheugen! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 3 | {naam}, mijn scherm wordt groen van jou! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 4 | 3 keer goed! Dat zet ik in mijn geheugen. _(robot)_ | 1 | alle 21 lessen | 3 keer op rij goed (1 keer per les) | squla-klok-gouden-zinnen.ts:80 (MOMENT.drieOpRij) |
| 5 | 3 keer op rij goed. Wauw! | 1 | alle 21 lessen | 3 keer op rij goed (1 keer per les) | squla-klok-gouden-zinnen.ts:80 (MOMENT.drieOpRij) |
| 6 | Al 3 goed achter elkaar! | 1 | alle 21 lessen | 3 keer op rij goed (1 keer per les) | squla-klok-gouden-zinnen.ts:80 (MOMENT.drieOpRij) |
| 7 | Dat ging goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 8 | Dat ging goed! De meeste vragen had je meteen goed. | 1 | alle 21 lessen | eindscherm, 70 tot 100% goed | eindzinnen.ts:14 (EINDZINNEN.gewoon) |
| 9 | Dat heb je goed gezien, zeg! _(alleen bij een kijkvraag)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 10 | Dat stop ik in mijn geheugen: jij kunt dit! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 11 | Dat weet jij al! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 12 | Dat zit goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 13 | De eerste is al goed! | 1 | alle 21 lessen | eerste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:82 (MOMENT.eerste) |
| 14 | De laatste is ook goed! | 1 | alle 21 lessen | laatste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:83 (MOMENT.laatste) |
| 15 | De laatste vraag, en een groen scherm! _(robot)_ | 1 | alle 21 lessen | laatste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:83 (MOMENT.laatste) |
| 16 | Die bewaar ik in mijn geheugen. Fijn! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 17 | Die is goed. Fijn! | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 18 | Een deel ging al goed. Van oefenen word je steeds beter. | 1 | alle 21 lessen | eindscherm, 40 tot 70% goed (voorzichtige lof) | eindzinnen.ts:16 (EINDZINNEN.moeite) |
| 19 | Een deel lukt al. De rest oefenen we nog. | 1 | alle 21 lessen | eindscherm, 40 tot 70% goed (voorzichtige lof) | eindzinnen.ts:16 (EINDZINNEN.moeite) |
| 20 | Elke vraag had je meteen goed. Knap! | 1 | alle 21 lessen | eindscherm, alles in 1 keer goed | eindzinnen.ts:12 (EINDZINNEN.alles) |
| 21 | Even kijken… ja, goed! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 22 | Fijn, die is goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 23 | Gevonden! _(alleen na een tik op een keuzeknop)_ | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 24 | Goed begin! | 1 | alle 21 lessen | eerste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:82 (MOMENT.eerste) |
| 25 | Goed gekozen! _(alleen na een tik op een keuzeknop)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 26 | Goed tot het eind! | 1 | alle 21 lessen | laatste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:83 (MOMENT.laatste) |
| 27 | Goed zo, {naam}! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 28 | Goed zo, dat kun jij! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 29 | Groen scherm! Die is goed. _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 30 | Heel goed, ik ben blij! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 31 | Heel knap! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 32 | Helemaal goed, knap van jou! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 33 | Helemaal raak! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 34 | Het gaat lekker: al 3 goed! | 1 | alle 21 lessen | 3 keer op rij goed (1 keer per les) | squla-klok-gouden-zinnen.ts:80 (MOMENT.drieOpRij) |
| 35 | Inderdaad, nu is hij raak. _(robot)_ | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 36 | Inderdaad, zo moet het! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 37 | Ja hoor, goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 38 | Ja, {naam}, zo is het! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 39 | Ja, dat is goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 40 | Ja, dat is het goede antwoord! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 41 | Ja, deze is het. | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 42 | Ja, die is het! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 43 | Ja, die klopt! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 44 | Ja, nu is het goed. | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 45 | Ja, nu klopt het. | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 46 | Ja, zo is het! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 47 | Je had alles goed! Dat heb je knap gedaan. | 1 | alle 21 lessen | eindscherm, alles in 1 keer goed | eindzinnen.ts:12 (EINDZINNEN.alles) |
| 48 | Je had alles goed! Wat heb jij dat mooi gedaan. | 1 | alle 21 lessen | eindscherm, alles in 1 keer goed | eindzinnen.ts:12 (EINDZINNEN.alles) |
| 49 | Je had veel vragen meteen goed. Dat ging goed! | 1 | alle 21 lessen | eindscherm, 70 tot 100% goed | eindzinnen.ts:14 (EINDZINNEN.gewoon) |
| 50 | Je hebt de hele les gedaan. Een deel ging al goed. Oefen het nog 1 keer. | 1 | alle 21 lessen | eindscherm, 40 tot 70% goed (voorzichtige lof) | eindzinnen.ts:16 (EINDZINNEN.moeite) |
| 51 | Jij weet het, {naam}! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 52 | Jij weet het! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 53 | Kijk, mijn scherm wordt er groen van! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 54 | Klopt helemaal! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 55 | Knap gedaan, {naam}! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 56 | Knap gedaan! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 57 | Lekker bezig! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 58 | Mijn scherm is helemaal groen. Dat komt door jou! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 59 | Mijn scherm kleurt groen. Knap! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 60 | Mijn scherm straalt groen voor jou! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 61 | Mooi zo! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 62 | Mooi! Dit lukt jou al goed. | 1 | alle 21 lessen | eindscherm, 70 tot 100% goed | eindzinnen.ts:14 (EINDZINNEN.gewoon) |
| 63 | Netjes gedaan, hoor! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 64 | Nu heb je hem! | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 65 | Nu wordt mijn scherm groen. _(robot)_ | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 66 | Nu zit het goed. Mooi! | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 67 | Ook de laatste klopt. Knap! | 1 | alle 21 lessen | laatste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:83 (MOMENT.laatste) |
| 68 | Precies goed! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 69 | Prima gedaan! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 70 | Super gedaan! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 71 | Top, daar word ik blij van! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 72 | Wat goed van jou! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 73 | Wat goed, {naam}! | 1 | alle 21 lessen | goed in 1 keer, met naam (hooguit 2 keer per les) | squla-klok-gouden-zinnen.ts:87 (NAAM_LOF) |
| 74 | Wauw, goed zeg! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 75 | Zie je, jij begint meteen goed! _(robot)_ | 1 | alle 21 lessen | eerste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:82 (MOMENT.eerste) |
| 76 | Zie je, jij snapt het! _(robot)_ | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 77 | Zo doe je dat! | 1 | alle 21 lessen | goed in 1 keer | squla-klok-gouden-zinnen.ts:37 (LOF) |
| 78 | Zo is het. Goed doorgezet! | 1 | alle 21 lessen | goed na een fout | squla-klok-gouden-zinnen.ts:92 (BEVESTIG) |
| 79 | Zo, wat een goede start! | 1 | alle 21 lessen | eerste vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:82 (MOMENT.eerste) |
| 80 | {naam}, je snapt het al goed. | 1 | plussommen-extra | tussenlof als bijna alles zelf goed was | squla-plussommen-extra-zinnen.ts:69 (ZIN.moeilijkerLof) |
| 81 | Dat gaat al heel goed. Kom, we gaan verder. | 1 | getallenlijn | proef goed (Ja-route) | squla-getallenlijn-gouden-zinnen.ts:240 (ZIN.proefGoed) |
| 82 | Dat gaat goed! We gaan verder. | 1 | getallenlijn | proef goed (Ja-route) | squla-getallenlijn-gouden-zinnen.ts:240 (ZIN.proefGoed) |
| 83 | Dat ging snel! | 1 | klok | heel snel goed | squla-klok-gouden-zinnen.ts:95 (SNEL) |
| 84 | Die was echt lastig. Knap van jou! | 1 | klok | moeilijke vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:81 (MOMENT.moeilijk) |
| 85 | Dit was een moeilijke, en jij weet het! | 1 | klok | moeilijke vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:81 (MOMENT.moeilijk) |
| 86 | Ja, dat klopt! | 1 | splitsen | uitleg: totaal goed in 1 keer | squla-splitsen-gouden-zinnen.ts:190 (ZIN.totaalGoed) |
| 87 | Je kunt het al goed. We gaan door. | 1 | getallenlijn | proef goed (Ja-route) | squla-getallenlijn-gouden-zinnen.ts:240 (ZIN.proefGoed) |
| 88 | Je kunt het al. We gaan verder oefenen. | 1 | splitsen | proef goed (Ja-route) | squla-splitsen-gouden-zinnen.ts:161 (ZIN.proefGoed) |
| 89 | Kijk eens aan, je kunt het al! | 1 | klok | proef goed (Ja-route) | squla-klok-gouden-zinnen.ts:213 (VAR.proefGoed) |
| 90 | Moeilijke vraag, groen scherm. Super! _(robot)_ | 1 | klok | moeilijke vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:81 (MOMENT.moeilijk) |
| 91 | Mooi, dat kun je al! | 1 | klok | proef goed (Ja-route) | squla-klok-gouden-zinnen.ts:213 (VAR.proefGoed) |
| 92 | Snel en goed! | 1 | klok | heel snel goed | squla-klok-gouden-zinnen.ts:95 (SNEL) |
| 93 | Wat was jij snel! | 1 | klok | heel snel goed | squla-klok-gouden-zinnen.ts:95 (SNEL) |
| 94 | Wauw, ook de lastige is goed! | 1 | klok | moeilijke vraag goed (1 keer per les) | squla-klok-gouden-zinnen.ts:81 (MOMENT.moeilijk) |
| 95 | Zie je wel, dat lukt jou al! | 1 | klok | proef goed (Ja-route) | squla-klok-gouden-zinnen.ts:213 (VAR.proefGoed) |

## B. Lofzinnen die bij de vraag passen (noemen getal, voorwerp of reden)

| # | Zin | Plekken | Lessen | Moment | Waar |
|---|---|---|---|---|---|
| 1 | En {n}! Nu hebben we ze samen allemaal geteld. | 4 | rekenmix1, rekenmix4, tellen, tellen-extra | na samen tellen (kind tikte mee) | squla-tellen-gouden-zinnen.ts:114 (samenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:369 (samenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:456 (samenKlaar)<br>squla-tellen-extra-zinnen.ts:132 (samenKlaar) |
| 2 | En {n}! Zoveel {dingen} zijn het. | 4 | rekenmix1, rekenmix4, tellen, tellen-extra | na samen tellen (kind tikte mee) | squla-tellen-gouden-zinnen.ts:114 (samenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:369 (samenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:456 (samenKlaar)<br>squla-tellen-extra-zinnen.ts:132 (samenKlaar) |
| 3 | En de laatste is {n}. Zoveel {dingen} zijn het. | 4 | rekenmix1, rekenmix4, tellen, tellen-extra | na samen tellen (kind tikte mee) | squla-tellen-gouden-zinnen.ts:114 (samenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:369 (samenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:456 (samenKlaar)<br>squla-tellen-extra-zinnen.ts:132 (samenKlaar) |
| 4 | Het zijn er {n}. | 4 | rekenmix1, rekenmix4, tellen, tellen-extra | goed in 1 keer, na de lofzin; goed in 1 keer, na de lofzin (2 soorten) | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4)<br>squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM)<br>squla-tellen-extra-zinnen.ts:177 (TELREACTIE_TWEE) |
| 5 | Inderdaad, je telde tot {n}. _(robot)_ | 4 | rekenmix1, rekenmix4, tellen, tellen-extra | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4)<br>squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM)<br>squla-tellen-extra-zinnen.ts:175 (TELREACTIE) |
| 6 | En {n}! Dat had jij ook gekozen. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: Bliepo telt na | squla-tellen-gouden-zinnen.ts:106 (natellenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:361 (natellenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:448 (natellenKlaar) |
| 7 | En {n}! Zie je? Jouw getal klopt. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: Bliepo telt na | squla-tellen-gouden-zinnen.ts:106 (natellenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:361 (natellenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:448 (natellenKlaar) |
| 8 | En de laatste is {n}. Jij had het goed geteld. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: Bliepo telt na | squla-tellen-gouden-zinnen.ts:106 (natellenKlaar)<br>squla-rekenmix-gouden-zinnen.ts:361 (natellenKlaar)<br>squla-rekenmix4-gouden-zinnen.ts:448 (natellenKlaar) |
| 9 | Het zijn er echt {n}. Dat koos jij ook. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: na natellen (kind tikte door) | squla-tellen-gouden-zinnen.ts:108 (natellenKlaarSnel)<br>squla-rekenmix-gouden-zinnen.ts:363 (natellenKlaarSnel)<br>squla-rekenmix4-gouden-zinnen.ts:450 (natellenKlaarSnel) |
| 10 | Ja, er zijn er {n}. | 3 | rekenmix1, rekenmix4, tellen | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4)<br>squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 11 | Ja, je hebt ze allemaal geteld: {n}. | 3 | rekenmix1, rekenmix4, tellen | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4)<br>squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 12 | Je hebt er {n} geteld. | 3 | rekenmix1, rekenmix4, tellen | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4)<br>squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 13 | Zie je wel? Het zijn er {n}. Jij had het goed geteld. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: na natellen (kind tikte door) | squla-tellen-gouden-zinnen.ts:108 (natellenKlaarSnel)<br>squla-rekenmix-gouden-zinnen.ts:363 (natellenKlaarSnel)<br>squla-rekenmix4-gouden-zinnen.ts:450 (natellenKlaarSnel) |
| 14 | Zie je? Het zijn er {n}. Dat had jij ook gekozen. | 3 | rekenmix1, rekenmix4, tellen | eerste vraag goed: na natellen (kind tikte door) | squla-tellen-gouden-zinnen.ts:108 (natellenKlaarSnel)<br>squla-rekenmix-gouden-zinnen.ts:363 (natellenKlaarSnel)<br>squla-rekenmix4-gouden-zinnen.ts:450 (natellenKlaarSnel) |
| 15 | {a} + {b} = {som}. | 3 | plussommen, plussommen-extra | goed in 1 keer, na de lofzin; goed na een fout, na BEVESTIG; na samen doen (kind zette de tegel) | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE)<br>squla-plussommen-gouden.tsx:612, 690, 794 (som na bevestig)<br>squla-plussommen-extra-zinnen.ts:72 (ZIN.samenGoed) |
| 16 | Ja, zaterdag en zondag zijn het weekend. | 3 | dagen, tijd | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen))<br>squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen))<br>squla-tijd-gouden-zinnen.ts:233 (ZIN.samenWelkeKlaar) |
| 17 | Je hebt {totaal} gesplitst in {a} en {b}. | 3 | splitsen, splitsen-extra | goed in 1 keer, na de lofzin; goed in 1 keer, na de lofzin (zoek 2 delen van 7) | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM)<br>squla-splitsen-extra-zinnen.ts:134 (SPLITSREACTIE)<br>squla-splitsen-extra-zinnen.ts:107 (ZIN.goedSplits) |
| 18 | {a} − {b} = {uitkomst}. | 3 | minsommen | goed in 1 keer, na de lofzin; goed na een fout, na BEVESTIG | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine))<br>squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon))<br>squla-minsommen-gouden.tsx:765 (som na bevestig) |
| 19 | {Dag erna} komt direct na {dag}. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 20 | {n} {dingen}, precies! | 2 | rekenmix1, rekenmix4 | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4) |
| 21 | Dat klopt, {dag erna} hangt erachter. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 22 | Dat klopt, er zijn {n} {dingen}. | 2 | rekenmix1, rekenmix4 | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4) |
| 23 | Dat klopt, maandag is weer de eerste dag. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 24 | Goed gerekend: {a} + {b} = {som}. | 2 | plussommen, plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE)<br>squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 25 | In het weekend is er geen school. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag))<br>squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 26 | Ja, {dag erna} hangt achter {dag}. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 27 | Ja, er komt steeds 1 bij. | 2 | getallenlijn, huisnummers | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde))<br>squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 28 | Ja, na zondag begint de week weer met maandag. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 29 | Ja, van klein naar groot. | 2 | meten, rekentaal | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels))<br>squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 30 | Ja, zaterdag en zondag zijn samen het weekend. | 2 | dagen, tijd | na samen doen (kind deed de laatste stap); goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:275 (ZIN.samenWeekend2Klaar)<br>squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 31 | Maandag komt direct na zondag. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 32 | Na {dag} is het {dag erna}. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 33 | Na de laatste dag begint de week opnieuw. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 34 | Precies, {n} {dingen}. | 2 | rekenmix1, rekenmix4 | goed in 1 keer, na de lofzin | squla-rekenmix-gouden-zinnen.ts:386 (TELREACTIE_RM / TELREACTIE_4)<br>squla-rekenmix4-gouden-zinnen.ts:473 (TELREACTIE_RM / TELREACTIE_4) |
| 35 | Precies, daarna komt {dag erna}. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 36 | Precies, dan begint de week weer. | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 37 | Samen is het gelukt: {totaal} is {a} en {b}. | 2 | splitsen, splitsen-extra | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:223 (ZIN.samenHuisKlaar)<br>squla-splitsen-extra-zinnen.ts:112 (ZIN.samenKlaar) |
| 38 | Zie je, {dag erna} is de volgende dag. _(robot)_ | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na)) |
| 39 | Zie je, de trein begint weer bij maandag. _(robot)_ | 2 | dagen, tijd | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (reactie (na zondag))<br>squla-tijd-gouden-zinnen.ts:285 (reactie (na zondag)) |
| 40 | Alles geteld! {a} + {b} = {som}. | 2 | plussommen | na samen tellen (kind tikte mee) | squla-plussommen-gouden-zinnen.ts:196 (ZIN.samenKlaar)<br>squla-plussommen-gouden-zinnen.ts:205 (ZIN.stippenKlaar) |
| 41 | Ja, {a} min {b} is {uitkomst}. | 2 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine))<br>squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 42 | Ja, {dag} hoort bij het weekend. | 2 | dagen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag))<br>squla-dagen-gouden-zinnen.ts:272 (ZIN.samenWeekendKlaar) |
| 43 | Ja, {de vorm} past in het patroon. | 2 | vormen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze))<br>squla-vormen-gouden-zinnen.ts:391 (ZIN.samenKlaar) |
| 44 | Ja, {dit ding} is {woord}. _(per vraag vast: bv. "Ja, deze pannenkoek is groter.", "Ja, dit glas is half vol.")_ | 2 | rekentaal | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies))<br>squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 45 | Ja, {wezen} staat bij de {getal}. | 2 | getallenlijn | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij))<br>squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 46 | Ja, een week heeft 7 dagen. | 2 | tijd | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week))<br>squla-tijd-gouden-zinnen.ts:252 (ZIN.samenWeekKlaar) |
| 47 | Ja, gisteren was het {dag}. | 2 | dagen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren))<br>squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 48 | Ja, maandag is de eerste dag van de week. | 2 | tijd | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag))<br>squla-tijd-gouden-zinnen.ts:224 (ZIN.samenEersteKlaar) |
| 49 | Ja, meteen na {dag} komt {dag erna}. | 2 | tijd | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:286 (tijdReactie (meteen na))<br>squla-tijd-gouden-zinnen.ts:242 (ZIN.samenNaKlaar) |
| 50 | Ja, morgen is het {dag}. | 2 | dagen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen))<br>squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 51 | Ja, na {dag} komt {dag erna}. | 2 | dagen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:303 (dagenReactie (dag erna))<br>squla-dagen-gouden-zinnen.ts:239 (ZIN.samenNaKlaar) |
| 52 | Ja, voor {dag} komt {dag ervoor}. | 2 | dagen | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor))<br>squla-dagen-gouden-zinnen.ts:241 (ZIN.samenVoorKlaar) |
| 53 | Ja, zo gaat het patroon verder. | 2 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting))<br>squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 54 | Ja, zondag is de laatste dag van de week. | 2 | tijd | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag))<br>squla-tijd-gouden-zinnen.ts:227 (ZIN.samenLaatsteKlaar) |
| 55 | Precies, {a} − {b} = {uitkomst}. | 2 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine))<br>squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 56 | Precies, {die} {ding} ziet er net zo uit als bovenaan. | 2 | rekenmix2 | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:267 (GOEDREACTIE (evenveel))<br>squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 57 | Precies, {getal} is meer dan {ander getal}. | 2 | getallenlijn | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer))<br>squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 58 | Precies, {getal} ligt het dichtst bij de {doel}. | 2 | getallenlijn | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij))<br>squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 59 | Precies, op {die} {ding} zit {meer/minder} {wat} dan bovenaan. | 2 | rekenmix2 | goed in 1 keer, na de lofzin; na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:268 (GOEDREACTIE (meer/minder))<br>squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 60 | Zie je, {b} eraf en dan heb je er nog {uitkomst}. _(robot)_ | 2 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine))<br>squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 61 | {a} + {b} = {som}, precies. | 1 | plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 62 | {a} + {b} = 10 en {b} + {a} = 10. Andersom komt er hetzelfde uit. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (omdraaien) | squla-plussommen-extra-zinnen.ts:83 (ZIN.omGoed) |
| 63 | {a} + {b} = 10 en {b} + {a} = 10. Omdraaien mag: het blijft evenveel. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (omdraaien) | squla-plussommen-extra-zinnen.ts:83 (ZIN.omGoed) |
| 64 | {a} − {b} = {uitkomst}. Kijk maar: zoveel {blijft/blijven} er over. | 1 | minsommen | na samen doen (kind deed de laatste stap) | squla-minsommen-gouden-zinnen.ts:153 (ZIN.samenKlaar) |
| 65 | {a} en {b} maken samen {totaal}. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 66 | {a} en {b} zijn samen {som}. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE) |
| 67 | {a} en {b} zijn samen {totaal}. | 1 | splitsen-extra | goed in 1 keer, na de lofzin (zoek 2 delen van 7) | squla-splitsen-extra-zinnen.ts:107 (ZIN.goedSplits) |
| 68 | {Dag ervoor} komt direct voor {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 69 | {Dag} heeft een eigen wagon. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 70 | {Dag} is een dag zonder school. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag)) |
| 71 | {Dag} komt direct na {vandaag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 72 | {Dag} komt direct voor {vandaag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 73 | {Dag} komt na {dag ervoor}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 74 | {De vorm} past precies. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 75 | {Die} {ding} heeft {het meeste/minste} {wat}. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:261 (GOEDREACTIE (meest/minst)) |
| 76 | {Die} {ding} heeft {meer/minder} {wat} dan bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:268 (GOEDREACTIE (meer/minder)) |
| 77 | {Die} {ding} heeft net zoveel {wat} als bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:267 (GOEDREACTIE (evenveel)) |
| 78 | {Dit ding} is {woord}. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 79 | {getal} is meer dan {ander getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 80 | {getal} komt na {ander getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 81 | {getal} ligt het dichtst bij de {doel}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 82 | {Grootste} hangt over de meeste tegels. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 83 | {Kleinste} is het kleinst, {grootste} het grootst. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 84 | {Kleinste} is het kleinst, en {grootste} is het grootst. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 85 | {max} koekjes, dat is het meest. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 86 | {n} {fruit}, precies! | 1 | tellen | goed in 1 keer, na de lofzin | squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 87 | {n} {fruit}, precies. | 1 | tellen-extra | goed in 1 keer, na de lofzin | squla-tellen-extra-zinnen.ts:175 (TELREACTIE) |
| 88 | {n} is goed. Zoveel kralen liggen er. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 89 | {n} stuks fruit, precies. | 1 | tellen-extra | goed in 1 keer, na de lofzin (2 soorten) | squla-tellen-extra-zinnen.ts:177 (TELREACTIE_TWEE) |
| 90 | {Reden}. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 91 | {totaal} kun je splitsen in {a} en {b}. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 92 | {Wezen} staat bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 93 | Alle {n} munten van {bedrag} euro gevonden. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 94 | Alle 3 de sommen kloppen. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:258 (VERBINDREACTIE) |
| 95 | Alle 3 huisjes zijn goed gevuld. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:257 (PARENREACTIE (3 huisjes)) |
| 96 | Alle kralen liggen goed. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 97 | Alle stukjes liggen op hun plek. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 98 | Alle vakjes zijn netjes gevuld. | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 99 | Allebei {n} stukken. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 100 | Allebei 8 hokjes. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 101 | Alles geteld! De tafel is {n} blaadjes groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 102 | Alles geteld! Geel heeft ook 8 hokjes. Ze zijn even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 103 | Alles geteld! Mat 2 heeft ook {n} stukken. De matten zijn even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 104 | Alles staat goed. Elk vakje heeft fruit. | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 105 | Bij de {getal} staat {wezen}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 106 | Bij elke som staat het goede antwoord. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:258 (VERBINDREACTIE) |
| 107 | Daar zit {het meeste/minste} {wat} op. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:261 (GOEDREACTIE (meest/minst)) |
| 108 | Daar zit {meer/minder} {wat} op dan bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:268 (GOEDREACTIE (meer/minder)) |
| 109 | Daar zit evenveel {wat} op als bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:267 (GOEDREACTIE (evenveel)) |
| 110 | Dan is er geen school. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 111 | Dat is de wagon van {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 112 | Dat is het: {totaal} is {a} en {b}. | 1 | splitsen-extra | na samen doen (kind deed de laatste stap) | squla-splitsen-extra-zinnen.ts:112 (ZIN.samenKlaar) |
| 113 | Dat klopt, {a} en {b} zijn samen {som}. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE) |
| 114 | Dat klopt, {dag ervoor} hangt ervoor. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 115 | Dat klopt, {dag} is al voorbij. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 116 | Dat klopt, {dag} moet nog komen. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 117 | Dat klopt, {die} lijkt precies op {het} {ding} bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:267 (GOEDREACTIE (evenveel)) |
| 118 | Dat klopt, {grootste} is het grootst. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 119 | Dat klopt, {max} koekjes is het meest. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 120 | Dat klopt, allebei de dagen zijn weekend. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 121 | Dat klopt, daar rijdt {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 122 | Dat klopt, daar zit {meer/minder} {wat} op. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:268 (GOEDREACTIE (meer/minder)) |
| 123 | Dat klopt, dan is er geen school. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag)) |
| 124 | Dat klopt, de kaartjes zijn even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 125 | Dat klopt, de kleine wijzer wijst naar de {uur}. | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 126 | Dat klopt, de matten zijn even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 127 | Dat klopt, de vormen zijn even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 128 | Dat klopt, elke dag telt mee. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 129 | Dat klopt, er {komt/komen} {uitkomst} blokjes uit. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine)) |
| 130 | Dat klopt, er liggen {n} blaadjes op de tafel. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 131 | Dat klopt, het is de munt van {bedrag} {euro/cent}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 132 | Dat klopt, het is het briefje van {bedrag} euro. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 133 | Dat klopt, het is nummer {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 134 | Dat klopt, het weekend is zaterdag en zondag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 135 | Dat klopt, het zijn {n} kralen. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 136 | Dat klopt, hier zit het {meest/minst} op. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:261 (GOEDREACTIE (meest/minst)) |
| 137 | Dat klopt, je hebt ze alle {n}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 138 | Dat klopt, met maandag begint de week. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 139 | Dat klopt, met zondag eindigt de week. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 140 | Dat klopt, nu ontbreekt er niets meer. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 141 | Dat klopt, op die dagen ben je vrij. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 142 | Dat klopt, zo liggen ze van klein naar groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 143 | Dat klopt, zo liggen ze van smal naar breed. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 144 | Dat klopt, zondag was de laatste dag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 145 | Dat klopt: {a} + {b} = {som}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 146 | Dat klopt: {a} + {b} = {totaal}. | 1 | splitsen-extra | goed in 1 keer, na de lofzin | squla-splitsen-extra-zinnen.ts:134 (SPLITSREACTIE) |
| 147 | Dat klopt: {a} en {b} is samen {totaal}. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 148 | Dat klopt: {a} min {b} is {uitkomst}. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 149 | Dat klopt: {de vorm} hoort hier. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 150 | Dat klopt: {getal} komt later als je telt. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 151 | Dat klopt: {reden}. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 152 | Dat klopt: {rij getallen}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 153 | Dat klopt: {totaal} is {a} en {b}. | 1 | splitsen-extra | goed in 1 keer, na de lofzin (zoek 2 delen van 7) | squla-splitsen-extra-zinnen.ts:107 (ZIN.goedSplits) |
| 154 | Dat klopt: alles zit op zijn plek. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 155 | Dat klopt: bij de {getal} staat {wezen}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 156 | Dat klopt: de getallen gaan gewoon door. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 157 | Dat klopt: de grootste staat achteraan. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 158 | Dat klopt: elke kraal ligt op zijn plek. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 159 | Dat klopt: er {zat/zaten} {n} {dingen} verstopt. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 160 | Dat klopt: na de {getal - 1} komt de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 161 | Dat klopt: van {getal} tel je maar {n} {verder/terug} tot de {doel}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 162 | Dat klopt: vlak {na/voor} de {anker} staat de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 163 | Dat klopt: zoveel {dingen} {zat/zaten} er in {de doos}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 164 | Dat zijn {n} {fruit}. | 1 | tellen | goed in 1 keer, na de lofzin | squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 165 | Dat zijn 7 wagons, van maandag tot en met zondag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 166 | De ketting is langer en klopt. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 167 | De kleine wijzer staat tussen de 7 en de 8 in. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 168 | De kleine wijzer wijst naar de 3 en de grote staat op de 12. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 169 | De lijn gaat door: 11. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 170 | De puzzel klopt. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 171 | De som is {a} + {b} = 10. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (de som) | squla-plussommen-extra-zinnen.ts:77 (ZIN.somGoed) |
| 172 | De tafel is {n} blaadjes groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 173 | De tafels worden steeds groter. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 174 | De trein is weer heel. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 175 | Deze 2 kaartjes kloppen: {kleinste} is het kleinst en {grootste} het grootst. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 176 | Deze grote wijzer staat onderaan, niet bovenaan bij de 12. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 177 | Deze mat heeft er ook {n}. De matten zijn dus even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 178 | Deze munt van {bedrag} {euro/cent} is rond. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 179 | Dit briefje van {bedrag} euro is een rechthoek van papier. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 180 | Dit is de {getal}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (welk getal) | squla-plussommen-extra-zinnen.ts:57 (ZIN.getalGoed) |
| 181 | Dit is de munt van {bedrag} {euro/cent}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 182 | Dit is het briefje van {bedrag} euro. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 183 | Draaien maakt het kaartje niet groter. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 184 | Een andere vorm, maar even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 185 | Elk muurtje is breder dan het vorige. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 186 | Elke boog is 1 sprong. Het raketje sprong 3 keer vanaf de 0. | 1 | getallenlijn | uitleg (Nee-route): na de lofzin bij goed | squla-getallenlijn-gouden-zinnen.ts:281 (ZIN.uitlegWaarom) |
| 187 | Elke dag heeft een eigen wagon. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 188 | Elke lijn klopt. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:258 (VERBINDREACTIE) |
| 189 | Elke nieuwe stip maakt het totaal groter. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:222 (goedReactie (intro-totaal)) |
| 190 | En {n}! Net zoveel als de andere mat. De matten zijn even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 191 | En {n}! Nu liggen alle {fruit} er. | 1 | tellen-extra | na samen neerzetten | squla-tellen-extra-zinnen.ts:140 (ZIN.maakKlaar) |
| 192 | En {n}! Zo groot is de tafel. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 193 | En {n}! Zoveel {fruit 1} en {fruit 2} zijn het samen. | 1 | tellen-extra | na samen tellen (kind tikte mee) | squla-tellen-extra-zinnen.ts:133 (ZIN.samenKlaarTwee) |
| 194 | En {n}! Zoveel kralen zijn het. | 1 | meer-minder | na samen tellen (kind tikte mee) | squla-meer-minder-gouden-zinnen.ts:125 (ZIN.samenKlaar) |
| 195 | En {n}! Zoveel stukken heeft mat 1. | 1 | meten | uitleg: samen tellen klaar | squla-meten-gouden-zinnen.ts:335 (ZIN.samenMat1Klaar) |
| 196 | En {n}. Samen hebben we alle {fruit} neergezet. | 1 | tellen-extra | na samen neerzetten | squla-tellen-extra-zinnen.ts:140 (ZIN.maakKlaar) |
| 197 | En {som}! Zoveel {lekkers} zijn het samen. | 1 | plussommen | na samen tellen (kind tikte mee) | squla-plussommen-gouden-zinnen.ts:196 (ZIN.samenKlaar) |
| 198 | En {som}! Zoveel stippen zijn het samen. | 1 | plussommen | na samen tellen (kind tikte mee) | squla-plussommen-gouden-zinnen.ts:205 (ZIN.stippenKlaar) |
| 199 | En {totaal}! Dus in {de doos} {zat/zaten} er {n}. | 1 | rekenmix3 | na samen tellen (kind tikte mee) | squla-rekenmix3-gouden-zinnen.ts:279 (RM3.samenKlaar) |
| 200 | En {totaal}! Er {zat/zaten} {n} {dingen} in {de doos}. | 1 | rekenmix3 | na samen tellen (kind tikte mee) | squla-rekenmix3-gouden-zinnen.ts:279 (RM3.samenKlaar) |
| 201 | En {totaal}! Er {zat/zaten} {n} {dingen} verstopt. Jij had het goed. | 1 | rekenmix3 | eerste vraag goed: Bliepo telt na | squla-rekenmix3-gouden-zinnen.ts:285 (RM3.natellenKlaar) |
| 202 | En {totaal}! In {de doos} {zat/zaten} er {n}. Dat had jij ook gekozen. | 1 | rekenmix3 | eerste vraag goed: Bliepo telt na | squla-rekenmix3-gouden-zinnen.ts:285 (RM3.natellenKlaar) |
| 203 | En 8! Net zoveel als blauw. Ze zijn dus even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 204 | En 8! Zoveel hokjes heeft blauw. | 1 | meten | uitleg: samen tellen klaar | squla-meten-gouden-zinnen.ts:332 (ZIN.samenBlauwKlaar) |
| 205 | En de laatste is {n}. Zoveel kralen zijn het. | 1 | meer-minder | na samen tellen (kind tikte mee) | squla-meer-minder-gouden-zinnen.ts:125 (ZIN.samenKlaar) |
| 206 | En de laatste is {n}. Zoveel stukken heeft mat 1. | 1 | meten | uitleg: samen tellen klaar | squla-meten-gouden-zinnen.ts:335 (ZIN.samenMat1Klaar) |
| 207 | En de laatste is {n}. Zoveel zijn het er samen. | 1 | tellen-extra | na samen tellen (kind tikte mee) | squla-tellen-extra-zinnen.ts:133 (ZIN.samenKlaarTwee) |
| 208 | En de laatste is {totaal}. In {de doos} {zat/zaten} er {n}. | 1 | rekenmix3 | na samen tellen (kind tikte mee) | squla-rekenmix3-gouden-zinnen.ts:279 (RM3.samenKlaar) |
| 209 | En de laatste is 8. Zoveel hokjes heeft blauw. | 1 | meten | uitleg: samen tellen klaar | squla-meten-gouden-zinnen.ts:332 (ZIN.samenBlauwKlaar) |
| 210 | Er {blijft/blijven} {uitkomst} stippen over. Zoveel is {a} − {b}. | 1 | minsommen | na samen doen (kind deed de laatste stap) | squla-minsommen-gouden-zinnen.ts:153 (ZIN.samenKlaar) |
| 211 | Er {komt/komen} {uitkomst} blokjes uit. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine)) |
| 212 | Er {zat/zaten} {n} {dingen} in {de doos}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 213 | Er komt steeds 1 bij. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 214 | Er komt steeds 1 stip bij, dus het totaal wordt groter. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:222 (goedReactie (intro-totaal)) |
| 215 | Er liggen {n} {fruit}. | 1 | tellen | goed in 1 keer, na de lofzin | squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 216 | Erbij doen heet optellen. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:244 (goedReactie (intro-optellen)) |
| 217 | Geel heeft er ook 8. Blauw en geel zijn dus even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 218 | Gevonden: {totaal} is {a} en {b}. | 1 | splitsen-extra | na samen doen (kind deed de laatste stap) | squla-splitsen-extra-zinnen.ts:112 (ZIN.samenKlaar) |
| 219 | Gisteren was het {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 220 | Goed gezien, dat is evenveel als bovenaan. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:267 (GOEDREACTIE (evenveel)) |
| 221 | Goed zo! {Dag} is weekend. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:272 (ZIN.samenWeekendKlaar) |
| 222 | Goed zo! {Die} {ding} heeft {het meeste/minste} {wat}. | 1 | rekenmix2 | na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 223 | Goed zo! {Die} {ding} heeft {meer/minder/net zoveel} {wat} {dan/als} bovenaan. | 1 | rekenmix2 | na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 224 | Goed zo! Dat is {de munt/het briefje}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:205 (ZIN.samenWaarKlaar) |
| 225 | Goed zo! Dat is de wagon van {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:226 (ZIN.samenTikKlaar) |
| 226 | Goed zo! Dat zijn alle {n} munten van 1 euro. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:227 (ZIN.samenBelKlaar) |
| 227 | Goed zo! De trein is weer heel. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:256 (ZIN.samenMistKlaar) |
| 228 | Goed zo! Dit is {bedrag} {euro/cent}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:220 (ZIN.samenWatKlaar) |
| 229 | Goed zo! Een week heeft 7 dagen. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:252 (ZIN.samenWeekKlaar) |
| 230 | Goed zo! Gisteren was het {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 231 | Goed zo! Het weekend heeft 2 dagen. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:251 (ZIN.samenWeekendKlaar) |
| 232 | Goed zo! Maandag is de eerste dag van de week. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:224 (ZIN.samenEersteKlaar) |
| 233 | Goed zo! Meteen na {dag} komt {dag erna}. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:242 (ZIN.samenNaKlaar) |
| 234 | Goed zo! Morgen is het {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 235 | Goed zo! Na {dag} komt {dag erna}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:239 (ZIN.samenNaKlaar) |
| 236 | Goed zo! Nu heb je het hele weekend. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:275 (ZIN.samenWeekend2Klaar) |
| 237 | Goed zo! Voor {dag} komt {dag ervoor}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:241 (ZIN.samenVoorKlaar) |
| 238 | Goed zo! Zaterdag en zondag zijn het weekend. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:233 (ZIN.samenWelkeKlaar) |
| 239 | Goed zo! Zondag is de laatste dag van de week. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:227 (ZIN.samenLaatsteKlaar) |
| 240 | Het huisnummer is {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 241 | Het is een {getal}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (welk getal) | squla-plussommen-extra-zinnen.ts:57 (ZIN.getalGoed) |
| 242 | Het lijstje klopt helemaal. | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 243 | Het patroon klopt weer. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 244 | Het raketje maakte 3 sprongen vanaf de 0. Kijk maar naar de bogen. | 1 | getallenlijn | uitleg (Nee-route): na de lofzin bij goed | squla-getallenlijn-gouden-zinnen.ts:281 (ZIN.uitlegWaarom) |
| 245 | Het raketje sprong 3 keer vanaf de 0. Daarom staat het nu bij dat getal. | 1 | getallenlijn | uitleg (Nee-route): na de lofzin bij goed | squla-getallenlijn-gouden-zinnen.ts:281 (ZIN.uitlegWaarom) |
| 246 | Het raketje staat bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 247 | Het raketje staat ongeveer bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 248 | Het totaal is 5, en het staat altijd in de cirkel bovenaan. | 1 | splitsen-extra | goed in 1 keer, na de lofzin (totaal) | squla-splitsen-extra-zinnen.ts:73 (ZIN.totaalGoed) |
| 249 | Het totaal is 7. | 1 | splitsen-extra | goed in 1 keer, na de lofzin (nieuw totaal) | squla-splitsen-extra-zinnen.ts:96 (ZIN.nieuwGoed) |
| 250 | Het weekend heeft 2 dagen. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 251 | Het zijn {n} {fruit}. | 1 | tellen-extra | goed in 1 keer, na de lofzin | squla-tellen-extra-zinnen.ts:175 (TELREACTIE) |
| 252 | Hier liggen {n} {fruit}. | 1 | tellen | goed in 1 keer, na de lofzin | squla-tellen-gouden-zinnen.ts:132 (TELREACTIE_WARM) |
| 253 | Hier liggen er {max}: de meeste. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 254 | Hij stond steeds bovenaan, bij de 12. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 255 | In {de doos} {zat/zaten} er {n}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 256 | In elk huisje klopt het. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:257 (PARENREACTIE (3 huisjes)) |
| 257 | Inderdaad, alles bij elkaar {n}. _(robot)_ | 1 | tellen-extra | goed in 1 keer, na de lofzin (2 soorten) | squla-tellen-extra-zinnen.ts:177 (TELREACTIE_TWEE) |
| 258 | Inderdaad, alles past bij het lijstje. _(robot)_ | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 259 | Inderdaad, de klok zegt {uur} uur. _(robot)_ | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 260 | Inderdaad, elke munt die je vond is {bedrag} euro. _(robot)_ | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 261 | Inderdaad, er liggen nu {n} {fruit}. _(robot)_ | 1 | tellen-extra | goed in 1 keer, na de lofzin (zelf neerzetten) | squla-tellen-extra-zinnen.ts:178 (MAAKREACTIE) |
| 262 | Inderdaad, zo kom je op {som}. _(robot)_ | 1 | plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 263 | Inderdaad, zo kun je {totaal} splitsen. _(robot)_ | 1 | splitsen-extra | goed in 1 keer, na de lofzin | squla-splitsen-extra-zinnen.ts:134 (SPLITSREACTIE) |
| 264 | Ja, {a} + {b} = {totaal}. | 1 | splitsen-extra | zelf gekozen getal goed gesplitst (in plaats van een lofzin) | squla-splitsen-extra-zinnen.ts:122 (ZIN.keuzeNog) |
| 265 | Ja, {a} en {b} maken samen {som}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 266 | Ja, {a} en {b} maken samen {totaal}. | 1 | splitsen-extra | goed in 1 keer, na de lofzin | squla-splitsen-extra-zinnen.ts:134 (SPLITSREACTIE) |
| 267 | Ja, {a} en {b} zijn samen {som}. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE) |
| 268 | Ja, {a} plus {b} is {som}. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE) |
| 269 | Ja, {buiten} en {binnen} is samen {totaal}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 270 | Ja, {dag ervoor} hangt voor {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 271 | Ja, {dag} hoort op die plek. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 272 | Ja, {dag} is 1 dag terug. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 273 | Ja, {dag} is 1 dag verder. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 274 | Ja, {fruit 1} en {fruit 2} zijn samen {n}. | 1 | tellen-extra | goed in 1 keer, na de lofzin (2 soorten) | squla-tellen-extra-zinnen.ts:177 (TELREACTIE_TWEE) |
| 275 | Ja, {getal} is meer dan {ander getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 276 | Ja, {getal} is meer. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 277 | Ja, {getal} ligt het dichtst bij de {doel}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 278 | Ja, {getal} ligt het dichtst bij. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 279 | Ja, {grootste} hangt over de meeste tegels. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 280 | Ja, {kleinste} hangt over de minste tegels. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 281 | Ja, {max} is meer dan {a} en {b}. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 282 | Ja, {max} koekjes. Dat zijn de meeste. | 1 | meer-minder | na samen doen (kind deed de laatste stap) | squla-meer-minder-gouden-zinnen.ts:135 (ZIN.samenKaartKlaar) |
| 283 | Ja, {n} is het goede antwoord. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 284 | Ja, {reden}. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 285 | Ja, {totaal} kun je splitsen in {a} en {b}. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 286 | Ja, 3 + 2 = 5. Dat is de som die je hebt gemaakt. | 1 | splitsen-extra | tussenvraag goed (zonder lofzin ervoor) | squla-splitsen-extra-zinnen.ts:85 (ZIN.tussenGoed) |
| 287 | Ja, 5 kun je ook splitsen in {a} en {b}. | 1 | splitsen | uitleg: zelf een andere manier gevonden | squla-splitsen-gouden-zinnen.ts:202 (ZIN.andersGoed) |
| 288 | Ja, alle {totaal} zijn verdeeld. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 289 | Ja, alle 3 huisjes kloppen. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:257 (PARENREACTIE (3 huisjes)) |
| 290 | Ja, allebei {n} stukken. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 291 | Ja, als je telt, komt {getal} later. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 292 | Ja, bij de {getal} staat het raketje. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 293 | Ja, daar is de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 294 | Ja, daar liggen de meeste koekjes: {max}. | 1 | meer-minder | na samen doen (kind deed de laatste stap) | squla-meer-minder-gouden-zinnen.ts:135 (ZIN.samenKaartKlaar) |
| 295 | Ja, daar staat het raketje nu. | 1 | getallenlijn | uitleg: na de kleine stap (kind tikte de 3) | squla-getallenlijn-gouden-zinnen.ts:294 (ZIN.uitlegSamenNa) |
| 296 | Ja, daar zit {het meeste/minste} {wat} op. | 1 | rekenmix2 | na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 297 | Ja, daar zit {meer/minder/evenveel} {wat} op {dan/als} bovenaan. | 1 | rekenmix2 | na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 298 | Ja, dat is {de munt/het briefje}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:205 (ZIN.samenWaarKlaar) |
| 299 | Ja, dat is de {getal}. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 300 | Ja, dat is de wagon van {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:226 (ZIN.samenTikKlaar) |
| 301 | Ja, dat is een dag van het weekend. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag)) |
| 302 | Ja, dat is huis {getal}. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 303 | Ja, dat past precies. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:407 (ZIN.samenPuzzelKlaar) |
| 304 | Ja, dat stukje zit vast. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:407 (ZIN.samenPuzzelKlaar) |
| 305 | Ja, dat zijn alle munten van {bedrag} euro. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 306 | Ja, de grote wijzer staat bovenaan, dus het is een heel uur. | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 307 | Ja, de ketting gaat goed verder. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 308 | Ja, de ketting is af. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:401 (ZIN.samenKettingKlaar) |
| 309 | Ja, de kleine wijzer staat op de {uur}. | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 310 | Ja, de lijn gaat gewoon door. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 311 | Ja, de puzzel is af. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 312 | Ja, de tafel is {n} blaadjes groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 313 | Ja, de tafels worden steeds groter. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 314 | Ja, de week begint met maandag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 315 | Ja, de week eindigt met zondag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 316 | Ja, de week ervoor eindigde met zondag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 317 | Ja, deze munt is {bedrag} {euro/cent} waard. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 318 | Ja, dit briefje is {bedrag} euro. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 319 | Ja, dit is {bedrag} {euro/cent}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:220 (ZIN.samenWatKlaar) |
| 320 | Ja, dit is de wagon van {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 321 | Ja, draaien maakt het kaartje niet groter. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 322 | Ja, een andere vorm, maar even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 323 | Ja, eerst de kleinste en als laatste de grootste. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 324 | Ja, elk muurtje is breder dan het vorige. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 325 | Ja, elk stukje ligt goed. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 326 | Ja, elke som heeft het goede antwoord. | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:258 (VERBINDREACTIE) |
| 327 | Ja, er {gaat/gaan} er {b} af. Er komen er {uitkomst} uit. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:286 (minReactie (machine)) |
| 328 | Ja, er {zat/zaten} {n} {dingen} in {de doos}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 329 | Ja, er gaat steeds 1 af. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 330 | Ja, er staat {bedrag} op. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 331 | Ja, er staat een {bedrag} op. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 332 | Ja, het huis tussen {getal - 1} en {getal + 1} heeft nummer {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 333 | Ja, het huisnummer is {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 334 | Ja, het is precies {uur} uur. | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 335 | Ja, het raketje staat bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 336 | Ja, het raketje staat ongeveer bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 337 | Ja, het weekend heeft 2 dagen: zaterdag en zondag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 338 | Ja, het weekend heeft 2 dagen. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:251 (ZIN.samenWeekendKlaar) |
| 339 | Ja, het zijn {n} kralen. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 340 | Ja, hier liggen de meeste. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 341 | Ja, huis {getal} staat op zijn plek. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 342 | Ja, je hebt de delen andersom gelegd: {a} en {b}. Samen is dat ook 5. | 1 | splitsen | uitleg: andere manier, delen andersom | squla-splitsen-gouden-zinnen.ts:201 (ZIN.andersOmgedraaid) |
| 343 | Ja, je telde {n} {fruit}. | 1 | tellen-extra | goed in 1 keer, na de lofzin | squla-tellen-extra-zinnen.ts:175 (TELREACTIE) |
| 344 | Ja, je telde ze allemaal: {n}. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 345 | Ja, je vond ze alle {n}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 346 | Ja, met de grote wijzer tel je de minuten. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 347 | Ja, meteen na zondag komt maandag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:285 (tijdReactie (na zondag)) |
| 348 | Ja, na de {getal - 1} komt de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 349 | Ja, na de 10 komt de {getal}. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 350 | Ja, na de 10 komt de 11. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 351 | Ja, na de 6 komt de 7. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 352 | Ja, na nummer {buur} komt nummer {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 353 | Ja, na zondag komt maandag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:302 (dagenReactie (na zondag)) |
| 354 | Ja, nu heb je alle {n} munten van 1 euro. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:227 (ZIN.samenBelKlaar) |
| 355 | Ja, nu heb je ze allebei. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 356 | Ja, nu is de trein weer heel. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:256 (ZIN.samenMistKlaar) |
| 357 | Ja, nu klopt de ketting. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:401 (ZIN.samenKettingKlaar) |
| 358 | Ja, nu staan ze op volgorde. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 359 | Ja, nu staan ze van klein naar groot. | 1 | rekentaal | na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 360 | Ja, nu zijn alle 7 dagen er weer. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 361 | Ja, op deze kaart liggen de meeste koekjes. | 1 | meer-minder | na samen doen (kind deed de laatste stap) | squla-meer-minder-gouden-zinnen.ts:135 (ZIN.samenKaartKlaar) |
| 362 | Ja, op die dagen is er geen school. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 363 | Ja, op het bordje staat {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 364 | Ja, van {getal} tel je maar {n} {verder/terug} tot de {doel}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 365 | Ja, van de {a} {blijft/blijven} er {uitkomst} over. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 366 | Ja, van klein naar groot: {rij getallen}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 367 | Ja, van maandag tot en met zondag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 368 | Ja, van smal naar breed. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 369 | Ja, vlak {na/voor} de {anker}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 370 | Ja, voor maandag komt zondag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 371 | Ja, voor nummer {buur} komt nummer {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 372 | Ja, ze zijn allebei 8 hokjes groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 373 | Ja, ze zijn allebei even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 374 | Ja, ze zijn even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 375 | Ja, zo gaan ze van klein naar groot. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 376 | Ja, zo klopt het patroon weer. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:391 (ZIN.samenKlaar) |
| 377 | Ja, zo ver sprong het raketje. | 1 | getallenlijn | uitleg: na de kleine stap (kind tikte de 3) | squla-getallenlijn-gouden-zinnen.ts:294 (ZIN.uitlegSamenNa) |
| 378 | Je hebt {som} gemaakt met de {a} en de {b}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin | squla-plussommen-extra-zinnen.ts:101 (SOMREACTIE) |
| 379 | Je hebt 5 gesplitst in 1 en 4. | 1 | splitsen | uitleg: kind deed de kleine stap | squla-splitsen-gouden-zinnen.ts:187 (ZIN.uitlegRestKlaar) |
| 380 | Je hebt de som 3 + 2 = 5 gemaakt. | 1 | splitsen-extra | goed in 1 keer, na de lofzin (de som) | squla-splitsen-extra-zinnen.ts:79 (ZIN.somGoed) |
| 381 | Je hebt van 4 een 3 gemaakt. | 1 | splitsen-extra | uitleg: kind deed de kleine stap | squla-splitsen-extra-zinnen.ts:64 (ZIN.a2Klaar) |
| 382 | Je koos {het} {ding} met {het meeste/minste} {wat}. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:261 (GOEDREACTIE (meest/minst)) |
| 383 | Je koos {het} {ding} met {meer/minder} {wat}. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:268 (GOEDREACTIE (meer/minder)) |
| 384 | Je koos het goede getal. Er liggen {n} kralen. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 385 | Je telde {n} blaadjes. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 386 | Je tikte het goede getal aan: {n}. _(robot)_ | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 387 | Je tikte op geen enkele andere munt. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 388 | Je zette {n} {fruit} neer. | 1 | tellen-extra | goed in 1 keer, na de lofzin (zelf neerzetten) | squla-tellen-extra-zinnen.ts:178 (MAAKREACTIE) |
| 389 | Je zette de delen andersom. Dat mag ook! | 1 | splitsen-extra | goed, maar de delen andersom (na de lofzin) | squla-splitsen-extra-zinnen.ts:93 (ZIN.omgedraaid5) |
| 390 | Jouw antwoord klopt: het zijn {n} kralen. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:156 (TELREACTIE (kralen)) |
| 391 | Kaartje 2 is alleen gedraaid. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 392 | Kijk, {totaal} is {a} en {b}. Dat hebben we samen gedaan. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:223 (ZIN.samenHuisKlaar) |
| 393 | Kijk, 10 is {a} en {b}. Dat hebben we samen gedaan. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:234 (ZIN.samenTienKlaar) |
| 394 | Kijk, daar {is/zijn} ze: {n} {dingen}. Jij had het goed. | 1 | rekenmix3 | eerste vraag goed: na natellen (kind tikte door) | squla-rekenmix3-gouden-zinnen.ts:287 (RM3.natellenKlaarSnel) |
| 395 | Kijk, de 12 staat aan de bovenkant. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 396 | Kijk, de 6 staat aan de onderkant. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 397 | Kijk, elk huisje is nu vol. Dat hebben we samen gedaan. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:240 (ZIN.samenParenKlaar) |
| 398 | Kijk, zo hoort het: {a} + {b} = {som}. | 1 | plussommen | na samen doen (kind deed de laatste stap) | squla-plussommen-gouden-zinnen.ts:224 (ZIN.somKlaar) |
| 399 | Kijk: {a} + {b} = {som}. | 1 | plussommen-extra | na samen doen (kind zette de tegel) | squla-plussommen-extra-zinnen.ts:72 (ZIN.samenGoed) |
| 400 | Klein, groter, het grootst. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 401 | Klopt, {n} {fruit}. | 1 | tellen-extra | goed in 1 keer, na de lofzin (zelf neerzetten) | squla-tellen-extra-zinnen.ts:178 (MAAKREACTIE) |
| 402 | Klopt, {n} samen. | 1 | tellen-extra | goed in 1 keer, na de lofzin (2 soorten) | squla-tellen-extra-zinnen.ts:177 (TELREACTIE_TWEE) |
| 403 | Klopt, er zijn er {n}. | 1 | tellen-extra | goed in 1 keer, na de lofzin | squla-tellen-extra-zinnen.ts:175 (TELREACTIE) |
| 404 | Klopt, het is een {getal}. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (welk getal) | squla-plussommen-extra-zinnen.ts:57 (ZIN.getalGoed) |
| 405 | Maandag hangt vooraan in de trein. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 406 | Maandag is de eerste dag van de week. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 407 | Met de plusknop tel je steeds op. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:244 (goedReactie (intro-optellen)) |
| 408 | Met meer stippen wordt het totaal groter. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:222 (goedReactie (intro-totaal)) |
| 409 | Mooi, daar ligt 1 pion. | 1 | splitsen | uitleg: kind deed de kleine stap | squla-splitsen-gouden-zinnen.ts:176 (ZIN.uitlegEenKlaar) |
| 410 | Mooi, er staan 4 stippen. | 1 | splitsen-extra | uitleg: kind deed de kleine stap | squla-splitsen-extra-zinnen.ts:60 (ZIN.a1Klaar) |
| 411 | Mooi, ze liggen nu van {klein} naar {groot}. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 412 | Morgen is het {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 413 | Na de {getal - 1} komt de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 414 | Na de 10 komt de 11. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 415 | Na de 12 begint de klok weer bij de 1. | 1 | klok | uitleg (Nee-route): na de lofzin bij goed | squla-klok-gouden-zinnen.ts:510-642 (UITLEG naGoed) |
| 416 | Na zondag begint er een nieuwe week. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 417 | Nu liggen ze allebei rechtop. Je ziet het: ze zijn even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 418 | Nu liggen ze allebei rechtop. Ze zijn even groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 419 | Nu liggen ze van {klein} naar {groot}. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 420 | Nu staan de {dingen} van klein naar groot. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 421 | Nummer {getal} past precies. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 422 | Op de grootste tafel is nog plek over. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 423 | Op deze kaart liggen de meeste koekjes. | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 424 | Op het bordje hoort {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 425 | Op maandag begint de school weer. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 426 | Op zaterdag en zondag is er geen school. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 427 | Perfect, alle vakjes zijn vol. | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 428 | Precies zoals op het lijstje. | 1 | tellen-extra | goed in 1 keer (lijstje; zonder lofzin ervoor) | squla-tellen-extra-zinnen.ts:179 (LIJSTREACTIE) |
| 429 | Precies, {buiten} buiten en {binnen} in {de doos}. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 430 | Precies, {dag erna} komt direct na {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:239 (ZIN.samenNaKlaar) |
| 431 | Precies, {dag erna} komt meteen na {dag}. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:242 (ZIN.samenNaKlaar) |
| 432 | Precies, {dag ervoor} komt direct voor {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:241 (ZIN.samenVoorKlaar) |
| 433 | Precies, {dag} is morgen. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 434 | Precies, {dag} is weekend. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag)) |
| 435 | Precies, {dag} was gisteren. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 436 | Precies, {dit ding} is {woord}. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 437 | Precies, {kleinste} hangt over de minste tegels. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 438 | Precies, {n} {fruit}. | 1 | tellen-extra | goed in 1 keer, na de lofzin (zelf neerzetten) | squla-tellen-extra-zinnen.ts:178 (MAAKREACTIE) |
| 439 | Precies, {totaal} is {a} en {b}. | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 440 | Precies, {wezen} staat bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 441 | Precies, 7 dagen in een week. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 442 | Precies, blauw en geel hebben allebei 8 hokjes. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 443 | Precies, daar hoort huis {getal}. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 444 | Precies, daar ligt {de munt/het briefje}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:205 (ZIN.samenWaarKlaar) |
| 445 | Precies, daar rijdt {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:226 (ZIN.samenTikKlaar) |
| 446 | Precies, daar staat {wezen}. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 447 | Precies, daar staat het raketje. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 448 | Precies, daar staat huis {getal}. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 449 | Precies, daar zit het {meest/minst} op. | 1 | rekenmix2 | na samen doen (kind deed de laatste stap) | squla-rekenmix2-gouden-zinnen.ts:227-233 (ZIN.samenKlaar) |
| 450 | Precies, daarvoor komt {dag ervoor}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 451 | Precies, dat is het weekend. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 452 | Precies, dat stukje zit op zijn plek. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:407 (ZIN.samenPuzzelKlaar) |
| 453 | Precies, dat zijn de 2 dagen van het weekend. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:275 (ZIN.samenWeekend2Klaar) |
| 454 | Precies, dat zijn ze alle {n}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:255 (geldReactie (munten zoeken)) |
| 455 | Precies, de kleinste tafel ligt vooraan. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 456 | Precies, de vorige week eindigde met zondag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 457 | Precies, de week begint met maandag. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:224 (ZIN.samenEersteKlaar) |
| 458 | Precies, de week eindigt met zondag. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:227 (ZIN.samenLaatsteKlaar) |
| 459 | Precies, de week heeft 7 dagen. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:252 (ZIN.samenWeekKlaar) |
| 460 | Precies, dit is {bedrag} {euro/cent}. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 461 | Precies, dit is {bedrag} euro. | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 462 | Precies, dit is {dag}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 463 | Precies, eerst de kleinste en als laatste de grootste. | 1 | rekentaal | na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 464 | Precies, elke mat heeft {n} stukken. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 465 | Precies, er komt steeds 1 bij. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 466 | Precies, gisteren was {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 467 | Precies, het is {uur} uur. | 1 | klok | goed in 1 keer, na de lofzin (1 op de 3 klokken) | squla-klok-gouden-zinnen.ts:98 (KLOKREACTIE) |
| 468 | Precies, het kaartje is alleen gedraaid. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 469 | Precies, het plaatje is heel. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 470 | Precies, het raketje staat bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 471 | Precies, het raketje staat ongeveer bij de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 472 | Precies, het smalste muurtje ligt vooraan. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 473 | Precies, het zijn {n} blaadjes. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 474 | Precies, maandag is de eerste dag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 475 | Precies, morgen is {dag}. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:267 (ZIN.samenGmKlaar) |
| 476 | Precies, na de 10 komt de 11. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 477 | Precies, nu heb je het hele weekend. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 478 | Precies, nu is het patroon weer heel. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:391 (ZIN.samenKlaar) |
| 479 | Precies, nu liggen ze goed. | 1 | getallenlijn | na samen doen (kind deed de laatste stap) | squla-getallenlijn-gouden-zinnen.ts:394 (ZIN.samenKlaar) |
| 480 | Precies, nu rijden alle dagen weer mee. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:256 (ZIN.samenMistKlaar) |
| 481 | Precies, nu rijdt {dag} weer mee. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 482 | Precies, nu zijn ze er alle {n}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:227 (ZIN.samenBelKlaar) |
| 483 | Precies, nummer {getal}. | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 484 | Precies, op {dag} is er geen school. | 1 | dagen | na samen doen (kind deed de laatste stap) | squla-dagen-gouden-zinnen.ts:272 (ZIN.samenWeekendKlaar) |
| 485 | Precies, op {die} {ding} zit het {meest/minst}. | 1 | rekenmix2 | goed in 1 keer, na de lofzin | squla-rekenmix2-gouden-zinnen.ts:261 (GOEDREACTIE (meest/minst)) |
| 486 | Precies, op die dagen is er geen school. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:233 (ZIN.samenWelkeKlaar) |
| 487 | Precies, tot daar sprong het raketje. | 1 | getallenlijn | uitleg: na de kleine stap (kind tikte de 3) | squla-getallenlijn-gouden-zinnen.ts:294 (ZIN.uitlegSamenNa) |
| 488 | Precies, zaterdag en zondag zijn vrij. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 489 | Precies, zaterdag en zondag: 2 dagen. | 1 | tijd | na samen doen (kind deed de laatste stap) | squla-tijd-gouden-zinnen.ts:251 (ZIN.samenWeekendKlaar) |
| 490 | Precies, zo gaat de ketting verder. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 491 | Precies, zo is de ketting af. | 1 | vormen | na samen doen (kind deed de laatste stap) | squla-vormen-gouden-zinnen.ts:401 (ZIN.samenKettingKlaar) |
| 492 | Precies, zo loopt het patroon door. | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 493 | Precies, zo staan ze goed. | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 494 | Precies, zondag is de laatste dag. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 495 | Precies, zoveel {zat/zaten} er verstopt. | 1 | rekenmix3 | goed in 1 keer, na de lofzin | squla-rekenmix3-gouden-zinnen.ts:300 (SPLITSREACTIE_3) |
| 496 | Precies: {totaal} is {a} en {b}. | 1 | splitsen-extra | goed in 1 keer, na de lofzin | squla-splitsen-extra-zinnen.ts:134 (SPLITSREACTIE) |
| 497 | Precies! {Reden}. | 1 | rekentaal | na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 498 | Precies! Het is {bedrag} {euro/cent}. | 1 | geld | na samen doen (kind deed de laatste stap) | squla-geld-gouden-zinnen.ts:220 (ZIN.samenWatKlaar) |
| 499 | Samen hebben we {totaal} gesplitst in {a} en {b}. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:223 (ZIN.samenHuisKlaar) |
| 500 | Samen hebben we elk huisje vol gemaakt. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:240 (ZIN.samenParenKlaar) |
| 501 | Samen hebben we het gevonden: 10 is {a} en {b}. | 1 | splitsen | na samen doen (kind deed de laatste stap) | squla-splitsen-gouden-zinnen.ts:234 (ZIN.samenTienKlaar) |
| 502 | Samen is het gelukt: dat is huis {getal}. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 503 | Samen is het gelukt: huis {getal} staat erbij. | 1 | huisnummers | na samen doen (kind deed de laatste stap) | squla-huisnummers-gouden-zinnen.ts:202 (ZIN.samenKlaar) |
| 504 | Stippen erbij doen is optellen. | 1 | minsommen | uitleg-rijtje: na de lofzin bij goed | squla-minsommen-gouden-zinnen.ts:244 (goedReactie (intro-optellen)) |
| 505 | Van {getal} tel je maar {n} {verder/terug} tot de {doel}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 506 | Van de {a} {blijft/blijven} er {uitkomst} over. | 1 | minsommen | goed in 1 keer, na de lofzin | squla-minsommen-gouden-zinnen.ts:291 (minReactie (gewoon)) |
| 507 | Van de {a} {ging/gingen} er {b} weg. Er {blijft/blijven} er {uitkomst} over. | 1 | minsommen | na samen doen (kind deed de laatste stap) | squla-minsommen-gouden-zinnen.ts:153 (ZIN.samenKlaar) |
| 508 | Van klein naar groot: {rij getallen}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 509 | Van smal naar breed. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 510 | Vlak {na/voor} de {anker} staat de {getal}. | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 511 | Voor {dag} is het {dag ervoor}. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 512 | Voor maandag was het zondag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 513 | We hebben {n} kralen geteld. Dat is het goede getal. | 1 | meer-minder | na samen tellen (kind tikte mee) | squla-meer-minder-gouden-zinnen.ts:125 (ZIN.samenKlaar) |
| 514 | We hebben alle blaadjes geteld. De tafel is {n} blaadjes groot. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 515 | We hebben alle stippen geteld. {a} + {b} = {som}. | 1 | plussommen | na samen tellen (kind tikte mee) | squla-plussommen-gouden-zinnen.ts:205 (ZIN.stippenKlaar) |
| 516 | We hebben ze allemaal geteld. {a} + {b} = {som}. | 1 | plussommen | na samen tellen (kind tikte mee) | squla-plussommen-gouden-zinnen.ts:196 (ZIN.samenKlaar) |
| 517 | Zaterdag en zondag horen bij het weekend. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 518 | Zaterdag en zondag: dat zijn 2 dagen. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 519 | Ze zien er anders uit, maar ze zijn even groot. | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 520 | Zie je, {a} en nog {b} is {som}. _(robot)_ | 1 | plussommen | goed in 1 keer, na de lofzin | squla-plussommen-gouden-zinnen.ts:245 (PLUSREACTIE) |
| 521 | Zie je, {dag ervoor} is de dag ervoor. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:307 (dagenReactie (dag ervoor)) |
| 522 | Zie je, {dag} komt over 1 dag. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:314 (dagenReactie (morgen)) |
| 523 | Zie je, {dag} was 1 dag geleden. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:313 (dagenReactie (gisteren)) |
| 524 | Zie je, {dit ding} is {woord}. _(robot)_ | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:382 (rekenReactie (kies)) |
| 525 | Zie je, {getal} is het grootst. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:440 (lijnReactie (meer)) |
| 526 | Zie je, {grootste} is groter dan {kleinste}. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:412 (metenReactie (schilderijen)) |
| 527 | Zie je, {totaal} is {a} en nog {b}. _(robot)_ | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:250-255 (SPLITSREACTIE_WARM) |
| 528 | Zie je, {wezen} hoort bij de {getal}. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:447 (lijnReactie (wie staat erbij)) |
| 529 | Zie je, alle huisjes zijn vol. _(robot)_ | 1 | splitsen | goed in 1 keer, na de lofzin | squla-splitsen-gouden-zinnen.ts:257 (PARENREACTIE (3 huisjes)) |
| 530 | Zie je, de {getal} hoort bij het raketje. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:436 (lijnReactie (bij welk getal)) |
| 531 | Zie je, de {getal} ligt het dichtst bij het raketje. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:458 (lijnReactie (ongeveer)) |
| 532 | Zie je, de ene vorm is niet groter dan de andere. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:416 (metenReactie (ruitjes)) |
| 533 | Zie je, de kleinste staat vooraan. _(robot)_ | 1 | rekentaal | goed in 1 keer, na de lofzin | squla-rekentaal-gouden-zinnen.ts:380 (rekenReactie (volgorde)) |
| 534 | Zie je, de week telt 7 dagen. _(robot)_ | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:287 (tijdReactie (dagen in een week)) |
| 535 | Zie je, dit huis heeft nummer {getal}. _(robot)_ | 1 | huisnummers | goed in 1 keer, na de lofzin | squla-huisnummers-gouden-zinnen.ts:239 (huisReactie) |
| 536 | Zie je, elk getal is 1 meer dan het vorige. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:443 (lijnReactie (op volgorde)) |
| 537 | Zie je, elke kraal past in het patroon. _(robot)_ | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:431 (patroonReactie (ketting)) |
| 538 | Zie je, elke tafel is groter dan de vorige. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:417 (metenReactie (tafels)) |
| 539 | Zie je, er hangen weer 7 wagons aan de trein. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:309 (dagenReactie (dag mist)) |
| 540 | Zie je, er is geen gat meer. _(robot)_ | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:432 (patroonReactie (puzzel)) |
| 541 | Zie je, geen getal ligt dichter bij de {doel}. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:454 (lijnReactie (het dichtst bij)) |
| 542 | Zie je, geen mat is groter dan de andere. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:422 (metenReactie (matten)) |
| 543 | Zie je, het breedste muurtje ligt achteraan. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:418 (metenReactie (muurtjes)) |
| 544 | Zie je, het getal op de munt is {bedrag}. _(robot)_ | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:262 (geldReactie (munt)) |
| 545 | Zie je, het getal op het briefje is {bedrag}. _(robot)_ | 1 | geld | goed in 1 keer, na de lofzin | squla-geld-gouden-zinnen.ts:261 (geldReactie (briefje)) |
| 546 | Zie je, het kaartje is niet groter of kleiner geworden. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:419 (metenReactie (kaartjes)) |
| 547 | Zie je, je hebt geen blaadje overgeslagen. _(robot)_ | 1 | meten | goed in 1 keer, na de lofzin | squla-meten-gouden-zinnen.ts:425 (metenReactie (blaadjes tellen)) |
| 548 | Zie je, je vond {dag}. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:299 (dagenReactie (wagon tikken)) |
| 549 | Zie je, je vond allebei de vrije dagen. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:317 (dagenReactie (2 weekenddagen)) |
| 550 | Zie je, je vond de 2 dagen zonder school. _(robot)_ | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:282 (tijdReactie (welke weekenddagen)) |
| 551 | Zie je, maandag is dag 1 van de week. _(robot)_ | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:279 (tijdReactie (eerste dag)) |
| 552 | Zie je, met {de vorm} loopt het patroon door. _(robot)_ | 1 | vormen | goed in 1 keer, na de lofzin | squla-vormen-gouden-zinnen.ts:434 (patroonReactie (keuze)) |
| 553 | Zie je, na de 10 tel je verder: 11. _(robot)_ | 1 | getallenlijn | goed in 1 keer, na de lofzin | squla-getallenlijn-gouden-zinnen.ts:438 (lijnReactie (na de 10)) |
| 554 | Zie je, op {dag} ben je vrij. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:316 (dagenReactie (1 weekenddag)) |
| 555 | Zie je, op de andere kaarten liggen er minder. _(robot)_ | 1 | meer-minder | goed in 1 keer, na de lofzin | squla-meer-minder-gouden-zinnen.ts:163 (drieReactie (koekjes)) |
| 556 | Zie je, op zaterdag en zondag ben je 2 dagen vrij. _(robot)_ | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:281 (tijdReactie (hoeveel weekenddagen)) |
| 557 | Zie je, zondag is dag 7 van de week. _(robot)_ | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 558 | Zie je, zondag is de dag ervoor. _(robot)_ | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |
| 559 | Zie je? In {de doos} {zat/zaten} er {n}. Dat had jij ook gekozen. | 1 | rekenmix3 | eerste vraag goed: na natellen (kind tikte door) | squla-rekenmix3-gouden-zinnen.ts:287 (RM3.natellenKlaarSnel) |
| 560 | Zo is het goed: {n} {fruit}. | 1 | tellen-extra | goed in 1 keer, na de lofzin (zelf neerzetten) | squla-tellen-extra-zinnen.ts:178 (MAAKREACTIE) |
| 561 | Zo is het: {a} + {b} = {som}. | 1 | plussommen | na samen doen (kind deed de laatste stap) | squla-plussommen-gouden-zinnen.ts:224 (ZIN.somKlaar) |
| 562 | Zo is het: {dit ding} is {woord}. | 1 | rekentaal | na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 563 | Zo is het: klein, groter, het grootst. | 1 | rekentaal | na samen doen (kind deed de laatste stap) | squla-rekentaal-gouden-zinnen.ts:101-207, 359-360 (ZIN.samenKlaar) |
| 564 | Zo liggen ze goed: van {klein} naar {groot}. | 1 | meten | na samen doen (kind deed de laatste stap) | squla-meten-gouden-zinnen.ts:349-365 (ZIN.samenKlaar) |
| 565 | Zo past het: {a} + {b} = {som}. | 1 | plussommen-extra | na samen doen (kind zette de tegel) | squla-plussommen-extra-zinnen.ts:72 (ZIN.samenGoed) |
| 566 | Zo schrijf je het: {a} + {b} = 10. | 1 | plussommen-extra | goed in 1 keer, na de lofzin (de som) | squla-plussommen-extra-zinnen.ts:77 (ZIN.somGoed) |
| 567 | Zondag hangt achteraan in de trein. | 1 | tijd | goed in 1 keer, na de lofzin | squla-tijd-gouden-zinnen.ts:280 (tijdReactie (laatste dag)) |
| 568 | Zondag komt direct voor maandag. | 1 | dagen | goed in 1 keer, na de lofzin | squla-dagen-gouden-zinnen.ts:306 (dagenReactie (voor maandag)) |

## Twijfelgevallen (niet meegeteld in A en B)

Deze zinnen klinken als lof, maar gaan niet echt over een goed antwoord. Sara kan zelf kiezen of ze erbij horen.

| Zin | Les | Waarom twijfel | Waar |
|---|---|---|---|
| Goede keuze! | splitsen-extra | lof voor het kiezen van een getal (8 of 9), niet voor een antwoord | squla-splitsen-extra-zinnen.ts:119 |
| Die klopt, maar 1 en 4 vond je al. Zoek een andere manier. | splitsen | goed, maar al gevonden; daarna moet het kind opnieuw | squla-splitsen-gouden-zinnen.ts:196 |
| De groene lijnen kloppen. | plussommen | bij verbinden als een deel fout is | squla-plussommen-gouden.tsx:959 |
| Wat goed! We beginnen met 2 klokken. / Mooi! Dan proberen we er eerst 2. / Fijn! Dan kijken we eerst of het lukt. | klok | lof voor "Ja" zeggen bij de startvraag, niet voor een antwoord | squla-klok-gouden-zinnen.ts:207 |
| Fijn! Laat maar zien wat je kunt. (en "Laat maar zien!") | getallenlijn | idem, startvraag | squla-getallenlijn-gouden-zinnen.ts:239 |
| Fijn! Dan begin jij maar. | splitsen | idem, startvraag | squla-splitsen-gouden-zinnen.ts:159 |
| Dit heb je al eens heel goed gedaan. We gaan meteen oefenen. | alle 21 | bij terugkomen in een les die al perfect was | eindzinnen.ts:55 |
| Weetjes na een goede klok ("De zon schijnt overdag.", "De maan zie je als het donker wordt.", "Vroeg in de ochtend begint de dag.") | klok | komen na de lofzin, maar zijn een weetje, geen lof | squla-klok-gouden-zinnen.ts:595-602 |

## Staat in de code, maar wordt nu niet gezegd

Deze lijsten bestaan nog, maar de lessen gebruiken ze niet meer. Daarom staan ze niet in A of B.

- `EINDE` ("Goed gedaan!", "Wat heb jij goed gewerkt!", …) in squla-klok-gouden-zinnen.ts:108: vervangen door de
  eindzinnen van het nieuwe eindscherm (eindzinnen.ts).
- De slotzinnen (`slot`, bijvoorbeeld "Mooi gewerkt! Je weet nu hoe de week loopt.", "Knap, hoor! …") in alle
  zinnenbestanden: vervangen door het nieuwe eindscherm.
- `eindAllesGoed` en `eindGewoon` in squla-tellen-extra-zinnen.ts:154-155 ("Wauw, jij had alles in 1 keer goed!"):
  niet meer gebruikt; tellen-extra gebruikt nu ook eindzinnen.ts.
- Oude reactierijtjes die de les niet meer kiest: `TELREACTIE` in squla-rekenmix-gouden-zinnen.ts:184 en
  squla-rekenmix4-gouden-zinnen.ts:205 (de les gebruikt TELREACTIE_RM en TELREACTIE_4), `SPLITSREACTIE` in
  squla-rekenmix3-gouden-zinnen.ts:140 (de les gebruikt SPLITSREACTIE_3), en `TELREACTIE` van squla-tellen-zinnen-v1.ts
  (de gouden les Tellen gebruikt TELREACTIE_WARM).
- `EINDZINNEN.weinig` (onder 40% goed) bevat bewust geen lof en staat daarom niet in de lijst.

## Wat ik niet zeker weet

- Of elke zin echt te horen is hangt af van de vraag: sommige zinnen komen alleen bij 1 soort vraag of maar 1 keer
  per les. Ik heb niet nagespeeld of elke vraag-soort ook echt in de les voorkomt.
- Bij Tellen, Rekenmix 1, 3 en 4 telt Bliepo na bij de eerste vraag ("En 5! Dat had jij ook gekozen."). Ik heb die als
  lof meegeteld, omdat ze het goede antwoord van het kind bevestigen.
- "Samen klaar"-zinnen zonder lofwoord (bijvoorbeeld "En 8! Zoveel kralen zijn het.") heb ik meegeteld als lof na
  hulp, omdat het kind daar de laatste stap zelf deed. Zinnen waarin Bliepo het zelf afmaakt ("Kijk, ik …") niet.
- In Rekenmix 1 en 4 staat "En het laatste is …" bij het-woorden (bijvoorbeeld potlood); ik schreef het als "En de
  laatste is {n}.".
- De klok-reactie ("Ja, het is precies 7 uur.") komt alleen bij 1 op de 3 klokken.
- De exacte kans per zin heb ik niet uitgerekend; "vaakst" betekent hier: in de meeste lijsten.

## Controle per les (21 lessen)

Gecontroleerd met grep in elke les op: `lofZinnen`, `lofZin`, `bevestig`, `B.lof`, `kies(l, LOF/BEVESTIG/NAAM_LOF)`,
alle `…REACTIE…`-rijtjes, `goedReactie`, `proefGoed`, `naGoed`, `uitlegWaarom`, alle sleutels die eindigen op
`Klaar` of `Goed`, `moeilijkerLof`, en losse lofwoorden (ja, goed, knap, mooi, super, klopt, precies, inderdaad,
gevonden, gelukt, perfect, top, wauw, raak, groen) in alle gouden les- en zinnenbestanden. Elke plek waar de les na
een goed antwoord iets zegt, staat hierboven of bij de twijfelgevallen.

"Algemeen (A)" = 79 gedeelde zinnen, plus wat die les extra heeft (klok: moeilijk, snel en proef; getallenlijn:
proef; splitsen: proef en "Ja, dat klopt!"; plussommen-extra: "{naam}, je snapt het al goed."). "Bij de vraag (B)" =
de zinnen die bij de vragen van die les passen. "Lijsten" = hoeveel lijsten de les gebruikt (gedeelde lijsten meegeteld).

| Les | Algemeen (A) | Bij de vraag (B) | Totaal | Lijsten |
|---|---|---|---|---|
| dagen | 79 | 90 | 169 | 27 |
| geld | 79 | 30 | 109 | 15 |
| getallenlijn | 82 | 65 | 147 | 20 |
| huisnummers | 79 | 18 | 97 | 11 |
| klok | 89 | 15 | 104 | 14 |
| meer-minder | 79 | 20 | 99 | 13 |
| meten | 79 | 69 | 148 | 19 |
| minsommen | 79 | 19 | 98 | 15 |
| plussommen | 79 | 18 | 97 | 15 |
| plussommen-extra | 80 | 16 | 96 | 15 |
| rekenmix1 | 79 | 17 | 96 | 13 |
| rekenmix2 | 79 | 20 | 99 | 13 |
| rekenmix3 | 79 | 15 | 94 | 13 |
| rekenmix4 | 79 | 17 | 96 | 13 |
| rekentaal | 79 | 19 | 98 | 12 |
| splitsen | 81 | 23 | 104 | 20 |
| splitsen-extra | 79 | 18 | 97 | 20 |
| tellen | 79 | 18 | 97 | 13 |
| tellen-extra | 79 | 28 | 107 | 16 |
| tijd | 79 | 62 | 141 | 23 |
| vormen | 79 | 28 | 107 | 15 |
