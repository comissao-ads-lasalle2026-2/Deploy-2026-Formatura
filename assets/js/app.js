/**
 * PORTAL DA FORMATURA ADS 2026/2 - APP LOGIC
 */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderAlerts();
  renderStats();
  initCountdown();
  renderApitaco();
  renderVoting();
  renderTimeline("ads"); // Default: foco em ADS
  renderFeed("todos");
  renderMediaGuide();
  renderDocuments();
  renderFaq();
  renderContacts();
  initFilterTabs();
  initSearch();
  initModal();
  loadDynamicAnnouncements();
  initModeratorAuth();
  initChecklist();
  calculateGraduationBudget();
  updateBadgePreview();
  initVotingSystem();
});

/* Carrega avisos extras de data.json se disponível (modo servidor / GitHub Pages) */
async function loadDynamicAnnouncements() {
  try {
    const res = await fetch("assets/js/data.json");
    if (res.ok) {
      const data = await res.json();
      if (data && data.avisos && data.avisos.length > 0) {
        // Se houver avisos gerados pelo script, unificar com o feed
        GRADUATION_DATA.atualizacoesMural = data.avisos.reverse();
        renderFeed("todos");
      }
    }
  } catch (err) {
    // Silencioso em caso de file:/// sem servidor local
  }
}

/* ==========================================================================
   1. CONTROLE MULTI-TEMAS (5 PALETAS VISUAIS MODERNAS)
   ========================================================================== */
const THEMES = [
  { id: "cyber-ads", name: "Cyber ADS (Tech)", icon: "💻" },
  { id: "emerald-matrix", name: "Matrix Dev (Verde)", icon: "🟢" },
  { id: "royal-gold", name: "Royal Navy & Gold (Gala)", icon: "👑" },
  { id: "purple-nebula", name: "Synthwave AI (Púrpura)", icon: "🔮" },
  { id: "light-clean", name: "Minimal Acadêmico (Claro)", icon: "☀️" }
];

function initTheme() {
  const savedTheme = localStorage.getItem("ads_grad_theme") || "cyber-ads";
  applyTheme(savedTheme, false);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      toggleQuickTheme();
    });
  }
}

function applyTheme(themeId, showNotification = true) {
  document.documentElement.setAttribute("data-theme", themeId);
  localStorage.setItem("ads_grad_theme", themeId);
  updateThemeIcon(themeId);
  updateThemePickerUI(themeId);
  if (showNotification) {
    const t = THEMES.find(item => item.id === themeId);
    showToast(`🎨 Estilo alterado para: ${t ? t.name : themeId}`);
  }
}

function updateThemePickerUI(currentTheme) {
  document.querySelectorAll(".theme-card-option").forEach(card => card.classList.remove("active"));
  const activeCard = document.getElementById(`theme-opt-${currentTheme}`);
  if (activeCard) activeCard.classList.add("active");
}

window.openThemeModal = function() {
  const modal = document.getElementById("theme-modal");
  const current = document.documentElement.getAttribute("data-theme") || "cyber-ads";
  updateThemePickerUI(current);
  if (modal) modal.classList.add("open");
};

window.closeThemeModal = function() {
  const modal = document.getElementById("theme-modal");
  if (modal) modal.classList.remove("open");
};

window.selectTheme = function(themeId) {
  applyTheme(themeId, true);
  closeThemeModal();
};

