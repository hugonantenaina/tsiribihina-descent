/* ══════════════════════════════════════════════════════════════
   TSIRIBIHINA DESCENT — FAMANDRIHANA (pejy /book/ sy /booking-terms/)
══════════════════════════════════════════════════════════════ */

/* 1) Lakile Web3Forms: alaina maimaim-poana ao amin'ny https://web3forms.com
      (soraty ny Gmail-nao → alefany any amin'ny email ny "Access Key").
      Raha "" → mandeha amin'ny WhatsApp ihany ny formulaire.            */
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

import { CIRCUIT_PP, RIVER_FEES_AR, RATE_AR_EUR, TRIP_NIGHTS, EXTRA_NIGHTS, hotelFrom, hotelsPage } from "./hotels.mjs";
const up5 = (x) => Math.ceil(x / 5) * 5;
/* Classic: vidin'ny sambo + 10 %, ary saran'ny renirano (guide local, escorte, APMF, Masiakampy) zaraina */
const boatTable = () => Object.fromEntries(Object.entries(CHALAND_PUBLIC_EUR).map(([k, v]) => [k, Math.round(v * MARKUP)]));
const classicTable = () => Object.fromEntries(Object.entries(CHALAND_PUBLIC_EUR).map(([k, v]) => [k, up5(v * MARKUP + RIVER_FEES_AR(+k) / RATE_AR_EUR / +k)]));

export function bookingPages(ctx) {
  const { layout, hero, esc, link, crumbs, TRIPS, ICON, BRAND, WHATSAPP, HOURS } = ctx;
  const cfg = { key: WEB3FORMS_KEY, wa: WHATSAPP, classic: classicTable(), boat: boatTable(), circuit: CIRCUIT_PP, child: CHILD_RATES, deposit: DEPOSIT_PERCENT, minDays: MIN_DAYS_AHEAD, brand: BRAND,
    hotels: hotelFrom(), nights: TRIP_NIGHTS, extras: EXTRA_NIGHTS,
    trips: TRIPS.map((t) => ({ slug: t.slug, name: t.name, days: t.days, classic: t.days === 3 })) };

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
          <div class="bk-row">
            <label class="f">Hotel category<select name="hcat"><option>Standard</option><option>Economy</option><option>Luxury</option></select></label>
            <label class="f">Rooms<select name="hroom"><option value="double">Double (one bed)</option><option value="twin">Twin (two beds)</option><option value="single">One room per adult</option></select></label>
          </div>
          <div id="bk-extras"></div>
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
      <button class="btn btn-gold btn-full" type="submit" id="bk-btn">Send my booking request ${ICON.arrow}</button>
      <p class="small muted center">No payment now. We check availability and email you within 24 hours (${esc(HOURS)}).</p>
    </form>
    <aside class="bk-sum" aria-live="polite">
      <h2>Your booking</h2>
      <dl id="bk-lines"></dl>
      <div class="bk-total"><span>Estimated total</span><strong id="bk-total">—</strong></div>
      <p id="bk-note"></p>
      <p>Deposit ${DEPOSIT_PERCENT}% after confirmation, by bank transfer or Wise. Balance before departure.</p>
    </aside>
  </div>
  <div class="bk-ok" id="bk-ok" hidden>
    <h2>Thank you — your request is on its way</h2>
    <p>Your booking reference:</p>
    <p class="ref" id="bk-ref"></p>
    <p>We check the boat and crew for your dates and email you within 24 hours with your confirmed program and the deposit instructions (bank transfer or Wise).</p>
    <p><a class="btn btn-wa" id="bk-wa" target="_blank" rel="noopener">${ICON.wa} Also send it on WhatsApp</a></p>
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
  <p>Send your request through our online booking form or on WhatsApp, at least ${MIN_DAYS_AHEAD} days before departure. Prices shown online are per person and exclude hotels; we confirm availability and the final price by email within 24 hours.</p>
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
function hotelCalc(t,ad,kids){
 if(val("hbook")!=="us")return null;
 var cat=f.hcat.value,rooms=f.hroom.value==="single"?ad:Math.ceil(ad/2),nights=(C.nights[t.slug]||[]).slice();
 [].forEach.call($("bk-extras").querySelectorAll("input:checked"),function(e){nights.push(e.getAttribute("data-city"))});
 var tot=0,down=false;nights.forEach(function(city){var h=C.hotels[city][cat];if(!h)return;if(h.cat!==cat)down=true;tot+=h.price*rooms+h.bf*(ad+kids)});
 return {n:nights.length,rooms:rooms,cat:cat,total:tot,down:down};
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
  if(h){if(h.n){total+=h.total;lines+="<dt>Hotels ("+h.cat+", "+h.n+" night"+(h.n>1?"s":"")+", "+h.rooms+" room"+(h.rooms>1?"s":"")+")</dt><dd>from "+eur(h.total)+"</dd>";note+=" Hotel estimate uses our lowest "+h.cat+" price in each town, with breakfast"+(h.down?" (no "+h.cat+" hotel in some towns: next category used)":"")+"."}else{lines+="<dt>Hotels</dt><dd>No hotel nights</dd>"}}
  else lines+="<dt>Hotels</dt><dd>Not included</dd>";
  lines+="<dt>Deposit ("+C.deposit+"%)</dt><dd>"+eur(total*C.deposit/100)+"</dd>";}
 $("bk-lines").innerHTML=lines;$("bk-total").textContent=total?eur(total):"On request";$("bk-note").textContent=note;
 var w=$("bk-season"),m=f.date.value?+f.date.value.slice(5,7):0;
 if(m&&(m===12||m<=3)){w.hidden=false;w.textContent="December to March is the rainy season: the river and roads are often impassable. We will suggest the closest dates in the dry season (April–November)."}
 else w.hidden=true;
 return {trip:t,boat:boat,adults:ad,ages:ch,total:total,hotel:h};
}
f.addEventListener("input",function(e){if(e.target.name==="children")ages();calc()});
f.addEventListener("change",calc);ages();calc();
function summary(s,ref){var t=s.trip,h=s.hotel,x=[].map.call($("bk-extras").querySelectorAll("input:checked"),function(e){return e.parentNode.textContent.trim()});
 return "Booking request "+ref+"\nTrip: "+t.name+" ("+t.days+" days)\nBoat: "+s.boat+"\nRiver start: "+f.date.value+" ("+f.flex.value+")\nAdults: "+s.adults+(s.ages.length?"\nChildren ages: "+s.ages.join(", "):"")
 +"\nHotels: "+(h?"BOOK FOR ME - "+h.cat+", rooms: "+f.hroom.value+(x.length?", extra: "+x.join("; "):"")+", estimate "+eur(h.total):"Client books own hotels")
 +"\nEstimated total: "+(s.total?eur(s.total):"on request")+"\nStart: "+f.start.value+" | Found us: "+f.source.value+"\nName: "+f.name.value+"\nEmail: "+f.email.value+"\nPhone: "+f.phone.value+"\nCountry: "+f.country.value+(f.msg.value?"\nRequests: "+f.msg.value:"")}
