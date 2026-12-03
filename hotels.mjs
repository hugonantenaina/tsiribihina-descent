/* ══════════════════════════════════════════════════════════════
   TSIRIBIHINA DESCENT — HOTELS SY VIDIN'NY CIRCUIT
   • HOTELS: [tanàna, hotely, sokajy, formule, efitrano, € isan'efitrano isan'alina, € sakafo maraina isan'olona]
     (prix vente = prix net + 15 %, taux 4 500 Ar/€)
   • CIRCUIT_PP: vidiny isan'olona (€) hors hôtel, araka ny isan'ny olon-dehibe (marge 30 %)
══════════════════════════════════════════════════════════════ */

export const HOTELS = [
  ["Antananarivo", "Kavitaha", "Economy", "Room only", "Double", 25, 4],
  ["Antananarivo", "Kavitaha", "Economy", "Room only", "Double with TV", 29, 4],
  ["Antananarivo", "Kavitaha", "Economy", "Room only", "Quad", 39, 4],
  ["Antananarivo", "Kavitaha", "Economy", "Room only", "Family", 65, 4],
  ["Antananarivo", "Chalet des Roses", "Standard", "Room only", "Single / Double / Twin", 43, 8],
  ["Antananarivo", "Chalet des Roses", "Standard", "Room only", "Studio", 48, 8],
  ["Antananarivo", "Chalet des Roses", "Standard", "Room only", "Suite", 77, 8],
  ["Antananarivo", "Gassy Country House", "Standard", "Room only", "Standard Palissandre", 51, 8],
  ["Antananarivo", "Gassy Country House", "Standard", "Room only", "Suite Baobab", 60, 8],
  ["Antananarivo", "Gassy Country House", "Standard", "Room only", "Studio Mezzanine", 72, 8],
  ["Antananarivo", "Sakamanga", "Standard", "Room only", "Relax Double", 36, 9],
  ["Antananarivo", "Sakamanga", "Standard", "Room only", "Soft Room", 61, 9],
  ["Antananarivo", "Sakamanga", "Standard", "Room only", "Charm Room", 78, 9],
  ["Antananarivo", "Sakamanga", "Standard", "Room only", "Superior", 102, 9],
  ["Antananarivo", "Bois Vert", "Luxury", "Room only", "Single / Double", 84, 16],
  ["Antananarivo", "Bois Vert", "Luxury", "Room only", "Twin", 90, 16],
  ["Antananarivo", "Bois Vert", "Luxury", "Room only", "Family", 155, 16],
  ["Antananarivo", "Nosy Manga", "Luxury", "Room only", "Queen", 87, 12],
  ["Antananarivo", "Nosy Manga", "Luxury", "Room only", "King Standard", 100, 12],
  ["Antananarivo", "Nosy Manga", "Luxury", "Room only", "Terrace", 113, 12],
  ["Antananarivo", "Nosy Manga", "Luxury", "Room only", "Family", 147, 12],
  ["Antananarivo", "Nosy Manga", "Luxury", "Room only", "Suite", 173, 12],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Standard Single", 113, null],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Standard Double", 126, null],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Deluxe Single", 173, null],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Deluxe Double", 190, null],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Deluxe Triple", 242, null],
  ["Antananarivo", "Palissandre Hotel & Spa", "Luxury", "Breakfast included", "Junior Suite Double", 202, null],
  ["Antananarivo", "La Varangue", "Luxury", "Room only", "Superior", 113, 24],
  ["Antananarivo", "La Varangue", "Luxury", "Room only", "Deluxe", 137, 24],
  ["Antananarivo", "La Varangue", "Luxury", "Room only", "Junior Suite", 167, 24],
  ["Antananarivo", "La Varangue", "Luxury", "Room only", "Senior Suite", 240, 24],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Single", 153, null],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Twin / Double", 159, null],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Superior", 193, null],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Luxe", 214, null],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Superior Suite", 299, null],
  ["Antananarivo", "Relais des Plateaux", "Luxury", "Room only", "Family Suite", 327, null],
  ["Antsirabe", "Le Grenat", "Economy", "Room only", "Single", 26, 7],
  ["Antsirabe", "Le Grenat", "Economy", "Room only", "Double / Twin", 31, 7],
  ["Antsirabe", "Le Grenat", "Economy", "Room only", "Triple", 39, 7],
  ["Antsirabe", "Le Grenat", "Economy", "Room only", "Family", 46, 7],
  ["Antsirabe", "Hotel Vatola", "Economy", "Room only", "Double / Single", 35, 6],
  ["Antsirabe", "Hotel Vatola", "Economy", "Room only", "Twin", 42, 6],
  ["Antsirabe", "Hotel Vatola", "Economy", "Room only", "Triple", 48, 6],
  ["Antsirabe", "Hotel Vatola", "Economy", "Room only", "Family", 55, 6],
  ["Antsirabe", "Souimanga", "Standard", "Room only", "Double Cosy", 41, 6],
  ["Antsirabe", "Souimanga", "Standard", "Room only", "Twin Charm", 49, 6],
  ["Antsirabe", "Souimanga", "Standard", "Room only", "Family Comfort", 69, 6],
  ["Antsirabe", "Karibotel", "Standard", "Room only", "Bungalow Double / Twin / Single", 45, 4],
  ["Antsirabe", "Karibotel", "Standard", "Room only", "Gite", 46, 4],
  ["Antsirabe", "Karibotel", "Standard", "Room only", "Family Bungalow", 51, 4],
  ["Antsirabe", "Arotel", "Standard", "Room only", "Standard", 46, 9],
  ["Antsirabe", "Arotel", "Standard", "Room only", "Superior", 56, 9],
  ["Antsirabe", "Arotel", "Standard", "Room only", "Junior", 65, 9],
  ["Antsirabe", "Centrest", "Standard", "Room only", "Double / Twin Room", 48, 11],
  ["Antsirabe", "Centrest", "Standard", "Room only", "Double / Twin Bungalow", 52, 11],
  ["Antsirabe", "Centrest", "Standard", "Room only", "Triple", 57, 11],
  ["Antsirabe", "Centrest", "Standard", "Room only", "Family", 64, 11],
  ["Antsirabe", "Chambres du Voyageur", "Standard", "Room only", "Bungalow Double / Single", 52, 7],
  ["Antsirabe", "Chambres du Voyageur", "Standard", "Room only", "Bungalow Twin", 55, 7],
  ["Antsirabe", "Chambres du Voyageur", "Standard", "Room only", "Bungalow Triple", 64, 7],
  ["Antsirabe", "Chambres du Voyageur", "Standard", "Room only", "Bungalow Quad", 75, 7],
  ["Antsirabe", "Chambres du Voyageur", "Standard", "Room only", "Family", 103, 7],
  ["Antsirabe", "Couleur Cafe", "Standard", "Room only", "Double / Twin", 67, 12],
  ["Antsirabe", "Couleur Cafe", "Standard", "Room only", "Triple", 84, 12],
  ["Antsirabe", "Couleur Cafe", "Standard", "Room only", "Family / Suite", 100, 12],
  ["Antsirabe", "Hotel Thermal", "Luxury", "Room only", "Single", 77, 11],
  ["Antsirabe", "Hotel Thermal", "Luxury", "Room only", "Double / Twin", 90, 11],
  ["Miandrivazo", "Princesse du Tsiribihina", "Economy", "Room only", "Single", 34, 8],
  ["Miandrivazo", "Princesse du Tsiribihina", "Economy", "Room only", "Double / Twin", 36, 8],
  ["Miandrivazo", "Princesse du Tsiribihina", "Economy", "Room only", "Family", 53, 8],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Double (fan)", 39, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Double / Twin Silver (AC)", 52, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Double / Twin Gold (AC)", 64, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Triple Gold", 67, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Double Prestige", 77, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Family (AC)", 103, 7],
  ["Miandrivazo", "Soa Lia Hotel", "Standard", "Room only", "Suite", 115, 7],
  ["Miandrivazo", "Eden du Tsiribihina", "Standard", "Room only", "Bungalow Double / Twin", 60, 8],
  ["Miandrivazo", "Eden du Tsiribihina", "Standard", "Room only", "Bungalow Triple", 87, 8],
  ["Miandrivazo", "Eden du Tsiribihina", "Standard", "Room only", "Quad", 97, 8],
  ["Morondava", "Trecicogne", "Economy", "Room only", "Single / Double (fan)", 20, 10],
  ["Morondava", "Trecicogne", "Economy", "Room only", "Twin (fan)", 40, 10],
  ["Morondava", "Trecicogne", "Economy", "Room only", "Single / Double / Twin (AC)", 48, 10],
  ["Morondava", "Trecicogne", "Economy", "Room only", "Triple (AC)", 54, 10],
  ["Morondava", "Trecicogne", "Economy", "Room only", "Apartment", 87, 10],
  ["Morondava", "Le Renala", "Standard", "Room only", "Room Double / Single", 49, 9],
  ["Morondava", "Le Renala", "Standard", "Room only", "Bungalow Double / Single", 72, 9],
  ["Morondava", "Le Renala", "Standard", "Room only", "Family", 72, 9],
  ["Morondava", "Chez Maggie", "Standard", "Room only", "Room 14 / 11 / 12", 56, 9],
  ["Morondava", "Chez Maggie", "Standard", "Room only", "Family 8 / 7 / 10", 63, 9],
  ["Morondava", "Chez Maggie", "Standard", "Room only", "Room 1 / 4 / 5 / 9", 81, 9],
  ["Morondava", "Chez Maggie", "Standard", "Room only", "Chalet", 96, 9],
  ["Morondava", "Vezo Beach", "Standard", "Room only", "Standard (ground floor)", 64, 6],
  ["Morondava", "Vezo Beach", "Standard", "Room only", "Panoramic View", 76, 6],
  ["Morondava", "Baobab Cafe", "Standard", "Room only", "Double / Single / Twin", 66, 9],
  ["Morondava", "Baobab Cafe", "Standard", "Room only", "Family (4 pax)", 87, 9],
  ["Morondava", "Baobab Cafe", "Standard", "Room only", "Extra Family (6 pax)", 98, 9],
  ["Morondava", "Baobab Cafe", "Standard", "Room only", "Suite", 109, 9],
  ["Morondava", "Palissandre Cote Ouest", "Luxury", "Half board", "Bungalow Single (HB)", 207, null],
  ["Morondava", "Palissandre Cote Ouest", "Luxury", "Half board", "Bungalow Double (HB)", 249, null],
  ["Morondava", "Palissandre Cote Ouest", "Luxury", "Half board", "Bungalow Triple (HB)", 299, null],
  ["Morondava", "Palissandre Cote Ouest", "Luxury", "Half board", "Suite (HB)", 472, null],
  ["Kirindy", "Kirindy Forest Lodge", "Economy", "Room only", "Dormitory (per person)", 9, 7],
  ["Kirindy", "Kirindy Forest Lodge", "Economy", "Room only", "Bungalow Double / Twin", 41, 7],
  ["Kirindy", "Kirindy Forest Lodge", "Economy", "Room only", "Bungalow Triple", 53, 7],
  ["Kirindy", "Kirindy Forest Lodge", "Economy", "Room only", "Family Bungalow", 66, 7],
  ["Kirindy", "Tsangajoly Lodge", "Standard", "Breakfast included", "Superior Bungalow", 54, null],
  ["Kirindy", "Tsangajoly Lodge", "Standard", "Breakfast included", "Deluxe Cottage", 76, null],
  ["Kirindy", "Relais du Kirindy", "Luxury", "Room only", "Bungalow Double / Twin", 79, 16],
  ["Kirindy", "Relais du Kirindy", "Luxury", "Room only", "Bungalow Triple", 115, 16],
  ["Kirindy", "Relais du Kirindy", "Luxury", "Room only", "Family Bungalow", 152, 16],
  ["Kirindy", "Akiba Forest Lodge", "Luxury", "Half board + excursions", "Double (HB + excursions)", 172, null],
  ["Kirindy", "Akiba Forest Lodge", "Luxury", "Half board + excursions", "Single (HB + excursions)", 215, null],
  ["Bekopaka", "Tanankoay Lodge", "Economy", "Room only", "Bungalow Ankoay", 23, 7],
  ["Bekopaka", "Tanankoay Lodge", "Economy", "Room only", "Bungalow Sakalava Double / Twin", 39, 7],
  ["Bekopaka", "Tanankoay Lodge", "Economy", "Room only", "Bungalow Sakalava Triple", 48, 7],
  ["Bekopaka", "Tanankoay Lodge", "Economy", "Room only", "Bungalow Sakalava Quad", 52, 7],
  ["Bekopaka", "Tanankoay Lodge", "Economy", "Room only", "Family Bungalow", 64, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Eco Double / Twin / Single", 23, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Eco Triple", 26, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Standard Double / Twin / Single", 44, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Standard Triple", 49, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Comfort Double / Twin / Single", 57, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Comfort Triple", 62, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Luxe Double / Twin / Single", 85, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Family Comfort", 95, 7],
  ["Bekopaka", "Orchidee du Bemaraha", "Standard", "Room only", "Luxe Triple / Quad", 98, 7],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Economic Double / Twin", 20, 16],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Standard Double / Twin", 38, 16],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Bungalow Double / Twin", 76, 16],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Bungalow Triple", 110, 16],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Quad", 123, 16],
  ["Bekopaka", "Olympe du Bemaraha", "Standard", "Room only", "Family Bungalow", 146, 16],
  ["Bekopaka", "Soleil des Tsingy", "Luxury", "Room only", "Room Single", 126, null],
  ["Bekopaka", "Soleil des Tsingy", "Luxury", "Room only", "Bungalow Double / Twin", 149, null],
  ["Bekopaka", "Soleil des Tsingy", "Luxury", "Room only", "Family Bungalow", 196, null]
];

