import { site } from '../data/site';

function setupMobileMenu(): void {
  const toggleBtn = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const closeBtn = document.getElementById('menu-close') as HTMLButtonElement | null;
  const menu = document.getElementById('mobile-menu');
  if (!toggleBtn || !closeBtn || !menu) return;

  const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a'));

  const openMenu = () => {
    menu.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeMenu = (restoreFocus = true) => {
    menu.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));

  links.forEach((link) => {
    link.addEventListener('click', () => closeMenu(false));
  });

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeMenu(true);
    }
  });
}

function setupGalleryFiltersAndLightbox(): void {
  const grid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]');
  const items = document.querySelectorAll<HTMLElement>('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.galleryFilter ?? 'All';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
        b.classList.toggle('bg-ink', active);
        b.classList.toggle('text-paper', active);
        b.classList.toggle('border-ink', active);
        b.classList.toggle('bg-transparent', !active);
        b.classList.toggle('text-ink', !active);
        b.classList.toggle('border-mist/45', !active);
      });

      items.forEach((item) => {
        const match = selected === 'All' || item.dataset.category === selected;
        item.hidden = !match;
      });

      window.dispatchEvent(new CustomEvent('dc:gallery-filter'));
    });
  });

  // Lazy-load lightbox script strictly on first tap
  grid?.addEventListener('click', async (e) => {
    const target = (e.target as HTMLElement | null)?.closest<HTMLButtonElement>(
      '[data-lightbox-trigger]',
    );
    if (!target) return;
    const { openLightbox } = await import('./lightbox');
    openLightbox(target);
  });
}

function setupServices(): void {
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.service-row'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-service-panel]'));
  const caption = document.getElementById('service-active-caption');
  if (!rows.length) return;

  const activate = (index: number) => {
    rows.forEach((row, i) => {
      const isActive = i === index;
      row.dataset.active = isActive ? 'true' : 'false';
      const btn = row.querySelector<HTMLButtonElement>('[data-service-trigger]');
      btn?.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    });

    panels.forEach((panel, i) => {
      const isActive = i === index;
      panel.classList.toggle('opacity-100', isActive);
      panel.classList.toggle('opacity-0', !isActive);
      panel.classList.toggle('pointer-events-none', !isActive);
    });

    const activeTitle = rows[index]?.querySelector('.service-title')?.textContent?.trim();
    if (caption && activeTitle) caption.textContent = activeTitle;
  };

  rows.forEach((row, idx) => {
    const btn = row.querySelector<HTMLButtonElement>('[data-service-trigger]');
    btn?.addEventListener('click', () => activate(idx));
    btn?.addEventListener('focus', () => activate(idx));
    row.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') activate(idx);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth >= 1024) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.serviceIndex ?? 0);
            activate(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0.1 },
    );
    rows.forEach((row) => observer.observe(row));
  }
}

function setupInstagramCards(): void {
  const section = document.getElementById('instagram');
  if (!section) return;

  section.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;

    const likeBtn = target.closest<HTMLButtonElement>('[data-ig-like]');
    if (likeBtn) {
      const pressed = likeBtn.getAttribute('aria-pressed') === 'true';
      const next = !pressed;
      likeBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      const card = likeBtn.closest('.ig-post-card');
      const countEl = card?.querySelector('.ig-likes-count');
      const base = Number(likeBtn.dataset.baseLikes ?? 0);
      if (countEl) {
        countEl.textContent = `${(base + (next ? 1 : 0)).toLocaleString()} likes`;
      }
      return;
    }

    const saveBtn = target.closest<HTMLButtonElement>('[data-ig-save]');
    if (saveBtn) {
      const pressed = saveBtn.getAttribute('aria-pressed') === 'true';
      saveBtn.setAttribute('aria-pressed', pressed ? 'false' : 'true');
      return;
    }

    const shareBtn = target.closest<HTMLButtonElement>('[data-ig-share]');
    if (shareBtn) {
      const url = shareBtn.dataset.shareUrl ?? site.instagramUrl;
      const card = shareBtn.closest('.ig-post-card');
      const status = card?.querySelector<HTMLElement>('[data-ig-share-status]');
      try {
        if (navigator.share) {
          await navigator.share({ title: site.brand, url });
        } else if (navigator.clipboard) {
          await navigator.clipboard.writeText(url);
          if (status) {
            status.textContent = 'Copied';
            window.setTimeout(() => {
              status.textContent = 'Instagram';
            }, 1800);
          }
        }
      } catch {}
    }
  });
}

