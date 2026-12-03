/* Mametraka ny vidiny (hors hôtel) sy ny pejy Hotels ao amin'ny site (INDRAY MANDEHA ihany).
   Ampandehanina ao amin'ny dossier tsiribihina-descent:  node update-prices.mjs   */
import fs from "fs";

for (const f of ["hotels.mjs", "booking.mjs"]) if (!fs.existsSync(f)) { console.error("✘ Tsy hita ny " + f); process.exit(1); }
let data = fs.readFileSync("data.mjs", "utf8");
let build = fs.readFileSync("build.mjs", "utf8");
if (data.includes("HOTELS_PATCH")) { console.log("✔ Efa voaova taloha — tsy ovaina intsony."); process.exit(0); }

const PRICE = {
  "tsiribihina-river-descent-3-days": "From €310 pp",
  "tsiribihina-river-kirindy-forest-4-days": "From €485 pp + hotels",
  "tsiribihina-river-kirindy-baobabs-5-days": "From €550 pp + hotels",
  "tsiribihina-river-tsingy-kirindy-6-days": "From €595 pp + hotels",
  "grand-tsiribihina-expedition-8-days": "From €780 pp + hotels",
};
const fail = [];
for (const [slug, price] of Object.entries(PRICE)) {
  const i = data.indexOf(`slug: "${slug}",`);
  const j = i < 0 ? -1 : data.indexOf('price: "",', i);
  const next = data.indexOf("slug:", i + 6);
  if (i < 0 || j < 0 || (next > 0 && j > next)) { fail.push("price " + slug); continue; }
  data = data.slice(0, j) + `price: ${JSON.stringify(price)},` + data.slice(j + 'price: "",'.length);
}

const D = [
  ['"Private 4x4 with driver for the road sections",',
   '"Private 4x4 with driver and fuel, the Belo ferry and an English-speaking guide (trips of 4 days and more)",'],
  ['export const NOT_INCLUDED = [\n',
   'export const NOT_INCLUDED = [ /* HOTELS_PATCH */\n  "Hotels — book your own, or let us book them at the prices on our hotels page",\n'],
  ['"Hotel meals and drinks in towns (unless agreed in your quote)",', '"Meals and drinks in towns, outside the river days",'],
  ['"Guided hike in the Grand or Petit Tsingy (your choice, depending on fitness), and a pirogue ride in the Manambolo Gorge."',
   '"Guided hike in the Petit Tsingy, with ladders and viewpoints over the limestone needles (Grand Tsingy on request)."'],
  ['We arrange the private 4x4 transfer as part of your trip." },',
   'On trips of 4 days and more the private 4x4 is included; for the 3-day descent we quote the transfer separately." },'],
  ['a: "The price depends on the boat (pirogue or chaland), the number of travellers and what you add after the river. Send us your dates and group size on WhatsApp for a free, detailed quote." },',
   'a: "The 3-day descent by chaland starts from €310 per person for 4 travellers, all river fees included. Longer trips start from €485 per person, hotels not included. Our booking page shows the exact price for your group." },\n  { q: "Are hotels included?", a: "No. Trip prices exclude hotels so that each traveller can choose. Book your own, or let us book them for you at the prices listed on our hotels page — Economy, Standard or Luxury, double, twin or single rooms." },'],
];
for (const [a, b] of D) { if (data.split(a).length !== 2) fail.push("data: " + a.slice(0, 40)); else data = data.replace(a, () => b); }

const FOOT = '      <a href="${link("booking-terms/")}">Booking terms</a>';
if (build.split(FOOT).length !== 2) fail.push("footer (mila node add-booking.mjs aloha)");
else build = build.replace(FOOT, () => FOOT + '\n      <a href="${link("hotels/")}">Hotels &amp; prices</a>');

if (fail.length) { console.error("✘ Tsy hita: " + fail.join(" | ") + "\nTsy nisy fichier novaina."); process.exit(1); }
fs.copyFileSync("data.mjs", "data.backup.mjs");
fs.copyFileSync("build.mjs", "build.backup3.mjs");
fs.writeFileSync("data.mjs", data);
fs.writeFileSync("build.mjs", build);
console.log("✔ Voaova ny data.mjs sy build.mjs. Ataovy izao: npm run deploy");
