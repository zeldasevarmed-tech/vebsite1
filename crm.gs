// Мини-CRM в Google Таблице. Таблица → Расширения → Apps Script → вставить этот код.
// Затем: Начать развёртывание → Веб-приложение → доступ «Все». Ссылку вставить в CRM_URL.
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (s.getLastRow() === 0) s.appendRow(['Дата','Статус','Имя','Телефон','Адрес','Тип','Ширина','Столбы','Автоматика','Калитка','Сумма','Источник']);
  const safe = v => /^[=+\-@]/.test(String(v)) ? "'" + v : v;
  s.appendRow([new Date(),'Новая',d.name,d.phone,d.address,d.type,d.width,d.posts,d.auto,d.door,d.total,d.source].map((v,i) => i ? safe(v) : v));
  return ContentService.createTextOutput('ok');
}
