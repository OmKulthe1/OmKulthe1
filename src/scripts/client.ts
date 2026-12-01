import { navigate } from 'astro:transitions/client';

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  href?: string;
  action?: 'toggle-theme' | 'copy-email' | 'print-cv';
  keywords: string;
}

const THEME_STORAGE_KEY = 'gh-resume-theme';
let revealObserver: IntersectionObserver | null = null;
let activeIndex = 0;
let filteredItems: PaletteItem[] = [];

function getActiveTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function setTheme(next: 'dark' | 'light'): void {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function toggleTheme(): void {
  setTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
}

async function copyEmail(email: string, buttonEl?: HTMLElement | null): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
  } else {
    window.location.href = `mailto:${email}`;
    return;
  }

  if (buttonEl) {
    buttonEl.dataset.copied = 'true';
    window.setTimeout(() => {
      delete buttonEl.dataset.copied;
    }, 1800);
  }
}

function initScrollReveals(): void {
  revealObserver?.disconnect();
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible');
    } else {
      revealObserver?.observe(el);
    }
  });
}

function initCardSpotlights(): void {
  const cards = document.querySelectorAll<HTMLElement>('.gh-card-spotlight');
  cards.forEach((card) => {
    if (card.dataset.spotlightReady === 'true') return;
    card.dataset.spotlightReady = 'true';
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    });
  });
}

function getPaletteData(): { items: PaletteItem[]; email: string } {
  const scriptEl = document.getElementById('cmd-palette-data');
  if (!scriptEl?.textContent) return { items: [], email: '' };
  try {
    return JSON.parse(scriptEl.textContent) as { items: PaletteItem[]; email: string };
  } catch {
    return { items: [], email: '' };
  }
}

function renderPaletteResults(query: string): void {
  const container = document.getElementById('cmd-palette-results');
  if (!container) return;

  const { items } = getPaletteData();
  const q = query.trim().toLowerCase();

  filteredItems = q
    ? items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q),
      )
    : items;

  if (activeIndex >= filteredItems.length) {
    activeIndex = 0;
  }

  container.textContent = '';

  if (!filteredItems.length) {
    const empty = document.createElement('p');
    empty.className = 'px-3 py-8 text-center font-mono text-xs text-[var(--fg-muted)]';
    empty.textContent = `No matching commands for "${query}"`;
    container.appendChild(empty);
    return;
  }

  let currentGroup = '';
  filteredItems.forEach((item, index) => {
    if (item.group !== currentGroup) {
      currentGroup = item.group;
      const groupHeading = document.createElement('div');
      groupHeading.className =
        'px-2.5 pt-2 pb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-subtle)]';
      groupHeading.textContent = currentGroup;
      container.appendChild(groupHeading);
    }

    const row = document.createElement('button');
    row.type = 'button';
    row.dataset.cmdIdx = String(index);
    row.className =
      'flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ' +
      (index === activeIndex
        ? 'bg-[var(--accent-blue-bg)] text-[var(--fg-default)]'
        : 'text-[var(--fg-secondary)] hover:bg-[var(--bg-surface-hover)]');

    const left = document.createElement('div');
    left.className = 'min-w-0';

    const title = document.createElement('div');
    title.className = 'truncate font-medium text-[var(--fg-default)]';
    title.textContent = item.title;

    const subtitle = document.createElement('div');
    subtitle.className = 'truncate text-[11px] text-[var(--fg-muted)]';
    subtitle.textContent = item.subtitle;

    left.append(title, subtitle);

    const hint = document.createElement('span');
    hint.className = 'shrink-0 font-mono text-[10px] text-[var(--fg-subtle)]';
    hint.textContent = item.href ? 'Jump' : 'Run';

    row.append(left, hint);
    row.addEventListener('click', () => executePaletteItem(item));
    container.appendChild(row);
  });
}

function openPalette(): void {
  const modal = document.getElementById('command-palette');
  const input = document.getElementById('cmd-palette-input') as HTMLInputElement | null;
  if (!modal || !input) return;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  activeIndex = 0;
  input.value = '';
  renderPaletteResults('');
  window.setTimeout(() => input.focus(), 10);
}

