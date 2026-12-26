window.TOPICS = window.TOPICS || [];
window.registerTopic = function (topic) {
  window.TOPICS.push(topic);
};

(function () {
  const STORAGE_THEME = 'infa-site-theme';
  const STORAGE_DONE = 'infa-site-done';
  const STORAGE_SCALE = 'infa-site-font-scale';
  const STORAGE_FESTIVE = 'infa-site-festive';

  const ICONS = {
    book: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><rect x="3" y="4" width="18" height="16"/><line x1="9" y1="4" x2="9" y2="20"/><line x1="13" y1="9" x2="17" y2="9"/><line x1="13" y1="13" x2="17" y2="13"/></svg>',
    check: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    sun: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    chevLeft: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    chevDown: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    arrowRight: '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>'
  };

  let activeCategoryFilter = 'ALL';
  let scrollSpyObserver = null;

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {}
  }

  function getDoneSet() {
    try {
      return new Set(JSON.parse(safeStorageGet(STORAGE_DONE) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    safeStorageSet(STORAGE_DONE, JSON.stringify([...set]));
  }

  function stripHtml(html) {
    if (typeof DOMParser !== 'undefined') {
      const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
      return (doc.body && doc.body.textContent ? doc.body.textContent : '').replace(/\s+/g, ' ').trim();
    }
    return String(html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function pluralRu(n, one, few, many) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function getSortedTopics() {
    return [...window.TOPICS].sort((a, b) => (a.order || 999) - (b.order || 999));
  }

  function groupByCategory(topics) {
    const map = new Map();
    topics.forEach(t => {
      const cat = t.category || 'Информатика';
      if (!map.has(cat)) map.set(cat, []);
      map.get(cat).push(t);
    });
    return map;
  }

  function syncRecallA11y() {
    const active = document.body.classList.contains('recall-mode');
    document.querySelectorAll('.recall').forEach(el => {
      if (active) {
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
        el.setAttribute('aria-expanded', String(el.classList.contains('revealed')));
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-expanded');
      }
    });
  }

  function initTheme() {
    const btn = document.getElementById('themeBtn');

    function isDark() {
      const explicit = document.documentElement.dataset.theme;
      if (explicit) return explicit === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function sync() {
      const dark = isDark();
      btn.innerHTML = `${dark ? ICONS.sun : ICONS.moon}<span>${dark ? 'Светлая' : 'Тёмная'}</span>`;
      btn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    }

    sync();
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      safeStorageSet(STORAGE_THEME, next);
      sync();
    });
  }

  function initFestive() {
    const btn = document.getElementById('festiveBtn');
    const canvas = document.getElementById('snowCanvas');
    if (!btn) return;

    const reducedMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = null;
    let flakes = [];
    let w = 0;
    let h = 0;

    function isActive() {
      return document.documentElement.dataset.festive === 'on';
    }

    function isDarkTheme() {
      const explicit = document.documentElement.dataset.theme;
      if (explicit) return explicit === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function resizeCanvas() {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = w < 640 ? 14 : 26;
      if (flakes.length !== targetCount) {
        flakes = Array.from({ length: targetCount }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.5 + Math.random() * 2,
          vy: 0.35 + Math.random() * 0.55,
          drift: 0.2 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          cross: Math.random() > 0.48
        }));
      }
    }

    function drawFrame(step) {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      const dark = isDarkTheme();
      const fillPrimary = dark ? 'rgba(152, 193, 240, 0.32)' : 'rgba(29, 75, 122, 0.22)';
      const fillSecondary = dark ? 'rgba(237, 241, 245, 0.22)' : 'rgba(27, 90, 56, 0.2)';

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (step) {
          f.y += f.vy;
          f.phase += 0.012;
          f.x += Math.sin(f.phase) * f.drift;
          if (f.y > h + 8) {
            f.y = -8;
            f.x = Math.random() * w;
          }
          if (f.x < -8) f.x = w + 8;
          else if (f.x > w + 8) f.x = -8;
        }

        ctx.fillStyle = f.cross ? fillPrimary : fillSecondary;
        const x = Math.round(f.x);
        const y = Math.round(f.y);
        if (f.cross) {
          const s = Math.round(f.r);
          ctx.fillRect(x - s, y, s * 2 + 1, 1);
          ctx.fillRect(x, y - s, 1, s * 2 + 1);
        } else {
          const s = Math.max(2, Math.round(f.r));
          ctx.fillRect(x, y, s, s);
        }
      }
    }

    function stopSnow() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, w, h);
      }
    }

    function startSnow() {
      if (!canvas || !isActive()) return;
      resizeCanvas();
      if (reducedMotionQuery && reducedMotionQuery.matches) {
        drawFrame(false);
        return;
      }
      if (rafId !== null) return;
      function tick() {
        if (!isActive() || document.hidden) {
          rafId = null;
          return;
        }
        drawFrame(true);
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function sync() {
      const active = isActive();
      btn.classList.toggle('btn-festive-active', active);
      btn.setAttribute('aria-pressed', String(active));
      const label = active ? 'Отключить новогоднее оформление' : 'Включить новогоднее оформление';
      btn.setAttribute('aria-label', label);
      btn.title = label;
      if (active) startSnow();
      else stopSnow();
    }

    const saved = safeStorageGet(STORAGE_FESTIVE);
    if (saved === 'off') delete document.documentElement.dataset.festive;
    else document.documentElement.dataset.festive = 'on';

    sync();

    btn.addEventListener('click', () => {
      const nextOn = !isActive();
      if (nextOn) {
        document.documentElement.dataset.festive = 'on';
        safeStorageSet(STORAGE_FESTIVE, 'on');
      } else {
        delete document.documentElement.dataset.festive;
        safeStorageSet(STORAGE_FESTIVE, 'off');
      }
      sync();
    });

    window.addEventListener('resize', () => {
      if (isActive()) {
        resizeCanvas();
        if (reducedMotionQuery && reducedMotionQuery.matches) drawFrame(false);
      }
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (!isActive()) return;
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startSnow();
      }
    });
  }

  function initFontScale() {
    const steps = [0.92, 1, 1.1, 1.2];
    let saved = parseFloat(safeStorageGet(STORAGE_SCALE) || '1');
    let idx = steps.indexOf(saved);
    if (idx === -1) idx = 1;

    const decBtns = [...document.querySelectorAll('[data-font-action="dec"]')];
    const incBtns = [...document.querySelectorAll('[data-font-action="inc"]')];

    function apply() {
      document.documentElement.style.setProperty('--read-scale', String(steps[idx]));
      safeStorageSet(STORAGE_SCALE, String(steps[idx]));
      decBtns.forEach(b => { b.disabled = idx === 0; });
      incBtns.forEach(b => { b.disabled = idx === steps.length - 1; });
    }

    apply();
    decBtns.forEach(b => b.addEventListener('click', () => { if (idx > 0) { idx--; apply(); } }));
    incBtns.forEach(b => b.addEventListener('click', () => { if (idx < steps.length - 1) { idx++; apply(); } }));
  }

  function initRecall() {
    const btn = document.getElementById('recallBtn');
    btn.addEventListener('click', () => {
      const active = document.body.classList.toggle('recall-mode');
      btn.classList.toggle('btn-active', active);
      btn.setAttribute('aria-pressed', String(active));
      document.querySelectorAll('.recall.revealed').forEach(el => el.classList.remove('revealed'));
      const revealAllBtn = document.getElementById('revealAllBtn');
      if (revealAllBtn) revealAllBtn.textContent = 'Показать всё';
      syncRecallA11y();
    });

    function toggleFragment(target) {
      const revealed = target.classList.toggle('revealed');
      target.setAttribute('aria-expanded', String(revealed));
    }

    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      const target = e.target.closest('.recall');
      if (target) toggleFragment(target);
    });

    document.addEventListener('keydown', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = e.target.closest('.recall');
      if (target) {
        e.preventDefault();
        toggleFragment(target);
      }
    });
  }

  function initDrawer() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeSidebarBtn');
    const mobileSearchBtn = document.getElementById('mobileSearchBtn');
    const searchInput = document.getElementById('searchInput');

    function open() {
      sidebar.classList.add('open');
      overlay.classList.add('open');
      document.body.classList.add('drawer-open');
      menuBtn.setAttribute('aria-expanded', 'true');
    }

    function close() {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
      document.body.classList.remove('drawer-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('open')) close();
      else open();
    });

    if (mobileSearchBtn) {
      mobileSearchBtn.addEventListener('click', () => {
        open();
        setTimeout(() => { searchInput.focus(); }, 60);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && sidebar.classList.contains('open') && searchInput.value.trim()) {
          close();
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);
    sidebar.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) close();
    });
  }

  function initScrollEnhancements() {
    const topBtn = document.getElementById('backToTop');
    const progressBar = document.getElementById('readProgressBar');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (topBtn) topBtn.classList.toggle('visible', y > 420);
        if (progressBar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          progressBar.style.transform = `scaleX(${ratio})`;
        }
        ticking = false;
      });
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  function initKeyboardShortcuts() {
    const searchInput = document.getElementById('searchInput');
    document.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';
      if ((e.key === '/' && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }

  function wrapTables() {
    document.querySelectorAll('#app table').forEach(tbl => {
      if (tbl.parentElement && tbl.parentElement.classList.contains('table-scroll')) return;
      const wrap = document.createElement('div');
      wrap.className = 'table-scroll';
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });
  }

  function setupScrollSpy() {
    if (scrollSpyObserver) {
      scrollSpyObserver.disconnect();
      scrollSpyObserver = null;
    }
    const tocLinks = [...document.querySelectorAll('.toc-list a[data-scroll]')];
    if (!tocLinks.length || !('IntersectionObserver' in window)) return;

    const linkMap = new Map(tocLinks.map(a => [a.getAttribute('data-scroll'), a]));
    const sections = [...linkMap.keys()].map(id => document.getElementById(id)).filter(Boolean);

    function setActive(id) {
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('data-scroll') === id));
    }

    if (sections[0]) setActive(sections[0].id);

    scrollSpyObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    }, { rootMargin: '-80px 0px -65% 0px', threshold: 0 });

    sections.forEach(sec => scrollSpyObserver.observe(sec));
  }

  function renderSidebar(activeId) {
    const nav = document.getElementById('sidebarNav');
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);

    let html = `<a href="#home" class="nav-home ${!activeId ? 'active' : ''}">${ICONS.book}<span>Все темы курса</span></a>`;

    grouped.forEach((items, cat) => {
      html += `<div class="nav-group"><div class="nav-group-label">${escapeHtml(cat)}</div>`;
      items.forEach(t => {
        const isActive = t.id === activeId;
        const isDone = done.has(t.id);
        html += `
          <a href="#${encodeURIComponent(t.id)}" class="nav-link ${isActive ? 'active' : ''}">
            <span>${escapeHtml(t.title)}</span>
            ${isDone ? `<span class="nav-done-icon" aria-label="Изучено">${ICONS.check}</span>` : ''}
          </a>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html;

    const total = topics.length;
    const doneCount = topics.filter(t => done.has(t.id)).length;
    document.getElementById('progressCount').textContent = `${doneCount} из ${total}`;
    document.getElementById('progressFill').style.transform = `scaleX(${total ? doneCount / total : 0})`;
  }

  function renderHome() {
    const topics = getSortedTopics();
    const done = getDoneSet();
    const grouped = groupByCategory(topics);
    const doneCount = topics.filter(t => done.has(t.id)).length;
    const totalQuiz = topics.reduce((sum, t) => sum + (t.quiz ? t.quiz.length : 0), 0);
    const nextTopic = topics.find(t => !done.has(t.id)) || topics[0];
    const topicIndexMap = new Map(topics.map((t, i) => [t.id, String(i + 1).padStart(2, '0')]));

    const ctaLabel = doneCount === 0
      ? `Начать: «${nextTopic.title}»`
      : doneCount === topics.length
        ? 'Повторить курс с начала'
        : `Продолжить: «${nextTopic.title}»`;

    document.title = 'Справочник по информатике — Конспекты';
    document.getElementById('breadcrumb').innerHTML = `<strong>Все темы курса</strong>`;
    const recallBtn = document.getElementById('recallBtn');
    recallBtn.style.display = 'none';
    document.body.classList.remove('recall-mode');
    recallBtn.classList.remove('btn-active');
    recallBtn.setAttribute('aria-pressed', 'false');

    const categories = [...grouped.keys()];
    if (activeCategoryFilter !== 'ALL' && !grouped.has(activeCategoryFilter)) {
      activeCategoryFilter = 'ALL';
    }

    const filterHtml = categories.length > 1 ? `
      <div class="filter-strip" role="tablist" aria-label="Фильтр по разделам">
        <button type="button" role="tab" aria-selected="${activeCategoryFilter === 'ALL'}" class="filter-pill ${activeCategoryFilter === 'ALL' ? 'active' : ''}" data-cat="ALL"><span>Все разделы</span><span class="filter-count">${topics.length}</span></button>
        ${categories.map(cat => `
          <button type="button" role="tab" aria-selected="${activeCategoryFilter === cat}" class="filter-pill ${activeCategoryFilter === cat ? 'active' : ''}" data-cat="${escapeHtml(cat)}"><span>${escapeHtml(cat)}</span><span class="filter-count">${grouped.get(cat).length}</span></button>
        `).join('')}
      </div>
    ` : '';

    let sectionsHtml = '';
    grouped.forEach((items, cat) => {
      if (activeCategoryFilter !== 'ALL' && activeCategoryFilter !== cat) return;
      sectionsHtml += `
        <section class="catalog-section">
          <div class="catalog-section-head">
            <h2>${escapeHtml(cat)}</h2>
            <span class="catalog-count">${items.length} ${pluralRu(items.length, 'тема', 'темы', 'тем')}</span>
          </div>
          <div class="topic-list">
            ${items.map(t => {
              const isDone = done.has(t.id);
              const idxCode = topicIndexMap.get(t.id) || '00';
              return `
                <a class="topic-row-card" href="#${encodeURIComponent(t.id)}">
                  <span class="topic-row-index" aria-hidden="true">${idxCode}</span>
                  <div class="topic-row-main">
                    <div class="topic-row-top">
                      <span class="topic-row-title">${escapeHtml(t.title)}</span>
                      ${isDone ? `<span class="status-pill-done">${ICONS.check}<span>Изучено</span></span>` : ''}
                    </div>
                    <p class="topic-row-summary">${escapeHtml(t.summary || '')}</p>
                  </div>
                  <div class="topic-row-meta">
                    <span class="meta-stat">Разделов: <strong>${(t.sections || []).length}</strong></span>
                    <span class="meta-stat">Вопросов: <strong>${(t.quiz || []).length}</strong></span>
                    <span class="topic-row-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
                  </div>
                </a>`;
            }).join('')}
          </div>
        </section>
      `;
    });

    const pct = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;

    document.getElementById('app').innerHTML = `
      <section class="home-header">
        <h1>Справочник по информатике</h1>
        <p class="home-lead">Конспекты, схемы, таблицы, формулы, горячие клавиши и самопроверка: информация, системы счисления, кодирование, моделирование, Hardware, Software, Windows, Word, Excel и Access. Нажми <kbd>/</kbd> для быстрого поиска.</p>
        <div class="home-action-bar">
          <div class="home-cta-row">
            ${nextTopic ? `<a class="btn btn-primary" href="#${encodeURIComponent(nextTopic.id)}"><span>${escapeHtml(ctaLabel)}</span>${ICONS.arrowRight}</a>` : ''}
          </div>
          <div class="home-progress-inline" aria-label="Прогресс освоения курса">
            <div class="home-progress-text">
              <span>Изучено <strong>${doneCount} / ${topics.length}</strong> (${pct}%)</span>
              <span class="home-progress-sep" aria-hidden="true">·</span>
              <span>${grouped.size} ${pluralRu(grouped.size, 'раздел', 'раздела', 'разделов')}</span>
              <span class="home-progress-sep" aria-hidden="true">·</span>
              <span>${totalQuiz} ${pluralRu(totalQuiz, 'вопрос', 'вопроса', 'вопросов')}</span>
            </div>
            <div class="home-progress-track" aria-hidden="true">
              <div class="home-progress-fill" style="transform: scaleX(${topics.length ? doneCount / topics.length : 0});"></div>
            </div>
          </div>
        </div>
      </section>
      ${filterHtml}
      ${sectionsHtml}
    `;

    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        activeCategoryFilter = pill.getAttribute('data-cat');
        renderHome();
      });
    });

    const bar = document.getElementById('readProgressBar');
    if (bar) bar.style.transform = 'scaleX(0)';
  }

  function renderTopic(topicId) {
    const topics = getSortedTopics();
    const idx = topics.findIndex(t => t.id === topicId);
    if (idx === -1) {
      renderHome();
      return;
    }

    const topic = topics[idx];
    const done = getDoneSet();
    const isDone = done.has(topic.id);

    document.title = `${topic.title} — Информатика`;
    document.getElementById('breadcrumb').innerHTML =
      `<a href="#home">Все темы</a><span class="crumb-sep" aria-hidden="true">/</span><span>${escapeHtml(topic.category || 'Информатика')}</span><span class="crumb-sep" aria-hidden="true">/</span><strong>${escapeHtml(topic.title)}</strong>`;
    document.getElementById('recallBtn').style.display = 'inline-flex';

    const tocEntries = (topic.sections || []).map(s => ({
      id: `sec-${s.id}`,
      label: s.shortTitle || s.title
    }));
    if (topic.quiz && topic.quiz.length) {
      tocEntries.push({ id: 'sec-quiz', label: 'Быстрая самопроверка' });
    }

    const tocDesktopHtml = `
      <aside class="toc-aside" aria-label="Оглавление конспекта">
        <div class="toc-heading">На этой странице</div>
        <ul class="toc-list">
          ${tocEntries.map(item => `<li><a href="#${encodeURIComponent(item.id)}" data-scroll="${escapeHtml(item.id)}">${escapeHtml(item.label)}</a></li>`).join('')}
        </ul>
      </aside>
    `;

    const tocMobileHtml = `
      <details class="mobile-toc">
        <summary><span>Содержание конспекта (${tocEntries.length})</span>${ICONS.chevDown}</summary>
        <div class="mobile-toc-list">
          ${tocEntries.map(item => `<a href="#${encodeURIComponent(item.id)}" data-scroll="${escapeHtml(item.id)}">${escapeHtml(item.label)}</a>`).join('')}
        </div>
      </details>
    `;

    const sectionsHtml = (topic.sections || []).map(s => `
      <section class="doc-section" id="sec-${escapeHtml(s.id)}">
        <h2>${escapeHtml(s.title)}</h2>
        ${s.html}
      </section>
    `).join('');

    const quizHtml = (topic.quiz && topic.quiz.length) ? `
      <section class="doc-section" id="sec-quiz">
        <div class="quiz-head">
          <h2>Быстрая самопроверка</h2>
          <button type="button" class="btn" id="toggleAllQuizBtn">Раскрыть все</button>
        </div>
        ${topic.quiz.map((item, i) => `
          <details class="quiz-item">
            <summary><span class="quiz-q-text"><span class="quiz-num">${String(i + 1).padStart(2, '0')}</span><span>${item.q}</span></span></summary>
            <div class="quiz-answer">${item.a}</div>
          </details>
        `).join('')}
      </section>
    ` : '';

    const prevTopic = idx > 0 ? topics[idx - 1] : null;
    const nextTopic = idx < topics.length - 1 ? topics[idx + 1] : null;
    const footerNav = (prevTopic || nextTopic) ? `
      <nav class="topic-footer-nav" aria-label="Переход между темами">
        ${prevTopic ? `<a class="pager-link prev" href="#${encodeURIComponent(prevTopic.id)}"><span class="pager-dir">${ICONS.chevLeft}<span>Предыдущая тема</span></span><span class="pager-title">${escapeHtml(prevTopic.title)}</span></a>` : '<div></div>'}
        ${nextTopic ? `<a class="pager-link next" href="#${encodeURIComponent(nextTopic.id)}"><span class="pager-dir"><span>Следующая тема</span>${ICONS.chevRight}</span><span class="pager-title">${escapeHtml(nextTopic.title)}</span></a>` : ''}
      </nav>
    ` : '';

    document.getElementById('app').innerHTML = `
      <div class="reading-grid">
        <article class="article-col">
          <div class="recall-banner" role="status">
            <span><strong>Режим повторения включён:</strong> ключевые термины, характеристики и команды скрыты. Нажимай на скрытые фрагменты, чтобы проверить себя.</span>
            <button type="button" class="btn" id="revealAllBtn">Показать всё</button>
          </div>

          <header class="topic-header">
            <div class="topic-header-top">
              <h1>${escapeHtml(topic.title)}</h1>
              <button type="button" class="btn ${isDone ? 'btn-done' : ''}" id="toggleDoneBtn">
                ${isDone ? `${ICONS.check}<span>Изучено</span>` : 'Отметить изученной'}
              </button>
            </div>
            ${topic.definitionHtml ? `<p class="definition-box">${topic.definitionHtml}</p>` : ''}
          </header>

          ${tocMobileHtml}
          ${sectionsHtml}
          ${quizHtml}
          ${footerNav}
        </article>
        ${tocDesktopHtml}
      </div>
    `;

    document.querySelectorAll('a[data-scroll]').forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const el = document.getElementById(a.getAttribute('data-scroll'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const mob = a.closest('details.mobile-toc');
        if (mob) mob.open = false;
      });
    });

    const doneBtn = document.getElementById('toggleDoneBtn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        const set = getDoneSet();
        const nowDone = !set.has(topic.id);
        if (nowDone) set.add(topic.id);
        else set.delete(topic.id);
        saveDoneSet(set);
        renderSidebar(topic.id);
        doneBtn.classList.toggle('btn-done', nowDone);
        doneBtn.innerHTML = nowDone ? `${ICONS.check}<span>Изучено</span>` : 'Отметить изученной';
      });
    }

    const revealAllBtn = document.getElementById('revealAllBtn');
    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        const hidden = [...document.querySelectorAll('.recall')];
        const anyHidden = hidden.some(el => !el.classList.contains('revealed'));
        hidden.forEach(el => {
          el.classList.toggle('revealed', anyHidden);
          if (document.body.classList.contains('recall-mode')) {
            el.setAttribute('aria-expanded', String(anyHidden));
          }
        });
        revealAllBtn.textContent = anyHidden ? 'Скрыть обратно' : 'Показать всё';
      });
    }

    const toggleQuizBtn = document.getElementById('toggleAllQuizBtn');
    if (toggleQuizBtn) {
      toggleQuizBtn.addEventListener('click', () => {
        const items = [...document.querySelectorAll('.quiz-item')];
        const anyClosed = items.some(d => !d.open);
        items.forEach(d => { d.open = anyClosed; });
        toggleQuizBtn.textContent = anyClosed ? 'Свернуть все' : 'Раскрыть все';
      });
    }

    wrapTables();
    setupScrollSpy();
    syncRecallA11y();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      route();
      return;
    }

    const topics = getSortedTopics();
    const matches = [];

    topics.forEach(t => {
      const fullText = [
        t.title,
        t.category || '',
        t.summary || '',
        stripHtml(t.definitionHtml || ''),
        ...(t.tags || []),
        ...(t.sections || []).map(s => s.title + ' ' + stripHtml(s.html))
      ].join(' — ');

      const lower = fullText.toLowerCase();
      const pos = lower.indexOf(q);
      if (pos !== -1) {
        const start = Math.max(0, pos - 70);
        const end = Math.min(fullText.length, pos + q.length + 120);
        const rawSlice = fullText.slice(start, end);
        const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        const highlighted = rawSlice
          .split(re)
          .map((part, i) => (i % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)))
          .join('');
        const snippet = (start > 0 ? '…' : '') + highlighted + (end < fullText.length ? '…' : '');
        matches.push({ topic: t, snippet });
      }
    });

    document.getElementById('breadcrumb').innerHTML = `<strong>Поиск: «${escapeHtml(query)}»</strong>`;
    document.getElementById('recallBtn').style.display = 'none';

    const listHtml = matches.length
      ? `<div class="search-results-list">${matches.map(m => `
          <a class="search-result-item" href="#${encodeURIComponent(m.topic.id)}">
            <div class="search-result-head">
              <span class="search-result-title">${escapeHtml(m.topic.title)}</span>
              <span class="search-result-cat">${escapeHtml(m.topic.category || 'Информатика')}</span>
            </div>
            <p class="search-result-snippet">${m.snippet}</p>
          </a>`).join('')}</div>`
      : `<div class="empty-state">
           <h3>Ничего не нашлось по запросу «${escapeHtml(query)}»</h3>
           <p>Попробуй ввести термин, расширение или клавишу (например: «RAM», «кластер», «Ctrl + J», «TeamViewer», «Prolog»).</p>
           <button type="button" class="btn" id="emptyResetBtn">Вернуться к темам</button>
         </div>`;

    document.getElementById('app').innerHTML = `
      <div class="search-results-head">
        <h2>Результаты поиска <span class="search-count">${matches.length}</span></h2>
        <button type="button" class="btn" id="clearSearchBtn">Сбросить поиск</button>
      </div>
      ${listHtml}
    `;

    const clear = () => {
      document.getElementById('searchInput').value = '';
      route();
    };
    document.getElementById('clearSearchBtn').addEventListener('click', clear);
    const emptyReset = document.getElementById('emptyResetBtn');
    if (emptyReset) emptyReset.addEventListener('click', clear);
  }

  function route() {
    let hash = '';
    try {
      hash = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    } catch {
      hash = '';
    }
    if (!hash || hash === 'home') {
      renderSidebar(null);
      renderHome();
    } else {
      renderSidebar(hash);
      renderTopic(hash);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initFestive();
    initFontScale();
    initRecall();
    initDrawer();
    initScrollEnhancements();
    initKeyboardShortcuts();

    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
      if (searchInput.value.trim()) renderSearch(searchInput.value);
      else route();
    });

    window.addEventListener('hashchange', () => {
      searchInput.value = '';
      route();
    });

    route();
  });
})();