export const CITIES = ["Antananarivo", "Antsirabe", "Miandrivazo", "Morondava", "Kirindy", "Bekopaka"];
export const CATS = ["Economy", "Standard", "Luxury"];
export const CAT_TEXT = {
  Economy: "Simple, clean rooms at the best price.",
  Standard: "Comfortable hotels and lodges with character — our most popular choice.",
  Luxury: "The best hotels and lodges in each town.",
};

/* Vidin'ny circuit hors hôtel, isan'olona (€), olon-dehibe 2 / 3 / 4.
   Kajy: (coût Ar × 1,30) ÷ 4 500, boribory miakatra 5 €. Mihoatra ny 4 → devis. */
export const CIRCUIT_PP = {
  "tsiribihina-river-kirindy-forest-4-days":   { 2: 715,  3: 560, 4: 485 },
  "tsiribihina-river-kirindy-baobabs-5-days":  { 2: 825,  3: 640, 4: 550 },
  "tsiribihina-river-tsingy-kirindy-6-days":   { 2: 915,  3: 700, 4: 595 },
  "grand-tsiribihina-expedition-8-days":       { 2: 1265, 3: 940, 4: 780 },
};

/* Saran'ny renirano (Ar) ampiana amin'ny Classic Descent (guide local, escorte, APMF, Masiakampy) */
export const RIVER_FEES_AR = (n) => (n <= 5 ? 240000 : n <= 10 ? 280000 : 300000) + 70000 + 17000 * n + 100000;
export const RATE_AR_EUR = 4500;

