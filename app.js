(() => {
  'use strict';

  const state = {
    category: 'all',
    query: '',
    activeProjectId: null,
    craftSelection: [],
    discovered: new Set()
  };

  try {
    const saved = JSON.parse(localStorage.getItem('razvan-fun-craft') || '[]');
    if (Array.isArray(saved)) saved.forEach((k) => state.discovered.add(k));
  } catch (_) {}

  const els = {
    filterGroup: document.getElementById('filter-group'),
    grid: document.getElementById('projects-grid'),
    count: document.getElementById('project-count'),
    search: document.getElementById('search-input'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    surpriseBtn: document.getElementById('surprise-btn'),
    wordmark: document.getElementById('wordmark'),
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

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = state.category === 'all' || p.category === state.category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.short.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });
  }

  function renderFilters() {
    els.filterGroup.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (state.category === cat.id ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.category === cat.id ? 'true' : 'false');
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.category = cat.id;
        renderFilters();
        renderGrid();
      });
      els.filterGroup.appendChild(btn);
    });
  }

  function renderGrid() {
    const list = getFilteredProjects();
    els.grid.innerHTML = '';

    els.count.textContent =
      list.length === 1 ? '1 proiect afișat' : `${list.length} proiecte afișate`;

    if (list.length === 0) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    list.forEach((project) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'project-card';
      card.setAttribute('aria-label', `${project.title} — ${project.short}`);

      const liveBadge = project.demo ? '<span class="tile-live-dot">Live</span>' : '';

      card.innerHTML = `
        <div class="tile-frame" style="background: ${project.bg};">
          ${liveBadge}
          <div class="tile-art">${project.svg}</div>
        </div>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-sub">${project.short}</p>
      `;

      card.addEventListener('click', () => openModal(project.id));
      els.grid.appendChild(card);
    });
  }

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    state.activeProjectId = projectId;

    els.modalPreview.style.background = project.bg;
    els.modalPreview.innerHTML = project.svg;
    els.modalCategory.textContent = project.categoryLabel;
    els.modalLang.textContent = project.language;
    els.modalYear.textContent = `· ${project.year}`;
    els.modalTitle.textContent = project.title;
    els.modalDesc.textContent = project.desc;
    els.modalRepo.href = project.repo;

    if (project.demo) {
      els.modalDemo.href = project.demo;
      els.modalDemo.hidden = false;
    } else {
      els.modalDemo.hidden = true;
    }

    els.backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    els.modalClose.focus();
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
    openModal(pool[nextIdx].id);
  }

  // Confetti burst (tiny, dependency-free, respects reduced motion)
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

  // Mini-Craft toy
  function renderCraft() {
    const total = Object.keys(CRAFT_RECIPES).length;
    els.craftProgress.textContent = `${state.discovered.size} / ${total} descoperite`;

    const [aId, bId] = state.craftSelection;
    const ingA = CRAFT_INGREDIENTS.find((i) => i.id === aId);
    const ingB = CRAFT_INGREDIENTS.find((i) => i.id === bId);

    els.slotA.textContent = ingA ? ingA.label : 'Alege #1';
    els.slotA.dataset.empty = ingA ? 'false' : 'true';
    els.slotB.textContent = ingB ? ingB.label : 'Alege #2';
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
        els.craftResult.title = 'Click ca să deschizi proiectul';
        els.craftResult.onclick = () => openModal(recipe.projectId);
        if (!state.discovered.has(key)) {
          state.discovered.add(key);
          try {
            localStorage.setItem('razvan-fun-craft', JSON.stringify([...state.discovered]));
          } catch (_) {}
          const rect = els.craftResult.getBoundingClientRect();
          launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
          els.craftProgress.textContent = `${state.discovered.size} / ${total} descoperite`;
        }
      } else {
        els.craftResult.textContent = 'Nu se leagă încă';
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
      btn.textContent = ing.label;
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

  // Event listeners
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
    openModal(pick.id);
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
  renderFilters();
  renderGrid();
  renderCraft();
})();
