/* ==========================================================================
   DICCT 2027 — Interactive Modules (Zero dependencies, ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Structured Data ---------- */
  const SPEAKERS = [
    {
      badge: 'Keynote 01 · AI & HPC',
      name: 'Dr. Ananya Kulkarni',
      role: 'Director, Distributed AI Systems · Centre for AI & HPC, Dehradun',
      talk: 'Verifiable Intelligence: Engineering Reliable Models on Constrained Compute',
      bio: 'Leading high-performance computing initiatives at Graphic Era University, Dr. Kulkarni focuses on quantized inference pipelines, energy-aware clusters, and reproducible evaluation frameworks deployed across academia and industry.'
    },
    {
      badge: 'Keynote 02 · Interaction Design',
      name: 'Prof. Henrik Lindholm',
      role: 'Chair of Computational Design · Nordic Institute of Visual Media',
      talk: 'Quiet Interfaces: Precision Grids, Typography, and Low-Noise Software',
      bio: 'With two decades bridging editorial typography and human-computer interaction, Prof. Lindholm examines why restraint, grid discipline, and minimal motion consistently outperform decorative interface trends.'
    },
    {
      badge: 'Keynote 03 · Smart Systems',
      name: 'Dr. Mei-Ling Zhou',
      role: 'Principal Researcher · Tongji University, Shanghai',
      talk: 'Resilient Urban Sensing: From Laboratory Prototypes to City-Scale Deployments',
      bio: 'Dr. Zhou collaborates with international engineering consortia to build low-power sensor networks for air-quality monitoring, transit optimization, and sustainable Himalayan and coastal ecosystems.'
    },
    {
      badge: 'Plenary · Industry',
      name: 'Rohan Deshmukh',
      role: 'VP of Platform Engineering · Apex Cloud Systems, Bengaluru',
      talk: 'Closing the Gap Between Published Papers and Production Architecture',
      bio: 'A veteran systems architect overseeing multi-region cloud platforms, Rohan shares practical playbooks for turning academic prototypes and student venture ideas into fault-tolerant production products.'
    }
  ];

  const SCHEDULE = {
    1: [
      {
        time: '09:00 – 09:45',
        title: 'Registration & Morning Coffee',
        speaker: 'Silver Jubilee Foyer · Delegate Check-in & Badge Collection',
        track: 'keynote',
        trackLabel: 'General',
        room: 'Main Atrium'
      },
      {
        time: '10:00 – 11:00',
        title: 'Inaugural Ceremony & Presidential Address',
        speaker: 'Prof. Dr. Kamal Ghanshala & Invited Dignitaries',
        track: 'keynote',
        trackLabel: 'Keynote',
        room: 'Convention Hall A'
      },
      {
        time: '11:30 – 12:30',
        title: 'Verifiable Intelligence on Constrained Compute',
        speaker: 'Dr. Ananya Kulkarni — Centre for AI & HPC',
        track: 'ai',
        trackLabel: 'AI & HPC',
        room: 'Convention Hall A'
      },
      {
        time: '14:00 – 15:30',
        title: 'Paper Session 1A: Distributed ML & Edge Inference',
        speaker: 'Peer-reviewed presentations (6 papers) · Chaired by CSE Dept.',
        track: 'ai',
        trackLabel: 'AI & HPC',
        room: 'Auditorium B'
      },
      {
        time: '16:00 – 17:30',
        title: 'Studio Lab: Designing Accessible Design Systems',
        speaker: 'Department of UX & Interaction Design',
        track: 'design',
        trackLabel: 'UX & Graphics',
        room: 'iMac Design Lab'
      }
    ],
    2: [
      {
        time: '09:30 – 10:30',
        title: 'Quiet Interfaces: Precision Grids & Low-Noise Software',
        speaker: 'Prof. Henrik Lindholm — Nordic Institute of Visual Media',
        track: 'design',
        trackLabel: 'Keynote',
        room: 'Convention Hall A'
      },
      {
        time: '11:00 – 12:30',
        title: 'BIOCOM Special Symposium: Computational Food Ecosystems',
        speaker: 'Department of Biotechnology & Environmental Science',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Seminar Hall 02'
      },
      {
        time: '14:00 – 15:30',
        title: 'Resilient Urban Sensing & Cross-Border Research',
        speaker: 'Dr. Mei-Ling Zhou — Tongji University',
        track: 'keynote',
        trackLabel: 'Keynote',
        room: 'Convention Hall A'
      },
      {
        time: '16:00 – 17:30',
        title: 'iOS Student Developer Program & TBI Demo Floor',
        speaker: 'Live prototypes from incubated startups & student teams',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Innovation Hub'
      },
      {
        time: '19:00 – 21:30',
        title: 'Conference Gala Dinner & Cultural Evening',
        speaker: 'Graphic Era Campus Courtyard (Faculty & Industry Passes)',
        track: 'keynote',
        trackLabel: 'Networking',
        room: 'Silver Jubilee Lawn'
      }
    ],
    3: [
      {
        time: '09:30 – 10:30',
        title: 'From Published Papers to Production Architecture',
        speaker: 'Rohan Deshmukh — Apex Cloud Systems',
        track: 'ai',
        trackLabel: 'Plenary',
        room: 'Convention Hall A'
      },
      {
        time: '11:00 – 12:30',
        title: 'Paper Session 3B: Real-Time Graphics & Creative Tooling',
        speaker: 'Peer-reviewed presentations (5 papers)',
        track: 'design',
        trackLabel: 'UX & Graphics',
        room: 'Auditorium B'
      },
      {
        time: '14:00 – 15:15',
        title: 'Panel: Research Funding, Patents & Deep-Tech Incubation',
        speaker: 'Faculty mentors from AICTE, DST-SERB & GEU TBI',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Convention Hall A'
      },
      {
        time: '15:45 – 16:45',
        title: 'Best Paper Awards & Closing Valedictory',
        speaker: 'DICCT 2027 Program Committee',
        track: 'keynote',
        trackLabel: 'Closing',
        room: 'Convention Hall A'
      }
    ]
  };

  /* ---------- Hero Cursor-Reactive Light Canvas & Parallax ---------- */
  const heroSection = document.getElementById('top');
  const heroGrid = heroSection ? heroSection.querySelector('.hero__grid') : null;
  const heroBg = heroSection ? heroSection.querySelector('.hero-bg') : null;
  const heroLayers = Array.from(document.querySelectorAll('.hero-bg__layer'));
  const heroAuroras = Array.from(document.querySelectorAll('.hero-bg__aurora'));
  const cursorGlow = document.getElementById('hero-cursor-glow');
  const heroCanvas = document.getElementById('hero-canvas');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSection && heroBg) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let pointerActive = false;
    let pointerBgX = 0;
    let pointerBgY = 0;
    let smoothBgX = 0;
    let smoothBgY = 0;

    // Interactive constellation mesh on <canvas>
    let ctx = null;
    let canvasW = 0;
    let canvasH = 0;
    let particles = [];

    const createParticles = () => {
      const count = Math.min(78, Math.max(40, Math.round((canvasW * canvasH) / 16500)));
      const palette = [
        { rgb: '40, 40, 150', r: 2.6 },   // GEU blue
        { rgb: '102, 118, 224', r: 3.1 }, // Soft indigo
        { rgb: '229, 174, 48', r: 3.2 },  // Warm gold
        { rgb: '64, 175, 194', r: 2.8 }   // Soft cyan
      ];
      particles = Array.from({ length: count }, (_, i) => {
        const swatch = palette[i % palette.length];
        return {
          x: Math.random() * canvasW,
          y: Math.random() * canvasH,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          baseR: swatch.r + Math.random() * 1.4,
          rgb: swatch.rgb,
          alpha: 0.48 + Math.random() * 0.34
        };
      });
    };

    const resizeCanvas = () => {
      if (!heroCanvas) return;
      const rect = heroBg.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasW = rect.width;
      canvasH = rect.height;
      heroCanvas.width = Math.max(1, Math.floor(canvasW * dpr));
      heroCanvas.height = Math.max(1, Math.floor(canvasH * dpr));
      ctx = heroCanvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) createParticles();
    };

    const drawCanvas = () => {
      if (!ctx || !canvasW || !canvasH) return;
      ctx.clearRect(0, 0, canvasW, canvasH);

      const linkDist = 172;
      const cursorDist = 235;

      // Subtle glowing halo ring around cursor position
      if (pointerActive && !prefersReduced) {
        ctx.strokeStyle = 'rgba(229, 174, 48, 0.26)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(smoothBgX, smoothBgY, 26, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 203, 5, 0.22)';
        ctx.beginPath();
        ctx.arc(smoothBgX, smoothBgY, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          // Noticeable magnetic drift around cursor
          if (pointerActive) {
            const dx = p.x - smoothBgX;
            const dy = p.y - smoothBgY;
            const d = Math.hypot(dx, dy);
            if (d > 1 && d < cursorDist) {
              const force = ((cursorDist - d) / cursorDist) * 0.14;
              p.x += (dx / d) * force * 8.5;
              p.y += (dy / d) * force * 8.5;
            }
          }

          if (p.x < -12) p.x = canvasW + 12;
          if (p.x > canvasW + 12) p.x = -12;
          if (p.y < -12) p.y = canvasH + 12;
          if (p.y > canvasH + 12) p.y = -12;
        }

        // Connect neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const opacity = (1 - dist / linkDist) * 0.28;
            ctx.strokeStyle = `rgba(68, 78, 168, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Luminous warm gold thread from particle to cursor
        if (pointerActive && !prefersReduced) {
          const cdx = p.x - smoothBgX;
          const cdy = p.y - smoothBgY;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist < cursorDist) {
            const opacity = (1 - cdist / cursorDist) * 0.56;
            ctx.strokeStyle = `rgba(229, 174, 48, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(smoothBgX, smoothBgY);
            ctx.stroke();
          }
        }

        // Soft outer halo + crisp core dot
        ctx.fillStyle = `rgba(${p.rgb}, ${(p.alpha * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseR * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.baseR, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReduced) {
      drawCanvas();
    } else {
      const renderLoop = () => {
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;
        smoothBgX += (pointerBgX - smoothBgX) * 0.1;
        smoothBgY += (pointerBgY - smoothBgY) * 0.1;

        heroLayers.forEach((layer) => {
          const depth = Number(layer.dataset.depth) || 0.06;
          const tx = (currentX * depth * 320).toFixed(2);
          const ty = (currentY * depth * 320).toFixed(2);
          layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });

        heroAuroras.forEach((orb, idx) => {
          const factor = (idx + 1) * 48;
          const dir = idx % 2 === 0 ? 1 : -1;
          orb.style.transform = `translate3d(${(currentX * factor * dir).toFixed(2)}px, ${(currentY * factor * dir).toFixed(2)}px, 0)`;
        });

        if (cursorGlow && pointerActive) {
          cursorGlow.style.transform = `translate3d(${smoothBgX.toFixed(2)}px, ${smoothBgY.toFixed(2)}px, 0)`;
        }

        drawCanvas();
        requestAnimationFrame(renderLoop);
      };

      requestAnimationFrame(renderLoop);

      heroSection.addEventListener('pointermove', (e) => {
        const sRect = heroSection.getBoundingClientRect();
        targetX = (e.clientX - sRect.left) / sRect.width - 0.5;
        targetY = (e.clientY - sRect.top) / sRect.height - 0.5;

        const bRect = heroBg.getBoundingClientRect();
        pointerBgX = e.clientX - bRect.left;
        pointerBgY = e.clientY - bRect.top;

        if (!pointerActive) {
          smoothBgX = pointerBgX;
          smoothBgY = pointerBgY;
          pointerActive = true;
          if (cursorGlow) cursorGlow.style.opacity = '1';
        }

        if (heroGrid) {
          const gRect = heroGrid.getBoundingClientRect();
          heroGrid.style.setProperty('--mx', `${(e.clientX - gRect.left).toFixed(1)}px`);
          heroGrid.style.setProperty('--my', `${(e.clientY - gRect.top).toFixed(1)}px`);
        }
      });

      heroSection.addEventListener('pointerleave', () => {
        targetX = 0;
        targetY = 0;
        pointerActive = false;
        if (cursorGlow) cursorGlow.style.opacity = '0';
      });
    }
  }

  /* ---------- Sticky Header ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Active Nav Highlight ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- Mobile Drawer ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const setDrawer = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawer(!isOpen);
  });

  mobileDrawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

  /* ---------- One-Shot Scroll Reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Countdown Timer ---------- */
  const targetDate = new Date('2027-04-22T09:00:00+05:30').getTime();
  const paperDeadline = new Date('2027-02-15T23:59:59+05:30').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdDeadlineDays = document.getElementById('cd-deadline-days');

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const updateCountdown = () => {
    const now = Date.now();
    if (cdDeadlineDays) {
      const deadlineDiff = paperDeadline - now;
      cdDeadlineDays.textContent = deadlineDiff > 0 ? String(Math.ceil(deadlineDiff / (1000 * 60 * 60 * 24))) : '0';
    }
    const diff = targetDate - now;
    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    cdDays.textContent = String(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- Interactive Schedule Filtering ---------- */
  const scheduleList = document.getElementById('schedule-list');
  const dayButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const trackButtons = Array.from(document.querySelectorAll('.filter-pill[data-track]'));

  let activeDay = 1;
  let activeTrack = 'all';

  const renderSchedule = () => {
    const items = (SCHEDULE[activeDay] || []).filter(
      (item) => activeTrack === 'all' || item.track === activeTrack
    );

    if (!items.length) {
      scheduleList.innerHTML =
        '<div class="schedule-empty">No sessions match this track filter on Day ' +
        activeDay +
        '. Select <strong>All Sessions</strong> to view the full day.</div>';
      return;
    }

    scheduleList.innerHTML = items
      .map(
        (item) => `
        <article class="schedule-row">
          <div class="schedule-row__time">${item.time}</div>
          <div>
            <h3 class="schedule-row__title">${item.title}</h3>
            <p class="schedule-row__speaker">${item.speaker}</p>
          </div>
          <div class="schedule-row__meta">
            <span class="track-chip ${item.track === 'keynote' ? 'track-chip--keynote' : ''}">${item.trackLabel}</span>
            <span class="schedule-row__room">${item.room}</span>
          </div>
        </article>`
      )
      .join('');
  };

  dayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDay = Number(btn.dataset.day);
      dayButtons.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle('is-active', selected);
        b.setAttribute('aria-selected', String(selected));
      });
      renderSchedule();
    });
  });

  trackButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrack = btn.dataset.track;
      trackButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSchedule();
    });
  });

  renderSchedule();

  /* ---------- Modal Helpers ---------- */
  const openModal = (modalEl) => {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modalEl.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = (modalEl) => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = document.getElementById(el.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
    if (mobileDrawer.classList.contains('is-open')) setDrawer(false);
  });

  /* ---------- Speaker Abstract Modal ---------- */
  const speakerModal = document.getElementById('speaker-modal');
  const spBadge = document.getElementById('speaker-modal-badge');
  const spName = document.getElementById('speaker-modal-name');
  const spRole = document.getElementById('speaker-modal-role');
  const spTalk = document.getElementById('speaker-modal-talk');
  const spBio = document.getElementById('speaker-modal-bio');

  document.querySelectorAll('.speaker-card').forEach((card) => {
    card.addEventListener('click', () => {
      const sp = SPEAKERS[Number(card.dataset.speaker)];
      if (!sp) return;
      spBadge.textContent = sp.badge;
      spName.textContent = sp.name;
      spRole.textContent = sp.role;
      spTalk.textContent = sp.talk;
      spBio.textContent = sp.bio;
      openModal(speakerModal);
    });
  });

  /* ---------- Registration Modal & Validation ---------- */
  const registerModal = document.getElementById('register-modal');
  const regFormView = document.getElementById('register-form-view');
  const regSuccessView = document.getElementById('register-success-view');
  const regForm = document.getElementById('register-form');
  const regTierSelect = document.getElementById('reg-tier');
  const regError = document.getElementById('reg-error');

  document.querySelectorAll('.js-open-register').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tier = btn.dataset.tier;
      if (tier && regTierSelect) regTierSelect.value = tier;
      regFormView.hidden = false;
      regSuccessView.hidden = true;
      regError.hidden = true;
      openModal(registerModal);
    });
  });

  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = regForm.name.value.trim();
    const email = regForm.email.value.trim();
    const org = regForm.org.value.trim();
    const tier = regForm.tier.value;
    const track = regForm.track.value;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !org || !emailOk) {
      regError.textContent = 'Please enter your full name, institution, and a valid email address.';
      regError.hidden = false;
      return;
    }

    regError.hidden = true;
    const refId = 'GEU-27-' + Math.floor(10000 + Math.random() * 90000);
    document.getElementById('reg-ref-id').textContent = refId;
    document.getElementById('reg-out-name').textContent = `${name} (${org})`;
    document.getElementById('reg-out-tier').textContent = tier;
    document.getElementById('reg-out-track').textContent = track;
    document.getElementById('reg-success-text').textContent =
      `A provisional registration confirmation has been prepared for ${email}. Present this reference ID at the Silver Jubilee Convention Centre desk.`;

    regFormView.hidden = true;
    regSuccessView.hidden = false;
    regForm.reset();
  });

  /* ---------- Announcement Bar Dismiss ---------- */
  const noticeBar = document.getElementById('notice-bar');
  const noticeClose = document.getElementById('notice-close');
  if (noticeBar && noticeClose) {
    noticeClose.addEventListener('click', () => {
      noticeBar.hidden = true;
      document.body.classList.add('notice-dismissed');
    });
  }

  /* ---------- Dual-Audience Segmented Switcher (Dribbble) ---------- */
  const AUDIENCE_PATHWAYS = {
    attendee: [
      {
        num: '1',
        title: 'Choose Your Delegate Pass',
        desc: 'Student, Academic or Industry, with full 3-day entry.'
      },
      {
        num: '2',
        title: 'Bookmark Lab & Keynote Slots',
        desc: 'Filter the schedule by track.'
      },
      {
        num: '3',
        title: 'Check In at Clement Town',
        desc: 'Collect your badge at Silver Jubilee Convention Centre on 22 April.'
      }
    ],
    author: [
      {
        num: '1',
        title: 'Pick a Research Track',
        desc: 'Align your paper with one of our four peer-reviewed tracks.'
      },
      {
        num: '2',
        title: 'Submit by 15 February 2027',
        desc: 'Double-blind review by our international faculty committee.'
      },
      {
        num: '3',
        title: 'Present & Publish',
        desc: 'Present on campus and appear in the indexed DICCT proceedings.'
      }
    ]
  };

  const audienceContent = document.getElementById('audience-content');
  const segmentedBtns = Array.from(document.querySelectorAll('.segmented__btn'));

  const renderAudience = (role) => {
    const steps = AUDIENCE_PATHWAYS[role] || AUDIENCE_PATHWAYS.attendee;
    audienceContent.innerHTML = steps
      .map(
        (step) => `
        <div class="pathway-card">
          <span class="pathway-card__num">${step.num}</span>
          <h3 class="pathway-card__title">${step.title}</h3>
          <p class="pathway-card__desc">${step.desc}</p>
        </div>`
      )
      .join('');
  };

  if (audienceContent && segmentedBtns.length) {
    segmentedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        segmentedBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderAudience(btn.dataset.role);
      });
    });
    renderAudience('attendee');
  }

  /* ---------- Proceedings Archive Index (Awwwards + Dribbble) ---------- */
  const ARCHIVE_ITEMS = [
    {
      code: 'DICCT-26-014',
      title: 'Sub-8-Bit Quantization Benchmarks for Himalayan Edge Weather Stations',
      author: 'A. Verma, S. Rawat',
      dept: 'Centre for AI & HPC',
      track: 'AI & HPC',
      badge: 'Best Paper',
      summary: 'Evaluates compact transformer and CNN quantization pipelines deployed on solar-powered edge nodes across Uttarakhand mountain relays, reducing power draw by 41% without sacrificing short-horizon forecast precision.'
    },
    {
      code: 'DICCT-26-029',
      title: 'Swiss Grid Discipline in Dense Telemetry & Academic Dashboards',
      author: 'N. Joshi, Prof. R. Mehra',
      dept: 'UX & Interaction Design',
      track: 'UX & Graphics',
      badge: 'Studio Award',
      summary: 'Compares comprehension speed and error rates between high-density typographic layouts and card-heavy dashboards across 120 university lab operators, demonstrating faster visual scanning under hairline-grid systems.'
    },
    {
      code: 'BIOCOM-26-007',
      title: 'Predictive Yield Modeling for Sustainable Millet Intercropping',
      author: 'Dr. P. Negi, K. Bisht',
      dept: 'Biotechnology & Data Science',
      track: 'Bio & Systems',
      badge: 'Best Paper',
      summary: 'Combines multi-seasonal soil telemetry with lightweight gradient-boosted models to advise regional growers on resilient intercropping schedules suited to rain-fed Himalayan terraces.'
    },
    {
      code: 'DICCT-26-041',
      title: 'Low-Latency WebGPU Shader Pipelines for Classroom Visualization',
      author: 'R. Kapoor',
      dept: 'Computer Science & Engg.',
      track: 'UX & Graphics',
      badge: 'Oral Paper',
      summary: 'Presents an open browser-based rendering engine enabling real-time fluid and molecular simulations on standard student laptops with zero native plugin installation.'
    },
    {
      code: 'DICCT-26-052',
      title: 'Energy-Aware Scheduling for University GPU Teaching Clusters',
      author: 'M. Tiwari, Dr. A. Kulkarni',
      dept: 'Centre for AI & HPC',
      track: 'AI & HPC',
      badge: 'Oral Paper',
      summary: 'Introduces a fair-share batch queue scheduler that aligns student deep-learning workloads with campus rooftop solar generation curves, cutting peak grid load by 28%.'
    },
    {
      code: 'DICCT-26-063',
      title: 'On-Device Accessibility Auditing for iOS Student Prototypes',
      author: 'T. Singh, A. Bhandari',
      dept: 'iOS Student Developer Program',
      track: 'Bio & Systems',
      badge: 'Demo Showcase',
      summary: 'Documents an automated contrast, VoiceOver focus-order, and dynamic-type checklist integrated directly into campus mobile development cohorts.'
    },
    {
      code: 'BIOCOM-26-019',
      title: 'Optical Sorting Workflows for Post-Harvest Quality Screening',
      author: 'S. Chauhan, Dr. D. Pant',
      dept: 'Biotechnology & Env. Science',
      track: 'Bio & Systems',
      badge: 'Poster',
      summary: 'Proposes an affordable dual-camera spectral inspection rig capable of detecting early spoilage markers before cold-chain dispatch.'
    },
    {
      code: 'DICCT-26-078',
      title: 'Explainable Anomaly Detection in Campus Microgrid Telemetry',
      author: 'V. Malhotra, R. Deshmukh',
      dept: 'Electrical & Computing Lab',
      track: 'AI & HPC',
      badge: 'Best Paper',
      summary: 'Pairs time-series forecasting with concise natural-language fault attribution so facility engineers can isolate switchgear anomalies minutes earlier.'
    }
  ];

  const archiveTbody = document.getElementById('archive-tbody');
  const archiveCount = document.getElementById('archive-count');
  const archiveSearch = document.getElementById('archive-search');
  const archiveFilterBtns = Array.from(document.querySelectorAll('[data-archive-filter]'));
  const archiveModal = document.getElementById('archive-modal');

  let activeArchiveFilter = 'all';
  let activeArchiveQuery = '';

  const renderArchive = () => {
    if (!archiveTbody) return;
    const q = activeArchiveQuery.trim().toLowerCase();
    const filtered = ARCHIVE_ITEMS.filter((item) => {
      const matchFilter =
        activeArchiveFilter === 'all' ||
        item.track === activeArchiveFilter ||
        item.badge === activeArchiveFilter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.dept.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });

    if (archiveCount) {
      archiveCount.textContent = String(filtered.length).padStart(2, '0');
    }

    if (!filtered.length) {
      archiveTbody.innerHTML =
        '<tr><td colspan="5" class="schedule-empty">No archived entries match your current filter or search.</td></tr>';
      return;
    }

    archiveTbody.innerHTML = filtered
      .map(
        (item) => `
        <tr>
          <td>
            <p class="archive-row__title">${item.title}</p>
            <span class="archive-row__code">${item.code}</span>
          </td>
          <td>
            <span class="archive-row__author">${item.author}</span>
            <span class="archive-row__dept">${item.dept}</span>
          </td>
          <td><span class="micro-badge">${item.track}</span></td>
          <td><span class="micro-badge ${item.badge === 'Best Paper' ? 'micro-badge--gold' : ''}">${item.badge}</span></td>
          <td class="text-right">
            <button type="button" class="archive-view-btn" data-archive-code="${item.code}">
              <span>Abstract</span>
              <svg class="archive-view-btn__icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </button>
          </td>
        </tr>`
      )
      .join('');

    archiveTbody.querySelectorAll('.archive-view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = ARCHIVE_ITEMS.find((x) => x.code === btn.dataset.archiveCode);
        if (!entry || !archiveModal) return;
        document.getElementById('archive-modal-code').textContent = entry.code;
        document.getElementById('archive-modal-title').textContent = entry.title;
        document.getElementById('archive-modal-author').textContent = `${entry.author} · ${entry.dept}`;
        document.getElementById('archive-modal-track').textContent = entry.track;
        document.getElementById('archive-modal-badge').textContent = entry.badge;
        document.getElementById('archive-modal-summary').textContent = entry.summary;
        openModal(archiveModal);
      });
    });
  };

  archiveFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArchiveFilter = btn.dataset.archiveFilter;
      archiveFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderArchive();
    });
  });

  if (archiveSearch) {
    archiveSearch.addEventListener('input', (e) => {
      activeArchiveQuery = e.target.value;
      renderArchive();
    });
  }

  renderArchive();

  /* ---------- Sticky Floating Bottom Jump Dock (Awwwards) ---------- */
  const floatingDock = document.getElementById('floating-dock');
  const dockLinks = Array.from(document.querySelectorAll('.dock-link'));

  const toggleDock = () => {
    if (!floatingDock) return;
    floatingDock.classList.toggle('is-visible', window.scrollY > 420);
  };
  window.addEventListener('scroll', toggleDock, { passive: true });
  toggleDock();

  if ('IntersectionObserver' in window && dockLinks.length) {
    const dockSections = dockLinks
      .map((l) => document.querySelector(l.getAttribute('href')))
      .filter(Boolean);
    const dockSpy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          dockLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    dockSections.forEach((sec) => dockSpy.observe(sec));
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });
})();
