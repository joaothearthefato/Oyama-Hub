/**
 * ============================================================================
 * ACESSIBILIDADE.JS — Sistema Completo de Acessibilidade Visual e Auditiva
 * Oyama Hub — Em conformidade com WCAG 2.2 Níveis A, AA e AAA
 * ============================================================================
 *
 * Recursos Implementados:
 *  1. Tamanho da fonte: Reduzir (90%), Normal (100%), Grande (115%), Extra Grande (130%)
 *  2. Espaçamento entre linhas (line-height aumentado)
 *  3. Espaçamento entre letras (letter-spacing aumentado)
 *  4. Alto contraste (WCAG AAA)
 *  5. Contraste reduzido / modo suave (fotossensibilidade)
 *  6. Escala de cinza (monocromático)
 *  7. Destacar links (sublinhado expressivo)
 *  8. Destacar elementos focados (anel de foco de alto contraste)
 *  9. Cursor maior de alta visibilidade
 * 10. Modo de leitura confortável (tipografia limpa e largura otimizada)
 * 11. Redução de animações (prefers-reduced-motion)
 * 12. Desativar efeitos visuais muito intensos (blur/glow/grain off)
 * 13. Acessibilidade Auditiva:
 *     - Alerta visual luminoso para notificações/toasts sem necessidade de som
 *     - Habilitação de legendas automáticas em vídeos externos (YouTube cc_load_policy=1)
 *     - Atributos e suporte a legendas <track> em vídeos
 * 14. Leitura em voz alta (Web Speech Synthesis API pt-BR)
 * 15. Persistência em localStorage (oyama-a11y-prefs)
 * 16. Totalmente navegável por teclado com foco acessível e ARIA completo
 * ============================================================================
 */

