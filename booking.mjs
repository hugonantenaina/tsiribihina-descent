/* ══════════════════════════════════════════════════════════════
   TSIRIBIHINA DESCENT — FAMANDRIHANA (pejy /book/ sy /booking-terms/)
══════════════════════════════════════════════════════════════ */

/* 1) Lakile Web3Forms: alaina maimaim-poana ao amin'ny https://web3forms.com
      (soraty ny Gmail-nao → alefany any amin'ny email ny "Access Key").
      Raha "" → mandeha amin'ny WhatsApp ihany ny formulaire.            */
/* 0) Adiresy Google Apps Script (Web app URL). Raha misy → email mandeha ho azy any amin'ny client
      + voatahiry ao amin'ny Google Sheet. Raha "" → Web3Forms ihany.                         */
export const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbySxF0okRznnfb4byN7wx5ZSUjW8JrW2FviNA5NhDhumVD59nWIeB0wPuA9lUgs6L4j/exec";
export const WEB3FORMS_KEY = "87816356-bdc0-4955-aaf3-7d08eee1832d";

/* 2) Vidiny: tarif public chaland (€ isan'olon-dehibe, 3 andro / 2 alina)
      araka ny isan'ny olon-dehibe. Ampiana MARKUP (10 %) ho azy.        */
export const MARKUP = 1.10;
export const CHALAND_PUBLIC_EUR = { 2: 321, 3: 280, 4: 257, 5: 232, 6: 214, 7: 197, 8: 183, 9: 164, 10: 155, 11: 144, 12: 134, 13: 127, 14: 120 };
/* Ankizy: [taona farany ambany, taona farany ambony, ampahany aloa] */
export const CHILD_RATES = [[0, 4, 0], [5, 7, 0.7], [8, 10, 0.85]];
/* Acompte (%) aloa rehefa voamarina ny famandrihana */
export const DEPOSIT_PERCENT = 30;
/* Andro farafahakeliny alohan'ny fiaingana vao azo mamandrika */
export const MIN_DAYS_AHEAD = 30;
/* Email hanoratan'ny client (bokotra "Email us") */
export const BOOKING_EMAIL = "tsiribihinadescent@gmail.com";

import { hotelCatalog, CATS, CIRCUIT_PP, RIVER_FEES_AR, RATE_AR_EUR, TRIP_NIGHTS, EXTRA_NIGHTS, hotelsPage } from "./hotels.mjs";
const up5 = (x) => Math.ceil(x / 5) * 5;
/* Classic: vidin'ny sambo + 10 %, ary saran'ny renirano (guide local, escorte, APMF, Masiakampy) zaraina */
const boatTable = () => Object.fromEntries(Object.entries(CHALAND_PUBLIC_EUR).map(([k, v]) => [k, Math.round(v * MARKUP)]));
const classicTable = () => Object.fromEntries(Object.entries(CHALAND_PUBLIC_EUR).map(([k, v]) => [k, up5(v * MARKUP + RIVER_FEES_AR(+k) / RATE_AR_EUR / +k)]));

