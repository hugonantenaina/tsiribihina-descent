/* Email + "How to book" eo amin'ny home + Hotels ao amin'ny menu (INDRAY MANDEHA ihany).
   Ampandehanina ao amin'ny dossier tsiribihina-descent:  node update-v4.mjs   */
import fs from "fs";

let build = fs.readFileSync("build.mjs", "utf8");
let cfg = fs.readFileSync("site.config.mjs", "utf8");
if (build.includes("homeBooking(")) { console.log("✔ Efa voaova taloha — tsy ovaina intsony."); process.exit(0); }
if (!build.includes('import("./booking.mjs")')) { console.error("✘ Ataovy aloha ny: node add-booking.mjs"); process.exit(1); }

const MAIL = '${EMAIL || "tsiribihinadescent@gmail.com"}';
const E = [
  ["hero", '${ICON.wa} Chat on WhatsApp</a>',
    '${ICON.wa} Chat on WhatsApp</a>\n      <a class="btn btn-ghost" href="mailto:' + MAIL + '?subject=${encodeURIComponent("Tsiribihina river trip")}">✉ Email us</a>'],
  ["band", '${ICON.wa} WhatsApp</a>\n    </div>\n  </div>\n</section>`;',
    '${ICON.wa} WhatsApp</a>\n      <a class="btn btn-ghost" href="mailto:' + MAIL + '?subject=${encodeURIComponent("Tsiribihina river trip")}">✉ Email</a>\n    </div>\n  </div>\n</section>`;'],
  ["trip", '${ICON.wa} Ask on WhatsApp</a>',
    '${ICON.wa} Ask on WhatsApp</a>\n      <a class="btn btn-dark btn-full" style="margin-top:8px" href="mailto:' + MAIL + '?subject=${encodeURIComponent(t.name + " — booking question")}">✉ Ask by email</a>'],
  ["home", '<section class="sec wrap split split-even">\n  <div>\n    <p class="kicker">On every trip</p>',
    '${BOOKING.homeBooking({ link, esc, ICON, WHATSAPP, EMAIL })}\n\n<section class="sec wrap split split-even">\n  <div>\n    <p class="kicker">On every trip</p>'],
  ["nav", '  ["about/", "About"],\n];', '  ["hotels/", "Hotels"],\n  ["about/", "About"],\n];'],
];
const miss = E.filter(([, a]) => build.split(a).length !== 2).map(([n]) => n);
if (miss.length) { console.error("✘ Tsy hita ao amin'ny build.mjs: " + miss.join(", ") + "\nTsy nisy fichier novaina."); process.exit(1); }
for (const [, a, b] of E) build = build.replace(a, () => b);

if (cfg.includes('export const EMAIL = "";')) cfg = cfg.replace('export const EMAIL = "";', 'export const EMAIL = "tsiribihinadescent@gmail.com";');

fs.copyFileSync("build.mjs", "build.backup4.mjs");
fs.writeFileSync("build.mjs", build);
fs.writeFileSync("site.config.mjs", cfg);
console.log("✔ Voaova ny build.mjs sy site.config.mjs. Ataovy izao: npm run deploy");