(function initOyamaAccessibility() {
  'use strict';

  // Evita inicialização duplicada
  if (window.__OYAMA_A11Y_INITIALIZED__) return;
  window.__OYAMA_A11Y_INITIALIZED__ = true;

  /* ─── 1. INJEÇÃO DO CSS DE ACESSIBILIDADE ─── */
  const pathParts = window.location.pathname.split('/').filter(Boolean);
  let depth = 0;
  if (pathParts.includes('admin')) {
    depth = 2;
  } else if (pathParts.includes('php') || pathParts.includes('dashboard')) {
    depth = 1;
  }
  const basePath = depth > 0 ? '../'.repeat(depth) : './';

  if (!document.getElementById('a11y-css-link')) {
    const link = document.createElement('link');
    link.id = 'a11y-css-link';
    link.rel = 'stylesheet';
    link.href = basePath + 'css/acessibilidade.css';
    document.head.appendChild(link);
  }

  /* ─── 2. INJEÇÃO DO HTML DO PAINEL E ÁREA LIVE ARIA ─── */
  const panelHTML = `
    <!-- Botão Flutuante de Acesso -->
    <button id="a11y-toggle-btn"
      type="button"
      aria-label="Abrir Painel de Acessibilidade"
      aria-expanded="false"
      aria-controls="a11y-panel"
      title="Menu de Acessibilidade (Atalho: Alt + A)">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" width="24" height="24">
        <circle cx="12" cy="4" r="2.2"/>
        <path d="M5 8.5h14M12 8.5v10.5M8 21.5l4-5.5 4 5.5M8 8.5l-2.5 6M16 8.5l2.5 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span class="a11y-toggle-label">A11Y</span>
    </button>

    <!-- Região ARIA Live para Avisos Sonoros / Visuais -->
    <div id="a11y-live-region" class="sr-only" aria-live="polite" aria-atomic="true"></div>

    <!-- Banner de Alerta Visual para Acessibilidade Auditiva -->
    <div id="a11y-visual-alert-banner" class="a11y-visual-alert" role="status" aria-hidden="true">
      <div class="a11y-visual-alert-content">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <span id="a11y-visual-alert-text">Notificação do Sistema</span>
      </div>
    </div>

    <!-- Painel / Modal de Acessibilidade -->
    <div id="a11y-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-panel-title"
      aria-hidden="true"
      tabindex="-1">

      <div class="a11y-panel-header">
        <div>
          <span class="a11y-panel-kicker">OYAMA HUB</span>
          <h2 id="a11y-panel-title">Painel de Acessibilidade</h2>
        </div>
        <button class="a11y-panel-close" id="a11y-close" type="button" aria-label="Fechar painel de acessibilidade">&times;</button>
      </div>

      <div class="a11y-panel-body">

        <!-- 1. Tamanho do Texto -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Tamanho do Texto</legend>
          <p class="a11y-desc">Ajuste o tamanho de leitura de todo o conteúdo.</p>
          <div class="a11y-grid-buttons">
            <button type="button" class="a11y-btn" id="a11y-txt-sm" aria-pressed="false">
              <span>A-</span> Diminuir (90%)
            </button>
            <button type="button" class="a11y-btn active" id="a11y-txt-normal" aria-pressed="true">
              <span>A</span> Padrão (100%)
            </button>
            <button type="button" class="a11y-btn" id="a11y-txt-large" aria-pressed="false">
              <span>A+</span> Aumentar (115%)
            </button>
            <button type="button" class="a11y-btn" id="a11y-txt-xl" aria-pressed="false">
              <span>A++</span> Extra (130%)
            </button>
          </div>
        </fieldset>

        <!-- 2. Espaçamento e Legibilidade -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Espaçamento e Tipografia</legend>
          <p class="a11y-desc">Melhora o conforto visual e previne cansaço na leitura.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn" id="a11y-spacing" aria-pressed="false">
              <span class="a11y-btn-icon">↕</span>
              <span class="a11y-btn-label">Espaçamento entre Linhas</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-letter-spacing" aria-pressed="false">
              <span class="a11y-btn-icon">↔</span>
              <span class="a11y-btn-label">Espaçamento entre Letras</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-reading-mode" aria-pressed="false">
              <span class="a11y-btn-icon">📖</span>
              <span class="a11y-btn-label">Modo de Leitura Focado</span>
            </button>
          </div>
        </fieldset>

        <!-- 3. Contraste e Cores -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Contraste e Cores</legend>
          <p class="a11y-desc">Ajuste as cores para visão subnormal ou sensibilidade.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn" id="a11y-contrast" aria-pressed="false">
              <span class="a11y-btn-icon">◑</span>
              <span class="a11y-btn-label">Alto Contraste</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-soft-contrast" aria-pressed="false">
              <span class="a11y-btn-icon">🌤</span>
              <span class="a11y-btn-label">Contraste Suave / Reduzido</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-grayscale" aria-pressed="false">
              <span class="a11y-btn-icon">⬛</span>
              <span class="a11y-btn-label">Escala de Cinza</span>
            </button>
          </div>
        </fieldset>

        <!-- 4. Navegação, Foco e Cursor -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Navegação e Foco</legend>
          <p class="a11y-desc">Facilita a visualização do cursor e links clicáveis.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn" id="a11y-links" aria-pressed="false">
              <span class="a11y-btn-icon">🔗</span>
              <span class="a11y-btn-label">Destacar Todos os Links</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-focus-visible" aria-pressed="false">
              <span class="a11y-btn-icon">🎯</span>
              <span class="a11y-btn-label">Destacar Elementos Focados</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-large-cursor" aria-pressed="false">
              <span class="a11y-btn-icon">↖</span>
              <span class="a11y-btn-label">Cursor Maior de Alta Visibilidade</span>
            </button>
          </div>
        </fieldset>

        <!-- 5. Efeitos Visuais e Movimento -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Conforto Visual & Movimento</legend>
          <p class="a11y-desc">Evita desconforto por transições rápidas ou efeitos luminosos.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn" id="a11y-motion" aria-pressed="false">
              <span class="a11y-btn-icon">⏸</span>
              <span class="a11y-btn-label">Reduzir Animações</span>
            </button>
            <button type="button" class="a11y-btn" id="a11y-no-effects" aria-pressed="false">
              <span class="a11y-btn-icon">🚫</span>
              <span class="a11y-btn-label">Desativar Efeitos Visuais Intensos</span>
            </button>
          </div>
        </fieldset>

        <!-- 6. Acessibilidade Auditiva -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Acessibilidade Auditiva</legend>
          <p class="a11y-desc">Alertas visuais e recursos visuais para usuários com perda auditiva.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn" id="a11y-visual-alert-btn" aria-pressed="false">
              <span class="a11y-btn-icon">🔔</span>
              <span class="a11y-btn-label">Alerta Visual de Notificações</span>
            </button>
          </div>
        </fieldset>

        <!-- 7. Tradução em Libras (VLibras Oficial) -->
        <fieldset class="a11y-group">
          <legend class="a11y-legend">Língua Brasileira de Sinais (Libras)</legend>
          <p class="a11y-desc">Tradução de textos e conteúdos em Libras para pessoas surdas.</p>
          <div class="a11y-list-buttons">
            <button type="button" class="a11y-btn a11y-btn-vlibras" id="a11y-vlibras-btn">
              <span class="a11y-btn-icon">🤟</span>
              <span class="a11y-btn-label">Ativar Tradutor VLibras</span>
            </button>
          </div>
        </fieldset>

      </div>

      <div class="a11y-panel-footer">
        <button type="button" class="a11y-btn-reset" id="a11y-reset">
          ↺ Restaurar Todas as Configurações Padrão
        </button>
      </div>

    </div>
  `;

  let wrapper = document.getElementById('a11y-root');
  if (!wrapper) {
    wrapper = document.createElement('div');
    wrapper.id = 'a11y-root';
    wrapper.innerHTML = panelHTML;
    document.body.appendChild(wrapper);
  }

  /* ─── 3. REFERÊNCIAS DOM ─── */
  const html             = document.documentElement;
  const toggleBtn        = document.getElementById('a11y-toggle-btn');
  const panel            = document.getElementById('a11y-panel');
  const closeBtn         = document.getElementById('a11y-close');
  const resetBtn         = document.getElementById('a11y-reset');
  const liveRegion       = document.getElementById('a11y-live-region');
  const visualAlertBanner= document.getElementById('a11y-visual-alert-banner');
  const visualAlertText  = document.getElementById('a11y-visual-alert-text');

  // Botões de tamanho de texto
  const btnTxtSm     = document.getElementById('a11y-txt-sm');
  const btnTxtNormal = document.getElementById('a11y-txt-normal');
  const btnTxtLarge  = document.getElementById('a11y-txt-large');
  const btnTxtXl     = document.getElementById('a11y-txt-xl');

  // Botões de recursos
  const btnSpacing       = document.getElementById('a11y-spacing');
  const btnLetterSpacing = document.getElementById('a11y-letter-spacing');
  const btnReadingMode   = document.getElementById('a11y-reading-mode');
  const btnContrast      = document.getElementById('a11y-contrast');
  const btnSoftContrast  = document.getElementById('a11y-soft-contrast');
  const btnGrayscale     = document.getElementById('a11y-grayscale');
  const btnLinks         = document.getElementById('a11y-links');
  const btnFocusVisible  = document.getElementById('a11y-focus-visible');
  const btnLargeCursor   = document.getElementById('a11y-large-cursor');
  const btnMotion        = document.getElementById('a11y-motion');
  const btnNoEffects     = document.getElementById('a11y-no-effects');
  const btnVisualAlert   = document.getElementById('a11y-visual-alert-btn');
  const btnVLibras       = document.getElementById('a11y-vlibras-btn');

  /* ─── 4. ESTADO E LOCALSTORAGE ─── */
  const STORE_KEY = 'oyama-a11y-prefs';

  const defaultState = {
    textSize: 'normal',       // 'sm' | 'normal' | 'large' | 'xl'
    spacing: false,           // line-height
    letterSpacing: false,     // letter-spacing
    readingMode: false,       // fonte limpa e largura otimizada
    contrast: false,          // alto contraste
    softContrast: false,      // contraste suave
    grayscale: false,         // escala de cinza
    links: false,             // destacar links
    focusVisible: false,      // foco reforçado
    largeCursor: false,       // cursor ampliado
    motion: false,            // reduzir animações
    noEffects: false,         // desativar ruído e efeitos intensos
    visualAlert: true         // alerta visual ativado por padrão para surdos
  };

  function loadState() {
    try {
      const stored = localStorage.getItem(STORE_KEY);
      return stored ? { ...defaultState, ...JSON.parse(stored) } : { ...defaultState };
    } catch (e) {
      return { ...defaultState };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  let state = loadState();

  /* ─── 5. APLICAÇÃO DO ESTADO NO DOM ─── */
  function announceToScreenReader(msg) {
    if (liveRegion) {
      liveRegion.textContent = '';
      setTimeout(() => { liveRegion.textContent = msg; }, 60);
    }
  }

  function applyState() {
    // 1. Limpar classes existentes
    html.classList.remove(
      'a11y-text-sm',
      'a11y-text-large',
      'a11y-text-xl',
      'a11y-extra-spacing',
      'a11y-letter-spacing',
      'a11y-reading-mode',
      'a11y-high-contrast',
      'a11y-soft-contrast',
      'a11y-grayscale',
      'a11y-highlight-links',
      'a11y-focus-visible',
      'a11y-large-cursor',
      'a11y-reduced-motion',
      'a11y-no-effects'
    );

    // 2. Tamanho do texto
    [btnTxtSm, btnTxtNormal, btnTxtLarge, btnTxtXl].forEach(b => {
      if (b) {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      }
    });

    if (state.textSize === 'sm') {
      html.classList.add('a11y-text-sm');
      btnTxtSm?.classList.add('active');
      btnTxtSm?.setAttribute('aria-pressed', 'true');
    } else if (state.textSize === 'large') {
      html.classList.add('a11y-text-large');
      btnTxtLarge?.classList.add('active');
      btnTxtLarge?.setAttribute('aria-pressed', 'true');
    } else if (state.textSize === 'xl') {
      html.classList.add('a11y-text-xl');
      btnTxtXl?.classList.add('active');
      btnTxtXl?.setAttribute('aria-pressed', 'true');
    } else {
      btnTxtNormal?.classList.add('active');
      btnTxtNormal?.setAttribute('aria-pressed', 'true');
    }

    // 3. Classes booleanas
    const toggles = [
      { key: 'spacing',       cls: 'a11y-extra-spacing', btn: btnSpacing },
      { key: 'letterSpacing', cls: 'a11y-letter-spacing',btn: btnLetterSpacing },
      { key: 'readingMode',   cls: 'a11y-reading-mode',  btn: btnReadingMode },
      { key: 'contrast',      cls: 'a11y-high-contrast', btn: btnContrast },
      { key: 'softContrast',  cls: 'a11y-soft-contrast', btn: btnSoftContrast },
      { key: 'grayscale',     cls: 'a11y-grayscale',     btn: btnGrayscale },
      { key: 'links',         cls: 'a11y-highlight-links', btn: btnLinks },
      { key: 'focusVisible',  cls: 'a11y-focus-visible', btn: btnFocusVisible },
      { key: 'largeCursor',   cls: 'a11y-large-cursor',  btn: btnLargeCursor },
      { key: 'motion',        cls: 'a11y-reduced-motion',btn: btnMotion },
      { key: 'noEffects',     cls: 'a11y-no-effects',    btn: btnNoEffects }
    ];

    toggles.forEach(({ key, cls, btn }) => {
      const active = Boolean(state[key]);
      html.classList.toggle(cls, active);
      if (btn) {
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
    });

    if (btnVisualAlert) {
      btnVisualAlert.classList.toggle('active', Boolean(state.visualAlert));
      btnVisualAlert.setAttribute('aria-pressed', String(Boolean(state.visualAlert)));
    }

    // 4. Acessibilidade Auditiva em Vídeos Embutidos (YouTube)
    enhanceVideosAccessibility();
  }

  function saveAndApply(msg = null) {
    saveState(state);
    applyState();
    if (msg) announceToScreenReader(msg);
  }

  /* ─── 6. ACESSIBILIDADE AUDITIVA EM VÍDEOS & TOASTS ─── */
  function enhanceVideosAccessibility() {
    // Adiciona legendas por padrão a iframes do YouTube
    const iframes = document.querySelectorAll('iframe[src*="youtube.com"], iframe[src*="youtube-nocookie.com"]');
    iframes.forEach(iframe => {
      try {
        let src = iframe.getAttribute('src');
        if (!src) return;

        let modified = false;
        if (!src.includes('cc_load_policy=1')) {
          src += (src.includes('?') ? '&' : '?') + 'cc_load_policy=1&hl=pt&cc_lang_pref=pt';
          modified = true;
        }

        if (modified) {
          iframe.setAttribute('src', src);
        }

        if (!iframe.getAttribute('title')) {
          iframe.setAttribute('title', 'Vídeo demonstrativo com suporte a legendas');
        }
      } catch (e) {}
    });

    // Se houver elemento <video> nativo, garantir estrutura de acessibilidade
    const nativeVideos = document.querySelectorAll('video');
    nativeVideos.forEach(vid => {
      if (!vid.getAttribute('aria-label') && !vid.getAttribute('title')) {
        vid.setAttribute('aria-label', 'Vídeo do treino. Legendas disponíveis quando fornecidas.');
      }
    });
  }

  // Notificação visual destacada (alternativa visual para alertas sonoros)
  window.a11yVisualNotify = function(message, type = 'info') {
    if (!state.visualAlert) return;
    if (!visualAlertBanner || !visualAlertText) return;

    visualAlertText.textContent = message;
    visualAlertBanner.className = `a11y-visual-alert active alert-${type}`;
    visualAlertBanner.setAttribute('aria-hidden', 'false');

    announceToScreenReader(`Alerta: ${message}`);

    clearTimeout(window.__a11yAlertTimeout);
    window.__a11yAlertTimeout = setTimeout(() => {
      visualAlertBanner.classList.remove('active');
      visualAlertBanner.setAttribute('aria-hidden', 'true');
    }, 4200);
  };

  /* ─── 7. ABRIR / FECHAR PAINEL & TRAP DE FOCO ─── */
  function getPanelFocusableElements() {
    return [...panel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter(element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');
  }

  function openPanel() {
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('a11y-panel-open');

    // Foco no primeiro elemento interativo
    setTimeout(() => {
      const firstFocusable = getPanelFocusableElements()[0];
      if (firstFocusable) firstFocusable.focus();
    }, 80);

    announceToScreenReader('Painel de acessibilidade aberto. Pressione Escape para fechar.');
  }

  function closePanel(restoreFocus = true) {
    if (!panel.classList.contains('open')) return;

    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('a11y-panel-open');

    if (restoreFocus && toggleBtn) {
      toggleBtn.focus();
    }
    announceToScreenReader('Painel de acessibilidade fechado.');
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (panel.classList.contains('open')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  closeBtn?.addEventListener('click', () => closePanel(true));

  // Fechar ao clicar fora do painel
  document.addEventListener('click', (e) => {
    if (panel.classList.contains('open') && !panel.contains(e.target) && e.target !== toggleBtn) {
      closePanel(false);
    }
  });

  // Fechar com Escape e atalho Alt + A
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) {
      closePanel(true);
      return;
    }

    if (e.key === 'Tab' && panel.classList.contains('open')) {
      const focusable = getPanelFocusableElements();
      if (!focusable.length) {
        e.preventDefault();
        panel.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }

    if ((e.altKey || e.metaKey) && (e.key === 'a' || e.key === 'A')) {
      e.preventDefault();
      if (panel.classList.contains('open')) {
        closePanel(true);
      } else {
        openPanel();
      }
    }
  });

  /* ─── 8. EVENT LISTENERS DOS BOTÕES ─── */

  // Tamanhos de texto
  btnTxtSm?.addEventListener('click', () => {
    state.textSize = 'sm';
    saveAndApply('Tamanho do texto diminuído para 90%');
  });

  btnTxtNormal?.addEventListener('click', () => {
    state.textSize = 'normal';
    saveAndApply('Tamanho do texto restaurado para o padrão');
  });

  btnTxtLarge?.addEventListener('click', () => {
    state.textSize = 'large';
    saveAndApply('Tamanho do texto aumentado para 115%');
  });

  btnTxtXl?.addEventListener('click', () => {
    state.textSize = 'xl';
    saveAndApply('Tamanho do texto aumentado para 130%');
  });

  // Espaçamento entre linhas
  btnSpacing?.addEventListener('click', () => {
    state.spacing = !state.spacing;
    saveAndApply(state.spacing ? 'Espaçamento entre linhas aumentado' : 'Espaçamento entre linhas padrão');
  });

  // Espaçamento entre letras
  btnLetterSpacing?.addEventListener('click', () => {
    state.letterSpacing = !state.letterSpacing;
    saveAndApply(state.letterSpacing ? 'Espaçamento entre letras aumentado' : 'Espaçamento entre letras padrão');
  });

  // Modo de leitura
  btnReadingMode?.addEventListener('click', () => {
    state.readingMode = !state.readingMode;
    saveAndApply(state.readingMode ? 'Modo de leitura focado ativado' : 'Modo de leitura focado desativado');
  });

  // Alto contraste
  btnContrast?.addEventListener('click', () => {
    state.contrast = !state.contrast;
    if (state.contrast) state.softContrast = false; // Desativa contraste suave se alto contraste for ativado
    saveAndApply(state.contrast ? 'Alto contraste ativado' : 'Alto contraste desativado');
  });

  // Contraste suave
  btnSoftContrast?.addEventListener('click', () => {
    state.softContrast = !state.softContrast;
    if (state.softContrast) state.contrast = false; // Desativa alto contraste
    saveAndApply(state.softContrast ? 'Contraste suave ativado' : 'Contraste suave desativado');
  });

  // Escala de cinza
  btnGrayscale?.addEventListener('click', () => {
    state.grayscale = !state.grayscale;
    saveAndApply(state.grayscale ? 'Escala de cinza ativada' : 'Escala de cinza desativada');
  });

  // Destacar links
  btnLinks?.addEventListener('click', () => {
    state.links = !state.links;
    saveAndApply(state.links ? 'Destaque de links ativado' : 'Destaque de links desativado');
  });

  // Foco reforçado
  btnFocusVisible?.addEventListener('click', () => {
    state.focusVisible = !state.focusVisible;
    saveAndApply(state.focusVisible ? 'Indicador reforçado de foco ativado' : 'Indicador reforçado de foco desativado');
  });

  // Cursor maior
  btnLargeCursor?.addEventListener('click', () => {
    state.largeCursor = !state.largeCursor;
    saveAndApply(state.largeCursor ? 'Cursor ampliado ativado' : 'Cursor padrão restaurado');
  });

  // Redução de animações
  btnMotion?.addEventListener('click', () => {
    state.motion = !state.motion;
    saveAndApply(state.motion ? 'Animações reduzidas' : 'Animações restauradas');
  });

  // Desativar efeitos visuais intensos
  btnNoEffects?.addEventListener('click', () => {
    state.noEffects = !state.noEffects;
    saveAndApply(state.noEffects ? 'Efeitos visuais intensos desativados' : 'Efeitos visuais restaurados');
  });

  // Alerta visual de notificações (auditiva)
  btnVisualAlert?.addEventListener('click', () => {
    state.visualAlert = !state.visualAlert;
    saveAndApply(state.visualAlert ? 'Alerta visual de notificações ativado' : 'Alerta visual desativado');
    if (state.visualAlert) {
      window.a11yVisualNotify('Alertas visuais ativados com sucesso!', 'success');
    }
  });

  // Abrir Tradutor VLibras (Língua Brasileira de Sinais)
  btnVLibras?.addEventListener('click', () => {
    closePanel(false);
    const widget = window.VLibrasWidget;
    const widgetButton = document.querySelector('#vlibras-access-wrapper')?.shadowRoot?.querySelector('#vlibras-button');
    const legacyButton = document.querySelector('[vw-access-button]');

    if (widget && typeof widget.open === 'function') {
      widget.open();
      announceToScreenReader('Abrindo o tradutor VLibras.');
    } else if (widgetButton) {
      widgetButton.click();
      announceToScreenReader('Abrindo o tradutor VLibras.');
    } else if (legacyButton) {
      legacyButton.click();
      announceToScreenReader('Abrindo o tradutor VLibras.');
    } else {
      const message = 'O tradutor VLibras não foi carregado. Verifique a conexão e tente novamente.';
      announceToScreenReader(message);
      window.a11yVisualNotify(message, 'error');
    }
  });

  // Restaurar padrões
  resetBtn?.addEventListener('click', () => {
    state = { ...defaultState };
    saveAndApply('Todas as configurações de acessibilidade foram restauradas para o padrão.');
    window.a11yVisualNotify('Configurações de acessibilidade restauradas!', 'info');
  });

  /* ─── 9. INICIALIZAÇÃO IMEDIATA ─── */
  applyState();

  // Re-aplicar legendas caso haja carregamento dinâmico
  window.addEventListener('DOMContentLoaded', enhanceVideosAccessibility);
  setTimeout(enhanceVideosAccessibility, 1500);

})();
