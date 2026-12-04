document.addEventListener('DOMContentLoaded', () => {
  /* ---------- 1. Header Scroll & Active Nav Highlight ---------- */
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
    }
  };
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-drawer a');

  const setDrawerOpen = (open) => {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    hamburgerBtn.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    if (open) {
      mobileDrawer.hidden = false;
      requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.hidden = true;
      document.body.style.overflow = '';
    }
  };

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
    mobileLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburgerBtn.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        hamburgerBtn.focus();
      }
    });
  }

  /* ---------- 3. Interactive Testimonials ---------- */
  const testimonials = [
    {
      num: '01',
      quote: '“Cuando mi papá necesitó 3 unidades O+ antes de su cirugía, publicamos la solicitud validada y en menos de dos horas ya teníamos donantes confirmados cerca del Rebagliati.”',
      name: 'María Fernanda Quispe',
      loc: 'Familiar de paciente · Jesús María',
      metric: '3/3 unidades cubiertas en 2 horas'
    },
    {
      num: '02',
      quote: '“Soy O- y antes me enteraba tarde de las emergencias. Ahora solo recibo alertas cuando realmente coincido y ya cumplí mis meses de descanso, con ruta directa al banco.”',
      name: 'Carlos Mendoza',
      loc: 'Donante voluntario O- · Miraflores',
      metric: '4 donaciones voluntarias registradas'
    },
    {
      num: '03',
      quote: '“Validar las solicitudes desde el banco reduce llamadas repetitivas y asegura que cada donante llegue informado, con el grupo correcto y dentro del horario de atención.”',
      name: 'Dra. Lucía Paredes',
      loc: 'Coordinadora de Banco de Sangre · Lima',
      metric: '100% de solicitudes verificadas'
    }
  ];

  let currentTestimony = 0;
  const testimonyTabs = document.querySelectorAll('.testimony-tab');
  const prevTestimonyBtn = document.getElementById('prev-testimony');
  const nextTestimonyBtn = document.getElementById('next-testimony');
  const testimonyCounter = document.getElementById('testimony-counter');
  const testimonyWatermark = document.getElementById('testimony-watermark');
  const testimonyQuote = document.getElementById('testimony-quote');
  const testimonyAuthorName = document.getElementById('testimony-author-name');
  const testimonyAuthorLoc = document.getElementById('testimony-author-loc');
  const testimonyMetric = document.getElementById('testimony-metric');

  const showTestimony = (index) => {
    currentTestimony = (index + testimonials.length) % testimonials.length;
    const item = testimonials[currentTestimony];

    testimonyTabs.forEach((tab, idx) => {
      const active = idx === currentTestimony;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (testimonyCounter) testimonyCounter.textContent = `${item.num} / 0${testimonials.length}`;
    if (testimonyWatermark) testimonyWatermark.textContent = item.num;
    if (testimonyQuote) testimonyQuote.textContent = item.quote;
    if (testimonyAuthorName) testimonyAuthorName.textContent = item.name;
    if (testimonyAuthorLoc) testimonyAuthorLoc.textContent = item.loc;
    if (testimonyMetric) {
      testimonyMetric.innerHTML = `<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${item.metric}`;
    }
  };

  testimonyTabs.forEach((tab) => {
    tab.addEventListener('click', () => showTestimony(Number(tab.dataset.index)));
  });
  if (prevTestimonyBtn) prevTestimonyBtn.addEventListener('click', () => showTestimony(currentTestimony - 1));
  if (nextTestimonyBtn) nextTestimonyBtn.addEventListener('click', () => showTestimony(currentTestimony + 1));

  /* ---------- 4. FAQ Accordion ---------- */
  const faqBtns = document.querySelectorAll('.faq-btn');
  faqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!isOpen));
      if (item) item.classList.toggle('is-open', !isOpen);
      if (panel) panel.hidden = isOpen;
    });
  });

  /* ---------- 5. Linear Join Form Validation ---------- */
  const joinForm = document.getElementById('join-form');
  const joinFeedback = document.getElementById('join-feedback');

  if (joinForm && joinFeedback) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('join-name')?.value.trim() || '';
      const contact = document.getElementById('join-contact')?.value.trim() || '';
      const role = document.getElementById('join-role')?.value || '';

      joinFeedback.className = 'form-feedback';
      if (name.length < 3 || contact.length < 6 || !role) {
        joinFeedback.classList.add('form-feedback--error');
        joinFeedback.textContent = 'Por favor completa tu nombre, un correo o celular válido y tu rol en la red.';
        joinFeedback.hidden = false;
        return;
      }

      joinFeedback.classList.add('form-feedback--success');
      joinFeedback.textContent = `¡Gracias, ${name}! Tu registro en SangreLima fue recibido correctamente.`;
      joinFeedback.hidden = false;
      joinForm.reset();
    });
  }

  /* ---------- 6. Ethics & Privacy Modal ---------- */
  const ethicsModal = document.getElementById('ethics-modal');
  const openEthicsBtn = document.getElementById('open-ethics-modal');
  const closeEthicsX = document.getElementById('close-ethics-x');
  const closeEthicsBtn = document.getElementById('close-ethics-btn');

  const setModalOpen = (open) => {
    if (!ethicsModal) return;
    ethicsModal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeEthicsX) closeEthicsX.focus();
    if (!open && openEthicsBtn) openEthicsBtn.focus();
  };

  if (openEthicsBtn) openEthicsBtn.addEventListener('click', () => setModalOpen(true));
  if (closeEthicsX) closeEthicsX.addEventListener('click', () => setModalOpen(false));
  if (closeEthicsBtn) closeEthicsBtn.addEventListener('click', () => setModalOpen(false));
  if (ethicsModal) {
    ethicsModal.addEventListener('click', (e) => {
      if (e.target === ethicsModal) setModalOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !ethicsModal.hidden) setModalOpen(false);
    });
  }

  /* ---------- 7. Current Year ---------- */
  const currentYear = document.getElementById('current-year');
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
});
