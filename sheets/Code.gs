// Google Apps Script for the Request Demo sheet. Paste into the Sheet's Extensions → Apps Script.
// Setup steps are in the README ("Record submissions in a Google Sheet").

const HEADERS = ['Submitted at (IST)', 'Full name', 'Product', 'Email', 'Phone', 'Message', 'Marketing consent'];

function doPost(e) {
  let body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: 'bad json' });
  }
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || body.token !== token) return json({ ok: false, error: 'unauthorized' });

  const r = body.row || {};
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    ss.setSpreadsheetTimeZone('Asia/Kolkata');
    sheet.appendRow(HEADERS);
    sheet.getRange('A:A').setNumberFormat('dd-mm-yyyy hh:mm:ss');
  }
  // Column A is a real date-time (sortable/filterable), stamped when the row is saved.
  sheet.appendRow([new Date()].concat([
    r.fullName, r.product, r.email, r.phoneNumber, r.message,
    r.marketingConsent ? 'Yes' : 'No',
  ].map(asText)));
  return json({ ok: true });
}

// Leading ' stores the value as plain text: stops =formulas from visitors and keeps phone numbers intact.
function asText(v) {
  return "'" + String(v == null ? '' : v);
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
