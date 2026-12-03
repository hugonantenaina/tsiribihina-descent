/* ══════════════════════════════════════════════════════════════
   TSIRIBIHINA DESCENT — FAMANDRIHANA (Google Apps Script)
   • Mandray ny famandrihana avy amin'ny site → mitahiry ao amin'ny sheet "Bookings"
   • Mandefa email avy hatrany any amin'ny client (fanamarinana fa voaray ny fangatahana)
   • Mandefa email any aminao (famandrihana vaovao)
   • Menu "Tsiribihina" ao amin'ny Sheet:
       1) Send confirmation + invoice   → email + PDF invoice, miandry acompte
       2) Deposit received → receipt    → email + PDF reçu
       3) Balance received → paid in full
   Tsy ovaina ny code. Ny "Settings" (banky, adiresy…) dia ovaina ao amin'ny sheet "Settings".
══════════════════════════════════════════════════════════════ */

var SHEET = "Bookings", SETTINGS = "Settings";
var COLS = ["Ref", "Received", "Status", "Name", "Email", "Phone", "Country", "Trip", "Days", "Boat",
  "River start", "Flexibility", "Adults", "Children ages", "Start point", "Hotels by us", "Rooms",
  "Hotels chosen", "Extra nights", "Trip price €", "Hotels €", "Estimated total €", "Requests", "Found us",
  "FINAL hotels (edit)", "FINAL total € (edit)", "Invoice no", "Deposit €", "Deposit paid on", "Balance paid on", "Notes", "Program (do not edit)"];
var DEFAULT_SETTINGS = [
  ["Company name", "Tsiribihina Descent"],
  ["Address", "Morondava, Madagascar"],
  ["Email", "tsiribihinadescent@gmail.com"],
  ["WhatsApp", "+261 33 18 476 92"],
  ["Website", "https://tsiribihinadescent.com"],
  ["Deposit %", 30],
  ["Balance due (days before departure)", 20],
  ["Bank name", "— fill in —"],
  ["Account holder", "— fill in —"],
  ["IBAN / RIB", "— fill in —"],
  ["SWIFT / BIC", "— fill in —"],
  ["Wise (optional)", ""],
  ["Payment reference text", "Please write your booking reference in the transfer reference."],
  ["Licence / NIF / STAT (optional)", ""],
];

/* ─────────── Fametrahana voalohany: Run → setup ─────────── */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLS.length).setFontWeight("bold").setBackground("#0f3b39").setFontColor("#ffffff");
    sh.getRange(1, COLS.indexOf("FINAL hotels (edit)") + 1, 1, 2).setBackground("#e8a33d").setFontColor("#000000");
  }
  var st = ss.getSheetByName(SETTINGS) || ss.insertSheet(SETTINGS);
  if (st.getLastRow() === 0) {
    st.getRange(1, 1, DEFAULT_SETTINGS.length, 2).setValues(DEFAULT_SETTINGS);
    st.setColumnWidth(1, 280); st.setColumnWidth(2, 420);
  }
  SpreadsheetApp.getUi().alert("Setup done. Fill in your bank details in the 'Settings' sheet, then Deploy → New deployment → Web app.");
}

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Tsiribihina")
    .addItem("1) Send confirmation + invoice (selected row)", "menuConfirm")
    .addItem("2) Deposit received → send receipt", "menuDeposit")
    .addItem("3) Balance received → paid in full", "menuBalance")
    .addSeparator().addItem("Setup (first time only)", "setup")
    .addToUi();
}

