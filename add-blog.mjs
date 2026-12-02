/* Mampiditra ny Blog ao amin'ny build.mjs (INDRAY MANDEHA ihany).
   Ampandehanina ao amin'ny dossier tsiribihina-descent:  node add-blog.mjs   */
import fs from "fs";

if (!fs.existsSync("blog.mjs")) { console.error("✘ Tsy hita ny blog.mjs ao amin'ity dossier ity."); process.exit(1); }
let b = fs.readFileSync("build.mjs", "utf8");
if (b.includes('import("./blog.mjs")')) { console.log("✔ Efa misy ny Blog ao amin'ny build.mjs — tsy ovaina intsony."); process.exit(0); }

const WRITE = "/* ══════════════════ WRITE ══════════════════ */";
const before = b.includes("/* META_CHECK */") ? "/* META_CHECK */" : WRITE;
const FREEQ = '- [Free quote](${abs("contact/")})';

const edits = [
  ["import", 'const priceLabel = (t) => t.price || "Free quote on WhatsApp";',
    'const priceLabel = (t) => t.price || "Free quote on WhatsApp";\nconst BLOG = await import("./blog.mjs");'],
  ["NAV", '  ["faq/", "FAQ"],\n  ["about/", "About"],\n];',
    '  ["faq/", "FAQ"],\n  ["blog/", "Guides"],\n  ["about/", "About"],\n];'],
  ["footer", '      <a href="${link("about/")}">About us</a>',
    '      <a href="${link("about/")}">About us</a>\n      <a href="${link("blog/")}">Travel guides</a>'],
  ["home", "\n${ctaBand()}`,\n  jsonld: [faqLd(FAQ.slice(0, 5))],",
    "\n${BLOG.homeGuides({ link, esc, ICON })}\n${ctaBand()}`,\n  jsonld: [faqLd(FAQ.slice(0, 5))],"],
  ["pages", before,
    "/* ── BLOG ── */\nfor (const p of BLOG.blogPages({ layout, hero, esc, link, abs, img, photo, picture, faqBlock, faqLd, crumbs, ctaBand, tripCard, TRIPS, ICON, BRAND })) add(p.route, p.html);\n\n" + before],
  ["llms", FREEQ,
    FREEQ + '\n\n## Travel guides\n${BLOG.POSTS.map((p) => `- [${p.title}](${abs("blog/" + p.slug + "/")})`).join("\\n")}'],
];

const missing = edits.filter(([, from]) => b.split(from).length !== 2).map(([n]) => n);
if (missing.length) { console.error("✘ Tsy hita (na hita imbetsaka) ao amin'ny build.mjs: " + missing.join(", ") + "\nTsy nisy fichier novaina."); process.exit(1); }

fs.copyFileSync("build.mjs", "build.backup.mjs");
for (const [, from, to] of edits) b = b.replace(from, () => to);
fs.writeFileSync("build.mjs", b);
console.log("✔ Voaova ny build.mjs (backup: build.backup.mjs). Ataovy izao: npm run deploy");
