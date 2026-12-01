# 📁 PASTA DE DOCUMENTOS OFICIAIS (PDF, DOC, DOCX)
> **Portal da Formatura ADS 2026/2 • Unilasalle**

Esta pasta foi criada para armazenar todos os arquivos e documentos para download e consulta direta dos colegas de turma.

---

### 🚀 Como funciona:
1. Coloque qualquer arquivo `.pdf`, `.doc`, `.docx` ou `.xlsx` dentro desta pasta (`docs/`).
2. Como o projeto é publicado no GitHub Pages, o arquivo fica imediatamente acessível na web pelo link:
   ```text
   docs/nome-do-arquivo.pdf
   ```
   Ou pelo link completo no navegador:
   ```text
   https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/docs/nome-do-arquivo.pdf
   ```

---

## 📄 Documentos Publicados Atualmente

| Arquivo | Data | Emissor |
| :--- | :--- | :--- |
| `Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf` | 01/12/2026 | Setor de Eventos Unilasalle |
| `Guia_Oficial_SP_Produtora_Acesso_FamilyDay.pdf` | 17/11/2026 | SP Produtora de Formaturas |
| `Orientacoes_Apitaco_ADS.pdf` | 17/11/2026 | Setor de Eventos Unilasalle |

> 🔒 **Diretriz de Privacidade:** Nunca publicar nesta pasta PDFs ou planilhas que contenham listas nominais de formandos, CPFs, telefones ou e-mails pessoais (ex.: o cronograma nominal `12.12.26 - CRONOGRAMA DA PT - TI+ENGENHARIAS.pdf` é mantido apenas localmente, extraindo-se somente horários e orientações gerais para o portal).

---

### 📋 Como cadastrar um novo documento no Portal:
No arquivo `assets/js/data.js`, dentro da lista `documentosOficiais`, basta adicionar o item:
```javascript
{
  id: "manual-do-formando",
  titulo: "Manual do Formando 2026/2",
  formato: "PDF",
  tamanho: "1.5 MB",
  data: "17/11/2026",
  arquivo: "docs/manual-do-formando.pdf",
  descricao: "Edital completo com regras de protocolo, togas e colação de grau."
}
```
O portal criará automaticamente o card com o botão de download/visualização!