function setupContactForm(): void {
  const form = document.getElementById('enquiry-form') as HTMLFormElement | null;
  if (!form) return;

  const nameInput = document.getElementById('f-name') as HTMLInputElement;
  const phoneInput = document.getElementById('f-phone') as HTMLInputElement;
  const eventInput = document.getElementById('f-event') as HTMLSelectElement;
  const dateInput = document.getElementById('f-date') as HTMLInputElement;
  const venueInput = document.getElementById('f-venue') as HTMLInputElement;
  const msgInput = document.getElementById('f-message') as HTMLTextAreaElement;

  const errName = document.getElementById('err-name');
  const errPhone = document.getElementById('err-phone');
  const errEvent = document.getElementById('err-event');
  const statusEl = document.getElementById('form-status');

  const setFieldError = (
    input: HTMLElement,
    errEl: HTMLElement | null,
    message: string,
  ) => {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      input.classList.add('border-red-700');
      if (errEl) {
        errEl.textContent = message;
        errEl.classList.remove('hidden');
      }
    } else {
      input.removeAttribute('aria-invalid');
      input.classList.remove('border-red-700');
      if (errEl) {
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
    }
  };

  const validate = (): boolean => {
    let valid = true;
    const name = nameInput.value.trim();
    const digits = phoneInput.value.replace(/\D/g, '');
    const eventType = eventInput.value.trim();

    if (name.length < 2) {
      setFieldError(nameInput, errName, 'Please enter your name.');
      valid = false;
    } else {
      setFieldError(nameInput, errName, '');
    }

    if (digits.length < 10) {
      setFieldError(phoneInput, errPhone, 'Please enter a valid 10-digit phone or WhatsApp number.');
      valid = false;
    } else {
      setFieldError(phoneInput, errPhone, '');
    }

    if (!eventType) {
      setFieldError(eventInput, errEvent, 'Please choose an event type.');
      valid = false;
    } else {
      setFieldError(eventInput, errEvent, '');
    }

    return valid;
  };

  [nameInput, phoneInput, eventInput].forEach((el) => {
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') validate();
    });
    el.addEventListener('change', () => {
      if (el.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    const lines = [
      `Hi Dreams Creations, I would like to check availability.`,
      `Name: ${nameInput.value.trim()}`,
      `Phone: ${phoneInput.value.trim()}`,
      `Event: ${eventInput.value.trim()}`,
    ];
    if (dateInput.value) lines.push(`Date: ${dateInput.value}`);
    if (venueInput.value.trim()) lines.push(`Venue: ${venueInput.value.trim()}`);
    if (msgInput.value.trim()) lines.push(`Details: ${msgInput.value.trim()}`);

    const url = `https://wa.me/${site.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
    if (statusEl) {
      statusEl.textContent = 'Opening WhatsApp with your enquiry details...';
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

function setupWhatsAppFloatGuard(): void {
  const floatBtn = document.getElementById('whatsapp-float');
  const submitBtn = document.getElementById('contact-submit');
  if (!floatBtn || !submitBtn || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const covered = entries[0]?.isIntersecting ?? false;
      floatBtn.classList.toggle('opacity-0', covered);
      floatBtn.classList.toggle('pointer-events-none', covered);
      floatBtn.classList.toggle('translate-y-3', covered);
    },
    { threshold: 0.1 },
  );
  observer.observe(submitBtn);
}

function setupLazyMap(): void {
  const container = document.querySelector<HTMLElement>('[data-lazy-map]');
  const src = container?.dataset.mapSrc;
  if (!container || !src || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0]?.isIntersecting) return;
      const iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = 'Dreams Creations location on Google Maps';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.className = 'h-full w-full border-0';
      container.replaceChildren(iframe);
      observer.disconnect();
    },
    { rootMargin: '250px' },
  );
  observer.observe(container);
}

setupMobileMenu();
setupGalleryFiltersAndLightbox();
setupServices();
setupInstagramCards();
setupContactForm();
setupWhatsAppFloatGuard();
setupLazyMap();
