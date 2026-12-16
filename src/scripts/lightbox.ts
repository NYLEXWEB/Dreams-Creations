const dialog = document.getElementById('dc-lightbox') as HTMLDialogElement | null;
const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
const captionEl = document.getElementById('lightbox-caption');
const categoryEl = document.getElementById('lightbox-category');
const counterEl = document.getElementById('lightbox-counter');
const closeBtn = document.getElementById('lightbox-close') as HTMLButtonElement | null;
const prevBtn = document.getElementById('lightbox-prev') as HTMLButtonElement | null;
const nextBtn = document.getElementById('lightbox-next') as HTMLButtonElement | null;

interface LightboxEntry {
  trigger: HTMLButtonElement;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

let activeList: LightboxEntry[] = [];
let currentIndex = 0;
let lastFocusedEl: HTMLElement | null = null;
let initialized = false;
let touchStartX = 0;

function collectVisibleItems(): LightboxEntry[] {
  const nodes = document.querySelectorAll<HTMLButtonElement>('[data-lightbox-trigger]');
  const items: LightboxEntry[] = [];
  nodes.forEach((btn) => {
    const figure = btn.closest('.gallery-item') as HTMLElement | null;
    if (figure && figure.hidden) return;
    items.push({
      trigger: btn,
      src: btn.dataset.fullSrc ?? '',
      alt: btn.dataset.alt ?? '',
      caption: btn.dataset.caption ?? '',
      category: btn.dataset.category ?? '',
    });
  });
  return items;
}

function renderSlide(index: number): void {
  if (!activeList.length || !imgEl) return;
  currentIndex = (index + activeList.length) % activeList.length;
  const item = activeList[currentIndex];
  imgEl.src = item.src;
  imgEl.alt = item.alt;
  if (captionEl) captionEl.textContent = item.caption;
  if (categoryEl) categoryEl.textContent = item.category;
  if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${activeList.length}`;

  // Preload adjacent frames quietly
  const next = activeList[(currentIndex + 1) % activeList.length];
  if (next?.src) {
    const preload = new Image();
    preload.src = next.src;
  }
}

function handleKeyDown(e: KeyboardEvent): void {
  if (!dialog?.open) return;

  if (e.key === 'ArrowRight') {
    e.preventDefault();
    renderSlide(currentIndex + 1);
    return;
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    renderSlide(currentIndex - 1);
    return;
  }
  if (e.key === 'Escape') {
    e.preventDefault();
    closeLightbox();
    return;
  }
  if (e.key === 'Tab') {
    const focusables = [closeBtn, prevBtn, nextBtn].filter(
      (el): el is HTMLButtonElement => Boolean(el && !el.disabled),
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

function closeLightbox(): void {
  if (!dialog?.open) return;
  dialog.close();
  document.body.style.overflow = '';
  lastFocusedEl?.focus();
  lastFocusedEl = null;
}

function bindEventsOnce(): void {
  if (initialized || !dialog) return;
  initialized = true;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => renderSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderSlide(currentIndex + 1));

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeLightbox();
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastFocusedEl) {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  });

  dialog.addEventListener('keydown', handleKeyDown);

  dialog.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX ?? 0;
    },
    { passive: true },
  );

  dialog.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
      if (Math.abs(dx) > 42) {
        renderSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true },
  );
}

export function openLightbox(trigger: HTMLButtonElement): void {
  if (!dialog) return;
  bindEventsOnce();
  activeList = collectVisibleItems();
  const idx = activeList.findIndex((entry) => entry.trigger === trigger);
  lastFocusedEl = trigger;
  renderSlide(idx >= 0 ? idx : 0);
  document.body.style.overflow = 'hidden';
  dialog.showModal();
  closeBtn?.focus();
}
