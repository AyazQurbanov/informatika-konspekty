const STORAGE_THEME = 'infa-site-theme';
const STORAGE_DONE = 'infa-site-done';
const STORAGE_SCALE = 'infa-site-font-scale';
const STORAGE_FESTIVE = 'infa-site-festive';

const SUN_ICON = '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const MOON_ICON = '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const CHECK_ICON = '<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, val: string): void {
  try {
    localStorage.setItem(key, val);
  } catch {}
}

function getDoneSet(): Set<string> {
  try {
    const arr = JSON.parse(safeGet(STORAGE_DONE) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveDoneSet(set: Set<string>): void {
  safeSet(STORAGE_DONE, JSON.stringify([...set]));
}

function syncSidebarProgress(): void {
  const done = getDoneSet();
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.sidebar-nav a[data-topic-id]')];
  let doneCount = 0;

  links.forEach((a) => {
    const id = a.dataset.topicId || '';
    const isDone = done.has(id);
    if (isDone) doneCount++;
    const icon = a.querySelector<HTMLElement>('.nav-done-icon');
    if (icon) icon.style.display = isDone ? 'inline-flex' : 'none';
  });

  const total = links.length;
  const countEl = document.getElementById('progressCount');
  const fillEl = document.getElementById('progressFill');
  if (countEl) countEl.textContent = `${doneCount} из ${total}`;
  if (fillEl) fillEl.style.transform = `scaleX(${total ? doneCount / total : 0})`;
}

function initTheme(): void {
  const btn = document.getElementById('themeBtn');
  if (!btn) return;

  const isDark = () => {
    const explicit = document.documentElement.dataset.theme;
    if (explicit) return explicit === 'dark';
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  };

  const sync = () => {
    const dark = isDark();
    btn.innerHTML = `${dark ? SUN_ICON : MOON_ICON}<span>${dark ? 'Светлая' : 'Тёмная'}</span>`;
    btn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
  };

  sync();
  btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    safeSet(STORAGE_THEME, next);
    sync();
  });
}

function initFestive(): void {
  const btn = document.getElementById('festiveBtn');
  const canvas = document.getElementById('snowCanvas') as HTMLCanvasElement | null;
  if (!btn) return;

  const reducedMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId: number | null = null;
  let flakes: Array<{ x: number; y: number; r: number; vy: number; drift: number; phase: number; cross: boolean }> = [];
  let w = 0;
  let h = 0;

  const isActive = () => document.documentElement.dataset.festive === 'on';
  const isDarkTheme = () => {
    const explicit = document.documentElement.dataset.theme;
    if (explicit) return explicit === 'dark';
    return Boolean(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  };

  const resizeCanvas = () => {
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
        cross: Math.random() > 0.48,
      }));
    }
  };

  const drawFrame = (step: boolean) => {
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
  };

  const stopSnow = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, w, h);
    }
  };

  const startSnow = () => {
    if (!canvas || !isActive()) return;
    resizeCanvas();
    if (reducedMotionQuery && reducedMotionQuery.matches) {
      drawFrame(false);
      return;
    }
    if (rafId !== null) return;
    const tick = () => {
      if (!isActive() || document.hidden) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  };

  const sync = () => {
    const active = isActive();
    btn.classList.toggle('btn-festive-active', active);
    btn.setAttribute('aria-pressed', String(active));
    const label = active ? 'Отключить новогоднее оформление' : 'Включить новогоднее оформление';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    if (active) startSnow();
    else stopSnow();
  };

  const saved = safeGet(STORAGE_FESTIVE);
  if (saved === 'off') delete document.documentElement.dataset.festive;
  else document.documentElement.dataset.festive = 'on';

  sync();

  btn.addEventListener('click', () => {
    const nextOn = !isActive();
    if (nextOn) {
      document.documentElement.dataset.festive = 'on';
      safeSet(STORAGE_FESTIVE, 'on');
    } else {
      delete document.documentElement.dataset.festive;
      safeSet(STORAGE_FESTIVE, 'off');
    }
    sync();
  });

  window.addEventListener(
    'resize',
    () => {
      if (isActive()) {
        resizeCanvas();
        if (reducedMotionQuery && reducedMotionQuery.matches) drawFrame(false);
      }
    },
    { passive: true }
  );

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

function initFontScale(): void {
  const steps = [0.92, 1, 1.1, 1.2];
  const saved = parseFloat(safeGet(STORAGE_SCALE) || '1');
  let idx = steps.indexOf(saved);
  if (idx === -1) idx = 1;

  const decBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-font-action="dec"]')];
  const incBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-font-action="inc"]')];

  const apply = () => {
    document.documentElement.style.setProperty('--read-scale', String(steps[idx]));
    safeSet(STORAGE_SCALE, String(steps[idx]));
    decBtns.forEach((b) => {
      b.disabled = idx === 0;
    });
    incBtns.forEach((b) => {
      b.disabled = idx === steps.length - 1;
    });
  };

  apply();
  decBtns.forEach((b) =>
    b.addEventListener('click', () => {
      if (idx > 0) {
        idx--;
        apply();
      }
    })
  );
  incBtns.forEach((b) =>
    b.addEventListener('click', () => {
      if (idx < steps.length - 1) {
        idx++;
        apply();
      }
    })
  );
}

