// Cole este código em Extensões > Apps Script da planilha de contatos.
// Implantar > Nova implantação > App da Web > Executar como: eu > Quem pode acessar: Qualquer pessoa.
// Copie a URL gerada para LEADS_URL no index.html.
function doPost(e) {
  var d = JSON.parse(e.postData.contents || "{}");
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(["Data", "Nome", "WhatsApp", "E-mail", "Perfil", "Resumo do diagnóstico", "Origem"]);
  var clean = function (v) { v = String(v || "").slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sh.appendRow([new Date(), clean(d.nome), clean(d.wa), clean(d.email), clean(JSON.stringify(d.perfil || {})), clean(d.resumo), clean(d.origem)]);
  return ContentService.createTextOutput("ok");
}
