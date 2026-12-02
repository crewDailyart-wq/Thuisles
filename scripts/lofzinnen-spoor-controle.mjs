#!/usr/bin/env node
/* Lofzinnen-spoorcontrole (S91, LOFZINNEN.md; S90, nee-zinnen.ts), 2 dec 2026.
   Leest per stand het logboek <map>/<STAND>.log (GOED, BIJNA, NEE, LEZEN, ALLEFOUT) en daarin per les de regel
   `ALLEZINNEN <les-id> ["zin1","zin2",...]`: alles wat in Bliepo's tekstvak stond, in volgorde (ruw spoor).
   Alleen lezen en rapporteren: past niets in de lessen aan.
   Gebruik: node scripts/lofzinnen-spoor-controle.mjs [map]   (standaard output/nakijken/ronde4/spoor)
   Uitvoer: <map>/SPOOR-CONTROLE.txt (en op het scherm). Exitcode 1 als er een ✗ is.

   Hoe het spoor wordt gelezen:
   - Een lege stap telt niet; staat dezelfde tekst 2 keer direct achter elkaar (even leeg ertussen), dan is dat 1 moment.
   - Groeit de tekst (oude zinnen blijven staan, er komt iets bij), dan telt alleen wat er nieuw bij kwam.
   Zo telt een herhaling alleen als Bliepo de zin echt opnieuw zei. */
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAP = process.argv[2] ?? "output/nakijken/ronde4/spoor";
const NAAM = "Testkind";
const STANDEN = ["GOED", "BIJNA", "NEE", "LEZEN", "ALLEFOUT"];
const ROOT = new URL("..", import.meta.url).pathname;

/* 1. De lijst uit LOFZINNEN.md. */
const md = readFileSync(join(ROOT, "LOFZINNEN.md"), "utf8");
const cats = [];
for (const r of md.split("\n")) {
  const m = r.match(/^(\d+)\.\s+\*\*(.+?):\*\*\s*(.+)$/);
  if (!m) continue;
  const zinnen = m[3].split(" / ").map((z) => z.replace(/\s*\((alleen|hooguit)[^)]*\)\s*$/, "").trim()).filter(Boolean);
  cats.push({ nr: Number(m[1]), naam: m[2].replace(/\s*\(.*$/, "").trim(), zinnen });
}
const LIJST = [];
for (const c of cats) for (const z of c.zinnen) LIJST.push({ zin: z.replaceAll("{naam}", NAAM), cat: c.nr });
LIJST.sort((a, b) => b.zin.length - a.zin.length); // langste eerst
const catNaam = Object.fromEntries(cats.map((c) => [c.nr, c.naam]));
const MAX_CAT = { 2: 2, 5: 1, 6: 1, 13: 1 };

