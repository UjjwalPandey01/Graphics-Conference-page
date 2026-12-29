/* ==========================================================================
   DICCT '27 — Interactive Poster Edition (Zero dependencies, ES6+)
   ========================================================================== */

(() => {
  'use strict';

  const SPEAKERS = [
    {
      tag: 'K—01 // AI & HPC',
      name: 'Dr. Ananya Kulkarni',
      org: 'Centre for AI & HPC · Graphic Era University, Dehradun',
      talk: 'Verifiable Intelligence on Constrained Compute',
      bio: 'Leading high-performance computing initiatives at Graphic Era University, Dr. Kulkarni builds quantized inference pipelines, energy-aware clusters, and reproducible evaluation frameworks deployed across academia and industry.'
    },
    {
      tag: 'K—02 // DESIGN & GRAPHICS',
      name: 'Prof. Henrik Lindholm',
      org: 'Chair of Computational Design · Nordic Institute of Visual Media',
      talk: 'Quiet Interfaces: Precision Grids & Low-Noise Software',
      bio: 'With two decades bridging editorial typography and human-computer interaction, Prof. Lindholm studies why restraint, grid clarity, and minimal motion consistently outperform decorative interface trends.'
    },
    {
      tag: 'K—03 // SMART SYSTEMS',
      name: 'Dr. Mei-Ling Zhou',
      org: 'Principal Researcher · Tongji University, Shanghai',
      talk: 'Resilient Urban Sensing: From Lab to City Scale',
      bio: 'Dr. Zhou builds low-power sensor networks for air-quality monitoring, transit optimization, and sustainable Himalayan and coastal research corridors.'
    },
    {
      tag: 'PL—01 // INDUSTRY',
      name: 'Rohan Deshmukh',
      org: 'VP of Platform Engineering · Apex Cloud Systems, Bengaluru',
      talk: 'Closing the Gap Between Papers & Production Systems',
      bio: 'A veteran systems architect overseeing multi-region cloud platforms, Rohan shares practical playbooks for turning academic prototypes into fault-tolerant production software.'
    }
  ];

  const SCHEDULE = {
    1: [
      { time: '09:00–09:45', title: 'Check-In & Coffee', sub: 'Silver Jubilee Foyer · Badge & kit pickup', tag: 'General', room: 'ATRIUM' },
      { time: '10:00–11:00', title: 'Inaugural Address', sub: 'Prof. Dr. Kamal Ghanshala & invited dignitaries', tag: 'Keynote', room: 'HALL A' },
      { time: '11:30–12:30', title: 'Verifiable Intelligence on Constrained Compute', sub: 'Dr. Ananya Kulkarni · Centre for AI & HPC', tag: 'Keynote', room: 'HALL A' },
      { time: '14:00–15:30', title: 'Session 1A: Distributed ML & Edge Systems', sub: '6 peer-reviewed presentations · CSE Dept.', tag: 'AI & HPC', room: 'AUD B' },
      { time: '16:00–17:30', title: 'Lab: Modern Design Systems', sub: 'UX & Interaction Design Cohort', tag: 'Design', room: 'DESIGN LAB' }
    ],
    2: [
      { time: '09:30–10:30', title: 'Quiet Interfaces & Low-Noise Software', sub: 'Prof. Henrik Lindholm · Nordic Institute', tag: 'Keynote', room: 'HALL A' },
      { time: '11:00–12:30', title: 'BIOCOM Symposium: Sustainable Ecosystems', sub: 'Biotechnology & Environmental Science', tag: 'Systems', room: 'SEMINAR 02' },
      { time: '14:00–15:30', title: 'Resilient Urban Sensing', sub: 'Dr. Mei-Ling Zhou · Tongji University', tag: 'Keynote', room: 'HALL A' },
      { time: '16:00–17:30', title: 'iOS Dev Program & TBI Demo Floor', sub: 'Live student prototypes & startups', tag: 'Systems', room: 'INNOVATION HUB' },
      { time: '19:00–21:30', title: 'Conference Gala Dinner', sub: 'Faculty & Industry pass holders', tag: 'General', room: 'LAWN' }
    ],
    3: [
      { time: '09:30–10:30', title: 'From Papers to Production Architecture', sub: 'Rohan Deshmukh · Apex Cloud Systems', tag: 'Keynote', room: 'HALL A' },
      { time: '11:00–12:30', title: 'Session 3B: Real-Time Graphics & WebGPU', sub: '5 peer-reviewed presentations', tag: 'Design', room: 'AUD B' },
      { time: '14:00–15:15', title: 'Panel: Grants, Patents & Incubation', sub: 'AICTE, DST-SERB & GEU TBI Mentors', tag: 'AI & HPC', room: 'HALL A' },
      { time: '15:45–16:45', title: 'Best Paper Awards & Valedictory', sub: 'DICCT 2027 Program Committee', tag: 'Keynote', room: 'HALL A' }
    ]
  };

  /* ---------- Live IST Clock & T-Minus Countdown ---------- */
  const confTime = new Date('2027-04-22T09:00:00+05:30').getTime();
  const dlTime = new Date('2027-02-15T23:59:59+05:30').getTime();
  const clockEl = document.getElementById('ist-clock');
  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  const tick = () => {
    const now = Date.now();
    if (clockEl) {
      const ist = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(new Date(now));
      clockEl.textContent = `IST ${ist}`;
    }

    const dlDays = Math.max(0, Math.ceil((dlTime - now) / 86400000));
    document.getElementById('dl-days').textContent = `(${dlDays}d)`;

    const diff = Math.max(0, confTime - now);
    document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000));
    document.getElementById('cd-h').textContent = pad(Math.floor((diff / 3600000) % 24));
    document.getElementById('cd-m').textContent = pad(Math.floor((diff / 60000) % 60));
    document.getElementById('cd-s').textContent = pad(Math.floor((diff / 1000) % 60));
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- Track Accordion ---------- */
  const trackItems = Array.from(document.querySelectorAll('[data-track-item]'));
  trackItems.forEach((item) => {
    const btn = item.querySelector('.track-item__trigger');
    const panel = item.querySelector('.track-item__panel');
    const icon = item.querySelector('.track-item__icon');
    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      trackItems.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.track-item__trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.track-item__panel').hidden = true;
        other.querySelector('.track-item__icon').textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        icon.textContent = '−';
      }
    });
  });

  /* ---------- Schedule Board ---------- */
  const board = document.getElementById('board');
  const dayTabs = Array.from(document.querySelectorAll('.day-tab'));
  const chipBtns = Array.from(document.querySelectorAll('.chip-btn'));
  let activeDay = 1;
  let activeFilter = 'all';

  const renderBoard = () => {
    const rows = (SCHEDULE[activeDay] || []).filter(
      (r) => activeFilter === 'all' || r.tag === activeFilter
    );
    if (!rows.length) {
      board.innerHTML = '<div class="board-row"><div></div><div><p class="board-sub">No matching sessions on this day. Select ALL to reset.</p></div><div></div></div>';
      return;
    }
    board.innerHTML = rows
      .map(
        (r) => `
        <article class="board-row">
          <div class="board-time">${r.time}</div>
          <div>
            <h3 class="board-title">${r.title}</h3>
            <p class="board-sub">${r.sub}</p>
          </div>
          <div class="board-meta">
            <span class="board-tag ${r.tag === 'Keynote' ? 'board-tag--key' : ''}">${r.tag.toUpperCase()}</span>
            <span class="board-room">${r.room}</span>
          </div>
        </article>`
      )
      .join('');
  };

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeDay = Number(tab.dataset.day);
      dayTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      renderBoard();
    });
  });

  chipBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      chipBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBoard();
    });
  });
  renderBoard();

  /* ---------- Speaker Dossier Modal ---------- */
  const spModal = document.getElementById('sp-modal');
  const spBg = document.getElementById('sp-backdrop');
  const closeSp = () => {
    spModal.hidden = true;
    spBg.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.sp-card').forEach((card) => {
    card.addEventListener('click', () => {
      const s = SPEAKERS[Number(card.dataset.idx)];
      if (!s) return;
      document.getElementById('sp-tag').textContent = s.tag;
      document.getElementById('sp-name').textContent = s.name;
      document.getElementById('sp-org').textContent = s.org;
      document.getElementById('sp-talk').textContent = s.talk;
      document.getElementById('sp-bio').textContent = s.bio;
      spModal.hidden = false;
      spBg.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('sp-close').addEventListener('click', closeSp);
  spBg.addEventListener('click', closeSp);

  /* ---------- Registration Drawer + Live Badge Preview ---------- */
  const drawer = document.getElementById('drawer');
  const drBg = document.getElementById('dr-backdrop');
  const form = document.getElementById('reg-form');
  const done = document.getElementById('reg-done');
  const err = document.getElementById('form-err');
  const inName = document.getElementById('in-name');
  const inOrg = document.getElementById('in-org');
  const inTier = document.getElementById('in-tier');
  const badgeName = document.getElementById('badge-name');
  const badgeOrg = document.getElementById('badge-org');
  const badgeTier = document.getElementById('badge-tier');
  const badgeCode = document.getElementById('badge-code');

  const syncBadge = () => {
    badgeName.textContent = inName.value.trim() ? inName.value.trim().toUpperCase() : 'YOUR NAME';
    badgeOrg.textContent = inOrg.value.trim() ? inOrg.value.trim().toUpperCase() : 'INSTITUTION / ORGANIZATION';
    badgeTier.textContent = inTier.value.toUpperCase();
  };
  [inName, inOrg, inTier].forEach((el) => el.addEventListener('input', syncBadge));
  inTier.addEventListener('change', syncBadge);

  const openDrawer = (tier) => {
    if (tier) inTier.value = tier;
    syncBadge();
    badgeCode.textContent = 'GEU-27-' + Math.floor(10000 + Math.random() * 90000);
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
    const name = inName.value.trim();
    const email = form.email.value.trim();
    const org = inOrg.value.trim();
    if (!name || !org || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = 'ERROR // Enter your name, organization, and a valid email.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    document.getElementById('done-msg').textContent =
      `Badge ${badgeCode.textContent} issued for ${name} (${org}). A copy is queued for ${email}.`;
    form.hidden = true;
    done.hidden = false;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!spModal.hidden) closeSp();
    if (!drawer.hidden) closeDrawer();
  });

  /* ---------- Mobile Menu ---------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  menuBtn.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a, button').forEach((el) =>
    el.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    })
  );
})();
