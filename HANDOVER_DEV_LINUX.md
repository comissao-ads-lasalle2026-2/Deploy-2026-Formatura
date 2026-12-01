# 🚀 HANDOVER DO PROJETO: PORTAL FORMATURA ADS 2026/2 (UNILASALLE)
> **Instruções para o Antigravity / Desenvolvedor ao abrir este projeto no Linux**  
> *Data do Handover: 01 de Dezembro de 2026 (Pós-E-mail Oficial Unilasalle & SP Produtora)*  
> *Branch Principal:* `main`  
> *Repositório Oficial:* `https://github.com/comissao-ads-lasalle2026-2/Deploy-2026-Formatura.git`  
> *Deploy em Produção (GitHub Pages):* [https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/](https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/)

---

## 🧭 1. Contexto do Projeto e Papel do Usuário

- **Usuário:** Aluno concluinte do curso de **Análise e Desenvolvimento de Sistemas (ADS)** da **Universidade La Salle (Canoas/RS)**, integrante da **Comissão de Formatura** da turma **2026/2**.
- **Objetivo da Aplicação:** Portal informativo e interativo independente para os formandos de ADS. A solenidade é compartilhada com engenharias e outros cursos de TI (*TI + ENGENHARIAS 2026/2*), gerando centenas de mensagens dispersas no WhatsApp. O portal filtra, organiza e dá foco exclusivo ao formando de ADS.
- **Diretriz Máxima de Privacidade e Segurança:**
  - 🔒 **Zero Exposição Pessoal:** O repositório está hospedado na organização pública desacoplada `comissao-ads-lasalle2026-2` (nunca no perfil pessoal do aluno).
  - 🔒 **Zero Coleta Sensível:** O portal **NUNCA** solicita, armazena ou expõe CPF, RG, telefones pessoais, endereços ou e-mails privados dos colegas de turma.
  - 🔒 **Sem Nomes Hardcoded:** Nenhum placeholder ou exemplo no código deve conter o nome pessoal do desenvolvedor/aluno ("Anderson").
  - 🔒 **Área da Comissão Protegida:** Painel de moderador protegido por hash **SHA-256** no client (`ads2026` / `comissao2026`), com possibilidade de troca de senha no navegador.

---

## 🏗️ 2. Arquitetura e Tecnologias

A aplicação é uma **SPA Estática de Alta Performance (Zero Build Step)**:
- **Frontend:** HTML5 Semântico, CSS3 Moderno (Glassmorphism, CSS Custom Properties, Dark/Light/Cyber/Matrix/Royal/Synthwave themes), Vanilla JavaScript ES6+.
- **Jogos Retrô (Easter Egg):** Canvas 2D + Web Audio API (áudio sintetizado 8-bit em tempo real, sem dependências de arquivos MP3 externos).
- **Backend de Votação (Opcional):** Google Apps Script (`scripts/google_apps_script.js`) integrado a uma planilha no Google Drive para auditar voto único por matrícula.
- **Automação:** Script Python 3 (`scripts/atualizar_portal.py`) que processa exports do WhatsApp (`.txt` ou `.md`) e atualiza o mural de avisos sem expor números de telefone.

---

## 📂 3. Mapa de Arquivos do Projeto

```text
PORTAL INFORMACOES FORMATURA (ADS)/
├── index.html                  # Interface completa do portal (Hero, Timer, Apitaço, Votação, Mídia, Jogos, FAQ, Moderação)
├── assets/
│   ├── css/
│   │   └── style.css           # Design System completo: Glassmorphism, temas, animações neon e responsividade mobile
│   └── js/
│       ├── data.js             # Base oficial estática curada (cronograma ADS, regras de togas, músicas, FAQ, paraninfos)
│   │   ├── data.json           # Feed dinâmico de avisos extraídos do WhatsApp e e-mails oficiais (atualizado até 01/12)
│   │   ├── app.js              # Lógica da aplicação (timer regressivo, filtros, checklist, simulador de orçamento, votação com voto único, hash SHA-256)
│   │   └── arcade.js           # Easter Egg Retrô: Cyber Pinball 2026 e Bomber-ADS com física e Web Audio API
├── docs/                       # Central de Documentos Oficiais da Formatura (PDFs públicos livres de PII para download direto)
│   ├── Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf
│   ├── Guia_Oficial_SP_Produtora_Acesso_FamilyDay.pdf
│   ├── Orientacoes_Apitaco_ADS.pdf
│   └── README.md
├── scripts/
│   ├── atualizar_portal.py     # Script Python para parsing de exports do WhatsApp e atualização do data.json
│   └── google_apps_script.js   # Script pronto para deploy no Google Apps Script (Web App) para votações em planilha
├── Whats exportado/            # [IGNORADO NO GIT] Arquivos brutos de export do WhatsApp (.txt, .md, .zip)
├── .gitignore                  # Ignora backups locais, exports brutos e arquivos temporários do sistema
├── HANDOVER_DEV_LINUX.md       # Este guia de handover para continuação imediata no Linux
└── README.md                   # Documentação pública do repositório
```