f.addEventListener("submit",function(e){e.preventDefault();var err=$("bk-err");err.hidden=true;
 var bad=!f.name.value.trim()?"Please enter your name.":!/^\S+@\S+\.\S+$/.test(f.email.value)?"Please enter a valid email.":!f.date.value?"Please choose a start date.":f.date.value<f.date.min?"Please choose a date at least "+C.minDays+" days from today, or contact us on WhatsApp for last-minute trips.":!f.terms.checked?"Please accept the booking terms.":"";
 if(bad){err.textContent=bad;err.hidden=false;return}
 var s=calc(),n=new Date(),ref="TD-"+n.toISOString().slice(2,10).replace(/-/g,"")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
 var text=summary(s,ref),wa="https://wa.me/"+C.wa+"?text="+encodeURIComponent("Hello "+C.brand+"!\n"+text);
 function done(){f.hidden=true;document.querySelector(".bk-sum").hidden=true;$("bk-ref").textContent=ref;$("bk-wa").href=wa;$("bk-ok").hidden=false;$("bk-ok").scrollIntoView({behavior:"smooth"});if(window.gtag)gtag("event","generate_lead",{value:s.total||0,currency:"EUR"})}
 if(f.botcheck.checked)return;
 if(!C.key){window.open(wa,"_blank");done();return}
 var b=$("bk-btn");b.disabled=true;b.textContent="Sending…";
 fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
  body:JSON.stringify({access_key:C.key,subject:"New booking "+ref+" — "+s.trip.name+" — "+f.date.value,from_name:C.brand+" website",replyto:f.email.value,name:f.name.value,email:f.email.value,message:text})})
 .then(function(r){return r.json()}).then(function(j){if(j.success)done();else throw 0})
 .catch(function(){b.disabled=false;b.textContent="Send my booking request";err.innerHTML='Sending failed. Please <a href="'+wa+'" target="_blank" rel="noopener">send your request on WhatsApp</a> instead.';err.hidden=false});
});
})();`;
