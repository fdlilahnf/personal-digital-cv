'use strict';

(function () {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  /* ==================== THEME TOGGLE (DARK / LIGHT) ==================== */
  function initThemeToggle(onThemeChange) {
    const root = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const labelEl = document.getElementById('theme-label');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      const isLight = theme === 'light';
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isLight));
      if (labelEl) labelEl.textContent = isLight ? 'Daylight' : 'NOC Dark';
      if (themeMeta) themeMeta.setAttribute('content', isLight ? '#f2f7fc' : '#050a14');
      try {
        localStorage.setItem('noc-cv-theme', theme);
      } catch (e) {}
      if (typeof onThemeChange === 'function') onThemeChange(theme);
    }

    const initialTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    applyTheme(initialTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ==================== MOBILE NAVIGATION ==================== */
  function initMobileNav() {
    const nav = document.getElementById('primary-nav');
    const toggle = document.getElementById('nav-toggle');
    if (!nav || !toggle) return;

    function setOpen(isOpen) {
      nav.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });

    nav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setOpen(false);
      }
    });
  }

  /* ==================== ACTIVE NAVBAR & SCROLL PROGRESS ==================== */
  function initScrollNavigation() {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
    const progressBar = document.getElementById('scroll-progress-bar');
    if (!sections.length || !navLinks.length) return;

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      const headerOffset = 120;
      let activeId = sections[0].id;

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.offsetTop - headerOffset <= scrollY) {
            activeId = section.id;
          }
        }
      }

      navLinks.forEach((link) => {
        const isActive = link.dataset.section === activeId;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ==================== PROJECT CATEGORY FILTER ==================== */
  function initProjectFilter() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
    const projectCards = Array.from(document.querySelectorAll('.project-card[data-category]'));
    if (!filterButtons.length || !projectCards.length) return;

    // Sync filter counters directly from DOM cards
    filterButtons.forEach((btn) => {
      const cat = btn.dataset.filter;
      const countEl = btn.querySelector('[data-count]');
      if (!countEl) return;
      const count =
        cat === 'all'
          ? projectCards.length
          : projectCards.filter((card) => card.dataset.category === cat).length;
      countEl.textContent = String(count);
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.classList.toggle('active', isSelected);
          b.setAttribute('aria-pressed', String(isSelected));
        });

        projectCards.forEach((card) => {
          const match = selected === 'all' || card.dataset.category === selected;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.style.transitionDelay = '0ms';
            card.classList.add('is-visible');
          }
        });
      });
    });
  }

  /* ==================== CONTACT ACTIONS (COPY & MAILTO) ==================== */
  function initContactActions() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || 'fhramadhan27@gmail.com';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement('textarea');
            temp.value = email;
            temp.setAttribute('readonly', '');
            temp.style.position = 'absolute';
            temp.style.left = '-9999px';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          showToast(`Email ${email} berhasil disalin.`);
        } catch (err) {
          showToast(`Silakan salin manual: ${email}`);
        }
      });
    }

    const form = document.getElementById('mailto-form');
    const statusEl = document.getElementById('form-status');
    if (form) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = form.querySelector('#sender-name').value.trim();
        const subject = form.querySelector('#message-subject').value.trim();
        const message = form.querySelector('#message-body').value.trim();

        if (!name || !subject || !message) {
          if (statusEl) {
            statusEl.textContent = 'Mohon lengkapi nama, subjek, dan pesan terlebih dahulu.';
          }
          showToast('Lengkapi semua kolom pesan sebelum membuka email.');
          return;
        }

        const body = `Halo Fadlilah,\n\nNama/Instansi: ${name}\n\n${message}`;
        const mailtoUrl =
          `mailto:fhramadhan27@gmail.com?subject=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(body)}`;

        if (statusEl) {
          statusEl.textContent = 'Membuka aplikasi email default Anda...';
        }
        window.location.href = mailtoUrl;
      });
    }
  }

  /* ==================== FIBER-OPTIC & TOPOLOGY CANVAS ==================== */
  function initFiberTopology() {
    const canvas = document.getElementById('fiber-canvas');
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let links = [];
    let pulses = [];
    let rafId = null;
    const pointer = { x: null, y: null };

    function getPalette() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight
        ? {
            node: 'rgba(2, 132, 199, 0.42)',
            nodeCore: 'rgba(3, 105, 161, 0.72)',
            link: 'rgba(2, 132, 199, 0.14)',
            linkHighlight: 'rgba(2, 132, 199, 0.34)',
            pulse: '#0284c7',
            pulseHalo: 'rgba(2, 132, 199, 0.28)',
          }
        : {
            node: 'rgba(56, 189, 248, 0.5)',
            nodeCore: 'rgba(0, 212, 255, 0.85)',
            link: 'rgba(0, 212, 255, 0.14)',
            linkHighlight: 'rgba(0, 212, 255, 0.42)',
            pulse: '#00d4ff',
            pulseHalo: 'rgba(0, 212, 255, 0.32)',
          };
    }

    function buildGraph() {
      const area = width * height;
      const nodeCount = Math.max(16, Math.min(40, Math.round(area / 38000)));
      const maxDist = Math.min(240, Math.max(150, Math.min(width, height) * 0.28));

      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: 1.8 + Math.random() * 1.6,
      }));

      links = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (Math.hypot(dx, dy) < maxDist) {
            links.push({ a: i, b: j });
          }
        }
      }

      const pulseCount = Math.min(22, Math.max(8, Math.floor(links.length * 0.35)));
      pulses = [];
      for (let i = 0; i < pulseCount && links.length > 0; i++) {
        pulses.push({
          linkIndex: Math.floor(Math.random() * links.length),
          t: Math.random(),
          speed: 0.0035 + Math.random() * 0.0055,
          reverse: Math.random() > 0.5,
        });
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGraph();
    }

    function updatePhysics() {
      const maxDist = Math.min(240, Math.max(150, Math.min(width, height) * 0.28));

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= 0 || n.x >= width) n.vx *= -1;
        if (n.y <= 0 || n.y >= height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      links = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (dist < maxDist) {
            links.push({ a: i, b: j });
          }
        }
      }

      for (const p of pulses) {
        if (links.length === 0) break;
        if (p.linkIndex >= links.length) {
          p.linkIndex = Math.floor(Math.random() * links.length);
        }
        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.linkIndex = Math.floor(Math.random() * links.length);
          p.reverse = Math.random() > 0.5;
        }
      }
    }

    function drawFrame() {
      const palette = getPalette();
      ctx.clearRect(0, 0, width, height);

      // Draw fiber links
      ctx.lineWidth = 1;
      for (const link of links) {
        const a = nodes[link.a];
        const b = nodes[link.b];
        let stroke = palette.link;

        if (pointer.x !== null && pointer.y !== null) {
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          if (Math.hypot(midX - pointer.x, midY - pointer.y) < 150) {
            stroke = palette.linkHighlight;
          }
        }

        ctx.strokeStyle = stroke;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw optical light pulses
      if (!reducedMotionQuery.matches) {
        for (const p of pulses) {
          const link = links[p.linkIndex];
          if (!link) continue;
          const start = p.reverse ? nodes[link.b] : nodes[link.a];
          const end = p.reverse ? nodes[link.a] : nodes[link.b];
          const x = start.x + (end.x - start.x) * p.t;
          const y = start.y + (end.y - start.y) * p.t;

          ctx.fillStyle = palette.pulseHalo;
          ctx.beginPath();
          ctx.arc(x, y, 5.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = palette.pulse;
          ctx.beginPath();
          ctx.arc(x, y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw topology nodes
      for (const n of nodes) {
        ctx.fillStyle = palette.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 1.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = palette.nodeCore;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }
      updatePhysics();
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      drawFrame();
      if (!reducedMotionQuery.matches && !rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener('resize', () => {
      resize();
      drawFrame();
    });

    window.addEventListener(
      'mousemove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      },
      { passive: true }
    );

    window.addEventListener('mouseleave', () => {
      pointer.x = null;
      pointer.y = null;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    reducedMotionQuery.addEventListener('change', () => {
      stop();
      start();
    });

    resize();
    start();

    return { redraw: drawFrame };
  }

  /* ==================== BACK TO TOP ==================== */
  function initBackToTop() {
    const backToTopLink = document.getElementById('back-to-top');
    if (!backToTopLink) return;

    backToTopLink.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
      });
    });
  }

  /* ==================== CERTIFICATE LIGHTBOX MODAL ==================== */
  function initCertModal() {
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('cert-modal-img');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalCaption = document.getElementById('cert-modal-caption');
    const closeBtn = document.getElementById('cert-modal-close');
    const triggers = document.querySelectorAll('.cert-trigger');
    if (!modal || !modalImg || !triggers.length) return;

    let lastFocused = null;

    function openModal(src, title, caption, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      modalImg.src = src;
      modalImg.alt = title || 'Pratinjau dokumentasi';
      if (modalTitle) {
        modalTitle.textContent = title || 'Preview';
      }
      if (modalCaption) {
        if (caption) {
          modalCaption.textContent = caption;
          modalCaption.hidden = false;
        } else {
          modalCaption.textContent = '';
          modalCaption.hidden = true;
        }
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.certSrc || './certificate-intern.jpg';
        const title = btn.dataset.certTitle || 'Certificate Preview';
        const caption = btn.dataset.certCaption || '';
        openModal(src, title, caption, btn);
      });
    });

    modal.querySelectorAll('[data-cert-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
    }

    const topology = initFiberTopology();
    initThemeToggle(() => {
      if (topology) topology.redraw();
    });
    initMobileNav();
    initScrollNavigation();
    initScrollReveal();
    initProjectFilter();
    initContactActions();
    initBackToTop();
    initCertModal();
  });
})();
