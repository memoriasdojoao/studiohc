# Studio HC - Site + Planilha

Site do salão **Studio HC** (Rio Negro - PR) alimentado por uma planilha do Google.
Atualizou a planilha? Todos veem a mudança ao recarregar o site. Sem programar.

---

## Arquivos do projeto

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site (design, textos estruturais e lógica) |
| `helena-cristina.html` | Página da fundadora (história + foto) |
| `planos.html` | Página dos planos (Pérola, Esmeralda e Diamante) |
| `cirurgia.html` | Página com todas as fotos de cirurgia estética, inteiras e lado a lado |
| `tatuagem.html` | Página do estúdio de tatuagem (tatuador + fotos dos trabalhos) |
| `config.js` | Onde vai o ID da planilha do Google |
| `dados-padrao.js` | Cópia local do cardápio (gerada do script), usada se a planilha não carregar |
| `planilha/StudioHC-Cardapio.xlsx` | A planilha pronta para importar no Google Sheets |
| `planilha/*.csv` | As mesmas abas em CSV |
| `planilha/gerar_planilha.py` | Regenera a planilha e o `dados-padrao.js` a partir dos dados |
| `imagens/` | Fotos usadas no site |
| `.github/workflows/pages.yml` | Publica o site no GitHub Pages a cada envio |
| `.nojekyll` | Faz o GitHub Pages servir os arquivos sem processar |
| `service-worker.js` | Guarda uma cópia do site e busca atualização a cada abertura |
| `manifest.webmanifest` + `pwa.js` | Permitem instalar o site na tela de início do celular |
| `icon-192.png` / `icon-512.png` | Ícones do app instalado |
| Logos (`*.png` / `*.JPG`) | Identidade visual do Studio HC |

---

## 1. Ver o site no seu computador

Abra `index.html` no navegador. Para tudo funcionar igual à versão publicada,
o ideal é servir a pasta:

```bash
cd "Studio HC"
python3 -m http.server 8080
# abra http://localhost:8080
```

---

## 2. Conectar a planilha

O site já está conectado à planilha **"site"**:
`https://docs.google.com/spreadsheets/d/1e82kuB_NdIZpR7hKWEJZRmzfvfMUz1Hg00Rg1ztGw1I/edit`

O ID dela está em `config.js`:

```js
SHEET_ID: "1e82kuB_NdIZpR7hKWEJZRmzfvfMUz1Hg00Rg1ztGw1I"
```

### Preencher a planilha (uma vez)

A planilha já está preenchida. Se um dia precisar recriar as abas:

1. Baixe/abra `planilha/StudioHC-Cardapio.xlsx`.
2. No Google Sheets: **Arquivo > Importar > Enviar** esse arquivo.
3. Em "Importar dados", escolha **Substituir planilha** (isso cria as abas `config`, `categorias`, `servicos`, `noivas`, `pacotes`, `equipe`, `depoimentos`, `galeria`).
4. Pronto: o site passa a ler tudo de lá.

> Se a planilha no Google já existir e você não quiser substituir tudo, adicione só o que falta:
> uma aba nova chamada `pacotes` (colunas `pacote | item | preco | descricao`) e, na aba `config`,
> as linhas `fundadora_nome`, `fundadora_foto` e `fundadora_historia`.
> Enquanto não fizer isso, o site usa os exemplos locais do `dados-padrao.js` sem quebrar.

> Dica: a aba **LEIA-ME** dentro da planilha repete essas instruções.

### Quem pode editar

- **Todos ver o site**: a planilha precisa estar como "Qualquer pessoa com o link pode ver" (já está pública para leitura).
- **Qualquer um alterar** (como você pediu): **Compartilhar > Acesso geral > Qualquer pessoa com o link > Editor**.
  ⚠️ Atenção: como editor, qualquer pessoa com o link muda preços e textos. Se quiser mais segurança,
  deixe público só como **Leitor** e adicione as pessoas da equipe como editores por e-mail.

### Depois de editar

Recarregue o site. O site busca a planilha a cada visita (com cache local de segurança
caso a internet caia). O Google pode demorar alguns segundos para publicar a alteração.

---

## 3. Como a planilha funciona

Não renomeie as abas nem os cabeçalhos. Regras rápidas:

- `SIM` / `NAO` nas colunas de destaque e ativo.
- `ativo = NAO` esconde o item do site.
- `destaque` e `ativo` aceitam `SIM` / `NAO`.
- Preço: pode escrever `R$ 120`, `a partir de R$ 180`, `R$ 60/70` ou `Consultar`.
- Foto: use `imagens/arquivo.jpg` (foto local) ou o link completo de uma imagem na internet.
  Se uma imagem falhar, o site mostra um cartão dourado "imagem em breve" - nunca o ícone quebrado.
  Fotos do Imgur são carregadas automaticamente na versão otimizada (~640px), bem mais leve.

### Abas