/* Alina any amin'ny hotely isaky ny dia (ivelan'ny toby amin'ny renirano) */
export const TRIP_NIGHTS = {
  "tsiribihina-river-descent-3-days": [],
  "tsiribihina-river-kirindy-forest-4-days": ["Kirindy"],
  "tsiribihina-river-kirindy-baobabs-5-days": ["Kirindy", "Kirindy"],
  "tsiribihina-river-tsingy-kirindy-6-days": ["Bekopaka", "Bekopaka", "Kirindy"],
  "grand-tsiribihina-expedition-8-days": ["Antsirabe", "Bekopaka", "Bekopaka", "Kirindy", "Kirindy"],
};
/* Alina fanampiny azo safidiana */
export const EXTRA_NIGHTS = [
  { id: "tana", city: "Antananarivo", label: "Arrival night in Antananarivo", trips: ["grand-tsiribihina-expedition-8-days"] },
  { id: "miandrivazo", city: "Miandrivazo", label: "Night in Miandrivazo before the river", trips: ["tsiribihina-river-descent-3-days", "tsiribihina-river-kirindy-forest-4-days", "tsiribihina-river-kirindy-baobabs-5-days", "tsiribihina-river-tsingy-kirindy-6-days"] },
  { id: "morondava", city: "Morondava", label: "Night in Morondava at the end", trips: ["tsiribihina-river-kirindy-forest-4-days", "tsiribihina-river-kirindy-baobabs-5-days", "tsiribihina-river-tsingy-kirindy-6-days", "grand-tsiribihina-expedition-8-days"] },
];

