# 🎓 Portal de Informações da Formatura - ADS 2026/2 (Unilasalle)

> **Deploy Oficial em Produção:**  
> 🌐 [https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/](https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/)

---

## 🎯 1. Objetivo

O **Portal da Formatura ADS 2026/2** foi criado como a fonte única da verdade (*single source of truth*) para a comissão e para todos os formandos do curso de **Análise e Desenvolvimento de Sistemas (ADS)** da Universidade La Salle (Canoas/RS).

Seus principais objetivos são:
- **Centralizar e Filtrar Informações:** Transformar centenas de mensagens diárias dispersas em dados claros, cronológicos e acionáveis.
- **Dar Foco Exclusivo a ADS:** Garantir que o formando de ADS visualize imediatamente o que diz respeito ao seu curso (datas, locais, professores homenageados e prazos), sem se perder em discussões de outros cursos.
- **Prevenir Perda de Prazos Críticos:** Alertar com antecedência sobre eventos como o Apitaço (16/11), Votação de Vídeos (20/11), Prova de Togas (12/12) e envio de mídias (24/01/2027).
- **Transparência da Comissão:** Fornecer um canal aberto e acessível onde qualquer colega de turma pode consultar valores contratados, contatos oficiais de suporte e respostas para dúvidas frequentes.

---

## 💡 2. Razão e Motivação

### O Problema Enfrentado:
1. **Grupo Misto e Ruidoso no WhatsApp:**  
   O grupo oficial reúne diversos cursos simultâneos sob o nome *"TI + ENGENHARIAS 2026/2 - standart com quadro"* (ADS, Ciência da Computação, Gestão da TI, Ciência de Dados, Engenharia Elétrica, Mecânica, Produção e Civil). Com dezenas de mensagens diárias sobre assuntos particulares de cada curso, comunicados vitais da produtora e da universidade acabavam soterrados.
   
2. **Rotina Intensa dos Alunos de ADS:**  
   Alunos de Análise e Desenvolvimento de Sistemas normalmente atuam no mercado de tecnologia em período integral (estágio, CLT, plantões e projetos). É inviável acompanhar chats em tempo real durante o horário comercial.

3. **Complexidade de Regras e Prazos Rígidos:**  
   Questões como regras de fotógrafo particular, especificações técnicas de áudio MP3 (8MB, 160kbps+, minutagem), trajes para o telão e boletos via chamado no CASA possuem penalidades ou custos extras se não forem cumpridos pontualmente.

### A Solução:
Criar um portal web estático, leve, ultra rápido, responsivo para dispositivos móveis e com um fluxo simples de atualização: **exportar o WhatsApp periodicamente e rodar um script automatizado que atualiza o site em segundos**.

---

## 🛠️ 3. Implementação Feita

### 3.1. Arquitetura Técnica
A aplicação foi desenvolvida seguindo o modelo de **Static Web App** desacoplada de frameworks pesados, garantindo carregamento instantâneo no celular, custo zero de hospedagem e alta disponibilidade:

- **Frontend Core:** HTML5 Semântico + Vanilla JavaScript (ES6+).
- **Design System:** CSS Moderno com suporte nativo a Glassmorphism, temas **Dark/Light** (com persistência em `localStorage`), variáveis CSS e tipografia limpa (*Inter* e *JetBrains Mono*).
- **Modelagem de Dados:**
  - `assets/js/data.js`: Objeto estruturado com todas as diretrizes curadas (datas oficiais, nomes de paraninfos/homenageados de ADS, orientações da produtora, regras de fotos, faixas e apitos).
  - `assets/js/data.json`: Arquivo dinâmico gerado pelo script Python contendo o feed de atualizações extraído do chat.
- **Hospedagem & Deploy Contínuo:** GitHub Pages configurado diretamente na branch `main`.

---

### 3.2. Módulos e Funcionalidades Desenvolvidas