---

## 📅 4. Calendário Oficial e Status Atualizado (Hoje: 01/12/2026)

1. **APITAÇO OFICIAL DE ADS:**
   - **Status:** **REALIZADO COM SUCESSO EM 16/11/2026**.
   - Homenageados: Prof. Mozart Lemos de Siqueira (Paraninfo) e Tutora Priscila Gonçalves (Homenageada).

2. **ENQUETE: VÍDEO DE HOMENAGEM AOS FAMILIARES:**
   - **Status:** **ENCERRADA EM 20/11/2026 (Confirmada em 25/11 pela SP Produtora)**.
   - **Vencedor Oficial:** **Modelo Árvore Genealógica (100% Digital)** por **21 a 12 votos** na contagem individual da solenidade.
   - **Nota sobre E-mail de 01/12:** O Comunicado PDF padrão da Unilasalle menciona "cartaz A3" (texto institucional genérico), porém o **Cronograma Oficial da SP Produtora específico para TI + Engenharias** (anexo ao mesmo e-mail) já **NÃO possui etapa de gravação com cartaz**, confirmando o Modelo Árvore Digital (upload até **24/01/2027**).

3. **EXAME DO ENADE 2026:**
   - **Status:** **REALIZADO EM 29/11/2026**.

4. **PROVA DE TOGAS NO CAMPUS (PRÓXIMO MARCO IMEDIATO — GRADE OFICIAL 01/12):**
   - **Data:** Sábado, **12/12/2026**, das **09h00 às 13h00** (previsão).
   - **Local de Encontro:** **Espaço Multicultural** (ao lado da Biblioteca — Av. Victor Barreto, 2288, Centro, Canoas/RS).
   - **Grade Oficial de Chegada (sem exposição de nomes de alunos por privacidade):**
     - **09h00 (Chegar 08h45 — 15 min antes):** **ADS (10 formandos)** — Professores ADS chegam às **10h00** *(reforçar convite ao Paraninfo e Homenageada!)*.
     - **09h30:** Ciência da Computação (6), Gestão da TI (1), Ciência de Dados (2), Eng. Civil (3), Eng. Elétrica (1), Eng. Mecânica (2) — Profs às **10h30**.
     - **10h00:** Engenharia de Produção (16) + 1 formanda de Administração — Profs às **11h30**.
     - *Privacidade:* O PDF `12.12.26 - CRONOGRAMA DA PT - TI+ENGENHARIAS.pdf` contém a lista nominal dos formandos e por isso **NÃO foi adicionado à pasta pública `docs/`**; apenas o `Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf` (sem nomes) foi publicado.
   - **Roteiro Oficial:** Colocação da toga, fotos externas com familiares (4 poses/combinações), fotos individuais (poltrona/estúdio e externas), Teaser, fotos/vídeo da Turma de Toga + Professores, vídeo *Save the Date*, foto de camiseta (opcional, área externa) e **sorteio do orador da Colação de Grau**.
   - **Vestimenta, Maquiagem, Penteado & Calçados:**
     - Roupas leves, preferencialmente **calça preta, sapatos e meias pretas** (**proibido usar apenas roupas íntimas sob a toga**).
     - Sem camiseta da turma personalizada: usar **camiseta preta lisa**.
     - Calçado confortável/rasteirinha para deslocamento; salto alto apenas na hora das fotos.
     - Maquiagem diurna com acabamento mais **fosco**, **SEM iluminador em excesso**, evitando tons muito coloridos (chegar pronto; levar itens para retoque).
     - Penteados feitos **da altura das orelhas para baixo**, sem grampos/piercings/acessórios pontiagudos (conforto com o barrete).
   - **Familiares, Alimentação, Estacionamento & Regras:**
     - Até **8 acompanhantes** por formando (**crianças de até 5 anos NÃO contam** no limite). Familiares aguardam na área externa e **devem ir embora após suas fotos**.
     - **NÃO haverá isenção de tarifa de estacionamento**; **NÃO haverá venda de alimentos/bebidas no campus** (levar água e lanches leves!).
     - Acessibilidade: solicitar cadeira de rodas previamente via `eventos@unilasalle.edu.br`. Em caso de chuva, o Setor de Eventos confirmará a data.
     - Participação exige contrato da Colação Presencial assinado e pago. **Proibido pets e bebidas alcoólicas.** Produtora não se responsabiliza por bens pessoais.
     - **Fotógrafos particulares:** Apenas nos intervalos; proibido usar cenários/estúdios da produtora; se faltar na chamada coletiva, a foto é feita mesmo com ausência.
   - **Prazo das Fotos:** Disponibilizadas em **até 20 dias corridos** após o evento (previsão: até **01/01/2027**).
   - **Family Day no Estúdio SP:** 1 hora de ensaio, até 10 familiares e 1 pet (5 fotos digitais tratadas). Agendamento: `(51) 98210-0021`.

