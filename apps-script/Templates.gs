/* ══════════════════════════════════════════════════════════════
   TSIRIBIHINA DESCENT — MODELY EMAIL SY INVOICE (aza ovaina raha tsy ilaina)
══════════════════════════════════════════════════════════════ */
var GREEN = "#0f3b39", GOLD = "#e8a33d", SAND = "#f6efe3";

function h(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function eur(n) { n = Math.round(Number(n) || 0); return "€" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function toDate(v) {
  if (v instanceof Date) return v;
  var m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function fdate(v) { var d = toDate(v); return d ? WD[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear() : h(v); }
function addDays(v, n) { var d = toDate(v); if (!d) return null; var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }

function wrap(S, title, inner) {
  return '<div style="background:' + SAND + ';padding:24px 0;font-family:Arial,Helvetica,sans-serif;color:#1c2523">' +
    '<div style="max-width:640px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e3d8c4">' +
    '<div style="background:' + GREEN + ';color:#fff;padding:20px 24px"><div style="font-size:20px;font-weight:bold">' + h(S["Company name"]) + '</div>' +
    '<div style="color:' + GOLD + ';font-size:13px;letter-spacing:1px;text-transform:uppercase;margin-top:4px">' + h(title) + '</div></div>' +
    '<div style="padding:24px;font-size:15px;line-height:1.55">' + inner + '</div>' +
    '<div style="background:' + SAND + ';padding:16px 24px;font-size:13px;color:#5a6863">' + h(S["Company name"]) + ' · ' + h(S["Address"]) + '<br>' +
    '✉ <a href="mailto:' + h(S["Email"]) + '" style="color:' + GREEN + '">' + h(S["Email"]) + '</a> · WhatsApp ' + h(S["WhatsApp"]) + ' · <a href="' + h(S["Website"]) + '" style="color:' + GREEN + '">' + h(String(S["Website"]).replace(/^https?:\/\//, "")) + '</a></div>' +
    '</div></div>';
}
function table(rows) {
  return '<table style="width:100%;border-collapse:collapse;margin:10px 0 18px;font-size:14px">' + rows.map(function (r) {
    if (r.length === 1) return '<tr><td colspan="2" style="background:' + GREEN + ';color:#fff;font-weight:bold;padding:8px 10px">' + r[0] + '</td></tr>';
    return '<tr><td style="padding:8px 10px;border-bottom:1px solid #eee3d1;color:#5a6863;width:40%;vertical-align:top">' + r[0] + '</td><td style="padding:8px 10px;border-bottom:1px solid #eee3d1;vertical-align:top">' + r[1] + '</td></tr>';
  }).join("") + '</table>';
}
function programHtml(prog, start, offset) {
  if (!prog || !prog.length) return "";
  return '<h3 style="color:' + GREEN + ';margin:20px 0 8px">Your program, day by day</h3>' + prog.map(function (p, i) {
    var d = addDays(start, i - (offset || 0));
    return '<div style="border-left:3px solid ' + GOLD + ';padding:4px 0 4px 12px;margin:0 0 12px"><div style="font-weight:bold">Day ' + (i + 1) + (d ? ' · ' + fdate(d) : '') + ' — ' + h(p.t) + '</div><div style="color:#3d4a46">' + h(p.d) + '</div></div>';
  }).join("");
}
function stepper(active) {
  var st = ["Request received", "Confirmed + invoice", "Deposit paid", "Paid in full"];
  return '<table style="width:100%;border-collapse:separate;border-spacing:4px;margin:0 0 18px;font-size:12px"><tr>' + st.map(function (s, i) {
    var on = i <= active;
    return '<td style="text-align:center;padding:8px 4px;border-radius:8px;background:' + (on ? GREEN : "#eee6d6") + ';color:' + (on ? "#fff" : "#7a7062") + '">' + (on ? "✓ " : "") + s + '</td>';
  }).join("") + '</tr></table>';
}
function payBox(S, b, amount, label) {
  return '<div style="background:' + SAND + ';border-radius:10px;padding:14px 16px;margin:14px 0">' +
    '<div style="font-weight:bold;margin-bottom:6px">' + h(label) + ': ' + eur(amount) + '</div>' +
    table([["Bank", h(S["Bank name"])], ["Account holder", h(S["Account holder"])], ["IBAN / RIB", h(S["IBAN / RIB"])], ["SWIFT / BIC", h(S["SWIFT / BIC"])]]
      .concat(S["Wise (optional)"] ? [["Wise", h(S["Wise (optional)"])]] : []).concat([["Reference", "<strong>" + h(b.ref || b["Ref"]) + "</strong>"]])) +
    '<div style="font-size:13px;color:#5a6863">' + h(S["Payment reference text"]) + ' Bank fees are paid by the sender.</div></div>';
}

/* 1. Email avy hatrany any amin'ny client */
function htmlAck(d, S) {
  var rows = [["Your request"], ["Booking reference", "<strong>" + h(d.ref) + "</strong>"], ["Status", '<span style="color:#b5502b;font-weight:bold">Request received — not yet confirmed</span>'],
    ["Trip", h(d.trip) + " — " + h(d.days) + " days"], ["Boat", h(d.boat)], ["River start", fdate(d.date) + " (" + h(d.flex) + ")"], ["Starting point", h(d.start)],
    ["Travellers", h(d.adults) + " adult(s)" + (d.children && d.children.length ? " + children aged " + h(d.children.join(", ")) : "")],
    ["Hotels", d.hotelsByUs ? "Booked by us — " + h(d.rooms) : "You book your own hotels"]];
  (d.hotels || []).forEach(function (x) { var i = x.indexOf(": "); rows.push([h(x.slice(0, i)), h(x.slice(i + 2))]); });
  if (d.extras && d.extras.length) rows.push(["Extra nights", h(d.extras.join(", "))]);
  rows.push(["Estimated price"]);
  if (d.tripPrice) rows.push(["Trip", eur(d.tripPrice)]);
  if (d.hotelsPrice) rows.push(["Hotels", eur(d.hotelsPrice)]);
  rows.push(["Estimated total", d.total ? "<strong>" + eur(d.total) + "</strong>" : "On request — we send your price within 24 hours"]);
  if (d.requests) rows.push(["Your requests", h(d.requests)]);
  var inner = '<p>Dear ' + h(d.name) + ',</p><p>Thank you for choosing ' + h(S["Company name"]) + '. <strong>We have received your booking request.</strong> This email is your copy — please keep it.</p>' +
    stepper(0) + table(rows) + programHtml(d.program, d.date, d.offset) +
    '<h3 style="color:' + GREEN + ';margin:20px 0 8px">What happens next</h3><ol style="padding-left:18px;margin:0 0 14px">' +
    '<li>Within <strong>24 hours</strong> we check the boat, the crew and your hotels for your dates.</li>' +
    '<li>You receive your <strong>confirmation and invoice</strong> by email from <strong>' + h(S["Email"]) + '</strong>.</li>' +
    '<li>If a hotel is full, we propose the best alternative in the same category and price range — you choose before anything is booked.</li>' +
    '<li>You pay a ' + h(S["Deposit %"]) + '% deposit by bank transfer' + (S["Wise (optional)"] ? " or Wise" : "") + ' to secure your trip. The balance is due ' + h(S["Balance due (days before departure)"]) + ' days before departure.</li></ol>' +
    '<p style="background:#fff4e0;border-left:4px solid ' + GOLD + ';padding:10px 12px;border-radius:6px"><strong>Important:</strong> all communication about this booking happens by email with ' + h(S["Email"]) + '. To change anything, simply reply to this email — please do not send a new booking request. Nothing is charged until you receive our invoice.</p>' +
    '<p>We look forward to welcoming you on the Tsiribihina!<br>The ' + h(S["Company name"]) + ' team</p>';
  return wrap(S, "Booking request received · " + d.ref, inner);
}

/* 2. Email any aminao */
function htmlAdmin(d) {
  var rows = [["Ref", "<strong>" + h(d.ref) + "</strong>"], ["Name", h(d.name)], ["Email", h(d.email)], ["Phone", h(d.phone)], ["Country", h(d.country)],
    ["Trip", h(d.trip) + " (" + h(d.days) + " d)"], ["Boat", h(d.boat)], ["River start", fdate(d.date) + " (" + h(d.flex) + ")"], ["Adults", h(d.adults)],
    ["Children", h((d.children || []).join(", ") || "—")], ["Start", h(d.start)], ["Hotels by us", d.hotelsByUs ? "YES — " + h(d.rooms) : "No"]];
  (d.hotels || []).forEach(function (x) { rows.push(["Hotel", h(x)]); });
  if (d.extras && d.extras.length) rows.push(["Extra nights", h(d.extras.join(", "))]);
  rows.push(["Trip €", eur(d.tripPrice)], ["Hotels €", eur(d.hotelsPrice)], ["Total €", d.total ? eur(d.total) : "ON REQUEST"], ["Requests", h(d.requests || "—")], ["Found us", h(d.source)]);
  return '<div style="font-family:Arial;font-size:14px"><p><strong>New booking request.</strong> Saved in the Google Sheet. Check availability, adjust FINAL hotels / FINAL total, then use menu Tsiribihina → 1) Send confirmation + invoice.</p>' + table(rows) + '</div>';
}

function bookingRows(b) {
  var rows = [["Trip", h(b["Trip"]) + " — " + h(b["Days"]) + " days"], ["Boat", h(b["Boat"])], ["River start", fdate(b["River start"])],
    ["Travellers", h(b["Adults"]) + " adult(s)" + (b["Children ages"] ? " + children aged " + h(b["Children ages"]) : "")]];
  if (b["Hotels by us"] === "YES") {
    rows.push(["Rooms", h(b["Rooms"])]);
    String(b["FINAL hotels (edit)"] || "").split("\n").filter(String).forEach(function (x) { var i = x.indexOf(": "); rows.push([i > 0 ? h(x.slice(0, i)) : "Hotel", h(i > 0 ? x.slice(i + 2) : x)]); });
    if (b["Extra nights"]) rows.push(["Extra nights", h(b["Extra nights"])]);
  } else rows.push(["Hotels", "Booked by you"]);
  return rows;
}
function prog(b) { try { var x = JSON.parse(b["Program (do not edit)"] || "{}"); return Array.isArray(x) ? { o: 0, p: x } : { o: x.o || 0, p: x.p || [] }; } catch (e) { return { o: 0, p: [] }; } }

/* 3. Fanamarinana + invoice */
function htmlConfirm(b, S, total, dep) {
  var due = addDays(b["River start"], -Number(S["Balance due (days before departure)"] || 20));
  var changed = String(b["FINAL hotels (edit)"] || "") !== String(b["Hotels chosen"] || "") && b["Hotels by us"] === "YES";
  var inner = '<p>Dear ' + h(b["Name"]) + ',</p><p><strong>Good news — your trip is available.</strong> Please find your invoice <strong>' + h(b["Invoice no"]) + '</strong> attached.</p>' +
    stepper(1) + (changed ? '<p style="background:#fff4e0;border-left:4px solid ' + GOLD + ';padding:10px 12px;border-radius:6px">Some hotels you chose were not available for your dates, so we have proposed the closest alternatives below. If you prefer another option, just reply to this email before paying.</p>' : '') +
    table([["Your booking"], ["Booking reference", "<strong>" + h(b["Ref"]) + "</strong>"], ["Invoice", h(b["Invoice no"])]].concat(bookingRows(b)).concat([["Price"], ["Total price", "<strong>" + eur(total) + "</strong>"], ["Deposit (" + h(S["Deposit %"]) + "%) — to pay now", "<strong>" + eur(dep) + "</strong>"], ["Balance", eur(total - dep) + (due ? " — due by " + fdate(due) : "")]])) +
    payBox(S, b, dep, "Deposit to pay now") +
    '<p>Your booking is <strong>secured as soon as we receive your deposit</strong>; we then send you a receipt by email.</p>' +
    programHtml(prog(b).p, b["River start"], prog(b).o) +
    '<p>Questions or changes? Reply to this email and quote your reference <strong>' + h(b["Ref"]) + '</strong>.</p><p>The ' + h(S["Company name"]) + ' team</p>';
  return wrap(S, "Confirmation & invoice · " + b["Ref"], inner);
}

/* 4. Reçu */
function htmlPaid(b, S, total, paid, full) {
  var due = addDays(b["River start"], -Number(S["Balance due (days before departure)"] || 20));
  var inner = '<p>Dear ' + h(b["Name"]) + ',</p><p><strong>' + (full ? "We have received your full payment — thank you! Your trip is fully paid." : "We have received your deposit — thank you! Your trip is now secured.") + '</strong> Your receipt is attached.</p>' +
    stepper(full ? 3 : 2) + table([["Payment"], ["Booking reference", "<strong>" + h(b["Ref"]) + "</strong>"], ["Invoice", h(b["Invoice no"])], ["Total price", eur(total)], ["Paid", "<strong>" + eur(paid) + "</strong>"], ["Balance", full ? "€0 — paid in full" : eur(total - paid) + (due ? " — due by " + fdate(due) : "")]].concat(bookingRows(b))) +
    (full ? '<p>About one week before departure we will email you the final details: meeting point and time, driver and guide contacts, and a packing reminder.</p>' : payBox(S, b, total - paid, "Balance to pay before " + (due ? fdate(due) : "departure"))) +
    '<p>The ' + h(S["Company name"]) + ' team</p>';
  return wrap(S, (full ? "Paid in full · " : "Deposit received · ") + b["Ref"], inner);
}

/* 5. Invoice / reçu PDF */
function htmlInvoice(b, S, title, total, dep, paid) {
  var today = new Date(), due = addDays(b["River start"], -Number(S["Balance due (days before departure)"] || 20));
  var lines = [];
  var tripP = Number(b["Trip price €"]) || 0, hotP = Number(b["Hotels €"]) || 0, est = Number(b["Estimated total €"]) || 0;
  if (tripP && est && Math.round(est) === Math.round(total)) {
    lines.push([h(b["Trip"]) + " — " + h(b["Days"]) + " days, " + h(b["Boat"]) + "<br><small>River start " + fdate(b["River start"]) + " · " + h(b["Adults"]) + " adult(s)" + (b["Children ages"] ? " + children " + h(b["Children ages"]) : "") + "</small>", eur(tripP)]);
    if (hotP) lines.push(["Hotels — " + h(b["Rooms"]) + "<br><small>" + h(String(b["FINAL hotels (edit)"] || "").replace(/\n/g, " · ")) + "</small>", eur(hotP)]);
  } else {
    lines.push([h(b["Trip"]) + " — " + h(b["Days"]) + " days, " + h(b["Boat"]) + (b["Hotels by us"] === "YES" ? " + hotels (" + h(b["Rooms"]) + ")" : "") + "<br><small>River start " + fdate(b["River start"]) + " · " + h(b["Adults"]) + " adult(s)" + (b["Children ages"] ? " + children " + h(b["Children ages"]) : "") + "</small>", eur(total)]);
  }
  var td = 'style="padding:8px;border-bottom:1px solid #ddd;vertical-align:top"';
  return '<html><body style="font-family:Arial,Helvetica,sans-serif;color:#1c2523;font-size:12px;margin:30px">' +
    '<table style="width:100%"><tr><td><div style="font-size:22px;font-weight:bold;color:' + GREEN + '">' + h(S["Company name"]) + '</div><div>' + h(S["Address"]) + '<br>' + h(S["Email"]) + ' · ' + h(S["WhatsApp"]) + '<br>' + h(S["Website"]) + (S["Licence / NIF / STAT (optional)"] ? '<br>' + h(S["Licence / NIF / STAT (optional)"]) : '') + '</div></td>' +
    '<td style="text-align:right;vertical-align:top"><div style="font-size:20px;font-weight:bold;color:' + GREEN + '">' + h(title) + '</div><div>No. <strong>' + h(b["Invoice no"]) + '</strong><br>Date: ' + fdate(today) + '<br>Booking ref: ' + h(b["Ref"]) + '</div></td></tr></table>' +
    '<div style="margin:24px 0 12px;padding:10px;background:' + SAND + '"><strong>Bill to:</strong> ' + h(b["Name"]) + ' · ' + h(b["Email"]) + (b["Country"] ? ' · ' + h(b["Country"]) : '') + '</div>' +
    '<table style="width:100%;border-collapse:collapse"><tr style="background:' + GREEN + ';color:#fff"><th style="text-align:left;padding:8px">Description</th><th style="text-align:right;padding:8px;width:120px">Amount</th></tr>' +
    lines.map(function (l) { return '<tr><td ' + td + '>' + l[0] + '</td><td ' + td + ' align="right">' + l[1] + '</td></tr>'; }).join("") +
    '<tr><td style="padding:8px;text-align:right"><strong>TOTAL</strong></td><td style="padding:8px;text-align:right"><strong>' + eur(total) + '</strong></td></tr>' +
    (paid != null ? '<tr><td style="padding:8px;text-align:right">Paid</td><td style="padding:8px;text-align:right">' + eur(paid) + '</td></tr><tr><td style="padding:8px;text-align:right"><strong>Balance</strong></td><td style="padding:8px;text-align:right"><strong>' + eur(total - paid) + '</strong></td></tr>'
      : '<tr><td style="padding:8px;text-align:right">Deposit due now (' + h(S["Deposit %"]) + '%)</td><td style="padding:8px;text-align:right"><strong>' + eur(dep) + '</strong></td></tr><tr><td style="padding:8px;text-align:right">Balance due' + (due ? ' by ' + fdate(due) : '') + '</td><td style="padding:8px;text-align:right">' + eur(total - dep) + '</td></tr>') +
    '</table>' +
    (paid == null || paid < total ? '<div style="margin-top:20px"><strong>Payment by bank transfer</strong><br>Bank: ' + h(S["Bank name"]) + '<br>Account holder: ' + h(S["Account holder"]) + '<br>IBAN / RIB: ' + h(S["IBAN / RIB"]) + '<br>SWIFT / BIC: ' + h(S["SWIFT / BIC"]) + (S["Wise (optional)"] ? '<br>Wise: ' + h(S["Wise (optional)"]) : '') + '<br>Reference: <strong>' + h(b["Ref"]) + '</strong></div>' : '<div style="margin-top:20px;font-size:16px;color:#1f7a45"><strong>✓ PAID IN FULL</strong></div>') +
    '<div style="margin-top:24px;color:#5a6863;font-size:11px">Prices in euros. Hotels as listed; meals in towns, drinks, tips and insurance not included unless stated. Booking terms: ' + h(S["Website"]) + '/booking-terms/</div>' +
    '</body></html>';
}
