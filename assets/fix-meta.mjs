/* Fanitsiana ny meta description (Bing: 25–160 litera).
   Ampandehanina INDRAY MANDEHA ao amin'ny dossier tsiribihina-descent:
     node fix-meta.mjs                                                  */
import fs from "fs";

const META = {
  "tsiribihina-river-descent-3-days": "The classic 3-day Tsiribihina River descent from Miandrivazo to Belo: gorges, a waterfall, Sakalava villages and two nights camping on sandbanks.",
  "tsiribihina-river-kirindy-forest-4-days": "4 days: the Tsiribihina River descent by pirogue or chaland, then a night walk in Kirindy Forest to look for the fossa and lemurs.",
  "tsiribihina-river-kirindy-baobabs-5-days": "5 days in western Madagascar: Tsiribihina River descent, Kirindy Forest and sunset at the Avenue of the Baobabs near Morondava.",
  "tsiribihina-river-tsingy-kirindy-6-days": "6 days: Tsiribihina River descent, a guided hike in the Tsingy de Bemaraha, Kirindy Forest and the Avenue of the Baobabs.",
  "grand-tsiribihina-expedition-8-days": "8-day overland trip from Antananarivo: the highlands, Tsiribihina River, Tsingy de Bemaraha, Kirindy Forest and the Baobabs.",
};
const HOME_OLD = "Descend the Tsiribihina River in western Madagascar: 3 days by pirogue or chaland from Miandrivazo to Belo, camping on sandbanks, then Kirindy, the Baobabs or the Tsingy. Free quote on WhatsApp.";
const HOME_NEW = "Tsiribihina River descent in western Madagascar: 3 days by pirogue or chaland, sandbank camps, then Kirindy, the Baobabs or the Tsingy. Free quote.";
const BOAT_OLD = "Tsiribihina River by traditional pirogue or by motorised chaland with a roof? Comfort, who each boat suits and how the days compare — explained by our local team.";
const BOAT_NEW = "Tsiribihina River by traditional pirogue or motorised chaland with a roof? Comfort, who each boat suits and how the days compare.";
const TRIP_RE = /description: `\$\{t\.lead\.slice\(0, 150\)[^\n]*`,/;

let fail = false;
const must = (ok, msg) => { if (!ok) { console.error("✘ " + msg); fail = true; } };

let data = fs.readFileSync("data.mjs", "utf8");
let build = fs.readFileSync("build.mjs", "utf8");

if (data.includes("meta:")) { console.log("✔ data.mjs efa voaova taloha — tsy ovaina intsony"); }
else for (const [slug, m] of Object.entries(META)) {
  const key = `slug: "${slug}",`;
  must(data.includes(key), "tsy hita ao amin'ny data.mjs: " + slug);
  data = data.replace(key, `${key}\n    meta: ${JSON.stringify(m)},`);
}
must(build.includes(HOME_OLD) || build.includes(HOME_NEW), "tsy hita ny description home");
must(build.includes(BOAT_OLD) || build.includes(BOAT_NEW), "tsy hita ny description pirogue-or-chaland");
must(TRIP_RE.test(build) || build.includes("description: t.meta,"), "tsy hita ny description an'ny pejy dia");
if (fail) { console.error("Tsy nisy fichier novaina."); process.exit(1); }

build = build.replace(HOME_OLD, HOME_NEW).replace(BOAT_OLD, BOAT_NEW).replace(TRIP_RE, "description: t.meta,");
/* Fampitandremana raha mihoatra ny 160 ny description iray */
if (!build.includes("META_CHECK")) build = build.replace(
  "/* ══════════════════ WRITE ══════════════════ */",
  `/* META_CHECK */\nfor (const p of pages) { const m = p.html.match(/<meta name="description" content="([^"]*)"/); const n = m ? m[1].replace(/&[a-z]+;/g, "x").length : 0; if (n < 50 || n > 160) console.warn(\`⚠ description \${n} litera: /\${p.route}\`); }\n\n/* ══════════════════ WRITE ══════════════════ */`);

fs.writeFileSync("data.mjs", data);
fs.writeFileSync("build.mjs", build);
console.log("✔ Voaova ny data.mjs sy build.mjs. Ataovy izao: npm run deploy");
for (const [k, v] of Object.entries({ home: HOME_NEW, boat: BOAT_NEW, ...META })) console.log(String(v.length).padStart(4), k);