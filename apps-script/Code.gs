/**
 * 청람홀딩스 상담 신청 접수
 * 홈페이지에서 보낸 신청을 시트에 저장하고 이메일로 알립니다.
 * 설치 방법은 저장소 README의 "상담 신청 연결"을 참고하세요.
 */
var NOTIFY_TO = 'narasysj@gmail.com'; // 알림을 받을 이메일
var SHEET_NAME = '상담신청';
var KEEP_DAYS = 365;                  // 보관 기간(일). 홈페이지 안내 문구와 같게 유지하세요.
var HEADERS = ['접수일시', '이름', '연락처', '매장명', '관심 서비스', '문의 내용', '개인정보 동의', '상태', '메모'];

/** 처음 한 번 실행합니다. 시트를 만들고, 매일 새벽 기간이 지난 기록을 지우도록 예약합니다. */
function setup() {
  getSheet_();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'deleteExpired') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('deleteExpired').timeBased().everyDays(1).atHour(4).create();
  MailApp.sendEmail(NOTIFY_TO, '[청람홀딩스] 상담 알림 연결 확인', '이 메일이 보이면 상담 신청 알림이 정상적으로 연결된 것입니다.');
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  // 사람에게 보이지 않는 칸이 채워졌다면 자동 등록 프로그램입니다. 저장하지 않습니다.
  if (p.website) return reply_({ ok: true });

  var name = clean_(p.name, 40);
  var phone = clean_(p.phone, 20);
  var shop = clean_(p.shop, 60);
  var service = clean_(p.service, 60);
  var message = clean_(p.message, 2000);
  if (!name || phone.replace(/\D/g, '').length < 9 || p.agree !== 'Y') return reply_({ ok: false, error: 'invalid' });

  var lock = LockService.getScriptLock();
  var sheet;
  try {
    lock.waitLock(20000);
    sheet = getSheet_();
    var row = sheet.getLastRow() + 1;
    sheet.getRange(row, 2, 1, HEADERS.length - 1).setNumberFormat('@');
    sheet.getRange(row, 1, 1, HEADERS.length).setValues([[new Date(), safe_(name), safe_(phone), safe_(shop), safe_(service), safe_(message), '동의', '신규', '']]);
    SpreadsheetApp.flush();
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'save' });
  } finally {
    lock.releaseLock();
  }

  // 메일 발송에 실패해도 신청은 시트에 남아 있습니다.
  try {
    MailApp.sendEmail(NOTIFY_TO, '[청람홀딩스] 상담 신청: ' + (shop || name),
      ['이름: ' + name, '연락처: ' + phone, '매장명: ' + (shop || '-'), '관심 서비스: ' + (service || '-'), '', message || '(문의 내용 없음)', '', '전체 신청 보기: ' + sheet.getParent().getUrl()].join('\n'));
  } catch (err) {
    console.error(err);
  }
  return reply_({ ok: true });
}

/** 보관 기간이 지난 신청을 지웁니다. */
function deleteExpired() {
  var sheet = getSheet_();
  var last = sheet.getLastRow();
  if (last < 2) return;
  var limit = Date.now() - KEEP_DAYS * 24 * 60 * 60 * 1000;
  var dates = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = dates.length - 1; i >= 0; i--) {
    if (dates[i][0] instanceof Date && dates[i][0].getTime() < limit) sheet.deleteRow(i + 2);
  }
}

function getSheet_() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm');
    sheet.setColumnWidth(1, 140);
    sheet.setColumnWidth(6, 420);
  }
  return sheet;
}

function clean_(v, max) {
  return String(v || '').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

/** 입력값이 수식으로 실행되지 않게 합니다. */
function safe_(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
