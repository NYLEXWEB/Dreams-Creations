import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

function runPreloader(): void {
  const preloader = document.getElementById('preloader');
  if (!preloader || document.documentElement.classList.contains('skip-preloader')) {
    return;
  }

  try {
    sessionStorage.setItem('dc-intro-seen', '1');
  } catch {}

  const logo = preloader.querySelector('.preloader-logo');
  const sparkles = preloader.querySelectorAll('.preloader-sparkle');

  const dismiss = () => {
    preloader.style.display = 'none';
  };

  // Fail-safe so curtain never exceeds ~1.2 s
  const failsafe = window.setTimeout(() => {
    gsap.to(preloader, {
      yPercent: -100,
      duration: 0.4,
      ease: 'power3.inOut',
      onComplete: dismiss,
    });
  }, 1150);

  const tl = gsap.timeline({
    onComplete: () => {
      window.clearTimeout(failsafe);
      dismiss();
    },
  });

  tl.fromTo(
    logo,
    { opacity: 0, scale: 0.96 },
    { opacity: 1, scale: 1, duration: 0.42, ease: 'power2.out' },
  )
    .fromTo(
      sparkles,
      { opacity: 0, scale: 0.6, rotate: -20 },
      { opacity: 1, scale: 1, rotate: 0, duration: 0.35, stagger: 0.08, ease: 'back.out(1.6)' },
      '<0.1',
    )
    .to(preloader, {
      yPercent: -100,
      duration: 0.52,
      ease: 'power3.inOut',
      delay: 0.14,
    });
}

function setupHeaderScrollState(): void {
  const header = document.getElementById('site-header');
  if (!header) return;

  let lastY = window.scrollY;

  const update = () => {
    const y = window.scrollY;
    header.dataset.scrolled = y > 80 ? 'true' : 'false';

    if (y > 180 && y > lastY + 6) {
      header.classList.add('is-hidden');
    } else if (y < lastY - 4 || y <= 140) {
      header.classList.remove('is-hidden');
    }
    lastY = y;
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function setupBloomObserver(elements: Element[]): () => void {
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-bloomed'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-bloomed', entry.isIntersecting);
      });
    },
    { rootMargin: '-22% 0px -22% 0px', threshold: 0.05 },
  );

  elements.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function setupDesktopCursorAndMagnetics(): () => void {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return () => {};
  }

  const cleanups: Array<() => void> = [];

  // Custom "View" cursor strictly over gallery grid
  const galleryGrid = document.getElementById('gallery-grid');
  const cursor = document.getElementById('gallery-cursor');
  if (galleryGrid && cursor) {
    cursor.classList.remove('hidden');
    cursor.classList.add('flex');
    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3.out' });
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3.out' });

    const onEnter = () => gsap.to(cursor, { opacity: 1, scale: 1, duration: 0.2 });
    const onLeave = () => gsap.to(cursor, { opacity: 0, scale: 0.85, duration: 0.2 });
    const onMove = (e: MouseEvent) => {
      moveX(e.clientX);
      moveY(e.clientY);
    };

    galleryGrid.addEventListener('mouseenter', onEnter);
    galleryGrid.addEventListener('mouseleave', onLeave);
    galleryGrid.addEventListener('mousemove', onMove);

    cleanups.push(() => {
      galleryGrid.removeEventListener('mouseenter', onEnter);
      galleryGrid.removeEventListener('mouseleave', onLeave);
      galleryGrid.removeEventListener('mousemove', onMove);
    });
  }

  // Subtle magnetic primary buttons
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      gsap.to(el, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
    };
    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}