function closePalette(): void {
  const modal = document.getElementById('command-palette');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function executePaletteItem(item: PaletteItem): void {
  closePalette();
  const { email } = getPaletteData();

  if (item.action === 'toggle-theme') {
    toggleTheme();
    return;
  }
  if (item.action === 'copy-email') {
    void copyEmail(email);
    return;
  }
  if (item.action === 'print-cv') {
    window.print();
    return;
  }
  if (item.href) {
    const url = new URL(item.href, window.location.origin);
    if (url.pathname === window.location.pathname && url.hash) {
      document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      void navigate(item.href);
    }
  }
}

function initProjectFilters(): void {
  const filterRoot = document.querySelector<HTMLElement>('[data-project-filter-root]');
  if (!filterRoot) return;

  const buttons = filterRoot.querySelectorAll<HTMLButtonElement>('[data-filter-tag]');
  const cards = document.querySelectorAll<HTMLElement>('[data-project-card]');
  const searchInput = filterRoot.querySelector<HTMLInputElement>('[data-project-search]');
  const countEl = filterRoot.querySelector<HTMLElement>('[data-visible-count]');
  const emptyState = document.querySelector<HTMLElement>('[data-empty-projects]');

  let selectedTag = 'all';
  let searchQuery = '';

  const applyFilters = () => {
    let visibleCount = 0;
    cards.forEach((card) => {
      const category = (card.dataset.category ?? '').toLowerCase();
      const tags = (card.dataset.tags ?? '').toLowerCase().split(',');
      const lang = (card.dataset.language ?? '').toLowerCase();
      const text = (card.textContent ?? '').toLowerCase();

      const matchesTag =
        selectedTag === 'all' ||
        category === selectedTag ||
        tags.includes(selectedTag) ||
        lang === selectedTag;
      const matchesSearch = !searchQuery || text.includes(searchQuery);

      const show = matchesTag && matchesSearch;
      card.classList.toggle('hidden', !show);
      if (show) visibleCount += 1;
    });

    if (countEl) countEl.textContent = String(visibleCount);
    if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTag = (btn.dataset.filterTag ?? 'all').toLowerCase();
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.dataset.active = isActive ? 'true' : 'false';
      });
      applyFilters();
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    applyFilters();
  });
}

// Delegated global listeners (registered once across View Transitions)
document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  if (target.closest('[data-theme-toggle]')) {
    toggleTheme();
    return;
  }

  const copyBtn = target.closest<HTMLElement>('[data-copy-email]');
  if (copyBtn) {
    const email = copyBtn.dataset.copyEmail;
    if (email) void copyEmail(email, copyBtn);
    return;
  }

  if (target.closest('[data-print-cv]')) {
    window.print();
    return;
  }

  if (target.closest('[data-cmd-open]')) {
    openPalette();
    return;
  }

  if (target.closest('[data-cmd-close]')) {
    closePalette();
    return;
  }

  const modal = document.getElementById('command-palette');
  if (modal && !modal.classList.contains('hidden') && target === modal) {
    closePalette();
  }
});

document.addEventListener('keydown', (event) => {
  const modal = document.getElementById('command-palette');
  const isModalOpen = modal && !modal.classList.contains('hidden');

  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (isModalOpen) closePalette();
    else openPalette();
    return;
  }

  const activeTag = document.activeElement?.tagName.toLowerCase();
  const isTyping = activeTag === 'input' || activeTag === 'textarea';

  if (event.key === '/' && !isModalOpen && !isTyping) {
    event.preventDefault();
    openPalette();
    return;
  }

  if (!isModalOpen) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closePalette();
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (filteredItems.length) {
      activeIndex = (activeIndex + 1) % filteredItems.length;
      const input = document.getElementById('cmd-palette-input') as HTMLInputElement | null;
      renderPaletteResults(input?.value ?? '');
    }
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (filteredItems.length) {
      activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
      const input = document.getElementById('cmd-palette-input') as HTMLInputElement | null;
      renderPaletteResults(input?.value ?? '');
    }
  } else if (event.key === 'Enter') {
    const selected = filteredItems[activeIndex];
    if (selected) {
      event.preventDefault();
      executePaletteItem(selected);
    }
  }
});

document.addEventListener('input', (event) => {
  const input = event.target as HTMLInputElement | null;
  if (input?.id === 'cmd-palette-input') {
    activeIndex = 0;
    renderPaletteResults(input.value);
  }
});

document.addEventListener('astro:page-load', () => {
  initScrollReveals();
  initCardSpotlights();
  initProjectFilters();
});
