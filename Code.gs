// Paste into Extensions > Apps Script inside a PRIVATE Google Sheet. Not uploaded to GitHub.
const FIELDS = ['name','email','city','age','minor','guardianName','guardianContact','consent','format','date','time','category','details','payment'];

function setup() {
  const s = SpreadsheetApp.getActiveSheet();
  s.appendRow(['received', ...FIELDS, 'Payment status', 'Booking status', 'Notes']);
  s.setFrozenRows(1);
  const n = FIELDS.length + 2;
  const list = v => SpreadsheetApp.newDataValidation().requireValueInList(v).build();
  s.getRange(2, n, 999).setDataValidation(list(['Not requested','Instructions sent','Verified']));
  s.getRange(2, n + 1, 999).setDataValidation(list(['New','Approved','Confirmed','Rescheduled','Declined','Done']));
}

function doPost(e) {
  const p = e.parameter;
  const reply = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  const need = ['name','email','city','minor','format','date','time','category','details','payment'];
  if (p.website || need.some(k => !p[k]) || (p.minor === 'Yes' && !(p.guardianName && p.guardianContact && p.consent === 'Yes')))
    return reply({ ok: false, error: 'invalid' });
  // Leading apostrophe stops visitors injecting spreadsheet formulas
  const row = FIELDS.map(k => "'" + String(p[k] || '').slice(0, 600));
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow([new Date(), ...row, 'Not requested', 'New', '']);
  lock.releaseLock();
  return reply({ ok: true });
}
