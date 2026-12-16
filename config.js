// ============================================================
//  Studio HC - Configuração do site
// ============================================================
//  A planilha que alimenta o site:
//  https://docs.google.com/spreadsheets/d/1e82kuB_NdIZpR7hKWEJZRmzfvfMUz1Hg00Rg1ztGw1I/edit
//
//  COMO TROCAR DE PLANILHA:
//  1. Importe o arquivo planilha/StudioHC-Cardapio.xlsx no Google Sheets
//  2. Compartilhe: "Qualquer pessoa com o link pode ver"
//  3. Copie o ID da planilha (fica entre /d/ e /edit na URL)
//  4. Cole o ID abaixo entre as aspas
// ============================================================

window.SITE_CONFIG = {
  // Planilha "site" do Studio HC
  SHEET_ID: "1e82kuB_NdIZpR7hKWEJZRmzfvfMUz1Hg00Rg1ztGw1I",

  // Nomes das abas da planilha. Só altere se renomear as abas.
  TABS: {
    config: "config",
    categorias: "categorias",
    servicos: "servicos",
    noivas: "noivas",
    cirurgias: "cirurgias",
    pacotes: "pacotes",
    equipe: "equipe",
    depoimentos: "depoimentos",
    galeria: "galeria"
  }
};
