/**
 * Portfolio contact form -> Google Sheets ("Website Inquiries").
 *
 * Setup (once):
 * 1. Go to https://script.google.com, create a new project and paste this file in as Code.gs.
 * 2. Click Deploy > New deployment > Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 3. Approve the permissions, then copy the Web app URL (ends in /exec).
 * 4. Paste that URL into content.json at contact.formEndpoint (or in editor.html,
 *    Contact > "Form endpoint") and publish.
 * After editing this script later, use Deploy > Manage deployments > Edit > New version,
 * so the same URL keeps working.
 */

var SHEET_NAME = 'Website Inquiries';
var HEADERS = ['Timestamp', 'Name', 'Email', 'Message', 'Page'];
var LIMITS = { name: 100, email: 200, message: 5000, page: 300 };

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Hidden "website" field: real visitors leave it empty, bots fill it in.
  if (p.website) return reply({ status: 'success' });

  var name = clean(p.name, LIMITS.name);
  var email = clean(p.email, LIMITS.email);
  var message = clean(p.message, LIMITS.message);
  var page = clean(p.page, LIMITS.page);

  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return reply({ status: 'error', message: 'Add your name, a valid email and a message.' });
  }

  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    getSheet().appendRow([new Date(), name, email, message, page]);
    return reply({ status: 'success', message: 'Thanks! Your message was sent.' });
  } catch (err) {
    console.error(err);
    return reply({ status: 'error', message: 'Something went wrong. Please try again or email me directly.' });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the /exec URL in a browser to check the deployment is live.
function doGet() {
  return reply({ status: 'ok' });
}

// Finds the "Website Inquiries" spreadsheet (creating it the first time) and
// remembers its ID so later submissions don't have to search Drive.
function getSheet() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  var ss = null;

  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (err) { ss = null; }
  }
  if (!ss) {
    var files = DriveApp.getFilesByName(SHEET_NAME);
    ss = files.hasNext() ? SpreadsheetApp.open(files.next()) : SpreadsheetApp.create(SHEET_NAME);
    props.setProperty('SHEET_ID', ss.getId());
  }

  var sheet = ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

// Trims, caps the length, and stops text starting with = + - @ from running as a formula.
function clean(value, max) {
  var s = String(value == null ? '' : value).trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