export function bookingPages(ctx) {
  const { layout, hero, esc, link, crumbs, TRIPS, ICON, BRAND, WHATSAPP, HOURS } = ctx;
  const EMAIL = ctx.EMAIL || BOOKING_EMAIL;
  const cfg = { gas: APPS_SCRIPT_URL, key: WEB3FORMS_KEY, wa: WHATSAPP, classic: classicTable(), boat: boatTable(), circuit: CIRCUIT_PP, child: CHILD_RATES, deposit: DEPOSIT_PERCENT, minDays: MIN_DAYS_AHEAD, brand: BRAND,
    hotels: hotelCatalog(), cats: CATS, nights: TRIP_NIGHTS, extras: EXTRA_NIGHTS, email: EMAIL,
    trips: TRIPS.map((t) => ({ slug: t.slug, name: t.name, days: t.days, classic: t.days === 3, plan: (t.plan || []).map((p) => ({ t: p.t, d: p.d })), offset: Math.max(0, (t.plan || []).findIndex((p) => /onto the river/i.test(p.t))) })) };

  const css = `<style>
.bk{display:grid;gap:28px}@media(min-width:960px){.bk{grid-template-columns:1fr 360px;align-items:start}}
.bk-steps{display:flex;gap:8px;list-style:none;padding:0;margin:0 0 20px;flex-wrap:wrap}
.bk-steps li{font-size:.85rem;padding:6px 12px;border-radius:99px;background:#efe6d6;color:#5c5346}
.bk-steps li.on{background:#0f3b39;color:#fff}
.bk fieldset{border:1px solid #e5dccb;border-radius:14px;padding:18px 18px 6px;margin:0 0 18px}
.bk legend{font-weight:700;padding:0 6px}
.bk-opts{display:grid;gap:10px;margin-bottom:12px}@media(min-width:640px){.bk-opts{grid-template-columns:1fr 1fr}}
.bk-opt{display:flex;gap:10px;align-items:flex-start;border:1.5px solid #e5dccb;border-radius:12px;padding:12px;cursor:pointer;background:#fff}
.bk-opt:has(input:checked){border-color:#0f3b39;box-shadow:0 0 0 3px rgba(15,59,57,.12)}
.bk-opt input{margin-top:4px;accent-color:#0f3b39}.bk-opt small{display:block;color:#6b6255}
.bk-row{display:grid;gap:12px;margin-bottom:12px}@media(min-width:640px){.bk-row{grid-template-columns:1fr 1fr}}
.bk label.f{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:.95rem}
.bk input[type=text],.bk input[type=email],.bk input[type=tel],.bk input[type=date],.bk input[type=number],.bk select,.bk textarea{font:inherit;padding:11px 12px;border:1.5px solid #d9cfbd;border-radius:10px;background:#fff;width:100%;box-sizing:border-box}
.bk-ages{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.bk-ages select{width:auto}
.bk-warn{background:#fff4e0;border-left:4px solid #e8a33d;padding:10px 12px;border-radius:8px;font-size:.92rem;margin:0 0 12px}
.bk-sum{position:sticky;top:90px;background:#0f3b39;color:#f6efe3;border-radius:18px;padding:22px}
.bk-sum h2{color:#fff;font-size:1.25rem;margin:0 0 12px}
.bk-sum dl{display:grid;grid-template-columns:1fr auto;gap:6px 12px;margin:0 0 12px;font-size:.95rem}.bk-sum dd{margin:0;text-align:right;font-weight:600}
.bk-total{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid rgba(255,255,255,.2);padding-top:12px;margin-top:6px}
.bk-total strong{font-size:1.6rem;color:#e8a33d}.bk-sum p{font-size:.85rem;opacity:.85;margin:.5em 0}
.bk-ok{text-align:center;padding:40px 20px;border:1px solid #e5dccb;border-radius:18px;background:#fff}
.bk-ok .ref{font-size:1.4rem;font-weight:700;letter-spacing:.04em;color:#0f3b39}
.bk-rooms{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:10px;margin-bottom:10px}.bk-rooms small{font-weight:400;color:#6b6255;font-size:.8rem}
.bk-dt{width:100%;border-collapse:collapse;margin:0 0 16px;font-size:.95rem}.bk-dt th,.bk-dt td{text-align:left;padding:9px 10px;border-bottom:1px solid #eee3d1;vertical-align:top}.bk-dt th{width:38%;color:#5c5346;font-weight:600}
.bk-dt tr.h td{background:#0f3b39;color:#fff;font-weight:700;letter-spacing:.03em;border:0}.bk-dt tr.tot td,.bk-dt tr.tot th{font-weight:700;font-size:1.05rem;color:#0f3b39}
.bk-review,.bk-okbox{border:1px solid #e5dccb;border-radius:18px;background:#fff;padding:22px;margin-top:8px}
.bk-ok{text-align:left}.bk-ok .ref{display:inline-block;background:#f6efe3;border:1px dashed #0f3b39;border-radius:10px;padding:8px 14px}
.bk-badge{display:inline-block;background:#e8f5ec;color:#1f7a45;border-radius:99px;padding:4px 12px;font-weight:700;font-size:.85rem}
@media print{.hdr,.ftr,.hero,.wa-float,.bk-steps,.noprint,.band{display:none!important}.bk-okbox{border:0;padding:0}}
.bk-hp{position:absolute;left:-9999px}.bk-err{color:#b3261e;font-weight:600}
</style>`;

  const tripOpts = TRIPS.map((t, i) => `<label class="bk-opt"><input type="radio" name="trip" value="${esc(t.slug)}"${i === 0 ? " checked" : ""}><span><strong>${esc(t.name)}</strong><small>${t.days} days · ${esc(t.route)}</small></span></label>`).join("");

  const book = layout({
    route: "book/",
    title: "Book Your Tsiribihina River Trip Online | " + BRAND,
    description: "Book the Tsiribihina River descent online: choose your trip, dates and boat, see the price for your group instantly and get confirmation within 24 hours.",
    body: `${css}
${hero({ k: "river", eyebrow: "Online booking", h1: "Book your river trip", sub: "Choose your trip and dates, see your price instantly, and we confirm availability within 24 hours.", small: true, ctas: false })}
<section class="sec wrap">
  <ol class="bk-steps" aria-label="Booking steps"><li class="on">1. Trip &amp; dates</li><li class="on">2. Travellers</li><li class="on">3. Hotels</li><li class="on">4. Your details</li><li>5. Confirmation</li></ol>
  <div class="bk">
    <form id="bk" novalidate>
      <fieldset><legend>1 · Your trip</legend><div class="bk-opts">${tripOpts}</div></fieldset>
      <fieldset><legend>2 · Boat &amp; dates</legend>
        <div class="bk-opts">
          <label class="bk-opt"><input type="radio" name="boat" value="Chaland" checked><span><strong>Chaland</strong><small>Motorised, with a roof · price shown instantly</small></span></label>
          <label class="bk-opt"><input type="radio" name="boat" value="Pirogue"><span><strong>Pirogue</strong><small>Traditional paddled canoe · price on request</small></span></label>
        </div>
        <div class="bk-row">
          <label class="f">Start date on the river<input type="date" name="date" required></label>
          <label class="f">Flexible dates?<select name="flex"><option>Exact date</option><option>± 1–2 days</option><option>± 1 week</option></select></label>
        </div>
        <p class="bk-warn" id="bk-season" hidden></p>
      </fieldset>
      <fieldset><legend>3 · Travellers</legend>
        <div class="bk-row">
          <label class="f">Adults (11 years and over)<input type="number" name="adults" min="1" max="30" value="2" required></label>
          <label class="f">Children (under 11)<input type="number" name="children" min="0" max="20" value="0"></label>
        </div>
        <div class="bk-ages" id="bk-ages"></div>
      </fieldset>
      <fieldset><legend>4 · Hotels <span class="small muted">(not included in trip prices)</span></legend>
        <div class="bk-opts">
          <label class="bk-opt"><input type="radio" name="hbook" value="self" checked><span><strong>I'll book my own hotels</strong><small>We send you our hotel list for each night</small></span></label>
          <label class="bk-opt"><input type="radio" name="hbook" value="us"><span><strong>Book my hotels</strong><small>At our listed prices — <a class="textlink" href="${link("hotels/")}" target="_blank">see all hotels</a></small></span></label>
        </div>
        <div id="bk-hotel" hidden>
          <div id="bk-extras"></div>
          <p style="font-weight:700;margin:6px 0 8px">Your rooms <span class="small muted" style="font-weight:400">— mix them as you like (e.g. 1 double + 1 twin + 1 single)</span></p>
          <div class="bk-rooms">
            <label class="f">Single<small>1 person</small><input type="number" name="r_single" min="0" max="20" value="0"></label>
            <label class="f">Double<small>1 bed · 2 people</small><input type="number" name="r_double" min="0" max="20" value="1"></label>
            <label class="f">Twin<small>2 beds · 2 people</small><input type="number" name="r_twin" min="0" max="20" value="0"></label>
            <label class="f">Triple<small>3 people</small><input type="number" name="r_triple" min="0" max="20" value="0"></label>
            <label class="f">Family<small>up to 4</small><input type="number" name="r_family" min="0" max="20" value="0"></label>
          </div>
          <p class="bk-warn" id="bk-cap" hidden></p>
          <p class="small muted" style="margin:4px 0 10px">Then choose your hotel in each town. The same rooms are booked in every hotel.</p>
          <div id="bk-hsel"></div>
        </div>
      </fieldset>
      <fieldset><legend>5 · Your details</legend>
        <div class="bk-row">
          <label class="f">Full name<input type="text" name="name" autocomplete="name" required></label>
          <label class="f">Email<input type="email" name="email" autocomplete="email" required></label>
        </div>
        <div class="bk-row">
          <label class="f">WhatsApp / phone<input type="tel" name="phone" autocomplete="tel" placeholder="+33 6 …"></label>
          <label class="f">Country<input type="text" name="country" autocomplete="country-name"></label>
        </div>
        <div class="bk-row">
          <label class="f">Starting point<select name="start"><option>Antananarivo</option><option>Antsirabe</option><option>Miandrivazo</option><option>Morondava</option><option>Not sure yet</option></select></label>
          <label class="f">How did you find us?<select name="source"><option>Google</option><option>Friend / family</option><option>Facebook / Instagram</option><option>Tripadvisor</option><option>Other</option></select></label>
        </div>
        <label class="f">Special requests (diet, interests, questions)<textarea name="msg" rows="3"></textarea></label>
        <p><label><input type="checkbox" name="terms" required> I have read the <a class="textlink" href="${link("booking-terms/")}" target="_blank">booking terms</a>.</label></p>
        <input type="checkbox" name="botcheck" class="bk-hp" tabindex="-1" autocomplete="off">
      </fieldset>
      <p class="bk-err" id="bk-err" role="alert" hidden></p>
      <button class="btn btn-gold btn-full" type="submit" id="bk-btn">Review my booking ${ICON.arrow}</button>
      <p class="small muted center">No payment now. We check availability and email you within 24 hours (${esc(HOURS)}).<br>Prefer to write? <a class="textlink" href="mailto:${EMAIL}?subject=${encodeURIComponent("Booking request — Tsiribihina")}">${esc(EMAIL)}</a> · <a class="textlink" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a></p>
    </form>
    <aside class="bk-sum" aria-live="polite">
      <h2>Your booking</h2>
      <dl id="bk-lines"></dl>
      <div class="bk-total"><span>Estimated total</span><strong id="bk-total">—</strong></div>
      <p id="bk-note"></p>
      <p>Deposit ${DEPOSIT_PERCENT}% after confirmation, by bank transfer or Wise. Balance before departure.</p>
    </aside>
  </div>
  <div class="bk-review" id="bk-review" hidden>
    <h2>Check your booking before sending</h2>
    <p class="bk-warn"><strong>Please check every detail carefully.</strong> When you press “Confirm and send”, your request is registered with a booking reference. If something is wrong, press “Edit” now — please do not send a second request afterwards; reply to our email instead.</p>
    <p class="bk-warn" id="bk-dup" hidden></p>
    <div id="bk-rv"></div>
    <label style="display:block;margin:0 0 14px"><input type="checkbox" id="bk-chk"> I have checked my dates, travellers, rooms and contact details.</label>
    <p class="bk-err" id="bk-err2" role="alert" hidden></p>
    <div class="cta-row"><button type="button" class="btn btn-dark" id="bk-edit">← Edit my booking</button><button type="button" class="btn btn-gold" id="bk-send">Confirm and send ✓</button></div>
  </div>
  <div class="bk-ok" id="bk-ok" hidden>
    <div class="bk-okbox">
      <p><span class="bk-badge">✓ Request received</span></p>
      <h2>Thank you — your booking request is registered</h2>
      <p>Your booking reference: <span class="ref" id="bk-ref"></span></p>
      <p id="bk-copy"></p>
      <p>Keep this reference. Below is everything you sent us — you can print it or save it as a PDF.</p>
      <div id="bk-okd"></div>
      <h3>What happens next</h3>
      <ol>
        <li>We check the boat, crew and hotels for your dates.</li>
        <li>Within 24 hours you receive your <strong>confirmation and invoice</strong> by email from <strong>${esc(EMAIL)}</strong>.</li>
        <li>If a hotel is full, we propose the best alternative in the same category — you choose before anything is booked.</li>
        <li>You pay a ${DEPOSIT_PERCENT}% deposit by bank transfer to secure your trip; you receive a receipt by email. The balance is due before departure.</li>
      </ol>
      <p class="small muted">All communication about your booking happens by email with ${esc(EMAIL)}. Not received our email? Check your spam folder, then contact us with your reference.</p>
      <div class="cta-row noprint">
        <button type="button" class="btn btn-gold" onclick="window.print()">🖨 Print / save as PDF</button>
        <a class="btn btn-dark" id="bk-mail">✉ Email us about this booking</a>
        <a class="btn btn-wa" id="bk-wa" target="_blank" rel="noopener">${ICON.wa} WhatsApp us</a>
      </div>
      <p class="small muted noprint">Need to change something? Use the buttons above and quote your reference — please don't send a new booking request.</p>
    </div>
  </div>
</section>
<script>window.BOOKING=${JSON.stringify(cfg)};</script>
<script>${CLIENT_JS}</script>`,
    jsonld: [crumbs([["book/", "Book online"]])],
  });

  const terms = layout({
    route: "booking-terms/",
    title: "Booking Terms & Conditions | " + BRAND,
    description: "How booking, deposits, payment by bank transfer or Wise, changes and cancellations work for Tsiribihina Descent river trips.",
    body: `
${hero({ k: "river3", eyebrow: "Booking", h1: "Booking terms", small: true, ctas: false })}
<section class="sec wrap narrow">
  <h2>1. Booking request</h2>
  <p>Send your request through our online booking form or on WhatsApp, at least ${MIN_DAYS_AHEAD} days before departure. Prices shown online are per person and exclude hotels. You receive an automatic copy of your request by email; within 24 hours we email your confirmation and invoice from ${esc(EMAIL)}. If a hotel you chose is full, we propose the closest alternative in the same category and you decide before anything is booked. All communication about your booking happens by email.</p>
  <h2>2. Deposit and payment</h2>
  <p>Your booking is confirmed when we receive a deposit of ${DEPOSIT_PERCENT}% of the total price, by bank transfer or Wise. The balance is due no later than 20 days before departure. Bank and transfer fees are paid by the traveller.</p>
  <h2>3. What the price includes</h2>
  <p>On the river: the boat and crew, full board from lunch on day 1 to lunch on day 3, tents, mattresses and pillows, drinking water, the waterfall entrance, the local river guide, the security escort and the river permits (APMF and Masiakampy). On trips of 4 days or more: the private 4x4 with driver and fuel, the Belo ferry, park entrances and local park guides, and an English-speaking guide. Hotels are not included: you book them yourself, or we book them for you at the prices on our <a class="textlink" href="${link("hotels/")}">hotels page</a>. Transfers to Miandrivazo for the 3-day descent are quoted separately.</p>
  <h2>4. Changes</h2>
  <p>We do our best to accept changes of date or group size, subject to availability. A change in the number of travellers can change the price per person.</p>
  <h2>5. Cancellation by the traveller</h2>
  <ul class="ticks no">
    <li>${ICON.cross}<span>More than 30 days before departure: deposit refunded, minus transfer fees</span></li>
    <li>${ICON.cross}<span>30 to 9 days before departure: the deposit is kept</span></li>
    <li>${ICON.cross}<span>8 to 6 days before departure: 50% of the total price</span></li>
    <li>${ICON.cross}<span>5 to 3 days before departure: 75% of the total price</span></li>
    <li>${ICON.cross}<span>2 days or less, or no-show: 100% of the total price</span></li>
  </ul>
  <h2>6. Changes for safety or weather</h2>
  <p>The crew and guide may change the program, the camps or the timing because of water level, weather or safety. If a trip cannot run for reasons on our side, we offer another date or a full refund of the amounts paid.</p>
  <h2>7. Insurance</h2>
  <p>Travel insurance covering medical evacuation and cancellation is strongly recommended.</p>
</section>`,
    jsonld: [crumbs([["booking-terms/", "Booking terms"]])],
  });

  return [{ route: "book/", html: book }, { route: "booking-terms/", html: terms }, hotelsPage(ctx)];
}