/* ─────────── Mandray famandrihana avy amin'ny site ─────────── */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    if (d.botcheck) return out({ success: true });
    if (!d.ref || !d.email || !d.name) return out({ success: false, message: "Missing fields" });
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
    /* tsy mitahiry indroa ny ref mitovy */
    var refs = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
    if (refs.indexOf(d.ref) > -1) return out({ success: true, duplicate: true });
    var row = {
      "Ref": d.ref, "Received": new Date(), "Status": "New — check availability", "Name": d.name, "Email": d.email,
      "Phone": d.phone || "", "Country": d.country || "", "Trip": d.trip, "Days": d.days, "Boat": d.boat,
      "River start": d.date, "Flexibility": d.flex, "Adults": d.adults, "Children ages": (d.children || []).join(", "),
      "Start point": d.start, "Hotels by us": d.hotelsByUs ? "YES" : "No — client books", "Rooms": d.rooms || "",
      "Hotels chosen": (d.hotels || []).join("\n"), "Extra nights": (d.extras || []).join(", "),
      "Trip price €": d.tripPrice || "", "Hotels €": d.hotelsPrice || "", "Estimated total €": d.total || "",
      "Requests": d.requests || "", "Found us": d.source || "", "FINAL hotels (edit)": (d.hotels || []).join("\n"),
      "FINAL total € (edit)": d.total || "", "Program (do not edit)": JSON.stringify({ o: d.offset || 0, p: d.program || [] }),
    };
    sh.appendRow(COLS.map(function (c) { return row[c] !== undefined ? row[c] : ""; }));
    var S = settings();
    GmailApp.sendEmail(d.email, "We received your booking request " + d.ref + " — " + S["Company name"],
      "Thank you, we received your booking request " + d.ref + ". We reply within 24 hours.",
      { htmlBody: htmlAck(d, S), name: S["Company name"], replyTo: S["Email"] });
    GmailApp.sendEmail(S["Email"], "🆕 New booking " + d.ref + " — " + d.trip + " — " + d.date + " — " + d.name,
      d.text || "", { htmlBody: htmlAdmin(d), replyTo: d.email, name: "Website booking" });
    return out({ success: true });
  } catch (err) {
    return out({ success: false, message: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
function doGet() { return out({ ok: true, service: "Tsiribihina Descent bookings" }); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function settings() {
  var st = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTINGS), o = {};
  st.getDataRange().getValues().forEach(function (r) { if (r[0]) o[r[0]] = r[1]; });
  return o;
}

/* ─────────── Menu actions ─────────── */
function selectedBooking() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
  var r = sh.getActiveRange().getRow();
  if (SpreadsheetApp.getActiveSheet().getName() !== SHEET || r < 2) { SpreadsheetApp.getUi().alert("Select a booking row in the 'Bookings' sheet first."); return null; }
  var vals = sh.getRange(r, 1, 1, COLS.length).getValues()[0], b = {};
  COLS.forEach(function (c, i) { b[c] = vals[i]; });
  b._row = r; b._sh = sh;
  return b;
}
function setCell(b, col, v) { b._sh.getRange(b._row, COLS.indexOf(col) + 1).setValue(v); }
function ask(msg) { var ui = SpreadsheetApp.getUi(); return ui.alert(msg, ui.ButtonSet.YES_NO) === ui.Button.YES; }

function menuConfirm() {
  var b = selectedBooking(); if (!b) return;
  var S = settings(), total = Number(b["FINAL total € (edit)"]);
  if (!total) { SpreadsheetApp.getUi().alert("Fill in 'FINAL total € (edit)' first (e.g. pirogue or group prices on request)."); return; }
  if (String(S["IBAN / RIB"]).indexOf("fill in") > -1) { SpreadsheetApp.getUi().alert("Fill in your bank details in the 'Settings' sheet first."); return; }
  var dep = Math.round(total * Number(S["Deposit %"]) / 100);
  if (!ask("Send CONFIRMATION + INVOICE to " + b["Email"] + "?\n\nTrip: " + b["Trip"] + "\nTotal: €" + total + "\nDeposit: €" + dep)) return;
  var inv = b["Invoice no"] || nextInvoiceNo();
  b["Invoice no"] = inv; b["Deposit €"] = dep;
  var pdf = Utilities.newBlob(htmlInvoice(b, S, "INVOICE", total, dep), "text/html", inv + ".html").getAs("application/pdf").setName(inv + " - " + S["Company name"] + ".pdf");
  GmailApp.sendEmail(b["Email"], "✓ Booking " + b["Ref"] + " — confirmation and invoice " + inv,
    "Your booking " + b["Ref"] + " is available. Invoice attached.", { htmlBody: htmlConfirm(b, S, total, dep), attachments: [pdf], name: S["Company name"], replyTo: S["Email"] });
  setCell(b, "Invoice no", inv); setCell(b, "Deposit €", dep); setCell(b, "Status", "Confirmed — awaiting deposit");
  SpreadsheetApp.getUi().alert("Sent to " + b["Email"] + " with invoice " + inv + ".");
}
function menuDeposit() {
  var b = selectedBooking(); if (!b) return;
  var S = settings(), total = Number(b["FINAL total € (edit)"]), dep = Number(b["Deposit €"]) || Math.round(total * Number(S["Deposit %"]) / 100);
  if (!b["Invoice no"]) { SpreadsheetApp.getUi().alert("Send the confirmation + invoice first (menu 1)."); return; }
  if (!ask("Deposit of €" + dep + " received from " + b["Name"] + "? A receipt will be emailed.")) return;
  var pdf = Utilities.newBlob(htmlInvoice(b, S, "RECEIPT — DEPOSIT", total, dep, dep), "text/html", "r.html").getAs("application/pdf").setName("Receipt " + b["Invoice no"] + ".pdf");
  GmailApp.sendEmail(b["Email"], "✓ Deposit received — booking " + b["Ref"] + " is secured", "Deposit received.",
    { htmlBody: htmlPaid(b, S, total, dep, false), attachments: [pdf], name: S["Company name"], replyTo: S["Email"] });
  setCell(b, "Deposit paid on", new Date()); setCell(b, "Status", "Deposit paid — balance due");
  SpreadsheetApp.getUi().alert("Receipt sent.");
}
function menuBalance() {
  var b = selectedBooking(); if (!b) return;
  var S = settings(), total = Number(b["FINAL total € (edit)"]);
  if (!ask("Full payment (€" + total + ") received from " + b["Name"] + "? A final receipt will be emailed.")) return;
  var pdf = Utilities.newBlob(htmlInvoice(b, S, "RECEIPT — PAID IN FULL", total, Number(b["Deposit €"]) || 0, total), "text/html", "r.html").getAs("application/pdf").setName("Receipt " + b["Invoice no"] + " paid.pdf");
  GmailApp.sendEmail(b["Email"], "✓ Paid in full — see you on the river! (" + b["Ref"] + ")", "Paid in full.",
    { htmlBody: htmlPaid(b, S, total, total, true), attachments: [pdf], name: S["Company name"], replyTo: S["Email"] });
  setCell(b, "Balance paid on", new Date()); setCell(b, "Status", "Paid in full");
  SpreadsheetApp.getUi().alert("Final receipt sent.");
}
function nextInvoiceNo() {
  var p = PropertiesService.getScriptProperties(), y = new Date().getFullYear(), k = "inv_" + y;
  var n = Number(p.getProperty(k) || 0) + 1; p.setProperty(k, String(n));
  return "INV-" + y + "-" + ("000" + n).slice(-3);
}
