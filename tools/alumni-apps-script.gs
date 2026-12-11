/**
 * ETC Lab — alumni self-update backend (Google Apps Script + Google Sheet).
 * Setup (about 10 minutes, see ALUMNI-UPDATE.txt):
 *  1. Create a Google Sheet, e.g. "ETC Lab — Alumni updates" → Extensions → Apps Script →
 *     replace everything with this file → Save.
 *  2. Choose the function "setup" in the toolbar → Run → allow access.
 *  3. Deploy → New deployment → type: Web app. Execute as: Me. Who has access: Anyone → Deploy.
 *     Copy the Web app URL (ends with /exec) into assets/js/data-lab.js → ETC.lab.alumniScript.
 *     After every change to this code: Deploy → Manage deployments → Edit → Version: New version → Deploy.
 *
 * Daily use: every submission becomes one row with status "pending" (yellow). Check it, then set the
 * status dropdown to "approved" (green: shown on the website) or "rejected" (red: hidden).
 * The columns role … lat/lon may be corrected directly in the sheet; the website uses the sheet values.
 * The contact email is never sent to the website.
 */
var SHEET = "Updates";
var STATUSES = ["pending", "approved", "rejected"];
var NOTIFY = true;   // email the sheet owner when a new update arrives
var COLS = ["received", "status", "id", "name", "sector", "role", "org", "city", "country", "lat", "lon",
            "linkedin", "scholar", "orcid", "researchgate", "web", "photo", "note",
            "new_degree", "new_year", "new_thesis", "email", "lang", "checked_by", "remark"];
var C = {}; COLS.forEach(function (h, i) { C[h] = i; });
var LINKS = ["linkedin", "scholar", "orcid", "researchgate", "web"];
var SECTORS = ["study", "academia", "industry", "government", "entrepreneur", "other"];

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(COLS); format_(sh); }
  return sh;
}
function format_(sh) {
  sh.setFrozenRows(1); sh.setFrozenColumns(4);
  sh.getRange(1, 1, 1, COLS.length).setFontWeight("bold").setBackground("#e3eaf3");
  var st = sh.getRange(2, C.status + 1, sh.getMaxRows() - 1, 1);
  st.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  var colors = { pending: "#fff4c2", approved: "#d6f0dc", rejected: "#f6d5d1" };
  sh.setConditionalFormatRules(STATUSES.map(function (s) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(s).setBackground(colors[s]).setRanges([st]).build();
  }));
  sh.setColumnWidth(C.name + 1, 200); sh.setColumnWidth(C.org + 1, 220);
}
function setup() { var sh = sheet_(); format_(sh); SpreadsheetApp.getActiveSpreadsheet().setActiveSheet(sh); }

/* text cells only: block formula injection (= + - @) and limit length */
function txt_(v, max) { var s = String(v == null ? "" : v).replace(/[\r\n\t]+/g, " ").trim().slice(0, max || 200); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function untxt_(v) { return String(v == null ? "" : v).replace(/^'/, "").trim(); }
function url_(v) { var s = String(v || "").trim(); return /^https?:\/\/[^\s"'<>]{3,300}$/i.test(s) ? s : ""; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* ---------- submission from alumni-update.html ---------- */
function doPost(e) {
  var d;
  try { d = JSON.parse((e && e.postData && e.postData.contents) || "{}"); } catch (err) { return out_({ ok: false, error: "parse" }); }
  if (!d || typeof d !== "object" || d.website2 || d.consent !== true) return out_({ ok: false, error: "invalid" });
  var id = String(d.id || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 80), name = txt_(d.name, 120);
  if (!id || !name) return out_({ ok: false, error: "invalid" });
  var links = d.links && typeof d.links === "object" ? d.links : {};
  var city = txt_(d.city, 80), country = txt_(d.country, 60), lat = "", lon = "";
  if (city) {
    try {
      var g = Maps.newGeocoder().geocode(city + ", " + country);
      if (g && g.status === "OK" && g.results.length) { lat = g.results[0].geometry.location.lat; lon = g.results[0].geometry.location.lng; }
    } catch (err) { /* leave empty: the map falls back to its city list or the country */ }
  }
  var row = [];
  row[C.received] = new Date(); row[C.status] = "pending"; row[C.id] = id; row[C.name] = name;
  row[C.sector] = SECTORS.indexOf(d.sector) >= 0 ? d.sector : "";
  row[C.role] = txt_(d.role, 100); row[C.org] = txt_(d.org, 160); row[C.city] = city; row[C.country] = country; row[C.lat] = lat; row[C.lon] = lon;
  LINKS.forEach(function (k) { row[C[k]] = url_(links[k]); });
  row[C.photo] = url_(d.photo); row[C.note] = txt_(d.note, 240);
  row[C.new_degree] = d.isNew ? txt_(d.degree, 5) : ""; row[C.new_year] = d.isNew ? txt_(d.year, 4) : ""; row[C.new_thesis] = d.isNew ? txt_(d.thesis, 300) : "";
  row[C.email] = txt_(d.contact_email, 120); row[C.lang] = txt_(d.lang, 5); row[C.checked_by] = ""; row[C.remark] = "";
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try { sheet_().appendRow(row); } finally { lock.releaseLock(); }
  if (NOTIFY) {
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "[ETC Lab] Alumni update: " + name,
        name + (d.isNew ? " (new entry)" : "") + "\n" + [row[C.role], row[C.org], city, country].filter(String).join(" · ") +
        "\n\nOpen the sheet to approve or reject:\n" + SpreadsheetApp.getActiveSpreadsheet().getUrl());
    } catch (err) {}
  }
  return out_({ ok: true });
}

/* ---------- public list for the website: approved rows only, newest per person, no email ---------- */
function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1), by = {};
  rows.forEach(function (r) {
    if (String(r[C.status]).trim().toLowerCase() !== "approved") return;
    var id = untxt_(r[C.id]); if (!id) return;
    var t = r[C.received] instanceof Date ? r[C.received].getTime() : 0;
    if (by[id] && by[id].t > t) return;
    var o = { id: id, name: untxt_(r[C.name]), sector: untxt_(r[C.sector]), role: untxt_(r[C.role]), org: untxt_(r[C.org]),
              city: untxt_(r[C.city]), country: untxt_(r[C.country]), photo: url_(r[C.photo]), note: untxt_(r[C.note]), links: {} };
    var lat = parseFloat(r[C.lat]), lon = parseFloat(r[C.lon]);
    if (isFinite(lat) && isFinite(lon)) { o.lat = lat; o.lon = lon; }
    LINKS.forEach(function (k) { var u = url_(r[C[k]]); if (u) o.links[k] = u; });
    if (untxt_(r[C.new_degree])) { o.degree = untxt_(r[C.new_degree]); o.year = untxt_(r[C.new_year]); o.thesis = untxt_(r[C.new_thesis]); }
    if (r[C.received] instanceof Date) o.updated = Utilities.formatDate(r[C.received], "UTC", "yyyy-MM-dd");
    by[id] = { t: t, o: o };
  });
  return out_(Object.keys(by).map(function (k) { return by[k].o; }));
}