window.toggleQuickTheme = function() {
  const current = document.documentElement.getAttribute("data-theme") || "cyber-ads";
  const currentIndex = THEMES.findIndex(t => t.id === current);
  const nextIndex = (currentIndex + 1) % THEMES.length;
  applyTheme(THEMES[nextIndex].id, true);
};

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  if (theme === "light-clean" || theme === "light") {
    icon.innerHTML = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>`; // lua
  } else {
    icon.innerHTML = `<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>`; // sol
  }
}

/* ==========================================================================
   2. ALERTAS URGENTES NO TOPO
   ========================================================================== */
function renderAlerts() {
  const container = document.getElementById("alerts-container");
  if (!container || !GRADUATION_DATA.avisosUrgentes) return;

  container.innerHTML = GRADUATION_DATA.avisosUrgentes.map(aviso => `
    <div class="alert-card ${aviso.tipo}">
      <div>
        <div class="alert-header">
          <span class="alert-badge">${aviso.badge}</span>
          <h3 class="alert-title">${aviso.titulo}</h3>
        </div>
        <p class="alert-desc">${aviso.descricao}</p>
      </div>
      <a href="${aviso.linkAcao}" class="alert-btn">${aviso.textoAcao} →</a>
    </div>
  `).join("");
}

/* ==========================================================================
   3. ESTATÍSTICAS RÁPIDAS
   ========================================================================== */
function renderStats() {
  const container = document.getElementById("stats-container");
  if (!container || !GRADUATION_DATA.estatisticas) return;

  container.innerHTML = GRADUATION_DATA.estatisticas.map(stat => `
    <div class="glass-panel stat-card">
      <span class="stat-label">${stat.label}</span>
      <div class="stat-value">${stat.valor}</div>
      <span class="stat-detail">${stat.detalhe}</span>
    </div>
  `).join("");
}

/* ==========================================================================
   4. CONTAGEM REGRESSIVA PERPÉTUA (MARCOS CONSECUTIVOS AUTOMÁTICOS)
   ========================================================================== */
function getActiveMarco(now) {
  const marcos = (GRADUATION_DATA && GRADUATION_DATA.marcosConsecutivos) ? GRADUATION_DATA.marcosConsecutivos : [];
  for (let i = 0; i < marcos.length; i++) {
    const targetMs = new Date(marcos[i].dataAlvo).getTime();
    if (targetMs > now) {
      return marcos[i];
    }
  }
  return null; // Quando todos os marcos forem concluídos (após a colação de grau)
}

function updateNextEventStat(marco) {
  const statCards = document.querySelectorAll(".stat-card");
  statCards.forEach(card => {
    const label = card.querySelector(".stat-label");
    if (label && label.textContent.trim().toLowerCase().includes("próximo marco")) {
      const val = card.querySelector(".stat-value");
      const det = card.querySelector(".stat-detail");
      if (val && marco.estatisticaValor) val.textContent = marco.estatisticaValor;
      if (det && marco.estatisticaDetalhe) det.textContent = marco.estatisticaDetalhe;
    }
  });
}

function initCountdown() {
  const titleEl = document.getElementById("countdown-title-text");
  const descEl = document.getElementById("countdown-desc-text");
  const linkEl = document.getElementById("countdown-link-action");
  let lastMarcoId = null;

  function update() {
    const now = new Date().getTime();
    const marco = getActiveMarco(now);

    if (!marco) {
      if (titleEl) titleEl.textContent = "🎓 Parabéns Formandos de ADS 2026/2! Formatura Concluída!";
      if (descEl) descEl.textContent = "A colação de grau foi celebrada com sucesso no Centro de Eventos Unilasalle. Parabéns a todos os novos tecnólogos!";
      if (linkEl) linkEl.style.display = "none";
      document.getElementById("cd-days").textContent = "00";
      document.getElementById("cd-hours").textContent = "00";
      document.getElementById("cd-mins").textContent = "00";
      document.getElementById("cd-secs").textContent = "00";
      return;
    }

    // Quando troca de marco automaticamente, atualiza títulos, descritivos e cards
    if (marco.id !== lastMarcoId) {
      lastMarcoId = marco.id;
      if (titleEl) titleEl.textContent = marco.titulo;
      if (descEl) descEl.textContent = marco.descricao;
      if (linkEl) {
        linkEl.href = marco.linkAcao || "#cronograma";
        linkEl.style.display = "inline-flex";
      }
      updateNextEventStat(marco);
    }

    const targetMs = new Date(marco.dataAlvo).getTime();
    const diff = Math.max(0, targetMs - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   5. FILTRO: FOCO ADS VS TODAS AS TURMAS
   ========================================================================== */
function initFilterTabs() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.mode; // 'ads' ou 'all'
      renderTimeline(mode);
      showToast(mode === "ads" ? "Exibindo eventos com foco em ADS" : "Exibindo todos os eventos da formatura");
    });
  });
}

/* ==========================================================================
   6. LINHA DO TEMPO (TIMELINE)
   ========================================================================== */
function renderTimeline(filterMode = "ads") {
  const container = document.getElementById("timeline-container");
  if (!container || !GRADUATION_DATA.cronograma) return;

  const filtered = GRADUATION_DATA.cronograma.filter(item => {
    if (filterMode === "ads") {
      return item.focoAds === true || item.status === "atual" || item.id >= 6;
    }
    return true;
  });

  container.innerHTML = filtered.map(item => `
    <div class="timeline-item ${item.status}">
      <div class="timeline-dot"></div>
      <div class="glass-panel timeline-card">
        <div class="timeline-card-header">
          <div class="timeline-date">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            ${item.data} • ${item.hora}
          </div>
          <span class="timeline-badge ${item.status}">${item.badge}</span>
        </div>
        <h4 class="timeline-title">${item.titulo}</h4>
        <p class="timeline-summary">${item.resumo}</p>
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   7. DETALHES DO APITAÇO DE ADS
   ========================================================================== */
function renderApitaco() {
  const infoContainer = document.getElementById("apitaco-info");
  const orientacoesContainer = document.getElementById("apitaco-orientacoes");
  const dados = GRADUATION_DATA.apitacoAds;
  if (!dados) return;

  if (infoContainer) {
    infoContainer.innerHTML = `
      <div class="homenageados-grid">
        ${dados.homenageados.map(h => `
          <div class="homenageado-card">
            <div class="homenageado-avatar">${h.papel === "Paraninfo" ? "👨‍🏫" : "👩‍🏫"}</div>
            <div class="homenageado-info">
              <span class="homenageado-role">${h.papel} de ADS</span>
              <h4>${h.nome}</h4>
              <span class="homenageado-loc">📍 ${h.localizacao}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  if (orientacoesContainer) {
    orientacoesContainer.innerHTML = `
      <ul class="orientacoes-list">
        ${dados.orientacoes.map(o => `
          <li>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <span>${o}</span>
          </li>
        `).join("")}
      </ul>
    `;
  }
}

/* ==========================================================================
   8. VOTAÇÃO DO VÍDEO DOS FAMILIARES (RESULTADO OFICIAL HOMOLOGADO)
   ========================================================================== */
function renderVoting() {
  const container = document.getElementById("voting-container");
  const dados = GRADUATION_DATA.votacaoVideo;
  if (!container || !dados) return;

  const sol = dados.placarGeralSolenidade;
  const arvoreCursos = sol?.detalheCursos?.arvore || sol?.arvore || [];
  const cartazCursos = sol?.detalheCursos?.cartaz || sol?.cartaz || [];
  const totalArvore = sol?.placarVotos?.arvoreTotal ?? 21;
  const totalCartaz = sol?.placarVotos?.cartazTotal ?? 12;

  const solHtml = sol ? `
    <div class="glass-panel" style="grid-column: 1 / -1; padding: 1.25rem 1.5rem; border: 1.5px solid var(--accent-emerald); background: linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(15,23,42,0.92) 100%); margin-bottom: 0.75rem; border-radius: var(--radius-lg); box-shadow: 0 0 20px rgba(16,185,129,0.12);">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span style="font-size:1.4rem;">🏆</span>
          <h4 style="margin:0; font-size:1.05rem; font-weight:800; color:var(--accent-emerald);">Resultado Oficial Homologado: Modelo Árvore (100% Digital)</h4>
        </div>
        <span style="font-size:0.75rem; color:var(--accent-emerald); background:rgba(16,185,129,0.18); border:1px solid var(--accent-emerald); padding:0.25rem 0.65rem; border-radius:var(--radius-full); font-weight:700;">
          ${dados.statusEncerramento || "ENCERRADA • VENCEDOR DEFINIDO"}
        </span>
      </div>
      <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:1rem; line-height:1.5;">
        ${sol.status || "Votação encerrada entre todos os cursos da solenidade (TI + Engenharias). O Modelo Árvore venceu com 21 votos contra 12 do Modelo Cartaz."}
      </p>
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap:1rem;">
        <div style="background:rgba(16,185,129,0.12); border:1.5px solid var(--accent-emerald); border-radius:var(--radius-md); padding:0.95rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-weight:800; font-size:0.9rem; color:var(--accent-emerald); margin-bottom:0.5rem;">
            <span>🌳 Modelo Árvore (VENCEDOR)</span>
            <span style="background:var(--accent-emerald); color:#000; padding:0.15rem 0.55rem; border-radius:var(--radius-full); font-size:0.75rem; font-weight:800;">${totalArvore} votos (64%)</span>
          </div>
          <ul style="margin:0; padding-left:1.1rem; font-size:0.8rem; color:var(--text-secondary); line-height:1.6;">
            ${arvoreCursos.map(c => `<li>${c}</li>`).join("")}
          </ul>
        </div>
        <div style="background:rgba(255,255,255,0.03); border:1px dashed rgba(255,255,255,0.2); border-radius:var(--radius-md); padding:0.95rem; opacity:0.85;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-weight:700; font-size:0.9rem; color:var(--text-muted); margin-bottom:0.5rem;">
            <span>📜 Modelo Cartaz (Não Eleito)</span>
            <span style="background:rgba(255,255,255,0.1); color:var(--text-secondary); padding:0.15rem 0.55rem; border-radius:var(--radius-full); font-size:0.75rem; font-weight:700;">${totalCartaz} votos (36%)</span>
          </div>
          <ul style="margin:0; padding-left:1.1rem; font-size:0.8rem; color:var(--text-muted); line-height:1.6;">
            ${cartazCursos.map(c => `<li>${c}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  ` : "";

  container.innerHTML = solHtml + dados.opcoes.map(opcao => {
    const isWinner = opcao.id === "arvore";
    const tagHtml = isWinner
      ? `<span class="voting-tag" style="background:rgba(16,185,129,0.2); color:var(--accent-emerald); border:1px solid var(--accent-emerald); padding:0.25rem 0.65rem; border-radius:var(--radius-full); font-weight:800; display:inline-flex; align-items:center; gap:0.35rem; font-size:0.75rem; letter-spacing:0.04em;">🏆 MODELO VENCEDOR (ESCOLHIDO)</span>`
      : `<span class="voting-tag" style="background:rgba(239,68,68,0.12); color:#fca5a5; border:1px solid rgba(239,68,68,0.3); padding:0.25rem 0.65rem; border-radius:var(--radius-full); font-weight:700; display:inline-flex; align-items:center; gap:0.35rem; font-size:0.75rem; letter-spacing:0.04em;">❌ NÃO UTILIZADO • DESCARTADO</span>`;

    const cardStyle = isWinner
      ? `border:2px solid var(--accent-emerald); box-shadow: 0 0 25px rgba(16,185,129,0.18); background: linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(15,23,42,0.9) 100%);`
      : `opacity:0.72; border:1px dashed rgba(255,255,255,0.2); filter: saturate(0.85); background: rgba(15,23,42,0.6);`;

    const statusBanner = isWinner
      ? `<div style="background:rgba(16,185,129,0.12); border-left:4px solid var(--accent-emerald); padding:0.85rem; border-radius:var(--radius-sm); margin:1rem 0; font-size:0.85rem; color:var(--text-primary); line-height:1.5;">
          🎉 <strong>Vencedor por 21 x 12 votos!</strong> Todos os formandos devem seguir este modelo. Monte o mosaico com até 6 fotos e suba no portal da SP Produtora até <strong>24/01/2027</strong>. Você <strong>NÃO</strong> precisa levar nada no dia 12/12!
        </div>`
      : `<div style="background:rgba(239,68,68,0.08); border-left:4px solid #ef4444; padding:0.85rem; border-radius:var(--radius-sm); margin:1rem 0; font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">
          🚫 <strong>Opção Superada na Votação:</strong> Você <strong>NÃO</strong> precisa comprar cartolina nem imprimir folha A3 para a Prova de Togas.
        </div>`;

    return `
      <div class="glass-panel voting-card" style="${cardStyle}">
        <div>
          <div style="margin-bottom:0.75rem;">${tagHtml}</div>
          <h4 class="voting-title" style="${isWinner ? 'color:var(--accent-emerald);' : 'color:var(--text-secondary);'}">${opcao.nome}</h4>
          <p class="voting-desc">${opcao.descricao}</p>
          ${statusBanner}
          <div class="voting-vantagem" style="${isWinner ? '' : 'border-left-color:var(--text-muted); color:var(--text-secondary); background:rgba(255,255,255,0.04);'}">
            💡 <strong>Destaque:</strong> ${opcao.vantagens}
          </div>
        </div>
        <div class="voting-actions">
          <button class="btn-primary" onclick="openVideoModal('${opcao.embedId}', '${opcao.nome}')" style="${isWinner ? '' : 'background:rgba(255,255,255,0.1); color:var(--text-secondary);'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Assistir Exemplo no Vimeo
          </button>
          <a href="${opcao.videoUrl}" target="_blank" rel="noopener" class="btn-secondary">
            Abrir Link Externo ↗
          </a>
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   9. FEED / MURAL DE ATUALIZAÇÕES DO WHATSAPP
   ========================================================================== */
function renderFeed(filter = "todos") {
  const container = document.getElementById("feed-container");
  if (!container || !GRADUATION_DATA.atualizacoesMural) return;

  const filtered = GRADUATION_DATA.atualizacoesMural.filter(item => {
    if (filter === "todos") return true;
    if (filter === "ads") return item.relevanteAds;
    if (filter === "produtora") return item.tag === "Produtora";
    if (filter === "unilasalle") return item.tag === "Unilasalle";
    return true;
  });

  container.innerHTML = filtered.map(item => `
    <div class="glass-panel feed-card">
      <div class="feed-meta">
        <span class="feed-author">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
          ${item.autor} • ${item.data} às ${item.hora}
        </span>
        <span class="feed-tag ${item.tag === 'ADS Exclusivo' ? 'ads' : ''}">${item.tag}</span>
      </div>
      <h4 class="feed-title">${item.titulo}</h4>
      <p class="feed-content">${item.conteudo}</p>
    </div>
  `).join("");

  // Setup buttons filter
  const filterBtns = document.querySelectorAll(".feed-filter-btn");
  filterBtns.forEach(btn => {
    btn.onclick = () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFeed(btn.dataset.tag);
    };
  });
}

/* ==========================================================================
   10. GUIA DE MÍDIA (FOTO PESSOAL E MÚSICA DE ENTRADA)
   ========================================================================== */
function renderMediaGuide() {
  const container = document.getElementById("media-guide-container");
  const midia = GRADUATION_DATA.regrasMidia;
  const links = GRADUATION_DATA.meta && GRADUATION_DATA.meta.linksProdutora ? GRADUATION_DATA.meta.linksProdutora : null;
  const pt = GRADUATION_DATA.provaToga;
  if (!container || !midia) return;

  container.innerHTML = `
    <!-- Auto-Cadastro e Acesso ao Portal SP Produtora -->
    <div class="glass-panel guide-card" style="border-color: rgba(6,182,212,0.4); background: linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(15,23,42,0.85) 100%);">
      <div class="guide-icon" style="background: rgba(6,182,212,0.2); color: var(--accent-cyan);">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
        <h4 class="guide-title" style="color: var(--accent-cyan); margin-bottom:0;">Auto-Cadastro no Sistema SP</h4>
        <span style="background:rgba(6,182,212,0.2); color:var(--accent-cyan); font-size:0.75rem; padding:0.15rem 0.5rem; border-radius:var(--radius-sm); font-weight:700;">OFICIAL TURMA</span>
      </div>
      <p class="guide-desc">Link oficial e individual da turma para registro dos formandos de ADS.</p>
      
      <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; margin-bottom:1rem;">
        <p>• <strong>1º Passo:</strong> Se você ainda não tem usuário na SP Produtora, crie sua conta primeiro.</p>
        <p>• <strong>2º Passo:</strong> Acesse o link de auto-cadastro da turma com seu login para vincular seu perfil à formatura de ADS.</p>
      </div>

      <div style="display:flex; flex-direction:column; gap:0.5rem;">
        ${links ? `
          <a href="${links.autoCadastroTurma}" target="_blank" rel="noopener" class="btn-primary" style="justify-content:center; font-size:0.85rem;">
            🔗 Auto-Cadastro da Turma ADS ↗
          </a>
          <div style="display:flex; gap:0.5rem;">
            <a href="${links.criarConta}" target="_blank" rel="noopener" class="btn-secondary" style="flex:1; justify-content:center; font-size:0.8rem;">
              Criar Conta (Sign Up) ↗
            </a>
            <a href="${links.login}" target="_blank" rel="noopener" class="btn-secondary" style="flex:1; justify-content:center; font-size:0.8rem;">
              Fazer Login ↗
            </a>
          </div>
        ` : ""}
      </div>
    </div>

    <!-- Música de Entrada -->
    <div class="glass-panel guide-card">
      <div class="guide-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
      </div>
      <h4 class="guide-title">Música de Entrada Individual (MP3)</h4>
      <p class="guide-desc">Toca quando o seu nome for anunciado ao subir no palco (~30s).</p>
      
      <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
        <p>• <strong>Formato:</strong> ${midia.musicaIndividual.formato} (até ${midia.musicaIndividual.tamanhoMaximo})</p>
        <p>• <strong>Qualidade:</strong> ${midia.musicaIndividual.qualidadeRecomendada}</p>
        <p>• <strong>Configuração:</strong> ${midia.musicaIndividual.configuracao}</p>
        <p>• <strong>Prazo limite:</strong> <span style="color:var(--accent-rose); font-weight:700;">${midia.prazoLimite}</span></p>
      </div>

      <div class="forbidden-box">
        <h5>🚫 É RIGOROSAMENTE PROIBIDO:</h5>
        <ul>
          ${midia.musicaIndividual.proibicoes.map(p => `<li>${p}</li>`).join("")}
        </ul>
      </div>
    </div>

    <!-- Foto Pessoal para Telão -->
    <div class="glass-panel guide-card">
      <div class="guide-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
      </div>
      <h4 class="guide-title">Foto Pessoal no Telão</h4>
      <p class="guide-desc">${midia.fotoPessoal.descricao}</p>
      
      <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
        <p>• <strong>Composição:</strong> ${midia.fotoPessoal.especificacoes}</p>
        <p>• <strong>Onde enviar:</strong> Portal do Formando da SP Produtora</p>
        <p>• <strong>Prazo limite:</strong> <span style="color:var(--accent-rose); font-weight:700;">${midia.prazoLimite}</span></p>
      </div>

      <div class="forbidden-box">
        <h5>⚠️ ATENÇÃO COM O CONTEÚDO:</h5>
        <p>${midia.fotoPessoal.restricoes}</p>
      </div>
    </div>

    <!-- Prova de Togas & Family Day Estúdio -->
    <div class="glass-panel guide-card">
      <div class="guide-icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
      </div>
      <h4 class="guide-title">Prova de Toga & Family Day (Estúdio SP)</h4>
      <p class="guide-desc">ADS abre às <strong>09h00 (chegar 08h45)</strong> em <strong>12/12/2026</strong> no Espaço Multicultural.</p>
      
      <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6;">
        <p>• <strong>No Campus (12/12 • ADS às 09h00):</strong> Espaço Multicultural (ao lado da Biblioteca). Profs ADS às 10h00. Até 8 acompanhantes (<strong>4 poses</strong>; crianças até 5 anos não contam). Familiares deixam o local após as fotos; formandos ficam até concluir o roteiro da turma (encerramento geral de todos os 8 cursos previsto para 13h00). <span style="color:var(--accent-rose); font-weight:700;">Proibido pets e bebidas alcoólicas. Sem isenção de estacionamento.</span></p>
        <p>• <strong>Fotos & Sorteio:</strong> Fotos liberadas em <strong>até 20 dias corridos</strong> (até 01/01/2027). No dia 12/12 haverá o <strong>sorteio do orador</strong> da Colação!</p>
        <p>• <strong>Family Day (Estúdio SP):</strong> Duração de 1 hora, até 10 familiares + 01 pet (5 fotos digitais tratadas). Rua Silva Jardim, 151 - Bela Vista (POA) • Whats: (51) 98210-0021.</p>
      </div>

      <div style="margin-top: 0.85rem; font-size: 0.8rem; color: var(--text-muted);">
        <strong style="color:var(--accent-amber);">Regras do Fotógrafo Particular (Oficial 01/12):</strong>
        <ul style="padding-left:1.2rem; margin-top:0.35rem;">
          <li>Prioridade absoluta à produtora oficial; fotos particulares <strong>somente nos intervalos</strong>.</li>
          <li><strong>Proibido</strong> usar cenários ou estúdios da produtora (sala de togas e estúdio são restritos).</li>
          <li>Não se afaste da turma: se faltar na chamada coletiva, a foto será feita <strong>mesmo sem você</strong>.</li>
          <li>Barrete/canudo oficial é exclusivo da SP; fotógrafo particular deve levar os seus.</li>
          <li>Por ser em área pública, podem aparecer transeuntes ao fundo das fotos.</li>
        </ul>
      </div>
    </div>

    <!-- Guia de Vestimenta & Preparação Oficial (12/12) -->
    <div class="glass-panel guide-card" style="border-color: rgba(245, 158, 11, 0.4); background: linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(15,23,42,0.95) 100%);">
      <div class="guide-icon" style="background: rgba(245, 158, 11, 0.2); color: var(--accent-amber);">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"></path></svg>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">
        <h4 class="guide-title" style="color: var(--accent-amber); margin-bottom:0;">Vestimenta, Make & Checklist (12/12)</h4>
        <span style="background:rgba(245,158,11,0.2); color:var(--accent-amber); font-size:0.75rem; padding:0.15rem 0.5rem; border-radius:var(--radius-sm); font-weight:700;">OFICIAL 01/12</span>
      </div>
      <p class="guide-desc">Regras do comunicado oficial Unilasalle + SP Produtora para formandos e familiares.</p>

      <div style="margin-top:0.75rem; font-size:0.85rem; line-height:1.6; color:var(--text-secondary);">
        <div style="background:rgba(0,0,0,0.3); padding:0.75rem; border-radius:var(--radius-sm); border-left:3px solid var(--accent-cyan); margin-bottom:0.65rem;">
          <strong style="color:var(--text-primary); font-size:0.88rem; display:block; margin-bottom:0.25rem;">
            🎓 Formandos de ADS (Traje & Calçados):
          </strong>
          <p style="margin-bottom:0.25rem;">• <strong>Calça, Meias e Sapatos:</strong> Pretos fechados sob a toga (<strong>proibido apenas roupa íntima sob a toga</strong>).</p>
          <p style="margin-bottom:0.25rem;">• <strong>Camiseta:</strong> Camiseta da turma ou <strong>camiseta preta lisa</strong> para foto sem toga.</p>
          <p style="margin:0;">• <strong>Salto vs Conforto:</strong> Leve calçado confortável/rasteirinha para deslocamento; coloque salto alto apenas na hora das fotos.</p>
        </div>

        <div style="background:rgba(0,0,0,0.3); padding:0.75rem; border-radius:var(--radius-sm); border-left:3px solid var(--accent-amber); margin-bottom:0.65rem;">
          <strong style="color:var(--text-primary); font-size:0.88rem; display:block; margin-bottom:0.25rem;">
            💄 Maquiagem, Penteado & Lanches:
          </strong>
          <p style="margin-bottom:0.25rem;">• <strong>Maquiagem Diurna:</strong> Acabamento fosco, <strong>SEM iluminador em excesso</strong>; evitar tons muito coloridos (levar itens para retoque).</p>
          <p style="margin-bottom:0.25rem;">• <strong>Penteado:</strong> Abaixo da altura das orelhas, sem grampos/acessórios pontiagudos (conforto com o barrete).</p>
          <p style="margin:0;">• <strong>Alimentação & Bens:</strong> Leve água e lanche (sem venda no campus). Produtora não se responsabiliza por bens pessoais.</p>
        </div>

        <div style="background:rgba(0,0,0,0.3); padding:0.75rem; border-radius:var(--radius-sm); border-left:3px solid var(--accent-emerald);">
          <strong style="color:var(--text-primary); font-size:0.88rem; display:block; margin-bottom:0.25rem;">
            👨‍👩‍👧‍👦 Familiares & Acessibilidade:
          </strong>
          <p style="margin-bottom:0.25rem;">• <strong>Estilo Livre:</strong> Até 8 acompanhantes (crianças até 5 anos não contam). 4 poses/combinações.</p>
          <p style="margin-bottom:0.25rem;">• <strong>Pós-Fotos:</strong> Familiares devem deixar o local após suas fotos; formandos ficam até concluir todas as etapas do roteiro da turma (encerramento geral de todos os cursos previsto para ~13h).</p>
          <p style="margin:0;">• <strong>Cadeira de Rodas:</strong> Solicitar previamente em <code>eventos@unilasalle.edu.br</code>.</p>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   10.1. CENTRAL DE DOCUMENTOS OFICIAIS & ARQUIVOS PARA DOWNLOAD
   ========================================================================== */
function renderDocuments() {
  const container = document.getElementById("documents-container");
  if (!container) return;

  const docs = GRADUATION_DATA.documentosOficiais || [];
  if (docs.length === 0) {
    container.innerHTML = `
      <div class="glass-panel" style="padding:2.5rem; text-align:center; color:var(--text-secondary);">
        <p style="font-size:1.1rem; margin-bottom:0.5rem;">📂 Nenhum documento publicado ainda.</p>
        <p style="font-size:0.85rem;">Documentos colocados na pasta <code>docs/</code> e registrados aparecerão aqui.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = docs.map(doc => {
    const isPdf = doc.formato.toUpperCase() === "PDF";
    const icon = isPdf ? "📄" : "📝";
    return `
      <div class="glass-panel doc-card ${doc.destaque ? 'doc-featured' : ''}">
        <div class="doc-icon-wrap">
          <span class="doc-icon">${icon}</span>
          <span class="doc-format-pill">${doc.formato}</span>
        </div>
        <div class="doc-content">
          <div class="doc-header-row">
            <h4 class="doc-title">${doc.titulo}</h4>
            ${doc.destaque ? `<span class="doc-featured-badge">OFICIAL</span>` : ""}
          </div>
          <p class="doc-desc">${doc.descricao}</p>
          <div class="doc-meta-row">
            <span class="doc-meta-item">📁 ${doc.tamanho}</span>
            <span class="doc-meta-item">🗓️ ${doc.data}</span>
            ${doc.emissor ? `<span class="doc-meta-item">🏢 ${doc.emissor}</span>` : ""}
          </div>
        </div>
        <div class="doc-actions-wrap">
          <a href="${doc.caminho}" target="_blank" rel="noopener" class="btn-primary doc-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            Visualizar
          </a>
          <a href="${doc.caminho}" download="${doc.nomeArquivo}" class="btn-secondary doc-btn" title="Baixar arquivo">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            Baixar
          </a>
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   11. FAQ ACCORDION
   ========================================================================== */
function renderFaq() {
  const container = document.getElementById("faq-container");
  if (!container || !GRADUATION_DATA.faq) return;

  container.innerHTML = GRADUATION_DATA.faq.map((item, index) => `
    <div class="faq-item" id="faq-item-${index}">
      <button class="faq-question" onclick="toggleFaq(${index})">
        <span>${item.pergunta}</span>
        <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </button>
      <div class="faq-answer">
        <p>${item.resposta}</p>
      </div>
    </div>
  `).join("");
}

window.toggleFaq = function(index) {
  const item = document.getElementById(`faq-item-${index}`);
  if (item) {
    item.classList.toggle("active");
  }
};

/* ==========================================================================
   12. CONTATOS E LINKS OFICIAIS
   ========================================================================== */
function renderContacts() {
  const container = document.getElementById("contacts-container");
  if (!container || !GRADUATION_DATA.contatos) return;

  container.innerHTML = GRADUATION_DATA.contatos.map(c => `
    <div class="glass-panel contact-card">
      <div class="contact-info">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.25rem;">
          <h4 style="margin-bottom:0;">${c.nome}</h4>
          ${c.tag ? `<span style="font-size:0.7rem; font-weight:700; padding:0.15rem 0.45rem; border-radius:var(--radius-sm); background:rgba(6,182,212,0.15); color:var(--accent-cyan); white-space:nowrap;">${c.tag}</span>` : ""}
        </div>
        <p class="contact-role">${c.papel}</p>
        ${c.horario ? `<p style="font-size:0.8rem; color:var(--text-muted); margin-top:0.25rem;">⏰ ${c.horario}</p>` : ""}
        ${c.whatsappFormatado ? `<p style="font-size:0.85rem; font-weight:600; color:var(--accent-cyan); margin-top:0.35rem;">📱 ${c.whatsappFormatado}</p>` : ""}
      </div>
      <div class="contact-btn">
        <a href="${c.link}" target="_blank" rel="noopener" class="btn-primary" style="width:100%; justify-content:center;">
          ${c.tipo === "web" ? (c.link.includes("instagram") ? "Ver Instagram ↗" : "Acessar Portal CASA ↗") : "Conversar no WhatsApp 💬"}
        </a>
      </div>
    </div>
  `).join("");
}

/* ==========================================================================
   13. BUSCA RÁPIDA DE CONTEÚDO
   ========================================================================== */
function initSearch() {
  const searchInput = document.getElementById("portal-search");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase().trim();
    if (!term) {
      renderTimeline("ads");
      renderFeed("todos");
      return;
    }

    // Filtrar timeline
    const timelineItems = document.querySelectorAll(".timeline-item");
    timelineItems.forEach(el => {
      const text = el.textContent.toLowerCase();
      el.style.display = text.includes(term) ? "block" : "none";
    });

    // Filtrar feed
    const feedCards = document.querySelectorAll(".feed-card");
    feedCards.forEach(el => {
      const text = el.textContent.toLowerCase();
      el.style.display = text.includes(term) ? "block" : "none";
    });
  });
}

/* ==========================================================================
   14. MODAL PARA PREVIEW DE VÍDEOS DO VIMEO
   ========================================================================== */
function initModal() {
  const modal = document.getElementById("video-modal");
  const closeBtn = document.getElementById("modal-close");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      closeModal();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

window.openVideoModal = function(videoId, title) {
  const modal = document.getElementById("video-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalPlayer = document.getElementById("modal-player");

  if (!modal || !modalPlayer) return;

  modalTitle.textContent = title;
  modalPlayer.innerHTML = `<iframe src="https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  modal.classList.add("open");
};

function closeModal() {
  const modal = document.getElementById("video-modal");
  const modalPlayer = document.getElementById("modal-player");
  if (modal) {
    modal.classList.remove("open");
    if (modalPlayer) modalPlayer.innerHTML = "";
  }
}

/* ==========================================================================
   15. UTILITÁRIOS: COPIAR RESUMO WHATSAPP & TOAST
   ========================================================================== */
window.copyWhatsSummary = function() {
  const text = `🎓 *PORTAL DA FORMATURA ADS 2026/2 - RESUMO ATUALIZADO (01/12)* 🚀

📸 *PRÓXIMO MARCO: PROVA DE TOGAS (ADS ABRE O EVENTO!)*
🗓 Data: Sábado, 12/12/2026
⏰ Horário ADS: *09h00* (Chegar às *08h45* — 15 min antes!)
👨‍🏫 Professores ADS (Paraninfo e Homenageada): *10h00*
⏳ Encerramento geral (todos os 8 cursos): *~13h00* _(ADS fica apenas até concluir o roteiro da turma!)_
📍 Local: *Espaço Multicultural* (ao lado da Biblioteca — Av. Victor Barreto, 2288, Canoas)

👔 *VESTIMENTA, MAKE & ORIENTAÇÕES OFICIAIS:*
• Formandos: calça, meias e sapatos pretos + camiseta preta lisa (se sem camiseta da turma). Proibido apenas roupa íntima sob a toga.
• Calçados: leve sapato confortável/rasteirinha para deslocamento (salto só nas fotos).
• Make & Cabelo: chegar pronto! Acabamento fosco, SEM iluminador em excesso; penteado abaixo das orelhas (por causa do barrete).
• Familiares: até 8 acompanhantes (4 poses; crianças até 5 anos NÃO contam). Saem após suas fotos; formandos ficam até concluir o roteiro da turma.
• Atenção: levar água e lanche (sem venda no campus); NÃO há isenção de estacionamento; proibido pets e álcool; haverá *sorteio do orador*!

🌳 *VÍDEO DOS FAMILIARES (MODELO ÁRVORE DIGITAL):*
• Venceu por 21 x 12! O cronograma da SP Produtora para TI+Engenharias NÃO tem cartaz A3 no dia 12/12. Envio das fotos + música MP3 no portal SP até *24/01/2027*.

📷 *Fotos da Prova de Toga:* liberadas em até 20 dias corridos!
🎓 *Colação de Grau:* 06/03/2027 às 15h (Ensaio Geral: 03/03 às 19h)

🌐 Acesse o portal oficial e baixe o Comunicado PDF completo:
https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/`;

  navigator.clipboard.writeText(text).then(() => {
    showToast("📋 Resumo copiado para a área de transferência! Cole no WhatsApp.");
  }).catch(() => {
    showToast("Não foi possível copiar automaticamente.");
  });
};

function showToast(msg) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ==========================================================================
   16. CONTROLE DE ACESSO RESTRITO / MODERADOR (COMISSÃO)
   ========================================================================== */
const VALID_HASHES = [
  "479454c871e6fa83aaddd19139d40083858a5aba520a414d6ffa5f5562abd4ec", // ads2026
  "aa84517be5306896dad70ce57cbaad1b98b9cd74b82d00b5a23de5cd744ac477"  // comissao2026
];

function initModeratorAuth() {
  const isAuth = sessionStorage.getItem("ads_moderator_session") === "true";
  const panel = document.getElementById("moderator-panel");
  const linkBtn = document.getElementById("btn-open-moderator");
  
  if (isAuth && panel) {
    panel.style.display = "block";
    if (linkBtn) linkBtn.innerHTML = "🔓 Painel da Comissão (Ativo)";
  }
}

async function sha256Hex(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

window.openAuthModal = function() {
  const isAuth = sessionStorage.getItem("ads_moderator_session") === "true";
  const panel = document.getElementById("moderator-panel");
  if (isAuth && panel) {
    panel.scrollIntoView({ behavior: "smooth" });
    showToast("Você já está autenticado no painel.");
    return;
  }
  const modal = document.getElementById("auth-modal");
  const err = document.getElementById("auth-error");
  const pwdInput = document.getElementById("moderator-pwd");
  if (err) err.style.display = "none";
  if (pwdInput) pwdInput.value = "";
  if (modal) {
    modal.classList.add("open");
    setTimeout(() => pwdInput && pwdInput.focus(), 100);
  }
};

window.closeAuthModal = function() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.remove("open");
};

window.handleModeratorLogin = async function(event) {
  event.preventDefault();
  const pwdInput = document.getElementById("moderator-pwd");
  const err = document.getElementById("auth-error");
  const panel = document.getElementById("moderator-panel");
  const linkBtn = document.getElementById("btn-open-moderator");

  if (!pwdInput) return;
  const inputVal = pwdInput.value.trim();
  const inputHash = await sha256Hex(inputVal);
  const customHash = localStorage.getItem("ads_custom_moderator_hash");

  const isValid = VALID_HASHES.includes(inputHash) || (customHash && inputHash === customHash);

  if (isValid) {
    sessionStorage.setItem("ads_moderator_session", "true");
    closeAuthModal();
    if (panel) {
      panel.style.display = "block";
      panel.scrollIntoView({ behavior: "smooth" });
    }
    if (linkBtn) linkBtn.innerHTML = "🔓 Painel da Comissão (Ativo)";
    showToast("🛡️ Acesso concedido! Bem-vindo à Área da Comissão.");
  } else {
    if (err) err.style.display = "block";
    pwdInput.focus();
    pwdInput.select();
  }
};

window.logoutModerator = function() {
  sessionStorage.removeItem("ads_moderator_session");
  const panel = document.getElementById("moderator-panel");
  const linkBtn = document.getElementById("btn-open-moderator");
  if (panel) panel.style.display = "none";
  if (linkBtn) linkBtn.innerHTML = "🔒 Área da Comissão / Moderação";
  showToast("🔒 Sessão de moderação encerrada com sucesso.");
};

window.promptChangePassword = async function() {
  const newPwd = prompt("Digite a nova senha de moderador (mínimo 4 caracteres):");
  if (!newPwd) return;
  if (newPwd.trim().length < 4) {
    alert("A senha deve ter pelo menos 4 caracteres.");
    return;
  }
  const hash = await sha256Hex(newPwd.trim());
  localStorage.setItem("ads_custom_moderator_hash", hash);
  showToast("🔑 Senha de moderador alterada com sucesso neste dispositivo!");
};

/* ==========================================================================
   17. CHECKLIST INTERATIVO DO FORMANDO
   ========================================================================== */
const CHECKLIST_ITEMS = [
  { id: "c1", title: "Abertura do Requerimento no CASA", desc: "Protocolo de colação de grau registrado no portal acadêmico Unilasalle." },
  { id: "c2", title: "Pacote Oficial da Formatura", desc: "Adesão ao pacote Standard com Quadro (R$ 1.200,00) via financeiro do CASA." },
  { id: "c3", title: "Presença Confirmada no Apitaço ADS", desc: "Segunda-feira (16/11) às 18h30 na Sala Google com apito próprio." },
  { id: "c4", title: "Voto no Modelo do Vídeo dos Familiares", desc: "Encerrada em 20/11 com vitória do Modelo Árvore (100% Digital). Envio de fotos no portal até 24/01." },
  { id: "c5", title: "Preparação para a Prova de Togas", desc: "Sábado 12/12 a partir das 09h no campus. Calça e calçados pretos. Até 8 convidados (sem pets)." },
  { id: "c6", title: "Música MP3 de Entrada Preparada", desc: "Arquivo MP3 de boa qualidade (160k+) cortado para entrada no palco (~30s)." },
  { id: "c7", title: "Foto Pessoal no Portal do Formando SP", desc: "Upload da foto de infância/família até dia 24/01/2027 no portal da produtora." }
];

function initChecklist() {
  const container = document.getElementById("checklist-container");
  if (!container) return;

  const savedStates = JSON.parse(localStorage.getItem("ads_checklist_states") || "{}");

  container.innerHTML = CHECKLIST_ITEMS.map(item => {
    const isDone = !!savedStates[item.id];
    return `
      <div class="check-item ${isDone ? 'done' : ''}" id="check-row-${item.id}" onclick="toggleCheckItem('${item.id}')">
        <input type="checkbox" id="check-${item.id}" ${isDone ? 'checked' : ''} onclick="event.stopPropagation(); toggleCheckItem('${item.id}')">
        <div class="check-item-text">
          <h5>${item.title}</h5>
          <p>${item.desc}</p>
        </div>
      </div>
    `;
  }).join("");

  updateChecklistProgress();
}

window.toggleCheckItem = function(id) {
  const checkbox = document.getElementById(`check-${id}`);
  const row = document.getElementById(`check-row-${id}`);
  if (!checkbox || !row) return;

  checkbox.checked = !checkbox.checked;
  row.classList.toggle("done", checkbox.checked);

  const savedStates = JSON.parse(localStorage.getItem("ads_checklist_states") || "{}");
  savedStates[id] = checkbox.checked;
  localStorage.setItem("ads_checklist_states", JSON.stringify(savedStates));

  updateChecklistProgress();
  if (checkbox.checked) {
    showToast("✅ Etapa concluída com sucesso!");
  }
};

function updateChecklistProgress() {
  const savedStates = JSON.parse(localStorage.getItem("ads_checklist_states") || "{}");
  const doneCount = CHECKLIST_ITEMS.filter(item => !!savedStates[item.id]).length;
  const total = CHECKLIST_ITEMS.length;
  const percent = Math.round((doneCount / total) * 100);

  const progressBar = document.getElementById("checklist-progress-bar");
  const progressText = document.getElementById("checklist-progress-text");

  if (progressBar) progressBar.style.width = `${percent}%`;
  if (progressText) progressText.textContent = `${percent}% Concluído (${doneCount} de ${total})`;
}

/* ==========================================================================
   18. SIMULADOR DE ORÇAMENTO DA FORMATURA
   ========================================================================== */
function calculateGraduationBudget() {
  const basePackage = 1200; // Standard com quadro
  const extrasEl = document.getElementById("calc-extras");
  const installmentsEl = document.getElementById("calc-installments");
  const totalDisplay = document.getElementById("calc-total-display");
  const installmentsDisplay = document.getElementById("calc-installments-display");

  const extras = extrasEl ? parseFloat(extrasEl.value) : 50;
  const installments = installmentsEl ? parseInt(installmentsEl.value) : 5;

  const total = basePackage + extras;
  const perInstallment = (total / installments).toFixed(2).replace(".", ",");
  const formattedTotal = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  if (totalDisplay) totalDisplay.textContent = formattedTotal;
  if (installmentsDisplay) {
    installmentsDisplay.textContent = installments === 1 
      ? "Valor integral à vista" 
      : `ou ${installments}x de R$ ${perInstallment}`;
  }
}
window.calculateGraduationBudget = calculateGraduationBudget;

/* ==========================================================================
   19. GERADOR DE BADGE DO FORMANDO ADS
   ========================================================================== */
function updateBadgePreview() {
  const input = document.getElementById("badge-name-input");
  const displayName = document.getElementById("badge-display-name");
  if (!displayName) return;
  const val = (input && typeof input.value === "string") ? input.value.trim().toUpperCase() : "";
  displayName.textContent = val || "FORMANDO ADS";
}
window.updateBadgePreview = updateBadgePreview;

window.copyBadgeShareText = function() {
  const input = document.getElementById("badge-name-input");
  const name = input && input.value.trim() ? input.value.trim() : "Formando";
  const text = `🎓 *CONCLUINTE ADS 2026/2 - UNILASALLE* 🚀\n\n` +
               `👤 Nome: ${name.toUpperCase()}\n` +
               `💻 Curso: Análise e Desenvolvimento de Sistemas\n` +
               `🏛 Instituição: Universidade La Salle (Canoas/RS)\n` +
               `🗓 Colação de Grau: Março/2027\n\n` +
               `Acompanhe todos os detalhes da nossa formatura no portal oficial:\n` +
               `https://comissao-ads-lasalle2026-2.github.io/Deploy-2026-Formatura/`;

  navigator.clipboard.writeText(text).then(() => {
    showToast("🎉 Texto do Card copiado para o WhatsApp!");
  }).catch(() => {
    showToast("Não foi possível copiar automaticamente.");
  });
};

/* ==========================================================================
   20. SISTEMA DE VOTAÇÃO E ENQUETES (VOTO ÚNICO COM GOOGLE SHEETS / LOCAL)
   ========================================================================== */
let currentPlacar = {
  total: 0,
  arvore: 0,
  cartaz: 0,
  pctArvore: 0,
  pctCartaz: 0
};

function loadStoredPlacar() {
  const savedPlacar = localStorage.getItem("ads_poll_placar");
  if (savedPlacar) {
    try {
      const p = JSON.parse(savedPlacar);
      if (p && typeof p.total === "number") return p;
    } catch(e) {}
  }

  // Se não há placar geral salvo, mas o formando já votou localmente neste aparelho:
  const savedVote = localStorage.getItem("ads_vote_familiares");
  if (savedVote) {
    try {
      const v = JSON.parse(savedVote);
      if (v && v.choice) {
        const isArvore = v.choice === "arvore";
        return {
          total: 1,
          arvore: isArvore ? 1 : 0,
          cartaz: isArvore ? 0 : 1,
          pctArvore: isArvore ? 100 : 0,
          pctCartaz: isArvore ? 0 : 100
        };
      }
    } catch(e) {}
  }

  // Placar oficial apurado e homologado pela SP Produtora (25/11)
  return {
    total: 33,
    arvore: 21,
    cartaz: 12,
    pctArvore: 64,
    pctCartaz: 36
  };
}

const OFFICIAL_VOTING_API_URL = "https://script.google.com/macros/s/AKfycbwacQ2PdSl5sZOD7qz2gC1PMUBR8Euw0PLmnWe0j6IzFXelQjH7sqKn-9xrDCFTYNo/exec";

function getVotingApiUrl() {
  const localUrl = localStorage.getItem("comissao_voting_api_url");
  if (localUrl && localUrl.trim().length > 0) return localUrl.trim();

  const dataObj = (typeof GRADUATION_DATA !== "undefined") ? GRADUATION_DATA : (typeof window !== "undefined" ? window.GRADUATION_DATA : null);
  if (dataObj && dataObj.meta && dataObj.meta.votingApiUrl && dataObj.meta.votingApiUrl.trim().length > 0) {
    return dataObj.meta.votingApiUrl.trim();
  }
  return OFFICIAL_VOTING_API_URL;
}

function initVotingSystem() {
  const cfgInput = document.getElementById("cfg-voting-script-url");
  const effectiveUrl = getVotingApiUrl();
  if (cfgInput) cfgInput.value = effectiveUrl;

  // Carrega placar persistente ou reconstrói a partir do voto do formando
  currentPlacar = loadStoredPlacar();

  // Verifica se o aluno já votou neste aparelho
  const savedVote = JSON.parse(localStorage.getItem("ads_vote_familiares") || "null");
  if (savedVote) {
    showVoteReceipt(savedVote.nome, savedVote.choice, savedVote.matricula);
  }

  // Renderiza imediatamente com porcentagens visíveis
  renderPlacarUI(currentPlacar);
  fetchCurrentPlacar();

  // Sincronização periódica automática em tempo real a cada 15 segundos
  if (!window._votingPollingInterval) {
    window._votingPollingInterval = setInterval(() => {
      fetchCurrentPlacar(false);
    }, 15000);
  }
}

window.refreshPlacarManually = async function() {
  const btn = document.querySelector(".btn-refresh-placar");
  if (btn) btn.classList.add("spinning");
  await fetchCurrentPlacar(true);
  if (btn) btn.classList.remove("spinning");
  showToast("📊 Placar atualizado com a Planilha Google!");
};

window.selectPollOption = function(choice) {
  document.querySelectorAll(".poll-option-card").forEach(c => c.classList.remove("selected"));
  const card = document.getElementById(`opt-card-${choice}`);
  const radio = document.getElementById(`radio-${choice}`);
  if (card) card.classList.add("selected");
  if (radio) radio.checked = true;
};

async function fetchCurrentPlacar(forceToast = false) {
  const apiUrl = getVotingApiUrl();
  const connBadge = document.getElementById("voting-cloud-status");

  if (!apiUrl) {
    if (connBadge) {
      connBadge.innerHTML = `<span style="color:var(--accent-amber); font-size:0.75rem;">⚠️ Modo Local (Planilha Google não vinculada no código)</span>`;
    }
    return;
  }

  try {
    const res = await fetch(`${apiUrl}?enqueteId=homenagem-familiares&t=${Date.now()}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.placar && typeof data.placar.total === "number") {
        currentPlacar = data.placar;
        localStorage.setItem("ads_poll_placar", JSON.stringify(currentPlacar));
        renderPlacarUI(currentPlacar);
      }
      if (connBadge) {
        connBadge.innerHTML = `<span style="color:var(--accent-emerald); font-size:0.75rem;">● Conectado à Planilha Oficial Google Drive</span>`;
      }
    }
  } catch (err) {
    console.warn("API de votação remota inacessível no momento, mantendo dados locais:", err);
  }
}

function renderPlacarUI(placar) {
  const pctArvore = document.getElementById("pct-arvore");
  const pctCartaz = document.getElementById("pct-cartaz");
  const fillArvore = document.getElementById("fill-arvore");
  const fillCartaz = document.getElementById("fill-cartaz");
  const totalVotes = document.getElementById("poll-total-votes");

  const arvore = (placar && placar.arvore) ? Number(placar.arvore) : 0;
  const cartaz = (placar && placar.cartaz) ? Number(placar.cartaz) : 0;
  const total = (placar && typeof placar.total === "number") ? Number(placar.total) : (arvore + cartaz);

  const pctA = total > 0 ? Math.round((arvore / total) * 100) : 0;
  const pctC = total > 0 ? (100 - pctA) : 0;

  if (pctArvore) {
    pctArvore.innerHTML = `<span class="poll-badge-pct arvore">${pctA}%</span><span class="poll-badge-count">(${arvore} ${arvore === 1 ? 'voto' : 'votos'})</span>`;
  }
  if (pctCartaz) {
    pctCartaz.innerHTML = `<span class="poll-badge-pct cartaz">${pctC}%</span><span class="poll-badge-count">(${cartaz} ${cartaz === 1 ? 'voto' : 'votos'})</span>`;
  }
  if (fillArvore) fillArvore.style.width = `${pctA}%`;
  if (fillCartaz) fillCartaz.style.width = `${pctC}%`;
  if (totalVotes) {
    totalVotes.innerHTML = total > 0 
      ? `Total computado: <strong style="color:var(--text-primary);">${total}</strong> formando${total === 1 ? '' : 's'}` 
      : `Aguardando primeiros votos da turma`;
  }
}

window.handleCastVote = async function(event) {
  event.preventDefault();

  const nameInput = document.getElementById("voter-name");
  const idInput = document.getElementById("voter-id");
  const choiceRadio = document.querySelector('input[name="poll_choice"]:checked');
  const btnSubmit = document.getElementById("btn-submit-vote");
  const statusMsg = document.getElementById("vote-status-msg");

  if (!nameInput || !idInput || !choiceRadio) return;

  const nome = nameInput.value.trim();
  const matricula = idInput.value.trim();
  const choice = choiceRadio.value;

  if (nome.length < 3 || matricula.length < 4) {
    showToast("⚠️ Preencha seu nome completo e matrícula válida.");
    return;
  }

  // Verifica se já votou localmente
  const savedVote = JSON.parse(localStorage.getItem("ads_vote_familiares") || "null");
  if (savedVote) {
    showToast("⚠️ Você já registrou seu voto nesta enquete!");
    return;
  }

  btnSubmit.disabled = true;
  btnSubmit.innerHTML = "⏳ Gravando voto...";
  if (statusMsg) statusMsg.textContent = "Validando dados...";

  const apiUrl = getVotingApiUrl();
  let apiSucceeded = false;

  if (apiUrl) {
    try {
      if (statusMsg) statusMsg.textContent = "Gravando na Planilha Google...";
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          enqueteId: "homenagem-familiares",
          nome: nome,
          matricula: matricula,
          voto: choice
        })
      });

      const result = await response.json();

      if (result.status === "duplicado") {
        alert(result.mensagem || "⚠️ Esta matrícula já registrou voto anteriormente.");
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = "🗳️ Confirmar Meu Voto";
        if (statusMsg) statusMsg.textContent = "";
        return;
      }

      if (result.placar) {
        currentPlacar = result.placar;
        apiSucceeded = true;
      }
    } catch (e) {
      console.warn("API remota indisponível, computando voto localmente:", e);
    }
  }

  // Se não foi computado pela API remota, computa localmente como fallback
  if (!apiSucceeded) {
    if (choice === "arvore") currentPlacar.arvore++;
    else currentPlacar.cartaz++;
    currentPlacar.total = currentPlacar.arvore + currentPlacar.cartaz;
    currentPlacar.pctArvore = Math.round((currentPlacar.arvore / currentPlacar.total) * 100);
    currentPlacar.pctCartaz = 100 - currentPlacar.pctArvore;
  }

  // Persiste tanto o voto quanto o placar atualizado
  localStorage.setItem("ads_vote_familiares", JSON.stringify({ nome, matricula, choice }));
  localStorage.setItem("ads_poll_placar", JSON.stringify(currentPlacar));

  renderPlacarUI(currentPlacar);
  showVoteReceipt(nome, choice, matricula);
  showToast("🎉 Parabéns! Seu voto oficial foi registrado com sucesso!");
};

function showVoteReceipt(nome, choice, matricula) {
  const form = document.getElementById("vote-form");
  const receipt = document.getElementById("vote-receipt");
  const receiptText = document.getElementById("vote-receipt-text");

  if (form) form.style.display = "none";
  if (receipt && receiptText) {
    const nomeModelo = choice === "arvore" ? "🌳 Modelo Árvore (Digital)" : "📜 Modelo Cartaz (Presencial)";
    receiptText.innerHTML = `
      <div style="font-size:0.95rem; line-height:1.6;">
        Olá, <strong>${nome}</strong> (Matrícula: <code>${matricula}</code>).<br>
        Seu voto oficial foi registrado para: <strong style="color:var(--accent-emerald);">${nomeModelo}</strong>.
      </div>
      <div style="margin-top:0.6rem; font-size:0.8rem; color:var(--text-secondary); display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <span style="background:rgba(16,185,129,0.2); color:var(--accent-emerald); padding:0.2rem 0.5rem; border-radius:var(--radius-sm); font-weight:700;">
          ✓ Voto Único Computado
        </span>
        <span>A porcentagem atualizada da turma está calculada no placar abaixo em tempo real.</span>
      </div>
    `;
    receipt.style.display = "block";
  }
}

window.resetLocalVote = function() {
  if (confirm("Deseja realmente limpar seu voto de teste deste navegador para testar a votação novamente?")) {
    localStorage.removeItem("ads_vote_familiares");
    localStorage.removeItem("ads_poll_placar");
    currentPlacar = { total: 0, arvore: 0, cartaz: 0, pctArvore: 0, pctCartaz: 0 };
    renderPlacarUI(currentPlacar);
    
    const form = document.getElementById("vote-form");
    const receipt = document.getElementById("vote-receipt");
    const btnSubmit = document.getElementById("btn-submit-vote");
    const statusMsg = document.getElementById("vote-status-msg");
    const nameInput = document.getElementById("voter-name");
    const idInput = document.getElementById("voter-id");
    
    if (form) form.style.display = "block";
    if (receipt) receipt.style.display = "none";
    if (btnSubmit) {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = "🗳️ Confirmar Meu Voto";
    }
    if (statusMsg) statusMsg.textContent = "";
    if (nameInput) nameInput.value = "";
    if (idInput) idInput.value = "";
    
    document.querySelectorAll(".poll-option-card").forEach(c => c.classList.remove("selected"));
    const radios = document.querySelectorAll('input[name="poll_choice"]');
    radios.forEach(r => r.checked = false);

    showToast("🔄 Voto de teste resetado! O formulário está pronto para um novo teste.");
  }
};

window.saveVotingApiUrl = function() {
  const input = document.getElementById("cfg-voting-script-url");
  if (!input) return;
  const url = input.value.trim();
  localStorage.setItem("comissao_voting_api_url", url);
  showToast("🔗 Conexão com Google Apps Script salva com sucesso!");
  fetchCurrentPlacar();
};
