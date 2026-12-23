// Google Sheet > Extensions > Apps Script: paste this, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Put the web app URL into LEAD_ENDPOINT in index.html.
function doPost(e) {
  const p = e.parameter;
  const clean = v => String(v || "").slice(0, 300).replace(/^[=+\-@]/, "'$&");
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(
    [new Date(), clean(p.type), clean(p.name), clean(p.business), clean(p.city), clean(p.phone), clean(p.product), clean(p.qty)]);
  MailApp.sendEmail("sales@florisatissues.com", "Website lead: " + clean(p.type),
    ["name","business","city","phone","product","qty"].map(k => k + ": " + (p[k] || "-")).join("\n"));
  return ContentService.createTextOutput("ok");
}