| Módulo | Descrição e Implementação |
| :--- | :--- |
| **Contagem Regressiva Automática** | Esteira cronológica de marcos em tempo real. Atualmente apontando para a **Prova de Togas ADS em 12/12/2026 às 09h00** (chegar às 08h45 no Espaço Multicultural), avançando automaticamente para envio de mídias (24/01), ensaio geral (03/03) e colação (06/03/2027). |
| **Filtro ADS vs. Visão Geral** | Toggle comutador que filtra a linha do tempo entre eventos exclusivos de ADS e o cronograma geral conjunto de todas as Engenharias/TI. |
| **Painel Oficial da Prova de Togas (12/12)** | Grade oficial divulgada em 01/12 (**ADS abre às 09h00**, professores às 10h00, término previsto 13h00 no Espaço Multicultural), roteiro completo das 8 etapas (incluindo sorteio do orador), regras de vestimenta, maquiagem diurna/penteado, familiares (até 8 acompanhantes, 4 poses, crianças até 5 anos isentas), estacionamento, alimentação e fotógrafos particulares. |
| **Central de Documentos Oficiais (`docs/`)** | Área de download direto para comunicados e guias oficiais em PDF livres de dados pessoais (Comunicado da Prova de Toga Unilasalle 01/12, Guia SP Produtora/Family Day e Orientações do Apitaço). |
| **Vídeo dos Familiares (Resultado Homologado)** | Enquete encerrada e homologada pela SP Produtora: **Modelo Árvore Genealógica (100% Digital)** venceu por **21 x 12 votos**. Inclui vídeos de exemplo no Vimeo e nota de esclarecimento diferenciando o texto padrão do e-mail da Unilasalle do cronograma real da SP Produtora (sem cartaz A3 no dia 12/12). |
| **Apitaço de ADS (Concluído em 16/11)** | Registro oficial dos homenageados de ADS (**Prof. Mozart Lemos de Siqueira** — Paraninfo, e **Tutora Priscila Gonçalves** — Homenageada) e orientações da celebração realizada na Sala Google. |
| **Guia de Mídias (Portal SP — Até 24/01/2027)** | Link de auto-cadastro oficial da turma, aviso para desconsiderar cobranças de R$ 0,01, instruções para upload de fotos pessoais, mosaico Árvore Digital e músicas de entrada (MP3 até 8MB, 160kbps+, corte de 30s) + regras do Family Day no Estúdio SP. |
| **Mural Filtrável (WhatsApp & E-mails)** | Feed de comunicados oficiais categorizado por tags (`ADS Exclusivo`, `Produtora`, `Unilasalle`, `Votação` e `Financeiro`), sincronizado até **01/12/2026**. |
| **Busca Instantânea** | Campo de busca por texto em tempo real para localizar rapidamente tópicos como *"toga"*, *"maquiagem"*, *"estacionamento"*, *"boleto"*, *"reprovação"*, etc. |
| **Botão Copiar Resumo Whats** | Gera e copia para a área de transferência uma mensagem atualizada (01/12) com horários, local e regras da Prova de Togas pronta para colar no grupo da turma. |
| **FAQ & Contatos** | Respostas atualizadas (horário ADS, esclarecimento Cartaz vs. Árvore, vestimenta/make, prazo de 20 dias das fotos, acessibilidade `eventos@unilasalle.edu.br`, reprovações/créditos) e links diretos de WhatsApp (Eventos, Suporte SP, Financeiro SP, Estúdio Family Day e CASA). |
| **Painel Restrito da Comissão (Moderador)** | Área protegida por hash **SHA-256** exclusiva para a comissão e moderadores, contendo instruções e comandos de atualização e deploy, totalmente oculta para visitantes comuns. |
| **Motor Multi-Temas (5 Paletas)** | Seletor interativo com 5 temas visuais: *Cyber ADS (Tech)*, *Matrix Dev (Verde)*, *Royal Navy & Gold (Gala)*, *Synthwave AI (Púrpura)* e *Minimal Acadêmico (Claro)*. |
| **Checklist do Formando** | Lista interativa de tarefas pessoais com barra de progresso em tempo real, persistida no `localStorage` do celular de cada aluno. |
| **Simulador de Orçamento** | Calculadora dinâmica para estimar custos do pacote Standard + extras (camisetas, faixas, fotos) e simulação de parcelamento. |
| **Gerador de Card Holográfico** | Crachá digital de concluinte de ADS com nome personalizado para compartilhamento nos stories e grupos de WhatsApp. |
| **Easter Egg Retrô (Fliperama 👾)** | Modal arcade retrô com dois clássicos 100% responsivos: **Cyber Pinball 2026** (com bumpers iluminados e física) e **Bomber-ADS** (labirinto estilo Bomberman em busca do Diploma 📜), com efeitos sonoros 8-bit sintetizados via Web Audio API e controles touch/teclado. |

---

### 💡 Guia de Handover para Continuação no Linux
Para dar continuidade ao desenvolvimento neste projeto a partir de qualquer notebook Linux, consulte o arquivo detalhado:  
👉 **[HANDOVER_DEV_LINUX.md](HANDOVER_DEV_LINUX.md)** com arquitetura, diretrizes de privacidade, calendário atualizado até **01/12/2026**, comandos locais e roadmap de tarefas.

---

