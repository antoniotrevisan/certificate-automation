/**
 * Integração opcional para uma planilha Google de TESTE.
 * Cole em um Apps Script vinculado à planilha e recarregue a página.
 * Não lê agendas, Drive ou planilhas corporativas; não envia e-mail.
 */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Certificados demo').addItem('Exportar participantes', 'exportParticipants').addToUi();
}
function exportParticipants() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Participantes');
  if (!sheet) throw new Error('Crie a aba Participantes.');
  const values = sheet.getDataRange().getValues();
  const headers = ['id','name','course','date','hours'];
  if (!headers.every((h,i)=>String(values[0][i]).trim()===h)) throw new Error('Cabeçalho esperado: '+headers.join(', '));
  const rows = values.slice(1).filter(r=>r.slice(0,5).some(v=>v!==''));
  if (!rows.length || rows.length>1000) throw new Error('Informe de 1 a 1.000 registros.');
  const participants=rows.map(r=>({id:String(r[0]),name:String(r[1]),course:String(r[2]),date:r[3] instanceof Date ? Utilities.formatDate(r[3],ss.getSpreadsheetTimeZone(),'yyyy-MM-dd'):String(r[3]),hours:r[4]}));
  // Mostra o JSON em uma caixa de diálogo; não grava nem transmite os dados.
  const json=JSON.stringify({participants},null,2);
  const escaped=json.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const html=HtmlService.createHtmlOutput('<p>Copie o texto para um arquivo participantes.json e importe no painel local. Use apenas dados fictícios.</p><textarea readonly style="width:98%;height:330px">'+escaped+'</textarea>').setWidth(620).setHeight(420);
  SpreadsheetApp.getUi().showModalDialog(html,'Exportar participantes de teste');
}