| Aba | O que controla |
|---|---|
| `config` | Nome, título da capa, telefone, WhatsApp, endereço, horários, Instagram, textos |
| `categorias` | Grupos do cardápio (ordem, nome e ícone) |
| `servicos` | Cardápio completo: categoria, serviço, preço, descrição, destaque, ativo |
| `noivas` | Fotos da seção Dia de Noivas (`imagem`, `legenda`, `ordem`). Sem fotos, o site mostra os espaços reservados |
| `cirurgias` | Fotos do carrossel Cirurgia Estética (`imagem`, `legenda`, `ordem`) - 2 aparecem por vez, trocando sozinhas |
| `pacotes` | Combos/destaques: repita o nome do pacote em várias linhas, uma por item, cada item com seu preço |
| `equipe` | Profissionais (nome, função, bio, foto, Instagram) |
| `depoimentos` | Avaliações exibidas no carrossel |
| `galeria` | Fotos da galeria e legenda |

Campos especiais da aba `config`:

- `fundadora_nome`, `fundadora_foto` e `fundadora_historia`: alimentam a página **Helena Cristina**.
  A foto pode ser `imagens/helena.jpg` (salve o arquivo ali) ou um link de imagem.
  Para separar parágrafos da história, use Enter dentro da célula.
- `medico_nome`, `medico_crm` e `medico_foto`: cartão do médico na seção **Cirurgia Estética**
  (foto estática; salve em `imagens/medico.jpg` ou use um link).
- `cirurgia_texto`: texto de apresentação da seção de Cirurgia Estética.

---

## 4. Conteúdo real x conteúdo de exemplo

Já veio do Google Maps (fonte real):

- Endereço: Av. Saturnino Olinto, 1851 - Campo do Gado, Rio Negro - PR
- Telefone/WhatsApp: (47) 99953-4708
- Instagram: https://www.instagram.com/studiohcesthetichair/
- Nota: 4,9 (82 avaliações)
- Horários: Ter a Sex 9h-18h30 · Sáb 8h30-17h · Dom e Seg fechado
- 4 depoimentos reais de clientes

Todo agendamento e contato vai direto para o WhatsApp com mensagem pronta
(seção Agendar, botão de cada procedimento e formulário de contato).
O número usado vem da coluna `whatsapp` da aba `config`.

Ainda são **exemplos** (revise na planilha antes de publicar):

- `pacotes` (Combo Noiva / Dia de Beleza - ajuste nomes, itens e preços)
- `noivas` (as fotos entram em `imagens/` e são listadas nessa aba)
- `equipe` (nomes, bios e fotos ilustrativas)
- `galeria` e foto da capa (fotos de banco de imagens em `imagens/`)
- `email` (vazio - preencha se tiver)

> A página `helena-cristina.html` já está pronta com um texto inicial; é só escrever a história completa
> em `fundadora_historia` e salvar a foto dela em `imagens/helena.jpg`.

---

## 5. Identidade visual

- **Dourado (cor da logo):** `#b8912f`
- **Rosa de contraste:** `#d7779d`
- **Escuro:** `#1b1613` · **Creme:** `#faf7f1`

As cores ficam nas variáveis CSS no topo de `index.html` (`:root`).

---

## 6. Publicar no GitHub (GitHub Pages)

O projeto já vem com o workflow `.github/workflows/pages.yml`, que publica o site
automaticamente a cada envio para a branch `main`.

1. Crie um repositório no GitHub (ex.: `studio-hc-site`), público.
2. Envie todos os arquivos desta pasta para o repositório.
   Pelo site do GitHub: **Add file > Upload files**, arraste tudo (incluindo as pastas
   `imagens`, `planilha` e `.github`) e clique em **Commit changes**.
   Pelo terminal:
   ```bash
   git init
   git add .
   git commit -m "Site Studio HC"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/studio-hc-site.git
   git push -u origin main
   ```
3. No repositório: **Settings > Pages > Source** e escolha **GitHub Actions**.
4. O workflow "Publicar site" roda sozinho e o site fica em
   `https://SEU-USUARIO.github.io/studio-hc-site/`.

> Se preferir sem Actions: em **Settings > Pages > Source** escolha
> "Deploy from a branch" > `main` > `/ (root)`. O arquivo `.nojekyll` já está
> incluído para o Pages servir tudo sem processar.

### Outras hospedagens

- **Netlify**: arraste a pasta do projeto em app.netlify.com/drop
- **Vercel**: `vercel` na pasta, ou importe o repositório

Depois de publicado, o link do site fica valendo para todos - com a planilha
atualizando o conteúdo.

---

## 7. Instalar no celular (tela de início)

O site já tem service worker + manifest, então funciona como aplicativo:

- **iPhone**: abra no Safari > Compartilhar > **Adicionar à Tela de Início**
- **Android**: abra no Chrome > menu ⋮ > **Adicionar à tela inicial** / **Instalar app**

Ao abrir pelo atalho, o site **sempre busca a versão mais recente** na internet
e, se estiver sem conexão, abre com a última cópia salva.
Detalhe: o service worker só funciona com o site publicado em https (GitHub Pages já é).

## 8. Regenerar a planilha (opcional, para quem mexe no código)

Editou os dados em `planilha/gerar_planilha.py`?

```bash
pip3 install openpyxl
python3 planilha/gerar_planilha.py
```

Isso regrava os CSV, o XLSX e o `dados-padrao.js`.