const isDouble = (room) => /double|twin|queen|king|bungalow ankoay|superior|standard/i.test(room) && !/family|suite|triple|quad|dormitory|apartment|single \(/i.test(room);

/* Ny efitrano double/twin mora indrindra isaky ny tanàna sy sokajy (raha tsy misy → sokajy ambany) */
export function cheapest(city, cat) {
  const order = CATS.slice(0, CATS.indexOf(cat) + 1).reverse();
  for (const c of order) {
    const rows = HOTELS.filter((h) => h[0] === city && h[2] === c && isDouble(h[4]) && (c === "Economy" || !/^eco/i.test(h[4])));
    if (rows.length) {
      const h = rows.reduce((a, b) => (b[5] < a[5] ? b : a));
      return { cat: c, hotel: h[1], room: h[4], price: h[5], bf: h[3] === "Room only" ? h[6] || 0 : 0 };
    }
  }
  return null;
}
export const hotelFrom = () => Object.fromEntries(CITIES.map((city) => [city, Object.fromEntries(CATS.map((c) => [c, cheapest(city, c)]))]));

/* ══════════════ Pejy /hotels/ ══════════════ */
export function hotelsPage({ layout, hero, esc, link, crumbs, ICON, BRAND }) {
  const fmt = (n) => "€" + n;
  const cityBlock = (city) => {
    const cats = CATS.filter((c) => HOTELS.some((h) => h[0] === city && h[2] === c));
    return `
<section class="sec wrap" id="${city.toLowerCase()}">
  <h2>${esc(city)}</h2>
  ${cats.map((c) => {
    const rows = HOTELS.filter((h) => h[0] === city && h[2] === c);
    return `<h3>${c} <span class="small muted">— ${esc(CAT_TEXT[c])}</span></h3>
  <div class="table-wrap"><table class="cmp">
    <thead><tr><th scope="col">Hotel</th><th scope="col">Room</th><th scope="col">Per room / night</th><th scope="col">Breakfast</th></tr></thead>
    <tbody>${rows.map((h) => `<tr><th scope="row">${esc(h[1])}</th><td>${esc(h[4])}</td><td>${fmt(h[5])}${h[3] !== "Room only" ? `<br><span class="small muted">${esc(h[3].toLowerCase())}</span>` : ""}</td><td>${h[3] !== "Room only" ? (h[3] === "Breakfast included" ? "Included" : "Included") : h[6] ? fmt(h[6]) + " pp" : "—"}</td></tr>`).join("")}</tbody>
  </table></div>`;
  }).join("\n  ")}
</section>`;
  };
  return {
    route: "hotels/",
    html: layout({
      route: "hotels/",
      title: "Hotels & Lodges for Your River Trip — Prices | " + BRAND,
      description: "Hotel and lodge prices in Antananarivo, Antsirabe, Miandrivazo, Morondava, Kirindy and Bekopaka. Book them with your trip, or choose your own.",
      body: `
${hero({ k: "baobabs", eyebrow: "Hotels", h1: "Hotels & lodges", sub: "Our trips are priced without hotels, so you choose. Book your own, or let us book them for you at the prices below.", small: true, ctas: false })}
<section class="sec wrap narrow">
  <h2>How hotels work</h2>
  <ul class="ticks ok">
    <li>${ICON.check}<span>Trip prices include the boat, crew, meals on the river, 4x4, guides and park fees — but not hotels.</span></li>
    <li>${ICON.check}<span>Book your hotels yourself, or tick “Book my hotels” in the booking form and choose Economy, Standard or Luxury.</span></li>
    <li>${ICON.check}<span>Prices are per room per night (double or twin unless stated), 2026–2027 season, subject to availability.</span></li>
    <li>${ICON.check}<span>Travelling as a pair but want separate rooms, or a double instead of a twin? Tell us — each traveller chooses.</span></li>
  </ul>
  <p>Jump to: ${CITIES.map((c) => `<a class="textlink" href="#${c.toLowerCase()}">${esc(c)}</a>`).join(" · ")}</p>
</section>
${CITIES.map(cityBlock).join("")}
<section class="sec wrap narrow center"><a class="btn btn-gold" href="${link("book/")}">Book your trip ${ICON.arrow}</a></section>`,
      jsonld: [crumbs([["hotels/", "Hotels"]])],
    }),
  };
}

/* ══════════════ Vidiny isaky ny karazana efitrano, isaky ny hotely ══════════════
   single / double / twin / triple / family(4). "a" = vidiny tombatombana (confirmé dans le devis). */
const KW = { single: /single/i, double: /double|queen|king/i, twin: /twin/i, triple: /triple/i, family: /family|quad|apartment/i };
const GENERIC = (r) => !/single|double|twin|triple|quad|family|suite|dormitory|apartment|queen|king/i.test(r);
export function hotelCatalog() {
  const names = [...new Set(HOTELS.map((h) => h[0] + "|" + h[1]))];
  return names.map((key) => {
    const all = HOTELS.filter((h) => h[0] + "|" + h[1] === key);
    const base = all.some((h) => !/^eco/i.test(h[4])) ? all.filter((h) => !/^eco/i.test(h[4]) || all[0][2] === "Economy") : all;
    const min = (rows) => (rows.length ? Math.min(...rows.map((h) => h[5])) : null);
    const dbl = min(base.filter((h) => KW.double.test(h[4]) || (GENERIC(h[4]) && !/^(suite|studio)/i.test(h[4])))) ?? min(base);
    const p = {
      double: [dbl, 0],
      single: min(base.filter((h) => KW.single.test(h[4]))) != null ? [min(base.filter((h) => KW.single.test(h[4]))), 0] : [dbl, 0],
      twin: min(base.filter((h) => KW.twin.test(h[4]))) != null ? [min(base.filter((h) => KW.twin.test(h[4]))), 0] : [dbl, 0],
      triple: min(base.filter((h) => KW.triple.test(h[4]))) != null ? [min(base.filter((h) => KW.triple.test(h[4]))), 0]
        : min(base.filter((h) => KW.family.test(h[4]))) != null ? [min(base.filter((h) => KW.family.test(h[4]))), 1] : [Math.round(dbl * 1.5), 1],
      family: min(base.filter((h) => KW.family.test(h[4]))) != null ? [min(base.filter((h) => KW.family.test(h[4]))), 0] : [dbl * 2, 1],
    };
    const h = all[0];
    const bf = h[3] === "Room only" ? Math.max(0, ...all.map((x) => x[6] || 0)) : 0;
    return { city: h[0], name: h[1], cat: h[2], formula: h[3], bf, p };
  });
}
