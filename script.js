/* Portfolio interactions: header state, mobile menu, active nav link, scroll reveal,
   stat counters, typing effect, and background parallax. No dependencies. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;

  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const menu = document.getElementById('nav-menu');
  const toggle = document.getElementById('nav-toggle');

  /* ---------- Header background, back-to-top, and active nav link ---------- */

  const navLinks = Array.from(menu.querySelectorAll('a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.hash.slice(1)))
    .filter(Boolean);

  const updateOnScroll = () => {
    const y = window.scrollY;
    const viewportHeight = window.innerHeight;
    const atBottom = y > 0 && y + viewportHeight >= document.documentElement.scrollHeight - 2;
    const probe = y + viewportHeight * 0.35;

    let current = null;
    if (atBottom) {
      current = sections[sections.length - 1];
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= probe) current = section;
      });
    }

    header.classList.toggle('is-scrolled', y > 40);
    backToTop.classList.toggle('is-visible', y > 600);
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', current !== null && link.hash === `#${current.id}`);
    });
  };

  let scrollQueued = false;
  const queueScrollUpdate = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      updateOnScroll();
    });
  };

  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  window.addEventListener('resize', queueScrollUpdate, { passive: true });
  updateOnScroll();

  /* ---------- Mobile menu ---------- */

  const setMenuOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (menu.classList.contains('is-open') && !header.contains(event.target)) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 861px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  /* ---------- Reveal on scroll ---------- */

  const revealItems = document.querySelectorAll('.reveal');

  if (reduceMotion || !supportsObserver) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // Stagger items that come into view together
        entry.target.style.setProperty('--reveal-delay', `${Math.min(order, 5) * 90}ms`);
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
        order += 1;
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- Stat counters ---------- */

  const runCounter = (element) => {
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || '';
    const duration = 1400;
    let start = null;

    const frame = (now) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    };

    requestAnimationFrame(frame);
  };

  if (!reduceMotion && supportsObserver) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.6 });

    document.querySelectorAll('[data-count]').forEach((element) => {
      element.textContent = `0${element.dataset.suffix || ''}`;
      counterObserver.observe(element);
    });
  }

  /* ---------- Typing effect ---------- */

  const typed = document.querySelector('.typed[data-words]');

  if (typed && !reduceMotion) {
    const words = typed.dataset.words.split('|');
    let wordIndex = 0;
    let length = words[0].length; // The first word is already in the HTML
    let deleting = true;

    const tick = () => {
      const word = words[wordIndex];
      length += deleting ? -1 : 1;
      typed.textContent = word.slice(0, length);

      let delay = deleting ? 45 : 85;
      if (!deleting && length === word.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && length === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 350;
      }
      window.setTimeout(tick, delay);
    };

    window.setTimeout(tick, 1800);
  }

  /* ---------- Background parallax (mouse only) ---------- */

  const orbs = document.querySelectorAll('.orb');

  if (!reduceMotion && orbs.length && window.matchMedia('(pointer: fine)').matches) {
    let pointerX = 0;
    let pointerY = 0;
    let frameQueued = false;

    window.addEventListener('pointermove', (event) => {
      pointerX = event.clientX / window.innerWidth - 0.5;
      pointerY = event.clientY / window.innerHeight - 0.5;
      if (frameQueued) return;
      frameQueued = true;
      requestAnimationFrame(() => {
        frameQueued = false;
        orbs.forEach((orb, index) => {
          const depth = (index + 1) * 24;
          orb.style.translate = `${(pointerX * depth).toFixed(1)}px ${(pointerY * depth).toFixed(1)}px`;
        });
      });
    }, { passive: true });
  }

  /* ---------- Footer year ---------- */

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