/* ══════════════ JavaScript ao amin'ny navigateur ══════════════ */
const CLIENT_JS = String.raw`(function(){
var C=window.BOOKING,f=document.getElementById("bk");if(!f)return;
var $=function(id){return document.getElementById(id)};
var q=new URLSearchParams(location.search).get("trip");
if(q){var r=f.querySelector('input[name=trip][value="'+q+'"]');if(r)r.checked=true;}
var d=new Date();d.setDate(d.getDate()+C.minDays);f.date.min=d.toISOString().slice(0,10);
function val(n){var e=f.querySelector('input[name='+n+']:checked');return e?e.value:""}
function eur(n){return "€"+Math.round(n).toLocaleString("en-GB")}
function ages(){var n=Math.max(0,Math.min(20,+f.children.value||0)),box=$("bk-ages"),cur=box.querySelectorAll("select").length;
 while(cur<n){var s=document.createElement("select");s.setAttribute("aria-label","Age of child "+(cur+1));
  var h='<option value="">Age of child '+(cur+1)+'</option>';for(var a=0;a<=10;a++)h+='<option value="'+a+'">'+(a<2?"Under 2":a+" years")+'</option>';
  s.innerHTML=h;s.addEventListener("change",calc);box.appendChild(s);cur++;}
 while(cur>n){box.removeChild(box.lastChild);cur--;}}
function childRate(a){for(var i=0;i<C.child.length;i++){var r=C.child[i];if(a>=r[0]&&a<=r[1])return r[2]}return 1}
function trip(){var s=val("trip");for(var i=0;i<C.trips.length;i++)if(C.trips[i].slug===s)return C.trips[i];return C.trips[0]}
var lastTrip="";
function extras(t){if(lastTrip===t.slug)return;lastTrip=t.slug;var h="";C.extras.forEach(function(x){if(x.trips.indexOf(t.slug)>-1)h+='<label style="display:block;margin:0 0 8px"><input type="checkbox" name="x_'+x.id+'" data-city="'+x.city+'"> '+x.label+'</label>'});$("bk-extras").innerHTML=h?'<p class="small muted" style="margin:0 0 6px">Extra nights (optional)</p>'+h:""}
var hsKey="",roomsTouched=false,RT=[["single",1,"single"],["double",2,"double"],["twin",2,"twin"],["triple",3,"triple"],["family",4,"family"]];
function rooms(){var o={};RT.forEach(function(r){o[r[0]]=Math.max(0,+f["r_"+r[0]].value||0)});return o}
function suggestRooms(ad,kids){if(roomsTouched)return;var o={single:ad%2,double:Math.floor(ad/2),twin:0,triple:0,family:0};
 if(kids===1&&o.double){o.double--;o.triple++}else if(kids>=2&&o.double){o.double--;o.family++;var rest=kids-2;o.twin+=Math.ceil(rest/2)}else if(kids){o.twin+=Math.ceil(kids/2)}
 RT.forEach(function(r){f["r_"+r[0]].value=o[r[0]]})}
function hotelSelects(cities){var key=cities.join("|");if(key===hsKey)return;hsKey=key;var box=$("bk-hsel"),old={};
 [].forEach.call(box.querySelectorAll("select"),function(x){old[x.name]=x.value});var h="";
 cities.forEach(function(city){var rows=C.hotels.map(function(r,i){return [i,r]}).filter(function(x){return x[1].city===city});
  var std=rows.filter(function(x){return x[1].cat==="Standard"}),def=(std[0]||rows[0])[0];
  h+='<label class="f" style="margin-bottom:12px">'+city+'<select name="h_'+city+'">';
  C.cats.forEach(function(c){var g=rows.filter(function(x){return x[1].cat===c});if(!g.length)return;h+='<optgroup label="'+c+'">';
   g.forEach(function(x){var r=x[1];h+='<option value="'+x[0]+'"'+(String(x[0])===(old["h_"+city]||String(def))?" selected":"")+'>'+r.name+' — double from €'+r.p.double[0]+'/night'+(r.formula!=="Room only"?" ("+r.formula.toLowerCase()+")":"")+'</option>'});h+='</optgroup>'});
  h+='</select></label>'});box.innerHTML=h}
function hotelCalc(t,ad,kids){
 if(val("hbook")!=="us")return null;
 suggestRooms(ad,kids);var R=rooms(),cap=0,nr=0;RT.forEach(function(r){cap+=R[r[0]]*r[1];nr+=R[r[0]]});
 var w=$("bk-cap"),ppl=ad+kids;if(cap<ppl){w.hidden=false;w.textContent="Your rooms sleep "+cap+" people for "+ppl+" travellers — please add a room."}else w.hidden=true;
 var nights=(C.nights[t.slug]||[]).slice();
 [].forEach.call($("bk-extras").querySelectorAll("input:checked"),function(e){nights.push(e.getAttribute("data-city"))});
 var count={},order=[];nights.forEach(function(c){if(!count[c]){count[c]=0;order.push(c)}count[c]++});
 hotelSelects(order);
 var tot=0,pick=[],approx=false;order.forEach(function(city){var sel=f.querySelector('select[name="h_'+city+'"]');if(!sel)return;var r=C.hotels[+sel.value],night=r.bf*ppl;
  RT.forEach(function(x){var n=R[x[0]];if(!n)return;var pr=r.p[x[0]];night+=n*pr[0];if(pr[1])approx=true});
  tot+=count[city]*night;pick.push(city+": "+r.name+" x"+count[city]+" night"+(count[city]>1?"s":""))});
 var desc=RT.filter(function(x){return R[x[0]]}).map(function(x){return R[x[0]]+" "+x[2]}).join(" + ");
 return {n:nights.length,rooms:nr,desc:desc,total:tot,pick:pick,approx:approx,short:cap<ppl};
}
function calc(){
 var t=trip(),boat=val("boat"),ad=+f.adults.value||0,lines="",note="",total=null,trip_total=null;
 extras(t);$("bk-hotel").hidden=val("hbook")!=="us";
 var ch=[].map.call($("bk-ages").querySelectorAll("select"),function(s){return s.value});
 lines+="<dt>Trip</dt><dd>"+t.name+"</dd><dt>Boat</dt><dd>"+boat+"</dd>";
 if(f.date.value)lines+="<dt>River start</dt><dd>"+new Date(f.date.value+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+"</dd>";
 lines+="<dt>Travellers</dt><dd>"+ad+" adult"+(ad>1?"s":"")+(ch.length?" + "+ch.length+" child"+(ch.length>1?"ren":""):"")+"</dd>";
 var miss=ch.some(function(a){return a===""});
 if(boat==="Pirogue"){note="Pirogue prices depend on the number of boats and boatmen — we send your exact price within 24 hours."}
 else if(t.classic){
  var pp=C.classic[ad],bp=C.boat[ad];
  if(!pp){note=ad<2?"For solo travellers we look for other travellers to share the boat, or send a private price within 24 hours.":"For groups over 14 we send a group price within 24 hours."}
  else{trip_total=pp*ad;lines+="<dt>Per adult</dt><dd>"+eur(pp)+"</dd>";
   ch.forEach(function(a,i){if(a==="")return;var p=Math.round(bp*childRate(+a));trip_total+=p;lines+="<dt>Child "+(i+1)+" ("+(+a<2?"under 2":a+" y")+")</dt><dd>"+(p?eur(p):"Free")+"</dd>"});
   note="River descent by chaland, 3 days / 2 nights: boat, crew, full board, camping, local guide, escort and river permits. Transfers to Miandrivazo and from Belo quoted separately.";}
 } else {
  var cp=C.circuit[t.slug]&&C.circuit[t.slug][ad];
  if(!cp){note=ad<2?"For solo travellers we send a private price within 24 hours.":"For groups over 4 we send a group price within 24 hours (a second vehicle may be needed)."}
  else{trip_total=cp*ad;lines+="<dt>Per adult (excl. hotels)</dt><dd>"+eur(cp)+"</dd>";
   note="Includes the river by chaland, 4x4 with driver and fuel, park fees, local guides and an English-speaking guide."+(ch.length?" Children's rates are confirmed in your quote.":"");}
 }
 if(miss)note="Select each child's age to complete the price. "+note;
 var h=hotelCalc(t,ad,ch.length);
 if(trip_total!==null){total=trip_total;lines+="<dt>Trip price</dt><dd>"+eur(trip_total)+"</dd>";
  if(h){if(h.n){total+=h.total;lines+="<dt>Hotels ("+h.n+" night"+(h.n>1?"s":"")+": "+(h.desc||"no rooms")+")</dt><dd>"+eur(h.total)+"</dd>";note+=" Hotels include breakfast where it is sold separately."+(h.approx?" Some triple/family rooms are estimated and confirmed in your quote.":"")}else{lines+="<dt>Hotels</dt><dd>No hotel nights</dd>"}}
  else lines+="<dt>Hotels</dt><dd>Not included</dd>";
  lines+="<dt>Deposit ("+C.deposit+"%)</dt><dd>"+eur(total*C.deposit/100)+"</dd>";}
 $("bk-lines").innerHTML=lines;$("bk-total").textContent=total?eur(total):"On request";$("bk-note").textContent=note;
 var w=$("bk-season"),m=f.date.value?+f.date.value.slice(5,7):0;
 if(m&&(m===12||m<=3)){w.hidden=false;w.textContent="December to March is the rainy season: the river and roads are often impassable. We will suggest the closest dates in the dry season (April–November)."}
 else w.hidden=true;
 return {trip:t,boat:boat,adults:ad,ages:ch,total:total,tripTotal:trip_total,hotel:h};
}
f.addEventListener("input",function(e){if(e.target.name==="children")ages();if(/^r_/.test(e.target.name))roomsTouched=true;calc()});
f.addEventListener("change",calc);ages();calc();
function summary(s,ref){var t=s.trip,h=s.hotel,x=[].map.call($("bk-extras").querySelectorAll("input:checked"),function(e){return e.parentNode.textContent.trim()});
 return "Booking request "+ref+"\nTrip: "+t.name+" ("+t.days+" days)\nBoat: "+s.boat+"\nRiver start: "+f.date.value+" ("+f.flex.value+")\nAdults: "+s.adults+(s.ages.length?"\nChildren ages: "+s.ages.join(", "):"")
 +"\nHotels: "+(h?"BOOK FOR ME - rooms: "+h.desc+(x.length?" | extra: "+x.join("; "):"")+" | "+h.pick.join(" | ")+" | total "+eur(h.total)+(h.approx?" (some rooms estimated)":""):"Client books own hotels")
 +"\nEstimated total: "+(s.total?eur(s.total):"on request")+"\nStart: "+f.start.value+" | Found us: "+f.source.value+"\nName: "+f.name.value+"\nEmail: "+f.email.value+"\nPhone: "+f.phone.value+"\nCountry: "+f.country.value+(f.msg.value?"\nRequests: "+f.msg.value:"")}
function esc2(x){return String(x==null?"":x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fdate(v){return v?new Date(v+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"long",year:"numeric"}):"—"}
function detailTable(s,ref){var t=s.trip,h=s.hotel,rows=[],H=function(x){rows.push('<tr class="h"><td colspan="2">'+x+'</td></tr>')},R=function(k,v){rows.push('<tr><th>'+esc2(k)+'</th><td>'+v+'</td></tr>')};
 if(ref){H("Booking reference");R("Reference","<strong>"+ref+"</strong>");R("Sent on",new Date().toLocaleString("en-GB"))}
 H("Your trip");R("Trip",esc2(t.name)+" — "+t.days+" day"+(t.days>1?"s":""));R("Boat",esc2(s.boat));R("River start",esc2(fdate(f.date.value))+" <span class='small muted'>("+esc2(f.flex.value)+")</span>");R("Starting point",esc2(f.start.value));
 H("Travellers");R("Adults",s.adults);R("Children",s.ages.length?s.ages.map(function(a){return +a<2?"under 2":a+" years"}).join(", "):"None");
 H("Hotels");
 if(!h)R("Hotels","You book your own hotels");
 else{R("Rooms",esc2(h.desc||"—"));var x=[].map.call($("bk-extras").querySelectorAll("input:checked"),function(e){return e.parentNode.textContent.trim()});R("Extra nights",x.length?esc2(x.join(", ")):"None");h.pick.forEach(function(p){var i=p.indexOf(": ");R(p.slice(0,i),esc2(p.slice(i+2)))})}
 H("Price (estimate)");var dl=$("bk-lines").querySelectorAll("dt");[].forEach.call(dl,function(d){var k=d.textContent;if(/^(Trip|Boat|River start|Travellers)$/.test(k))return;R(k,esc2(d.nextElementSibling.textContent))});
 rows.push('<tr class="tot"><th>Estimated total</th><td>'+esc2($("bk-total").textContent)+'</td></tr>');
 if(s.total)R("Balance before departure",esc2(eur(s.total-Math.round(s.total*C.deposit/100))));
 H("Your details");R("Name",esc2(f.name.value));R("Email",esc2(f.email.value));R("WhatsApp / phone",esc2(f.phone.value||"—"));R("Country",esc2(f.country.value||"—"));R("Special requests",esc2(f.msg.value||"—"));
 return '<table class="bk-dt">'+rows.join("")+'</table><p class="small muted">'+esc2($("bk-note").textContent)+'</p>'}
var S=null;
function show(id){["bk","bk-review","bk-ok"].forEach(function(x){var el=$(x);if(el)el.hidden=x!==id});var sum=document.querySelector(".bk-sum");if(sum)sum.hidden=id!=="bk";var st=document.querySelectorAll(".bk-steps li");[].forEach.call(st,function(li,i){li.className=(id==="bk"?i<4:id==="bk-review"?i<5:true)?"on":""});window.scrollTo({top:document.querySelector(".bk-steps").offsetTop-90,behavior:"smooth"})}
function fp(s){return JSON.stringify([s.trip.slug,s.boat,f.date.value,s.adults,s.ages,f.email.value.toLowerCase(),s.hotel&&s.hotel.pick])}
f.addEventListener("submit",function(e){e.preventDefault();var err=$("bk-err");err.hidden=true;
 var c=calc();
 var bad=!f.name.value.trim()?"Please enter your name.":!/^\S+@\S+\.\S+$/.test(f.email.value)?"Please enter a valid email.":!f.date.value?"Please choose a start date.":f.date.value<f.date.min?"Please choose a date at least "+C.minDays+" days from today, or contact us on WhatsApp for last-minute trips.":(c.ages.some(function(a){return a===""}))?"Please select the age of each child.":(c.hotel&&c.hotel.short)?"Your rooms are too small for your group — please add a room.":!f.terms.checked?"Please accept the booking terms.":"";
 if(bad){err.textContent=bad;err.hidden=false;return}
 S=c;$("bk-rv").innerHTML=detailTable(S,"");$("bk-chk").checked=false;$("bk-err2").hidden=true;
 var dup=$("bk-dup");dup.hidden=true;try{var last=JSON.parse(localStorage.getItem("td_last")||"null");if(last&&last.fp===fp(S)&&Date.now()-last.t<864e5){dup.hidden=false;dup.innerHTML="⚠ You already sent this same request on "+new Date(last.t).toLocaleString("en-GB")+" (reference <strong>"+last.ref+"</strong>). You don't need to send it again — we will reply by email."}}catch(x){}
 show("bk-review")});
$("bk-edit").addEventListener("click",function(){show("bk")});
var sending=false;
$("bk-send").addEventListener("click",function(){if(sending)return;var e2=$("bk-err2");
 if(!$("bk-chk").checked){e2.textContent="Please tick the box to confirm you have checked your booking.";e2.hidden=false;return}
 if(f.botcheck.checked)return;
 var s=S,n=new Date(),ref="TD-"+n.toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
 var text=summary(s,ref),wa="https://wa.me/"+C.wa+"?text="+encodeURIComponent("Hello "+C.brand+"! About my booking "+ref+":\n"),
  mail="mailto:"+C.email+"?subject="+encodeURIComponent("Booking "+ref)+"&body="+encodeURIComponent("Booking reference: "+ref+"\n\n");
 function done(){$("bk-ref").textContent=ref;$("bk-okd").innerHTML=detailTable(s,ref);$("bk-mail").href=mail;$("bk-wa").href=wa;
  try{localStorage.setItem("td_last",JSON.stringify({fp:fp(s),ref:ref,t:Date.now()}))}catch(x){}
  show("bk-ok");if(window.gtag)gtag("event","generate_lead",{value:s.total||0,currency:"EUR"})}
 var x=[].map.call($("bk-extras").querySelectorAll("input:checked"),function(e){return e.parentNode.textContent.trim()});
 var payload={ref:ref,name:f.name.value.trim(),email:f.email.value.trim(),phone:f.phone.value,country:f.country.value,trip:s.trip.name,days:s.trip.days,boat:s.boat,date:f.date.value,flex:f.flex.value,adults:s.adults,children:s.ages,start:f.start.value,
  hotelsByUs:!!s.hotel,rooms:s.hotel?s.hotel.desc:"",hotels:s.hotel?s.hotel.pick:[],extras:s.hotel?x:[],tripPrice:s.tripTotal||"",hotelsPrice:s.hotel?s.hotel.total:"",total:s.total||"",requests:f.msg.value,source:f.source.value,
  program:s.trip.plan,offset:s.trip.offset,text:text,botcheck:f.botcheck.checked?"1":""};
 var b=$("bk-send");sending=true;b.disabled=true;b.textContent="Sending…";
 function viaW3(){if(!C.key)return Promise.reject(new Error("no form service"));
  return fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
   body:JSON.stringify({access_key:C.key,subject:"New booking "+ref+" — "+s.trip.name+" — "+f.date.value,from_name:C.brand+" website",replyto:payload.email,name:payload.name,email:payload.email,message:text})})
   .then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error(j.message||"error");return "w3"})}
 function viaGas(){return fetch(C.gas,{method:"POST",body:JSON.stringify(payload)}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw new Error(j.message||"error");return "gas"})}
 (C.gas?viaGas().catch(function(){return viaW3()}):viaW3())
 .then(function(via){$("bk-copy").innerHTML=via==="gas"?"✉ A copy of your request has been sent to <strong>"+esc2(payload.email)+"</strong> (check your spam folder if you don't see it).":"";done()})
 .catch(function(err){sending=false;b.disabled=false;b.textContent="Confirm and send ✓";
  var fullMail="mailto:"+C.email+"?subject="+encodeURIComponent("Booking request "+ref)+"&body="+encodeURIComponent(text),fullWa="https://wa.me/"+C.wa+"?text="+encodeURIComponent("Hello "+C.brand+"!\n"+text);
  e2.innerHTML='Sending failed ('+esc2(err&&err.message||err)+'). Please <a href="'+fullMail+'">send it by email</a> or <a href="'+fullWa+'" target="_blank" rel="noopener">on WhatsApp</a> — your details are already written.';e2.hidden=false});
});
})();`;