### 💡 O que são os "Temas Jekyll" do GitHub e por que nossa solução é superior?
O **Jekyll** é um gerador de sites estáticos em Ruby criado em 2008 pelo GitHub para renderizar arquivos Markdown em posts de blog simples. Os temas nativos do Jekyll disponíveis no GitHub (como *Cayman, Slate, Hacker, Architect*) são modelos de texto puro de mais de 10 anos atrás, rígidos, sem interatividade moderna e com aparência desatualizada.

O projeto atual foi construído como uma **Single-Page Application moderna sob medida**:
- Não depende do compilador do Jekyll (utilizamos deploy estático direto).
- Possui efeitos avançados de **Glassmorphism**, iluminação neon, modais, transições fluidas e cálculo dinâmico no navegador.
- Suporta múltiplos temas customizados sob medida para o perfil do estudante de Análise e Desenvolvimento de Sistemas.

---

### 3.3. Pipeline de Automação em Python (`scripts/atualizar_portal.py`)

Para manter o site atualizado sem esforço manual:
1. O script varre o diretório `Whats exportado/` em busca do arquivo `.md` ou `.txt` mais recente.
2. Aplica expressões regulares especializadas que interpretam formatos do WhatsApp (tanto Markdown quanto texto puro com carimbo de data/hora).
3. Identifica autores relevantes (*Eventos Unilassale*, *SP Produtora / Paola / Matheus*, *Comissão ADS*).
4. Filtra comunicados por palavras-chave relevantes (*apitaço, toga, ensaio, requerimento, vimeo, contrato, valores*).
5. Gera automaticamente o arquivo `assets/js/data.json`, consumido dinamicamente pelo frontend.

---

## 📁 4. Estrutura do Repositório

```text
PORTAL INFORMACOES FORMATURA (ADS)/
├── index.html                  # Interface completa do portal (Hero, Timeline, Apitaço, Votação, Mídia, Documentos, FAQ)
├── assets/
│   ├── css/
│   │   └── style.css           # Estilos completos: Glassmorphism, 5 temas e responsividade mobile
│   └── js/
│       ├── data.js             # Base oficial estática com diretrizes de ADS, grade 12/12 e FAQ
│       ├── data.json           # Feed sincronizado com avisos do WhatsApp e e-mails oficiais (até 01/12)
│       ├── app.js              # Lógica da aplicação (timer, busca, filtros, documentos, resumo Whats, modal)
│       └── arcade.js           # Fliperama Retrô: Cyber Pinball 2026 e Bomber-ADS com Web Audio API
├── docs/                       # Central de Documentos Oficiais (PDFs públicos sem dados pessoais de alunos)
│   ├── Comunicado_Prova_de_Toga_12_12_Unilasalle.pdf
│   ├── Guia_Oficial_SP_Produtora_Acesso_FamilyDay.pdf
│   ├── Orientacoes_Apitaco_ADS.pdf
│   └── README.md
├── scripts/
│   ├── atualizar_portal.py     # Script Python para parsing e atualização periódica do chat
│   └── google_apps_script.js   # Script para Web App do Google Apps Script (votações em planilha)
├── Whats exportado/            # [IGNORADO NO GIT] Armazenamento dos históricos brutos exportados do WhatsApp
├── .gitignore                  # Arquivos ignorados pelo controle de versão
├── HANDOVER_DEV_LINUX.md       # Guia completo de handover para desenvolvimento no Linux (atualizado 01/12)
└── README.md                   # Esta documentação
```

---

## 🔄 5. Fluxo de Atualização Periódica

Quando houver novas conversas relevantes no WhatsApp:

1. **Exportar a conversa:**  
   No aplicativo do WhatsApp, abra o grupo da formatura, toque em **Mais opções (⋮) → Mais → Exportar conversa (Sem mídia)**.
2. **Salvar o arquivo:**  
   Cole o novo arquivo `chat.txt` ou `chat.md` dentro da pasta `Whats exportado/`.
3. **Executar o script:**  
   ```bash
   python scripts/atualizar_portal.py
   ```
4. **Publicar a atualização no GitHub:**  
   ```bash
   git add .
   git commit -m "update: sincronizando novos avisos do WhatsApp"
   git push
   ```
   *O GitHub Pages atualizará o site publicado automaticamente em instantes.*

---

## 👥 Comissão de Formatura
- **Curso:** Análise e Desenvolvimento de Sistemas (ADS)
- **Instituição:** Universidade La Salle (Canoas/RS)
- **Turma:** 2026/2
- **Pacote Oficial Aprovado:** Standard com Quadro (R$ 1.200,00)
- **Paraninfo Escolhido:** Prof. Mozart Lemos de Siqueira
- **Homenageada Escolhida:** Tutora Priscila Gonçalves