5. **PRAZO FINAL DE MÍDIAS NO PORTAL DA SP PRODUTORA:**
   - **Data Limite:** **24/01/2027**.
   - **Música MP3:** Até 8MB, 160kbps+, marcando ponto de corte de 30s.
   - **Foto Pessoal & Mosaico do Vídeo dos Pais:** Upload no portal do formando.
   - **Aviso Importante:** Desconsiderar qualquer valor de R$ 0,01 exibido no auto-cadastro do portal da SP Produtora.

6. **COLAÇÃO DE GRAU PRESENCIAL:**
   - **Data:** **06/03/2027 às 15h00** (Celebração Ecumênica: 02/03; Ensaio Geral: 03/03 às 19h00).
   - **Pacote:** Standard com Quadro (R$ 1.200,00).

---

## 🎮 5. Easter Egg Retrô (Fliperama ADS 2026)

- **Localização:** Ícone pulsante **👾** no canto superior direito da barra de navegação (ao lado de "Temas").
- **Jogos Implementados em `assets/js/arcade.js`:**
  - **🎯 Cyber Pinball 2026:** Mesa neon com bumpers interativos (*ADS*, *2026*, *TOGA*, *APITAÇO*), flippers duplos, rampa de lançamento, mola plunger, 3 bolas e High Score no `localStorage`.
  - **💣 Bomber-ADS:** Labirinto clássico com blocos de código `{}` destrutíveis por bombas, bugs 👾 móveis e caça ao Diploma 📜.
- **Responsividade e Controles:**
  - **Mobile/Tablet:** Toque nas metades da tela ou botões virtuais (Flip Esquerdo, Flip Direito, Lançar, D-Pad e Bomba).
  - **Desktop (Linux/Windows/Mac):** Setas direcionais / WASD e Barra de Espaço.
  - **Áudio:** Web Audio API sintetizado em tempo real com toggle `🔊 Som: ON/OFF`.

---

## 🐧 6. Como Rodar e Desenvolver no Notebook Linux

Ao clonar ou abrir este repositório no seu notebook com Linux:

### 1. Iniciar o Servidor Local
Por ser uma SPA puramente estática, você não precisa de `npm`, `node` ou `yarn`. Basta qualquer servidor HTTP:
```bash
# Opção 1: Python 3 nativo do Linux
python3 -m http.server 8080

# Opção 2: Se tiver a extensão "Live Server" no VS Code / Antigravity:
# Clique com botão direito em index.html -> "Open with Live Server"
```
Acesse no navegador: `http://localhost:8080`

### 2. Sincronizar Novos Avisos do WhatsApp
Se você exportar uma nova conversa do grupo no WhatsApp:
1. Coloque o arquivo `.txt` ou `.md` na pasta `Whats exportado/`.
2. Execute o script de automação:
   ```bash
   python3 scripts/atualizar_portal.py
   ```
3. O arquivo `assets/js/data.json` será recalculado automaticamente.

### 3. Deploy de Atualizações no GitHub Pages
Como o deploy está atrelado à branch `main` do GitHub Pages:
```bash
git add .
git commit -m "feat/fix: descrição da alteração"
git push origin main
```
*Em cerca de 30 a 60 segundos o GitHub Pages atualiza o site no ar.*

---

## 🔐 7. Senhas e Acessos Administrativos

- **Área da Comissão (Painel no Rodapé):**
  - Senhas padrão válidas: `ads2026` ou `comissao2026`
  - Armazenamento: Validação via hash SHA-256 (`crypto.subtle`).
  - Recursos do Painel:
    - Comandos prontos de automação Python e Git.
    - Campo para conectar a URL do Web App do Google Apps Script (planilha de votação).
    - Botão `🔄 Resetar Voto de Teste` para limpar votos locais e testar enquetes novamente.
    - Botão `🔑 Alterar Senha` para definir senha customizada no navegador.

---

## 📌 8. Próximos Passos Sugeridos (Roadmap de Continuação)

Caso deseje continuar evoluindo o portal a partir do notebook Linux, aqui estão as tarefas mapeadas:
1. **Google Sheets para a Votação em Nuvem:**
   - Criar uma planilha no Google Drive com o script `scripts/google_apps_script.js` implantado como Web App.
   - Colar a URL gerada no Painel de Moderação (`ads2026`) para consolidar os votos da turma em tempo real na nuvem.
2. **Atualização Pós-Apitaço (após 16/11):**
   - Inserir as fotos oficiais do Apitaço no mural da turma.
   - Mudar a contagem regressiva principal para o próximo marco (**Prova de Togas em 12/12**).
3. **Músicas Sugeridas pela Turma:**
   - Adicionar uma mini-seção colaborativa com lista de músicas instrumentais/rock/eletrônica sugeridas pelos colegas para a entrada individual.
