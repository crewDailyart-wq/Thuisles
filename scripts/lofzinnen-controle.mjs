#!/usr/bin/env node
/* Lofzinnen-controle (S91, LOFZINNEN.md), 2 dec 2026.
   Loopt output/nakijken/ronde4/lof/<les>-GOED|-BIJNA|-ALLEFOUT/<les>/schermen.txt na en meldt per run ✓ of ✗.
   Alleen lezen en rapporteren: past niets in de lessen aan.
   Let op: schermen.txt bevat alleen wat er in beeld stond op de fotomomenten (vraag, Verder-knop, eindscherm, F16).
   Een lofzin die Bliepo alleen kort zei tussen 2 foto's in, ziet dit script niet.
   Gebruik: node scripts/lofzinnen-controle.mjs [map]   (LESSEN=a,b om de verwachte lessen op te geven) */
import { readFileSync, existsSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAP = process.argv[2] ?? "output/nakijken/ronde4/lof";
const NAAM = "Testkind";
const STANDEN = ["GOED", "BIJNA", "ALLEFOUT"];

/* 1. De lijst uit LOFZINNEN.md: categorie-nummer, naam en zinnen. */
const md = readFileSync("LOFZINNEN.md", "utf8");
const cats = [];
for (const r of md.split("\n")) {
  const m = r.match(/^(\d+)\.\s+\*\*(.+?):\*\*\s*(.+)$/);
  if (!m) continue;
  const zinnen = m[3].split(" / ").map((z) => z.replace(/\s*\((alleen|hooguit)[^)]*\)\s*$/, "").trim()).filter(Boolean);
  cats.push({ nr: Number(m[1]), naam: m[2].trim(), zinnen });
}
const LIJST = []; // { zin (ingevuld), cat }
for (const c of cats) for (const z of c.zinnen) LIJST.push({ zin: z.replace("{naam}", NAAM), cat: c.nr });
LIJST.sort((a, b) => b.zin.length - a.zin.length); // langste eerst: "Ja, dat klopt helemaal!" vóór "Dat klopt helemaal!"
const catNaam = Object.fromEntries(cats.map((c) => [c.nr, c.naam]));

/* Maximaal aantal keer per les per categorie (uit LOFZINNEN.md). */
const MAX_CAT = { 2: 2, 5: 1, 6: 1, 13: 1 };

const LOFWOORD = /\b(goed|knap|super|mooi|prima|top|netjes|klopt|precies|juist|uitstekend|bezig|gelukt|vlot|hartstikke|fijn|toppie|geweldig|fantastisch|knapperd|bravo|allemaal meteen)\b/i;
const OPDRACHT = /\b((be)?kijk\b|precies (een|op|om)\b|let goed|het goede|de goede|goede (plek|antwoord)|sleep|tik|zet |zoek|kies|probeer|welke|hoeveel)\b/i;
const ROBOT = [
  [/\bgeheugen\w*/i, "geheugen"],
  [/\bscherm\w*\b[^.!?]*\bgroen|\bgroen\w*\b[^.!?]*\bscherm/i, "groen scherm"],
  [/\brobot\w*/i, "robot"],
  [/\bbrein\w*/i, "brein"],
  [/\bbatterij\w*/i, "batterij"],
  [/\b(piep|bliep|biep)\w*\b/i, "robotgeluid"],
];

/* Tekst uit schermen.txt halen: Bliepo-regels en F16-regels ("tekst" en "gezegd"). */
function momenten(bestand) {
  const uit = [];
  let vorige = null;
  for (const r of readFileSync(bestand, "utf8").split("\n")) {
    const delen = r.split("\t");
    if (delen.length < 2) continue;
    let teksten = [];
    if (delen[1].startsWith("Bliepo: ")) teksten = [delen[1].slice(8)];
    else if (delen[1].startsWith("F16: ")) {
      try {
        const j = JSON.parse(delen[1].slice(5));
        teksten = [[j.tekst, j.gezegd].filter(Boolean).join(" | ")];
      } catch {}
    } else if (delen[1].startsWith("na 3 stipjes: ")) teksten = [delen[1].slice(14)];
    for (const t of teksten) {
      if (!t || t === vorige) continue; // zelfde scherm 2 keer gefotografeerd = 1 moment
      vorige = t;
      uit.push({ foto: delen[0], tekst: t, eind: (delen[2] ?? "").includes("alleen in de tekening") });
    }
  }
  return uit;
}