/* 2. De Nee-zinnen uit nee-zinnen.ts. */
const neeTs = readFileSync(join(ROOT, "src/components/les/lessen/nee-zinnen.ts"), "utf8");
const NEE = [...neeTs.matchAll(/Z\("([^"]+)"(,\s*true)?\)/g)].map((m) => ({ t: m[1], voor: !!m[2] }));

/* 3. Patronen. */
const ROBOT = [
  [/\bgeheugen\w*/i, "geheugen"],
  [/\bscherm\w*\b[^.!?]*\bgroen|\bgroen\w*\b[^.!?]*\bscherm/i, "groen scherm"],
  [/\brobot\w*/i, "robot"],
  [/\bbrein\w*/i, "brein"],
  [/\b(batterij|stroom|opgeladen|opladen|chip|chips|circuit\w*|geprogrammeerd|computer)\b/i, "robot-onderdeel"],
  [/\bmijn (scherm\w*|lampje\w*|antenne\w*|draadje\w*|knopje\w*|motor\w*|wieltje\w*)\b/i, "robotlijf"],
  [/\b(piep\w*|bliep|biep\w*|beep|zoem\w*|ratel\w*)\b/i, "robotgeluid"],
];
const LOFWOORD = /\b(goed|goede antwoord|knap|super|mooi|prima|top|netjes|fijn|toppie|geweldig|fantastisch|hartstikke|uitstekend|bravo|lekker bezig|gelukt|vlot)\b/i;
const OPDRACHT = /\b(kijk (heel )?goed|let (heel )?goed|tik|sleep|kies|zoek|probeer|welke|hoeveel|zet )\b/i;
const BELONING = /\b(sleutel\w*|ster|sterren|sterretje\w*|beloning\w*|punt(en)?|munt(en|je|jes)?)\b/i;

const zinnenVan = (t) => t.split(/(?<=[.!?…])\s+/).map((z) => z.trim()).filter(Boolean);

/* Het ruwe spoor omzetten naar momenten: alleen wat er per stap nieuw bij kwam. */
function momenten(spoor) {
  const uit = [];
  let vorige = null;
  for (const ruw of spoor) {
    const t = (ruw ?? "").replace(/\s+/g, " ").trim();
    if (!t || t === vorige) continue;
    let nieuw = t;
    if (vorige) {
      const a = zinnenVan(vorige), b = zinnenVan(t);
      let i = 0;
      while (i < a.length && i < b.length && a[i] === b[i]) i++;
      if (i > 0) nieuw = b.slice(i).join(" ");
    }
    vorige = t;
    if (nieuw) uit.push({ vol: t, nieuw });
  }
  return uit;
}

/* Een stuk tekst ontleden in een rij delen: {lof} (uit de lijst) of {tekst} (al het andere). */
function ontleed(tekst) {
  const vondsten = [];
  let s = tekst;
  for (const l of LIJST) {
    let i = s.indexOf(l.zin);
    while (i >= 0) {
      const voor = i === 0 ? " " : s[i - 1];
      const na = s[i + l.zin.length] ?? " ";
      if (/[\s"'(]/.test(voor) && /[\s"')]/.test(na)) {
        vondsten.push({ pos: i, eind: i + l.zin.length, l });
        s = s.slice(0, i) + "\u0000".repeat(l.zin.length) + s.slice(i + l.zin.length);
      }
      i = s.indexOf(l.zin, i + 1);
    }
  }
  vondsten.sort((a, b) => a.pos - b.pos);
  const delen = [];
  let p = 0;
  for (const v of vondsten) {
    const tussen = tekst.slice(p, v.pos).trim();
    if (tussen) delen.push({ tekst: tussen });
    delen.push({ lof: v.l });
    p = v.eind;
  }
  const rest = tekst.slice(p).trim();
  if (rest) delen.push({ tekst: rest });
  return delen;
}

const lijktLof = (z) => {
  if (z.includes("?") || /\d/.test(z)) return false;
  if (z === NAAM || /^(Hoi|Hallo|Dag)\b/.test(z) || /^Fijn dat je (er bent|er weer bent)/.test(z)) return false;
  if (/^Wat\b.*!$/.test(z)) return true;
  return LOFWOORD.test(z) && !OPDRACHT.test(z);
};

/* Logboeken lezen. */
const regels = [];
const handmatig = [];
const nietKlaar = [];
let nGoed = 0, nFout = 0;
const zeg = (s) => regels.push(s);

for (const stand of STANDEN) {
  const bestand = join(MAP, `${stand}.log`);
  if (!existsSync(bestand)) { nietKlaar.push(`${stand}: geen logboek`); continue; }
  const runs = [];
  for (const r of readFileSync(bestand, "utf8").split("\n")) {
    const m = r.match(/^ALLEZINNEN (\S+) (\[.*\])\s*$/);
    if (!m) continue;
    let spoor;
    try { spoor = JSON.parse(m[2]); } catch { runs.push({ les: m[1], kapot: true }); continue; }
    // Begint de les in hetzelfde spoor opnieuw (weer "Hoi Testkind!"), dan is dat een nieuwe speelbeurt: apart tellen.
    const starts = [0];
    spoor.forEach((z, i) => { if (i > 0 && new RegExp(`^(Hoi|Hallo|Dag|Welkom)\\b[^.!?]*\\b${NAAM}\\b`).test(z ?? "")) starts.push(i); });
    starts.forEach((s, k) => runs.push({
      les: starts.length > 1 ? `${m[1]} [beurt ${k + 1} van ${starts.length}: les begon opnieuw in hetzelfde spoor]` : m[1],
      spoor: spoor.slice(s, starts[k + 1] ?? spoor.length),
    }));
  }
  if (!runs.length) { nietKlaar.push(`${stand}: nog geen ALLEZINNEN-regels (stand nog niet klaar)`); continue; }
  zeg(`=== ${stand} (${runs.length} lessen) ===`);
  const gezien = new Map();
  for (const run of runs) {
    const n = (gezien.get(run.les) ?? 0) + 1;
    gezien.set(run.les, n);
    const naamRun = n > 1 ? `${run.les} (#${n})` : run.les;
    if (run.kapot) { nFout++; zeg(`✗ ${naamRun}`); zeg(`    - ALLEZINNEN-regel is geen geldige lijst`); continue; }

    const ms = momenten(run.spoor);
    const redenen = [];
    const info = [];
    const telZin = new Map();
    const telCat = new Map();
    let naamLof = 0, lofTotaal = 0;
    const snel = [];
    // De hele rij delen achter elkaar, om "2 lofzinnen direct achter elkaar" te zien (ook over 2 stappen heen).
    let vorigeDeel = null;
    ms.forEach((m, mi) => {
      const delen = ontleed(m.nieuw);
      for (const d of delen) {
        if (d.lof) {
          const { zin, cat } = d.lof;
          lofTotaal++;
          telZin.set(zin, (telZin.get(zin) ?? 0) + 1);
          telCat.set(cat, (telCat.get(cat) ?? 0) + 1);
          if (zin.includes(NAAM)) naamLof++;
          if (cat === 12) {
            snel.push(zin);
            const erbij = [m.nieuw, ms[mi + 1]?.nieuw ?? ""].join(" ");
            if (BELONING.test(erbij.replace(zin, ""))) redenen.push(`snel-lof (cat 12) met een beloning erbij: "${erbij}"`);
          }
          if (vorigeDeel?.lof) {
            const tekst = `2 lofzinnen direct achter elkaar: "${vorigeDeel.lof.zin}" + "${zin}"`;
            // Eindschermzin (cat 4, 8, 9) in een nieuw moment na de lof van de laatste vraag: alleen melden.
            if ([4, 8, 9].includes(cat) && vorigeDeel.mi !== mi) info.push(`${tekst} (eindscherm, ander moment)`);
            else redenen.push(tekst);
          }
          vorigeDeel = { ...d, mi };
        } else {
          const z = d.tekst.replace(/^[,\s]+/, "");
          // Alleen de naam of leestekens tussen 2 lofzinnen telt niet als "andere zin".
          if (!z.replace(new RegExp(`\\b${NAAM}\\b`, "g"), "").replace(/[\s.,!?…"']/g, "")) continue;
          for (const zin of zinnenVan(z)) {
            if (lijktLof(zin)) {
              handmatig.push(`${stand} ${run.les}: "${zin}"`);
              if (zin.includes(NAAM)) naamLof++;
            }
          }
          vorigeDeel = { ...d, mi };
        }
      }
      const t = m.nieuw.replace(/\bBliepo\w*/g, "");
      for (const [re, wat] of ROBOT) if (re.test(t)) redenen.push(`robotzin (${wat}): "${m.nieuw}"`);
    });

    // 1. geen lofzin 2 keer
    for (const [z, k] of telZin) if (k > 1) redenen.push(`lofzin ${k} keer: "${z}"`);
    // 2. naam als lof hooguit 2 keer
    if (naamLof > 2) redenen.push(`naam "${NAAM}" ${naamLof} keer in lof (max 2)`);
    // 3. categorieën met een maximum
    for (const [c, max] of Object.entries(MAX_CAT)) {
      const k = telCat.get(Number(c)) ?? 0;
      if (k > max) redenen.push(`categorie ${c} (${catNaam[c]}) ${k} keer (max ${max})`);
    }
    if (snel.length) info.push(`snel-lof (cat 12) ${snel.length}x: ${snel.map((z) => `"${z}"`).join(", ")}`);
    // 6. stand NEE: na de startvraag een Nee-zin, geen lof
    if (stand === "NEE") {
      const si = ms.slice(0, 4).findIndex((m) => /\bal\b[^?]*\?\s*$/.test(m.nieuw) || /\bal\b[^.!]*\?/.test(m.nieuw));
      if (si < 0) info.push("NEE: geen startvraag (\"... al ...?\") gezien, controle n.v.t.");
      else {
        const na = ms[si + 1]?.nieuw ?? "";
        const nee = NEE.find((z) => na.startsWith(z.t));
        if (!nee) redenen.push(`NEE: zin na de startvraag is geen Nee-zin: "${na}"`);
        else {
          info.push(`NEE-zin: "${nee.t}"`);
          if (nee.voor) redenen.push(`NEE: voordoe-zin gebruikt terwijl geen les na Nee eerst voordoet: "${nee.t}"`);
        }
        if (/\b(Fijn|Prima|Mooi|Goed zo|Super|Top|Knap)\b/.test(na)) redenen.push(`NEE: lof na Nee: "${na}"`);
      }
    }

    const uniek = [...new Set(redenen)];
    if (uniek.length) { nFout++; zeg(`✗ ${naamRun}`); for (const r of uniek) zeg(`    - ${r}`); }
    else { nGoed++; zeg(`✓ ${naamRun}`); }
    const cs = [...telCat.entries()].sort((a, b) => a[0] - b[0]).map(([c, k]) => `${c}:${k}`).join(" ");
    zeg(`    (${run.spoor.length} stappen ruw, ${ms.length} momenten, ${lofTotaal} lijstzinnen [cat ${cs || "-"}], naam als lof ${naamLof}x)`);
    for (const i of info) zeg(`    let op: ${i}`);
  }
  zeg("");
}

const uit = [
  `LOFZINNEN-SPOORCONTROLE (S91 + S90) — ${new Date().toLocaleString("nl-NL")}`,
  `Map: ${MAP}`,
  `Lijst gelezen: ${LIJST.length} lofzinnen in ${cats.length} categorieën; ${NEE.length} Nee-zinnen.`,
  `Lessen: ${nGoed} ✓, ${nFout} ✗.`,
  "",
  ...regels,
  "NOG NIET KLAAR",
  ...(nietKlaar.length ? nietKlaar.map((s) => `  ${s}`) : ["  (geen)"]),
  "",
  "LIJKT OP LOF, NIET IN DE LIJST — HANDMATIG KIJKEN (inhoudelijke feedback mag)",
  ...(handmatig.length ? [...new Set(handmatig)].map((s) => `  ${s}`) : ["  (geen)"]),
  "",
];
if (existsSync(MAP)) writeFileSync(join(MAP, "SPOOR-CONTROLE.txt"), uit.join("\n"));
console.log(uit.join("\n"));
process.exitCode = nFout ? 1 : 0;
