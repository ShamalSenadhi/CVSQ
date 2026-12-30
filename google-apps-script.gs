const SECRET = 'shamalsenadhicvsq'; // same as SHEET_SECRET

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return ContentService.createTextOutput('denied');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    const heads = data.ids.flatMap(id => [id + '_frequency', id + '_intensity']);
    sheet.appendRow(['time', 'name', 'age', 'gender', 'occupation', 'score', 'cvs', ...heads]);
  }
  sheet.appendRow([new Date(), ...data.row]);
  lock.releaseLock();
  return ContentService.createTextOutput('ok');
}