/* Eén moment ontleden: welke lijstzinnen staan erin, wat blijft er lof-achtig over. */
function ontleed(tekst) {
  const stukken = [...new Set(tekst.split(/\s+[|/]\s+/).map((s) => s.trim()).filter(Boolean))];
  const lijst = [];
  const los = [];
  for (let s of stukken) {
    for (const l of LIJST) {
      let i = s.indexOf(l.zin);
      while (i >= 0) {
        const voor = i === 0 ? " " : s[i - 1];
        if (/[\s"'(]/.test(voor)) {
          lijst.push(l);
          s = s.slice(0, i) + " \u0000 " + s.slice(i + l.zin.length);
          i = s.indexOf(l.zin);
        } else i = s.indexOf(l.zin, i + 1);
      }
    }
    for (const zin of s.split(/(?<=[.!?])\s+|\u0000/).map((z) => z.trim()).filter(Boolean)) {
      if (zin === NAAM) continue;
      if (zin.includes("?")) continue;
      if (/^Ja\b/.test(zin) || (LOFWOORD.test(zin) && !OPDRACHT.test(zin))) los.push(zin);
    }
  }
  return { lijst, los };
}

/* Welke runs verwachten we? Uit de mappen en logboeken (of LESSEN=...). */
const namen = existsSync(MAP) ? readdirSync(MAP) : [];
const lessen = new Set((process.env.LESSEN ?? "").split(",").filter(Boolean));
for (const n of namen) {
  const m = n.match(/^(.+)-(GOED|BIJNA|ALLEFOUT)(\.log)?$/);
  if (m) lessen.add(m[1]);
}

const regels = [];
const handmatig = [];
const overgeslagen = [];
let nGoed = 0, nFout = 0;
const zeg = (s) => regels.push(s);

for (const les of [...lessen].sort()) {
  for (const stand of STANDEN) {
    const run = `${les}-${stand}`;
    const bestand = join(MAP, run, les, "schermen.txt");
    const log = join(MAP, `${run}.log`);
    const logTekst = existsSync(log) ? readFileSync(log, "utf8") : "";
    if (!existsSync(join(MAP, run))) { overgeslagen.push(`${run}: nog niet gedaan (geen map)`); continue; }
    if (!existsSync(bestand)) { overgeslagen.push(`${run}: geen schermen.txt`); continue; }
    if (!logTekst.includes("Speelcontrole:")) { overgeslagen.push(`${run}: nog bezig (logboek niet af)`); continue; }

    const ms = momenten(bestand);
    const redenen = [];
    const notities = [];
    const telZin = new Map();
    const telCat = new Map();
    let naam = 0;
    for (const m of ms) {
      const { lijst, los } = ontleed(m.tekst);
      for (const l of lijst) {
        telZin.set(l.zin, (telZin.get(l.zin) ?? 0) + 1);
        telCat.set(l.cat, (telCat.get(l.cat) ?? 0) + 1);
        if (l.zin.includes(NAAM)) naam++;
      }
      for (const z of los) {
        if (z.includes(NAAM)) naam++;
        handmatig.push(`${run} (${m.foto}): "${z}"`);
      }
      for (const [re, wat] of ROBOT) {
        const t = m.tekst.replace(/\bBliepo\w*/g, "");
        if (re.test(t)) redenen.push(`robotzin (${wat}) in ${m.foto}: "${m.tekst}"`);
      }
    }
    // 2. Geen lofzin 2 keer
    for (const [z, n] of telZin) if (n > 1) redenen.push(`lofzin ${n} keer in de les: "${z}"`);
    // 3. Naam hooguit 2 keer
    if (naam > 2) redenen.push(`naam "${NAAM}" ${naam} keer in een lofzin (max 2)`);
    // extra uit LOFZINNEN.md: categorieën met een maximum
    for (const [c, max] of Object.entries(MAX_CAT)) {
      const n = telCat.get(Number(c)) ?? 0;
      if (n > max) redenen.push(`categorie ${c} (${catNaam[c]}) ${n} keer (max ${max})`);
    }
    // 5. Eindscherm
    const eind = [...ms].reverse().find((m) => m.eind) ?? ms[ms.length - 1];
    if (!eind) redenen.push("geen eindscherm gevonden");
    else {
      const { lijst, los } = ontleed(eind.tekst);
      const ec = new Set(lijst.map((l) => l.cat));
      if (stand === "GOED" && !ec.has(9)) redenen.push(`eindscherm geen zin uit categorie 9: "${eind.tekst}"`);
      if (stand === "BIJNA" && !ec.has(4) && !ec.has(8)) redenen.push(`eindscherm geen zin uit categorie 4 of 8: "${eind.tekst}"`);
      if (stand === "ALLEFOUT" && (lijst.length || los.length)) redenen.push(`eindscherm geeft lof bij alles fout (<40%): "${eind.tekst}"`);
    }
    // Categorie 9 alleen op het eindscherm
    for (const m of ms) if (m !== eind && ontleed(m.tekst).lijst.some((l) => [4, 8, 9].includes(l.cat))) notities.push(`eindzin al vóór het eind (${m.foto})`);
    if (/^✗ /m.test(logTekst)) notities.push("speelcontrole zelf gaf ✗ (zie logboek)");

    const lofTotaal = [...telZin.values()].reduce((a, b) => a + b, 0);
    if (redenen.length) {
      nFout++;
      zeg(`✗ ${run}`);
      for (const r of redenen) zeg(`    - ${r}`);
    } else {
      nGoed++;
      zeg(`✓ ${run}`);
    }
    zeg(`    (${ms.length} momenten, ${lofTotaal} lijstzinnen gezien, naam ${naam}x, eind: "${eind?.tekst ?? "-"}")`);
    for (const n of notities) zeg(`    let op: ${n}`);
  }
}

const uit = [
  `LOF-CONTROLE (S91, LOFZINNEN.md) — ${new Date().toLocaleString("nl-NL")}`,
  `Lijst gelezen: ${LIJST.length} zinnen in ${cats.length} categorieën.`,
  `Runs: ${nGoed} ✓, ${nFout} ✗, ${overgeslagen.length} overgeslagen.`,
  "Let op: alleen wat op de foto-momenten in beeld stond. Lof die Bliepo tussen 2 foto's zei, is niet gezien.",
  "",
  ...regels,
  "",
  "OVERGESLAGEN",
  ...(overgeslagen.length ? overgeslagen.map((s) => `  ${s}`) : ["  (geen)"]),
  "",
  "NIET IN LIJST, HANDMATIG KIJKEN (inhoudelijke feedback is toegestaan)",
  ...(handmatig.length ? [...new Set(handmatig)].map((s) => `  ${s}`) : ["  (geen)"]),
  "",
];
if (existsSync(MAP) && statSync(MAP).isDirectory()) writeFileSync(join(MAP, "LOF-CONTROLE.txt"), uit.join("\n"));
console.log(uit.join("\n"));
process.exitCode = nFout ? 1 : 0;