function initDrawer(): void {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const menuBtn = document.getElementById('menuBtn');
  const closeBtn = document.getElementById('closeSidebarBtn');
  if (!sidebar || !overlay || !menuBtn) return;

  const open = () => {
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.classList.add('drawer-open');
    menuBtn.setAttribute('aria-expanded', 'true');
  };

  const close = () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('drawer-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) close();
    else open();
  });
  closeBtn?.addEventListener('click', close);
  overlay.addEventListener('click', close);
  sidebar.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest('a')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) close();
  });
}

function initScrollEnhancements(): void {
  const topBtn = document.getElementById('backToTop');
  const progressBar = document.getElementById('readProgressBar');
  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        topBtn?.classList.toggle('visible', y > 420);
        if (progressBar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
          progressBar.style.transform = `scaleX(${ratio})`;
        }
        ticking = false;
      });
    },
    { passive: true }
  );

  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initTopicPageFeatures(): void {
  // 1. Recall Mode
  const recallBtn = document.getElementById('recallBtn');
  const revealAllBtn = document.getElementById('revealAllBtn');

  const syncRecallA11y = () => {
    const active = document.body.classList.contains('recall-mode');
    document.querySelectorAll('.recall').forEach((el) => {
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
  };

  if (recallBtn) {
    recallBtn.addEventListener('click', () => {
      const active = document.body.classList.toggle('recall-mode');
      recallBtn.classList.toggle('btn-active', active);
      recallBtn.setAttribute('aria-pressed', String(active));
      document.querySelectorAll('.recall.revealed').forEach((el) => el.classList.remove('revealed'));
      if (revealAllBtn) revealAllBtn.textContent = 'Показать всё';
      syncRecallA11y();
    });

    const toggleFragment = (target: Element) => {
      const revealed = target.classList.toggle('revealed');
      target.setAttribute('aria-expanded', String(revealed));
    };

    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      const target = (e.target as Element | null)?.closest('.recall');
      if (target) toggleFragment(target);
    });

    document.addEventListener('keydown', (e) => {
      if (!document.body.classList.contains('recall-mode')) return;
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const target = (e.target as Element | null)?.closest('.recall');
      if (target) {
        e.preventDefault();
        toggleFragment(target);
      }
    });
  }

  revealAllBtn?.addEventListener('click', () => {
    const hidden = [...document.querySelectorAll('.recall')];
    const anyHidden = hidden.some((el) => !el.classList.contains('revealed'));
    hidden.forEach((el) => {
      el.classList.toggle('revealed', anyHidden);
      if (document.body.classList.contains('recall-mode')) {
        el.setAttribute('aria-expanded', String(anyHidden));
      }
    });
    revealAllBtn.textContent = anyHidden ? 'Скрыть обратно' : 'Показать всё';
  });

  // 2. Done toggle button on topic page
  const doneBtn = document.getElementById('toggleDoneBtn');
  if (doneBtn) {
    const topicId = doneBtn.dataset.topicId || '';
    const renderDoneState = (isDone: boolean) => {
      doneBtn.classList.toggle('btn-done', isDone);
      doneBtn.innerHTML = isDone ? `${CHECK_ICON}<span>Изучено</span>` : 'Отметить изученной';
    };
    renderDoneState(getDoneSet().has(topicId));

    doneBtn.addEventListener('click', () => {
      const set = getDoneSet();
      const nowDone = !set.has(topicId);
      if (nowDone) set.add(topicId);
      else set.delete(topicId);
      saveDoneSet(set);
      renderDoneState(nowDone);
      syncSidebarProgress();
    });
  }

  // 3. Quiz expand/collapse all
  const toggleQuizBtn = document.getElementById('toggleAllQuizBtn');
  toggleQuizBtn?.addEventListener('click', () => {
    const items = [...document.querySelectorAll<HTMLDetailsElement>('.quiz-item')];
    const anyClosed = items.some((d) => !d.open);
    items.forEach((d) => {
      d.open = anyClosed;
    });
    toggleQuizBtn.textContent = anyClosed ? 'Свернуть все' : 'Раскрыть все';
  });

  // 4. TOC smooth scroll + Scroll-Spy
  document.querySelectorAll<HTMLAnchorElement>('a[data-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('data-scroll') || '';
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const mob = a.closest('details.mobile-toc') as HTMLDetailsElement | null;
      if (mob) mob.open = false;
    });
  });

  const tocLinks = [...document.querySelectorAll<HTMLAnchorElement>('.toc-list a[data-scroll]')];
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const linkMap = new Map(tocLinks.map((a) => [a.getAttribute('data-scroll') || '', a]));
    const sections = [...linkMap.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const setActive = (id: string) => {
      tocLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('data-scroll') === id));
    };

    if (sections[0]) setActive(sections[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initFestive();
  initFontScale();
  initDrawer();
  initScrollEnhancements();
  syncSidebarProgress();
  initTopicPageFeatures();

  document.getElementById('printBtn')?.addEventListener('click', () => window.print());
});
