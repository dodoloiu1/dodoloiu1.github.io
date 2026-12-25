(() => {
  'use strict';

  const state = {
    lang: 'en',
    theme: document.documentElement.dataset.theme || 'light',
    category: 'all',
    query: '',
    activeProjectId: null,
    craftSelection: [],
    discovered: new Set()
  };

  try {
    const savedLang = localStorage.getItem('razvan-fun-lang');
    if (savedLang === 'en' || savedLang === 'ro') state.lang = savedLang;
    const savedTheme = localStorage.getItem('razvan-fun-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;
    const saved = JSON.parse(localStorage.getItem('razvan-fun-craft') || '[]');
    if (Array.isArray(saved)) saved.forEach((k) => state.discovered.add(k));
  } catch (_) {}

  const t = () => I18N[state.lang];

  const els = {
    langToggle: document.getElementById('lang-toggle'),
    themeToggle: document.getElementById('theme-toggle'),
    heroTitle: document.getElementById('hero-title'),
    heroSub: document.getElementById('hero-sub'),
    surpriseLabel: document.getElementById('surprise-label'),
    filterGroup: document.getElementById('filter-group'),
    grid: document.getElementById('projects-grid'),
    count: document.getElementById('project-count'),
    search: document.getElementById('search-input'),
    emptyState: document.getElementById('empty-state'),
    emptyText: document.getElementById('empty-text'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    surpriseBtn: document.getElementById('surprise-btn'),
    wordmark: document.getElementById('wordmark'),
    craftSub: document.getElementById('craft-sub'),
    aboutTitle: document.getElementById('about-title'),
    aboutDesc: document.getElementById('about-desc'),
    aboutProfileBtn: document.getElementById('about-profile-btn'),
    aboutReposBtn: document.getElementById('about-repos-btn'),
    footerRight: document.getElementById('footer-right'),
    // Modal
    backdrop: document.getElementById('modal-backdrop'),
    modalClose: document.getElementById('modal-close'),
    modalPreview: document.getElementById('modal-preview'),
    modalCategory: document.getElementById('modal-category'),
    modalLang: document.getElementById('modal-lang'),
    modalYear: document.getElementById('modal-year'),
    modalTitle: document.getElementById('modal-title'),
    modalDesc: document.getElementById('modal-desc'),
    modalDemo: document.getElementById('modal-demo'),
    modalRepo: document.getElementById('modal-repo'),
    modalPrev: document.getElementById('modal-prev'),
    modalNext: document.getElementById('modal-next'),
    modalHint: document.getElementById('modal-hint'),
    // Craft
    slotA: document.getElementById('slot-a'),
    slotB: document.getElementById('slot-b'),
    craftResult: document.getElementById('craft-result'),
    craftIngredients: document.getElementById('craft-ingredients'),
    craftProgress: document.getElementById('craft-progress'),
    craftClear: document.getElementById('craft-clear'),
    // Confetti
    confettiCanvas: document.getElementById('confetti-canvas')
  };

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('razvan-fun-theme', theme);
    } catch (_) {}
    els.themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? t().themeToLight : t().themeToDark
    );
  }

  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });

    els.langToggle.textContent = dict.langSwitch;
    els.langToggle.setAttribute('aria-label', dict.langAria);
    els.themeToggle.setAttribute(
      'aria-label',
      state.theme === 'dark' ? dict.themeToLight : dict.themeToDark
    );

    els.heroTitle.textContent = dict.heroTitle;
    els.heroSub.innerHTML = dict.heroSub;
    els.surpriseLabel.textContent = dict.surprise;
    els.search.placeholder = dict.searchPlaceholder;
    els.emptyText.textContent = dict.emptyText;
    els.resetFiltersBtn.textContent = dict.resetFilters;
    els.craftSub.textContent = dict.craftSub;
    els.craftClear.textContent = dict.craftClear;
    els.aboutTitle.textContent = dict.aboutTitle;
    els.aboutDesc.innerHTML = dict.aboutDesc;
    els.aboutProfileBtn.textContent = dict.aboutProfile;
    els.aboutReposBtn.textContent = dict.aboutRepos;
    els.footerRight.textContent = dict.footerRight;
    els.modalDemo.textContent = dict.openLive;
    els.modalRepo.textContent = dict.viewRepo;
    els.modalPrev.textContent = dict.prev;
    els.modalNext.textContent = dict.next;
    els.modalHint.textContent = dict.hint;
    els.modalClose.setAttribute('aria-label', dict.closeAria);

    renderFilters();
    renderGrid();
    renderCraft();
    if (state.activeProjectId) openModal(state.activeProjectId, false);
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.short.en.toLowerCase().includes(q) ||
        p.short.ro.toLowerCase().includes(q) ||
        p.desc.en.toLowerCase().includes(q) ||
        p.desc.ro.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q)
      );
    });
  }

  function buildMediaElement(project, isModal) {
    const wrap = document.createElement('div');
    wrap.style.width = '100%';
    wrap.style.height = '100%';
    wrap.style.display = 'flex';
    wrap.style.alignItems = 'center';
    wrap.style.justifyContent = 'center';

    if (project.shot) {
      const img = document.createElement('img');
      img.className = 'tile-shot';
      img.src = project.shot;
      img.alt = `${project.title} landing page`;
      img.loading = isModal ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        wrap.innerHTML = `<div class="tile-art">${project.svg}</div>`;
      });
      wrap.appendChild(img);
    } else {
      wrap.innerHTML = `<div class="tile-art">${project.svg}</div>`;
    }
    return wrap;
  }

  function renderFilters() {
    els.filterGroup.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (state.category === cat.id ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.category === cat.id ? 'true' : 'false');
      btn.textContent = cat.label[state.lang];
      btn.addEventListener('click', () => {
        state.category = cat.id;
        renderFilters();
        renderGrid();
      });
      els.filterGroup.appendChild(btn);
    });
  }

  function renderGrid() {
    const dict = t();
    const list = getFilteredProjects();
    els.grid.innerHTML = '';

    els.count.textContent =
      list.length === 1 ? dict.countOne : dict.countMany(list.length);

    if (list.length === 0) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    list.forEach((project) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'project-card';
      card.setAttribute('aria-label', `${project.title} — ${project.short[state.lang]}`);

      const frame = document.createElement('div');
      frame.className = 'tile-frame';
      frame.style.background = project.bg;

      if (project.demo) {
        const dot = document.createElement('span');
        dot.className = 'tile-live-dot';
        dot.textContent = dict.liveBadge;
        frame.appendChild(dot);
      }

      frame.appendChild(buildMediaElement(project, false));

      const title = document.createElement('h3');
      title.className = 'card-title';
      title.textContent = project.title;

      const sub = document.createElement('p');
      sub.className = 'card-sub';
      sub.textContent = project.short[state.lang];

      card.append(frame, title, sub);
      card.addEventListener('click', () => openModal(project.id, true));
      els.grid.appendChild(card);
    });
  }

  function openModal(projectId, moveFocus) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;

    els.modalPreview.style.background = project.bg;
    els.modalPreview.innerHTML = '';
    els.modalPreview.appendChild(buildMediaElement(project, true));

    els.modalCategory.textContent = project.categoryLabel[state.lang];
    els.modalLang.textContent = project.language;
    els.modalYear.textContent = `· ${project.year}`;
    els.modalTitle.textContent = project.title;
    els.modalDesc.textContent = project.desc[state.lang];
    els.modalRepo.href = project.repo;

    if (project.demo) {
      els.modalDemo.href = project.demo;
      els.modalDemo.hidden = false;
    } else {
      els.modalDemo.hidden = true;
    }

    els.backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (moveFocus) els.modalClose.focus();
  }

  function closeModal() {
    state.activeProjectId = null;
    els.backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function stepModal(delta) {
    if (!state.activeProjectId) return;
    const list = getFilteredProjects();
    const pool = list.length ? list : PROJECTS;
    const idx = pool.findIndex((p) => p.id === state.activeProjectId);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    openModal(pool[nextIdx].id, true);
  }

  function launchConfetti(originX, originY) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ['#2563eb', '#ef4444', '#facc15', '#16a34a', '#a855f7', '#fb923c'];
    const x0 = originX ?? window.innerWidth / 2;
    const y0 = originY ?? 120;
    const particles = Array.from({ length: 42 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 6;
      return {
        x: x0,
        y: y0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.5,
        size: 5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1
      };
    });

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vrot;
        p.life -= 0.018;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    requestAnimationFrame(tick);
  }

  function renderCraft() {
    const dict = t();
    const total = Object.keys(CRAFT_RECIPES).length;
    els.craftProgress.textContent = dict.craftProgress(state.discovered.size, total);

    const [aId, bId] = state.craftSelection;
    const ingA = CRAFT_INGREDIENTS.find((i) => i.id === aId);
    const ingB = CRAFT_INGREDIENTS.find((i) => i.id === bId);

    els.slotA.textContent = ingA ? ingA.label[state.lang] : dict.slotA;
    els.slotA.dataset.empty = ingA ? 'false' : 'true';
    els.slotB.textContent = ingB ? ingB.label[state.lang] : dict.slotB;
    els.slotB.dataset.empty = ingB ? 'false' : 'true';

    els.craftResult.className = 'craft-result';
    els.craftResult.disabled = true;
    els.craftResult.onclick = null;

    if (ingA && ingB) {
      const key = [aId, bId].sort().join('+');
      const recipe = CRAFT_RECIPES[key];
      if (recipe) {
        els.craftResult.textContent = recipe.result;
        els.craftResult.classList.add('found');
        els.craftResult.disabled = false;
        els.craftResult.onclick = () => openModal(recipe.projectId, true);
        if (!state.discovered.has(key)) {
          state.discovered.add(key);
          try {
            localStorage.setItem('razvan-fun-craft', JSON.stringify([...state.discovered]));
          } catch (_) {}
          const rect = els.craftResult.getBoundingClientRect();
          launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
          els.craftProgress.textContent = dict.craftProgress(state.discovered.size, total);
        }
      } else {
        els.craftResult.textContent = dict.craftMiss;
        els.craftResult.classList.add('miss');
      }
    } else {
      els.craftResult.textContent = '?';
    }

    els.craftIngredients.innerHTML = '';
    CRAFT_INGREDIENTS.forEach((ing) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'ingredient-btn' + (state.craftSelection.includes(ing.id) ? ' selected' : '');
      btn.textContent = ing.label[state.lang];
      btn.addEventListener('click', () => {
        const idx = state.craftSelection.indexOf(ing.id);
        if (idx !== -1) {
          state.craftSelection.splice(idx, 1);
        } else if (state.craftSelection.length < 2) {
          state.craftSelection.push(ing.id);
        } else {
          state.craftSelection = [state.craftSelection[1], ing.id];
        }
        renderCraft();
      });
      els.craftIngredients.appendChild(btn);
    });
  }

  // Controls
  els.langToggle.addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ro' : 'en';
    try {
      localStorage.setItem('razvan-fun-lang', state.lang);
    } catch (_) {}
    applyLanguage();
  });

  els.themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  els.search.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  els.resetFiltersBtn.addEventListener('click', () => {
    state.category = 'all';
    state.query = '';
    els.search.value = '';
    renderFilters();
    renderGrid();
  });

  els.surpriseBtn.addEventListener('click', () => {
    const pool = getFilteredProjects();
    const list = pool.length ? pool : PROJECTS;
    const pick = list[Math.floor(Math.random() * list.length)];
    openModal(pick.id, true);
  });

  els.wordmark.addEventListener('click', (e) => {
    const rect = els.wordmark.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.bottom);
    if (window.scrollY < 40) e.preventDefault();
  });

  els.modalClose.addEventListener('click', closeModal);
  els.backdrop.addEventListener('click', (e) => {
    if (e.target === els.backdrop) closeModal();
  });
  els.modalPrev.addEventListener('click', () => stepModal(-1));
  els.modalNext.addEventListener('click', () => stepModal(1));

  els.craftClear.addEventListener('click', () => {
    state.craftSelection = [];
    renderCraft();
  });

  document.addEventListener('keydown', (e) => {
    if (els.backdrop.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') stepModal(-1);
    if (e.key === 'ArrowRight') stepModal(1);
  });

  // Init
  applyTheme(state.theme);
  applyLanguage();
})();
