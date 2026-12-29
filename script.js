/* ==========================================================================
   DICCT 2027 — Interactive Modules (Zero dependencies, ES6+)
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- Structured Data ---------- */
  const SPEAKERS = [
    {
      badge: 'Keynote 01 · AI & Computing',
      name: 'Dr. Ananya Kulkarni',
      role: 'Director, Distributed AI Systems · Centre for AI & HPC, Dehradun',
      talk: 'Verifiable Intelligence on Constrained Compute',
      bio: 'Leading high-performance computing initiatives at Graphic Era University, Dr. Kulkarni focuses on quantized inference pipelines, energy-aware clusters, and reproducible evaluation frameworks deployed across academia and industry.'
    },
    {
      badge: 'Keynote 02 · Design & Graphics',
      name: 'Prof. Henrik Lindholm',
      role: 'Chair of Computational Design · Nordic Institute of Visual Media',
      talk: 'Quiet Interfaces: Grids, Typography, and Low-Noise Software',
      bio: 'With two decades bridging editorial typography and human-computer interaction, Prof. Lindholm examines why restraint, grid discipline, and minimal motion consistently outperform decorative interface trends.'
    },
    {
      badge: 'Keynote 03 · Smart Systems',
      name: 'Dr. Mei-Ling Zhou',
      role: 'Principal Researcher · Tongji University, Shanghai',
      talk: 'Resilient Urban Sensing: From Lab to City Scale',
      bio: 'Dr. Zhou collaborates with international engineering consortia to build low-power sensor networks for air-quality monitoring, transit optimization, and sustainable Himalayan and coastal ecosystems.'
    },
    {
      badge: 'Plenary · Industry',
      name: 'Rohan Deshmukh',
      role: 'VP of Platform Engineering · Apex Cloud Systems, Bengaluru',
      talk: 'From Published Papers to Production Architecture',
      bio: 'A veteran systems architect overseeing multi-region cloud platforms, Rohan shares practical playbooks for turning academic prototypes and student venture ideas into fault-tolerant production products.'
    }
  ];

  const SCHEDULE = {
    1: [
      {
        time: '09:00 – 09:45',
        title: 'Registration & Coffee',
        speaker: 'Silver Jubilee Foyer · Delegate Check-in',
        track: 'keynote',
        trackLabel: 'General',
        room: 'Main Atrium'
      },
      {
        time: '10:00 – 11:00',
        title: 'Inaugural Address',
        speaker: 'Prof. Dr. Kamal Ghanshala & Invited Guests',
        track: 'keynote',
        trackLabel: 'Keynote',
        room: 'Hall A'
      },
      {
        time: '11:30 – 12:30',
        title: 'Verifiable Intelligence on Constrained Compute',
        speaker: 'Dr. Ananya Kulkarni — Centre for AI & HPC',
        track: 'ai',
        trackLabel: 'AI & HPC',
        room: 'Hall A'
      },
      {
        time: '14:00 – 15:30',
        title: 'Session 1A: Distributed ML & Edge Inference',
        speaker: 'Peer-reviewed papers (6 presentations)',
        track: 'ai',
        trackLabel: 'AI & HPC',
        room: 'Auditorium B'
      },
      {
        time: '16:00 – 17:30',
        title: 'Lab: Accessible Design Systems',
        speaker: 'Department of UX & Interaction Design',
        track: 'design',
        trackLabel: 'Design',
        room: 'Design Lab'
      }
    ],
    2: [
      {
        time: '09:30 – 10:30',
        title: 'Quiet Interfaces: Grids & Low-Noise Software',
        speaker: 'Prof. Henrik Lindholm — Nordic Institute',
        track: 'design',
        trackLabel: 'Keynote',
        room: 'Hall A'
      },
      {
        time: '11:00 – 12:30',
        title: 'BIOCOM Symposium: Food Ecosystems',
        speaker: 'Biotechnology & Environmental Science',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Seminar Hall 02'
      },
      {
        time: '14:00 – 15:30',
        title: 'Resilient Urban Sensing',
        speaker: 'Dr. Mei-Ling Zhou — Tongji University',
        track: 'keynote',
        trackLabel: 'Keynote',
        room: 'Hall A'
      },
      {
        time: '16:00 – 17:30',
        title: 'Student Prototypes & TBI Demo Floor',
        speaker: 'Live demonstrations from campus labs',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Innovation Hub'
      },
      {
        time: '19:00 – 21:30',
        title: 'Conference Dinner',
        speaker: 'Silver Jubilee Lawn (Faculty & Industry)',
        track: 'keynote',
        trackLabel: 'Evening',
        room: 'Campus Courtyard'
      }
    ],
    3: [
      {
        time: '09:30 – 10:30',
        title: 'From Papers to Production Architecture',
        speaker: 'Rohan Deshmukh — Apex Cloud Systems',
        track: 'ai',
        trackLabel: 'Plenary',
        room: 'Hall A'
      },
      {
        time: '11:00 – 12:30',
        title: 'Session 3B: Real-Time Graphics',
        speaker: 'Peer-reviewed papers (5 presentations)',
        track: 'design',
        trackLabel: 'Design',
        room: 'Auditorium B'
      },
      {
        time: '14:00 – 15:15',
        title: 'Panel: Funding, Patents & Incubation',
        speaker: 'AICTE, DST-SERB & GEU TBI mentors',
        track: 'bio',
        trackLabel: 'Bio & Systems',
        room: 'Hall A'
      },
      {
        time: '15:45 – 16:45',
        title: 'Best Paper Awards & Closing',
        speaker: 'DICCT 2027 Program Committee',
        track: 'keynote',
        trackLabel: 'Closing',
        room: 'Hall A'
      }
    ]
  };

  const AUDIENCE_PATHWAYS = {
    attendee: [
      {
        num: '01',
        title: 'Choose a Pass',
        desc: 'Select Student, Academic, or Industry registration with full 3-day entry.'
      },
      {
        num: '02',
        title: 'Plan Sessions',
        desc: 'Filter the schedule by day and track to bookmark keynotes and labs.'
      },
      {
        num: '03',
        title: 'Check In',
        desc: 'Collect your badge at Silver Jubilee Convention Centre on 22 April.'
      }
    ],
    author: [
      {
        num: '01',
        title: 'Select a Track',
        desc: 'Match your manuscript to one of the four peer-reviewed tracks.'
      },
      {
        num: '02',
        title: 'Submit by 15 Feb 2027',
        desc: 'All manuscripts undergo double-blind review by the committee.'
      },
      {
        num: '03',
        title: 'Present & Publish',
        desc: 'Present on campus and appear in the indexed DICCT proceedings.'
      }
    ]
  };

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
      title: 'Grid Discipline in Dense Telemetry & Academic Dashboards',
      author: 'N. Joshi, Prof. R. Mehra',
      dept: 'UX & Interaction Design',
      track: 'UX & Graphics',
      badge: 'Studio Award',
      summary: 'Compares comprehension speed and error rates between high-density typographic layouts and card-heavy dashboards across 120 university lab operators, demonstrating faster scanning under hairline-grid systems.'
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

  /* ---------- Sticky Header ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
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
    setDrawer(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileDrawer.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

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
      cdDeadlineDays.textContent = deadlineDiff > 0 ? String(Math.ceil(deadlineDiff / 86400000)) : '0';
    }
    const diff = targetDate - now;
    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }
    cdDays.textContent = String(Math.floor(diff / 86400000));
    cdHours.textContent = pad(Math.floor((diff / 3600000) % 24));
    cdMins.textContent = pad(Math.floor((diff / 60000) % 60));
    cdSecs.textContent = pad(Math.floor((diff / 1000) % 60));
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- Role Switcher ---------- */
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

  /* ---------- Schedule Filtering ---------- */
  const scheduleList = document.getElementById('schedule-list');
  const dayButtons = Array.from(document.querySelectorAll('.tab-btn'));
  const trackButtons = Array.from(document.querySelectorAll('.filter-btn[data-track]'));

  let activeDay = 1;
  let activeTrack = 'all';

  const renderSchedule = () => {
    const items = (SCHEDULE[activeDay] || []).filter(
      (item) => activeTrack === 'all' || item.track === activeTrack
    );

    if (!items.length) {
      scheduleList.innerHTML =
        `<div class="schedule-empty">No sessions match this filter on Day ${activeDay}. Select <strong>All</strong> to view the full day.</div>`;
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
            <span class="meta-tag ${item.track === 'keynote' ? 'meta-tag--gold' : ''}">${item.trackLabel}</span>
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

  /* ---------- Speaker Modal ---------- */
  const speakerModal = document.getElementById('speaker-modal');
  document.querySelectorAll('.speaker-card').forEach((card) => {
    card.addEventListener('click', () => {
      const sp = SPEAKERS[Number(card.dataset.speaker)];
      if (!sp) return;
      document.getElementById('speaker-modal-badge').textContent = sp.badge;
      document.getElementById('speaker-modal-name').textContent = sp.name;
      document.getElementById('speaker-modal-role').textContent = sp.role;
      document.getElementById('speaker-modal-talk').textContent = sp.talk;
      document.getElementById('speaker-modal-bio').textContent = sp.bio;
      openModal(speakerModal);
    });
  });

  /* ---------- Registration Modal ---------- */
  const registerModal = document.getElementById('register-modal');
  const regFormView = document.getElementById('register-form-view');
  const regSuccessView = document.getElementById('register-success-view');
  const regForm = document.getElementById('register-form');
  const regTierSelect = document.getElementById('reg-tier');
  const regError = document.getElementById('reg-error');

  document.querySelectorAll('.js-open-register').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tier && regTierSelect) regTierSelect.value = btn.dataset.tier;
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
      `A provisional confirmation has been prepared for ${email}. Present this reference ID at the Silver Jubilee Convention Centre desk.`;

    regFormView.hidden = true;
    regSuccessView.hidden = false;
    regForm.reset();
  });

  /* ---------- Proceedings Archive ---------- */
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
        '<tr><td colspan="5" class="schedule-empty">No archived entries match your search.</td></tr>';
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
          <td><span class="meta-tag">${item.track}</span></td>
          <td><span class="meta-tag ${item.badge === 'Best Paper' ? 'meta-tag--gold' : ''}">${item.badge}</span></td>
          <td class="text-right">
            <button type="button" class="archive-view-btn" data-archive-code="${item.code}">Abstract &nearr;</button>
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
