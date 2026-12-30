/* ==========================================================================
   DICCT 2027 — Top-Nav Conference Hub Interactions (Zero dependencies)
   ========================================================================== */

(() => {
  'use strict';

  const SPEAKERS = [
    {
      tag: 'Keynote 01',
      name: 'Dr. Ananya Kulkarni',
      org: 'Director, Distributed AI Systems · Centre for AI & HPC, Dehradun',
      talk: 'Verifiable Intelligence on Constrained Compute',
      bio: 'Leading high-performance computing initiatives at Graphic Era University, Dr. Kulkarni focuses on quantized inference pipelines, energy-aware clusters, and reproducible model evaluation across academia and industry.'
    },
    {
      tag: 'Keynote 02',
      name: 'Prof. Henrik Lindholm',
      org: 'Chair of Computational Design · Nordic Institute of Visual Media',
      talk: 'Quiet Interfaces: Grids & Low-Noise Software',
      bio: 'With two decades bridging editorial typography and human-computer interaction, Prof. Lindholm examines why restraint, grid clarity, and minimal motion consistently outperform decorative interface trends.'
    },
    {
      tag: 'Keynote 03',
      name: 'Dr. Mei-Ling Zhou',
      org: 'Principal Researcher, Smart Cities · Tongji University, Shanghai',
      talk: 'Resilient Urban Sensing: Lab to City Scale',
      bio: 'Dr. Zhou builds low-power sensor networks for air-quality monitoring, transit optimization, and sustainable Himalayan and coastal ecosystems.'
    },
    {
      tag: 'Plenary',
      name: 'Rohan Deshmukh',
      org: 'VP of Platform Engineering · Apex Cloud Systems, Bengaluru',
      talk: 'From Published Papers to Production Systems',
      bio: 'A veteran systems architect overseeing multi-region cloud platforms, Rohan shares practical playbooks for turning academic prototypes into fault-tolerant production products.'
    }
  ];

  const SCHEDULE = {
    1: [
      { time: '09:00–09:45', title: 'Check-In & Morning Coffee', sub: 'Silver Jubilee Foyer · Badge collection', tag: 'General', room: 'Main Atrium' },
      { time: '10:00–11:00', title: 'Inaugural Address', sub: 'Prof. Dr. Kamal Ghanshala & invited guests', tag: 'Keynote', room: 'Hall A' },
      { time: '11:30–12:30', title: 'Verifiable Intelligence on Constrained Compute', sub: 'Dr. Ananya Kulkarni · Centre for AI & HPC', tag: 'Keynote', room: 'Hall A' },
      { time: '14:00–15:30', title: 'Session 1A: Distributed ML & Edge Inference', sub: '6 peer-reviewed presentations · CSE Dept.', tag: 'AI & HPC', room: 'Auditorium B' },
      { time: '16:00–17:30', title: 'Studio Lab: Modern Design Systems', sub: 'UX & Interaction Design Cohort', tag: 'Design', room: 'Design Lab' }
    ],
    2: [
      { time: '09:30–10:30', title: 'Quiet Interfaces & Low-Noise Software', sub: 'Prof. Henrik Lindholm · Nordic Institute', tag: 'Keynote', room: 'Hall A' },
      { time: '11:00–12:30', title: 'BIOCOM Symposium: Food Ecosystems', sub: 'Biotechnology & Environmental Science', tag: 'Systems', room: 'Seminar 02' },
      { time: '14:00–15:30', title: 'Resilient Urban Sensing', sub: 'Dr. Mei-Ling Zhou · Tongji University', tag: 'Keynote', room: 'Hall A' },
      { time: '16:00–17:30', title: 'iOS Dev Program & TBI Demo Floor', sub: 'Live student prototypes & startups', tag: 'Systems', room: 'Innovation Hub' },
      { time: '19:00–21:30', title: 'Conference Gala Dinner', sub: 'Faculty & Industry pass holders', tag: 'General', room: 'Silver Jubilee Lawn' }
    ],
    3: [
      { time: '09:30–10:30', title: 'From Papers to Production Systems', sub: 'Rohan Deshmukh · Apex Cloud Systems', tag: 'Keynote', room: 'Hall A' },
      { time: '11:00–12:30', title: 'Session 3B: Real-Time Graphics & WebGPU', sub: '5 peer-reviewed presentations', tag: 'Design', room: 'Auditorium B' },
      { time: '14:00–15:15', title: 'Panel: Grants, Patents & Incubation', sub: 'AICTE, DST-SERB & GEU TBI Mentors', tag: 'AI & HPC', room: 'Hall A' },
      { time: '15:45–16:45', title: 'Best Paper Awards & Valedictory', sub: 'DICCT 2027 Program Committee', tag: 'Keynote', room: 'Hall A' }
    ]
  };

  /* ---------- Countdown ---------- */
  const confTime = new Date('2027-04-22T09:00:00+05:30').getTime();
  const dlTime = new Date('2027-02-15T23:59:59+05:30').getTime();
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tick = () => {
    const now = Date.now();
    const dlEl = document.getElementById('dl-days');
    if (dlEl) {
      dlEl.textContent = `(${Math.max(0, Math.ceil((dlTime - now) / 86400000))}d left)`;
    }
    const diff = Math.max(0, confTime - now);
    document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000));
    document.getElementById('cd-h').textContent = pad(Math.floor((diff / 3600000) % 24));
    document.getElementById('cd-m').textContent = pad(Math.floor((diff / 60000) % 60));
    document.getElementById('cd-s').textContent = pad(Math.floor((diff / 1000) % 60));
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Active Top Nav ---------- */
  const navLinks = Array.from(document.querySelectorAll('.top-nav a'));
  const secs = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && secs.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === id));
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    secs.forEach((s) => obs.observe(s));
  }

  /* ---------- Schedule ---------- */
  const agenda = document.getElementById('agenda');
  const dayItems = Array.from(document.querySelectorAll('.day-item'));
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  let activeDay = 1;
  let activeFilter = 'all';

  const renderAgenda = () => {
    const rows = (SCHEDULE[activeDay] || []).filter(
      (r) => activeFilter === 'all' || r.tag === activeFilter
    );
    if (!rows.length) {
      agenda.innerHTML = '<div class="agenda-row"><div></div><p class="agenda-sub">No matching sessions on this day. Select <strong>All</strong> to view the full day.</p><div></div></div>';
      return;
    }
    agenda.innerHTML = rows
      .map(
        (r) => `
        <article class="agenda-row">
          <div class="agenda-time">${r.time}</div>
          <div>
            <h3 class="agenda-title">${r.title}</h3>
            <p class="agenda-sub">${r.sub}</p>
          </div>
          <div class="agenda-meta">
            <span class="agenda-tag ${r.tag === 'Keynote' ? 'agenda-tag--gold' : ''}">${r.tag}</span>
            <span class="agenda-room">${r.room}</span>
          </div>
        </article>`
      )
      .join('');
  };

  dayItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDay = Number(btn.dataset.day);
      dayItems.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderAgenda();
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderAgenda();
    });
  });
  renderAgenda();

  /* ---------- Speaker Modal ---------- */
  const spModal = document.getElementById('sp-modal');
  const spBg = document.getElementById('sp-backdrop');
  const closeSp = () => {
    spModal.hidden = true;
    spBg.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.sp-row').forEach((row) => {
    row.addEventListener('click', () => {
      const s = SPEAKERS[Number(row.dataset.idx)];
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
  const drBg = document.getElementById('dr-backdrop');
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

  document.querySelectorAll('.js-open-drawer').forEach((b) =>
    b.addEventListener('click', () => openDrawer(b.dataset.tier))
  );
  document.getElementById('dr-close').addEventListener('click', closeDrawer);
  document.getElementById('done-close').addEventListener('click', closeDrawer);
  drBg.addEventListener('click', closeDrawer);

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
    document.getElementById('done-msg').textContent = `Prepared for ${name} (${org}). Confirmation queued for ${email}.`;
    form.hidden = true;
    done.hidden = false;
    form.reset();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!spModal.hidden) closeSp();
    if (!drawer.hidden) closeDrawer();
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn.addEventListener('click', () => {
    const open = !mobileNav.classList.contains('is-open');
    mobileNav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
  });
  mobileNav.querySelectorAll('a, button').forEach((el) =>
    el.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    })
  );
})();
