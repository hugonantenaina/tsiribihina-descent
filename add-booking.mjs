/* Mampiditra ny famandrihana an-tserasera ao amin'ny build.mjs (INDRAY MANDEHA ihany).
   Ampandehanina ao amin'ny dossier tsiribihina-descent:  node add-booking.mjs   */
import fs from "fs";

if (!fs.existsSync("booking.mjs")) { console.error("✘ Tsy hita ny booking.mjs ao amin'ity dossier ity."); process.exit(1); }
let b = fs.readFileSync("build.mjs", "utf8");
if (b.includes('import("./booking.mjs")')) { console.log("✔ Efa misy ny famandrihana ao amin'ny build.mjs — tsy ovaina intsony."); process.exit(0); }

const WRITE = "/* ══════════════════ WRITE ══════════════════ */";
const before = b.includes("/* META_CHECK */") ? "/* META_CHECK */" : WRITE;
const FREEQ = '- [Free quote](${abs("contact/")})';

const edits = [
  ["import", 'const priceLabel = (t) => t.price || "Free quote on WhatsApp";',
    'const priceLabel = (t) => t.price || "Free quote on WhatsApp";\nconst BOOKING = await import("./booking.mjs");'],
  ["header", '<a class="btn btn-sm btn-gold hdr-cta" href="${link("contact/")}">Get a quote</a>',
    '<a class="btn btn-sm btn-gold hdr-cta" href="${link("book/")}">Book now</a>'],
  ["menu", '<a href="${link("contact/")}" class="btn btn-gold">Get a free quote</a>',
    '<a href="${link("book/")}" class="btn btn-gold">Book your trip</a>'],
  ["hero", '<a class="btn btn-gold" href="${link("contact/")}">Plan my river trip ${ICON.arrow}</a>',
    '<a class="btn btn-gold" href="${link("book/")}">Book your river trip ${ICON.arrow}</a>'],
  ["band", '<a class="btn btn-gold" href="${link("contact/")}">Get a free quote ${ICON.arrow}</a>',
    '<a class="btn btn-gold" href="${link("book/")}">Book online ${ICON.arrow}</a>'],
  ["trip", '<a class="btn btn-gold btn-full" href="${link("contact/")}?trip=${encodeURIComponent(t.short)}">Get a free quote</a>',
    '<a class="btn btn-gold btn-full" href="${link("book/")}?trip=${t.slug}">Book this trip</a>'],
  ["footer", '      <a href="${link("faq/")}">FAQ</a>',
    '      <a href="${link("faq/")}">FAQ</a>\n      <a href="${link("book/")}">Book online</a>\n      <a href="${link("booking-terms/")}">Booking terms</a>'],
  ["pages", before,
    "/* ── BOOKING ── */\nfor (const p of BOOKING.bookingPages({ layout, hero, esc, link, crumbs, TRIPS, ICON, BRAND, WHATSAPP, HOURS })) add(p.route, p.html);\n\n" + before],
  ["llms", FREEQ,
    FREEQ + '\n- [Book online](${abs("book/")}): live price for the river by chaland, confirmation within 24 hours'],
];

const missing = edits.filter(([, from]) => b.split(from).length !== 2).map(([n]) => n);
if (missing.length) { console.error("✘ Tsy hita (na hita imbetsaka) ao amin'ny build.mjs: " + missing.join(", ") + "\nTsy nisy fichier novaina."); process.exit(1); }

fs.copyFileSync("build.mjs", "build.backup2.mjs");
for (const [, from, to] of edits) b = b.replace(from, () => to);
fs.writeFileSync("build.mjs", b);
console.log("✔ Voaova ny build.mjs (backup: build.backup2.mjs). Ataovy izao: npm run deploy");