runPreloader();
setupHeaderScrollState();

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // Smooth anchor scrolling via Lenis
  const anchorListeners: Array<[HTMLAnchorElement, (e: Event) => void]> = [];
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    const handler = (e: Event) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0 });
    };
    anchor.addEventListener('click', handler);
    anchorListeners.push([anchor, handler]);
  });

  // 1. Hero framed print -> full bleed expansion
  const heroStage = document.getElementById('hero-stage');
  const heroFrame = document.getElementById('hero-frame');
  const heroBorder = document.getElementById('hero-mat-border');
  if (heroStage && heroFrame) {
    gsap.to(heroFrame, {
      clipPath: 'inset(0vh 0vw 0vh 0vw round 0px)',
      ease: 'none',
      scrollTrigger: {
        trigger: heroStage,
        start: 'top top',
        end: 'bottom top+=220',
        scrub: true,
      },
    });
    if (heroBorder) {
      gsap.to(heroBorder, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroStage,
          start: 'top top',
          end: 'center top',
          scrub: true,
        },
      });
    }
  }

  // 2. Hero line-by-line headline + Intro word lighting after fonts settle
  const splitInstances: Array<{ revert: () => void }> = [];
  document.fonts.ready.then(() => {
    const heroHeadline = document.getElementById('hero-headline');
    if (heroHeadline) {
      const splitHero = SplitText.create(heroHeadline, {
        type: 'lines',
        mask: 'lines',
      });
      splitInstances.push(splitHero);
      gsap.from(splitHero.lines, {
        yPercent: 105,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        delay: document.documentElement.classList.contains('skip-preloader') ? 0.08 : 0.72,
      });
    }

    const introEl = document.getElementById('intro-statement');
    if (introEl) {
      const splitIntro = SplitText.create(introEl, { type: 'words' });
      splitInstances.push(splitIntro);
      gsap.fromTo(
        splitIntro.words,
        { opacity: 0.24 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '#intro',
            start: 'top 76%',
            end: 'bottom 52%',
            scrub: true,
          },
        },
      );
    }

    ScrollTrigger.refresh();
  });

  // 3. Love Stories: Desktop pinned horizontal reel + B&W-to-colour bloom
  const storiesWrap = document.getElementById('stories-pin-wrap');
  const storiesTrack = document.getElementById('stories-track');
  const storyBlooms = Array.from(document.querySelectorAll('#stories [data-bloom]'));
  const desktopStories = gsap.matchMedia();

  desktopStories.add('(min-width: 768px)', () => {
    if (!storiesWrap || !storiesTrack) return;

    const getScrollDistance = () =>
      Math.max(0, storiesTrack.scrollWidth - window.innerWidth + 80);

    const horizontalTween = gsap.to(storiesTrack, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: storiesWrap,
        pin: true,
        scrub: 1,
        end: () => `+=${getScrollDistance()}`,
        invalidateOnRefresh: true,
      },
    });

    storyBlooms.forEach((bloom) => {
      ScrollTrigger.create({
        trigger: bloom,
        containerAnimation: horizontalTween,
        start: 'left 68%',
        end: 'right 32%',
        onEnter: () => bloom.classList.add('is-bloomed'),
        onEnterBack: () => bloom.classList.add('is-bloomed'),
        onLeave: () => bloom.classList.remove('is-bloomed'),
        onLeaveBack: () => bloom.classList.remove('is-bloomed'),
      });
    });

    return () => {
      storyBlooms.forEach((b) => b.classList.remove('is-bloomed'));
    };
  });

  desktopStories.add('(max-width: 767px)', () => {
    return setupBloomObserver(storyBlooms);
  });

  // 4. Gallery: Curtain unclip + B&W-to-colour bloom
  const galleryMedia = document.querySelectorAll<HTMLElement>('.gallery-card-media');
  galleryMedia.forEach((card) => {
    gsap.fromTo(
      card,
      { clipPath: 'inset(12% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
        },
      },
    );
  });

  const galleryBlooms = Array.from(document.querySelectorAll('#gallery [data-bloom]'));
  const cleanupGalleryBloom = setupBloomObserver(galleryBlooms);

  // 5. Films: Continuous scroll depth parallax
  const filmsWrap = document.getElementById('films-parallax-wrap');
  if (filmsWrap) {
    gsap.fromTo(
      filmsWrap,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '#films',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  }

  // 6. How It Works: Connector line draw on scroll
  const lineDesktop = document.getElementById('process-line-desktop');
  const lineMobile = document.getElementById('process-line-mobile');
  [lineDesktop, lineMobile].forEach((line) => {
    if (!line) return;
    gsap.to(line, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#process',
        start: 'top 72%',
        end: 'bottom 68%',
        scrub: true,
      },
    });
  });

  const cleanupCursor = setupDesktopCursorAndMagnetics();

  const onFilterRefresh = () => {
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  window.addEventListener('dc:gallery-filter', onFilterRefresh);

  return () => {
    cleanupCursor();
    cleanupGalleryBloom();
    desktopStories.revert();
    splitInstances.forEach((s) => s.revert());
    anchorListeners.forEach(([a, h]) => a.removeEventListener('click', h));
    window.removeEventListener('dc:gallery-filter', onFilterRefresh);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});
