/* ==========================================================================
   DICCT 2027 — Dark Summit Demo Interactions (Vanilla ES6)
   ========================================================================== */

(() => {
  'use strict';

  const SPEAKERS = [
    {
      tag: 'Keynote 01',
      name: 'Dr. Ananya Kulkarni',
      org: 'Director, Distributed AI Systems · Centre for AI & HPC, Dehradun',
      talk: 'Verifiable Intelligence: Reliable Models on Constrained Compute',
      bio: 'Leading high-performance computing initiatives at Graphic Era University, Dr. Kulkarni focuses on quantized inference pipelines, energy-aware clusters, and reproducible model evaluation across academia and industry.'
    },
    {
      tag: 'Keynote 02',
      name: 'Prof. Henrik Lindholm',
      org: 'Chair of Computational Design · Nordic Institute of Visual Media',
      talk: 'Quiet Interfaces: Precision Grids, Typography & Low-Noise Software',
      bio: 'With two decades bridging editorial typography and human-computer interaction, Prof. Lindholm examines why restraint, grid clarity, and minimal motion consistently outperform decorative UI trends.'
    },
    {
      tag: 'Keynote 03',
      name: 'Dr. Mei-Ling Zhou',
      org: 'Principal Researcher, Smart Cities · Tongji University, Shanghai',
      talk: 'Resilient Urban Sensing: From Lab Prototype to City Scale',
      bio: 'Dr. Zhou builds low-power sensor networks for air-quality monitoring, transit optimization, and sustainable ecosystems across Himalayan and coastal research corridors.'
    },
    {
      tag: 'Plenary',
      name: 'Rohan Deshmukh',
      org: 'VP of Platform Engineering · Apex Cloud Systems, Bengaluru',
      talk: 'Closing the Gap Between Published Papers & Production Systems',
      bio: 'A veteran systems architect overseeing multi-region cloud platforms, Rohan shares practical playbooks for turning academic prototypes into fault-tolerant production products.'
    }
  ];

  const SCHEDULE = {
    1: [
      { time: '09:00 – 09:45', title: 'Delegate Check-In & Morning Coffee', sub: 'Silver Jubilee Foyer · Badge & Kit Collection', kind: 'General', room: 'Main Atrium' },
      { time: '10:00 – 11:00', title: 'Inaugural Ceremony & Presidential Address', sub: 'Prof. Dr. Kamal Ghanshala & Invited Guests', kind: 'Keynote', room: 'Convention Hall A' },
      { time: '11:30 – 12:30', title: 'Verifiable Intelligence on Constrained Compute', sub: 'Dr. Ananya Kulkarni · Centre for AI & HPC', kind: 'Keynote', room: 'Convention Hall A' },
      { time: '14:00 – 15:30', title: 'Paper Session 1A: Distributed ML & Edge Systems', sub: '6 peer-reviewed presentations · CSE Department', kind: 'AI & HPC', room: 'Auditorium B' },
      { time: '16:00 – 17:30', title: 'Studio Lab: Modern Design Systems', sub: 'UX & Interaction Design Cohort', kind: 'Design', room: 'iMac Design Lab' }
    ],
    2: [
      { time: '09:30 – 10:30', title: 'Quiet Interfaces & Low-Noise Software', sub: 'Prof. Henrik Lindholm · Nordic Institute', kind: 'Keynote', room: 'Convention Hall A' },
      { time: '11:00 – 12:30', title: 'BIOCOM Special Symposium: Sustainable Ecosystems', sub: 'Biotechnology & Environmental Science', kind: 'Biology', room: 'Seminar Hall 02' },
      { time: '14:00 – 15:30', title: 'Resilient Urban Sensing & Global Partnerships', sub: 'Dr. Mei-Ling Zhou · Tongji University', kind: 'Keynote', room: 'Convention Hall A' },
      { time: '16:00 – 17:30', title: 'iOS Developer Program & TBI Demo Floor', sub: 'Live student prototypes & incubated startups', kind: 'Venture', room: 'Innovation Hub' },
      { time: '19:00 – 21:30', title: 'Conference Gala Dinner', sub: 'Faculty & Industry pass holders', kind: 'Evening', room: 'Silver Jubilee Lawn' }
    ],
    3: [
      { time: '09:30 – 10:30', title: 'From Published Papers to Production Architecture', sub: 'Rohan Deshmukh · Apex Cloud Systems', kind: 'Plenary', room: 'Convention Hall A' },
      { time: '11:00 – 12:30', title: 'Paper Session 3B: Real-Time Graphics & WebGPU', sub: '5 peer-reviewed presentations', kind: 'Graphics', room: 'Auditorium B' },
      { time: '14:00 – 15:15', title: 'Panel: Grants, Patents & Deep-Tech Incubation', sub: 'AICTE, DST-SERB & GEU TBI Mentors', kind: 'Panel', room: 'Convention Hall A' },
      { time: '15:45 – 16:45', title: 'Best Paper Awards & Valedictory', sub: 'DICCT 2027 Program Committee', kind: 'Closing', room: 'Convention Hall A' }
    ]
  };

  /* ---------- Sticky Header ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Cursor-Tracking Spotlight on Cards ---------- */
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Countdown ---------- */
  const conf = new Date('2027-04-22T09:00:00+05:30').getTime();
  const dl = new Date('2027-02-15T23:59:59+05:30').getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tick = () => {
    const now = Date.now();
    const dlDays = Math.max(0, Math.ceil((dl - now) / 86400000));
    document.getElementById('deadline-pill').textContent = `(${dlDays}d left)`;

    const diff = Math.max(0, conf - now);
    document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000));
    document.getElementById('cd-h').textContent = pad(Math.floor((diff / 3600000) % 24));
    document.getElementById('cd-m').textContent = pad(Math.floor((diff / 60000) % 60));
    document.getElementById('cd-s').textContent = pad(Math.floor((diff / 1000) % 60));
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Timeline Schedule ---------- */
  const timeline = document.getElementById('timeline');
  const dayBtns = Array.from(document.querySelectorAll('.day-btn'));

  const renderTimeline = (day) => {
    timeline.innerHTML = (SCHEDULE[day] || [])
      .map(
        (item) => `
        <article class="tl-item spotlight">
          <div class="tl-time">${item.time}</div>
          <div>
            <h3 class="tl-title">${item.title}</h3>
            <p class="tl-sub">${item.sub}</p>
          </div>
          <div class="tl-right">
            <span class="chip ${item.kind === 'Keynote' ? 'chip--gold' : ''}">${item.kind}</span>
            <div>${item.room}</div>
          </div>
        </article>`
      )
      .join('');
  };

  dayBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      dayBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderTimeline(Number(btn.dataset.day));
    });
  });
  renderTimeline(1);

  /* ---------- Speaker Modal ---------- */
  const spModal = document.getElementById('sp-modal');
  const spBg = document.getElementById('sp-backdrop');
  const closeSp = () => {
    spModal.hidden = true;
    spBg.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.speaker-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const s = SPEAKERS[Number(tile.dataset.idx)];
      if (!s) return;
      document.getElementById('sp-tag').textContent = s.tag;
      document.getElementById('sp-name').textContent = s.name;
      document.getElementById('sp-org').textContent = s.org;
      document.getElementById('sp-talk').textContent = `“${s.talk}”`;
      document.getElementById('sp-bio').textContent = s.bio;
      spModal.hidden = false;
      spBg.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('sp-close').addEventListener('click', closeSp);
  spBg.addEventListener('click', closeSp);

  /* ---------- Registration Drawer ---------- */
  const drawer = document.getElementById('drawer');
  const drBg = document.getElementById('drawer-backdrop');
  const form = document.getElementById('reg-form');
  const done = document.getElementById('reg-done');
  const err = document.getElementById('form-err');
  const tierSel = document.getElementById('drawer-tier');

  const openDrawer = (tier) => {
    if (tier) tierSel.value = tier;
    form.hidden = false;
    done.hidden = true;
    err.hidden = true;
    drawer.hidden = false;
    drBg.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    drawer.hidden = true;
    drBg.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.js-open-drawer').forEach((b) => b.addEventListener('click', () => openDrawer(b.dataset.tier)));
  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  document.getElementById('done-close').addEventListener('click', closeDrawer);
  drBg.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!spModal.hidden) closeSp();
    if (!drawer.hidden) closeDrawer();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const org = form.org.value.trim();
    if (!name || !org || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = 'Please enter your name, institution, and a valid email address.';
      err.hidden = false;
      return;
    }
    document.getElementById('done-ref').textContent = 'GEU-27-' + Math.floor(10000 + Math.random() * 90000);
    document.getElementById('done-msg').textContent = `Prepared for ${name} (${org}). A confirmation copy is queued for ${email}.`;
    form.hidden = true;
    done.hidden = false;
    form.reset();
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn.addEventListener('click', () => {
    const open = !mobileNav.classList.contains('is-open');
    mobileNav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a, button').forEach((el) =>
    el.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    })
  );
})();