/* ══════════════ Fizarana "How to book" ao amin'ny home ══════════════ */
export function homeBooking({ link, esc, ICON, WHATSAPP, EMAIL }) {
  const mail = EMAIL || BOOKING_EMAIL;
  const step = (n, h, p) => `<div class="feat"><p class="kicker">Step ${n}</p><h3>${h}</h3><p>${p}</p></div>`;
  return `
<section class="sec sec-sand" id="how-to-book">
  <div class="wrap">
    <p class="kicker">Book direct with the local team</p>
    <h2>How to book your river trip</h2>
    <div class="grid3">
      ${step(1, "Choose and see your price", "Pick your trip, boat and dates. The booking form shows the price for your group instantly — no hidden fees on the river.")}
      ${step(2, "Choose your hotels — or not", `Hotels are not included, so you decide: book your own, or pick ours in each town at the prices on our <a class="textlink" href="${link("hotels/")}">hotels page</a>.`)}
      ${step(3, "We confirm within 24 hours", `We email your confirmed program. Pay a ${DEPOSIT_PERCENT}% deposit by bank transfer or Wise; the balance before departure.`)}
    </div>
    <div class="cta-row" style="margin-top:18px">
      <a class="btn btn-gold" href="${link("book/")}">Book online ${ICON.arrow}</a>
      <a class="btn btn-dark" href="mailto:${mail}?subject=${encodeURIComponent("Tsiribihina river trip")}">✉ Email us</a>
      <a class="btn btn-wa" href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
    </div>
    <p class="small muted" style="margin-top:14px">Hotels in: ${["Antananarivo", "Antsirabe", "Miandrivazo", "Morondava", "Kirindy", "Bekopaka"].map((c) => `<a class="textlink" href="${link("hotels/")}#${c.toLowerCase()}">${c}</a>`).join(" · ")} · Email: <a class="textlink" href="mailto:${mail}">${esc(mail)}</a></p>
  </div>
</section>`;
}
