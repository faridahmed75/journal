/*
 * Shared layout and helpers.
 * Draws the demo banner, site header and footer (public pages) or the
 * sidebar and top bar (editorial panel), so each page holds only its content.
 * In production these would be server-side templates (OJS theme or app layout).
 */
(function () {
  const J = window.JOURNAL;
  const root = document.body.dataset.root || '';
  const active = document.body.dataset.active || '';

  const MJ = window.MJ = {
    root,
    esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    param(k) { return new URLSearchParams(location.search).get(k); },
    article(id) { return window.ARTICLES.find(a => a.id === id); },
    issue(id) { return window.ISSUES.find(i => i.id === id); },
    currentIssue() { return window.ISSUES.find(i => i.current); },
    issueLabel(i) { return `Vol. ${i.vol} No. ${i.no} (${i.date})`; },
    doi(a) { return `${J.doiPrefix}/${a.id}`; },
    articleUrl(a) { return `${root}article.html?id=${a.id}`; },
    authorNames(a) { return a.authors.map(x => x.name).join(', '); },
    initials(n) { return n.replace(/^(Prof\.|Dr\.|Md\.)\s*/g, '').replace(/^(Prof\.|Dr\.)\s*/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase(); },
    toast(msg) {
      let t = document.querySelector('.toast');
      if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.textContent = msg; t.hidden = false;
      clearTimeout(MJ._tt); MJ._tt = setTimeout(() => { t.hidden = true; }, 3600);
    },
    sectionChip(s) {
      const map = { 'Research Articles': 'chip-teal', 'Review Articles': 'chip-amber', 'Short Communications': 'chip-blue', 'Editorial': 'chip-grey' };
      const label = { 'Research Articles': 'Research article', 'Review Articles': 'Review article', 'Short Communications': 'Short communication', 'Editorial': 'Editorial' }[s] || s;
      return `<span class="chip ${map[s] || 'chip-grey'}">${label}</span>`;
    },
    oaBadge() { return '<span class="oa"><svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"><path d="M2.5 6V4a2.5 2.5 0 0 1 5 0" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="1" y="6" width="8" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Open access</span>'; },
    articleItem(a, opts = {}) {
      const iss = MJ.issue(a.issue);
      return `<article class="art">
        <div class="chips">${opts.hideSection ? '' : MJ.sectionChip(a.section)}${MJ.oaBadge()}</div>
        <a class="art-title" href="${MJ.articleUrl(a)}">${MJ.esc(a.title)}</a>
        <div class="art-authors">${MJ.esc(MJ.authorNames(a))}</div>
        <div class="art-meta"><span>${MJ.esc(MJ.issueLabel(iss))}</span><span>pp. ${a.pages}</span><span>DOI: <a href="${MJ.articleUrl(a)}">${MJ.doi(a)}</a></span></div>
        <div class="art-links"><a href="${MJ.articleUrl(a)}">Abstract</a><a href="${MJ.articleUrl(a)}#full-text">HTML</a><a href="${MJ.articleUrl(a)}" data-pdf>PDF</a><span class="small" style="font-weight:400">${a.views.toLocaleString()} views · ${a.downloads.toLocaleString()} downloads</span></div>
      </article>`;
    }
  };

  const demoBar = `<div class="demo-bar no-print"><div class="wrap">
    <span><b>Demo site by JoulesLabs.</b> Articles, people, institutions and data shown here are fictional sample content.</span>
    <span>${root ? `<a href="${root}index.html">Public site</a> · ` : ''}<a href="${root}admin/index.html">Editorial panel</a></span>
  </div></div>`;

  /* ----- Public site ----- */
  const navItems = [
    ['home', 'index.html', 'Home'],
    ['issue', 'issue.html', 'Current issue'],
    ['archive', 'archive.html', 'Archive'],
    ['about', 'about.html', 'About'],
    ['board', 'editorial-board.html', 'Editorial board'],
    ['policies', 'policies.html', 'Policies'],
    ['authors', 'authors.html', 'For authors']
  ];

  const siteTop = document.getElementById('site-top');
  if (siteTop) {
    siteTop.innerHTML = `${demoBar}
    <a class="skip" href="#main">Skip to content</a>
    <div class="topline"><div class="wrap">
      <span>Open access · Double-blind peer review · ISSN ${J.issnOnline} (online)</span>
      <span class="cluster" style="gap:16px"><a href="search.html">Search</a><a href="login.html">Log in</a><a href="login.html#register">Register</a></span>
    </div></div>
    <header class="site-header"><div class="wrap" style="position:relative">
      <a class="brand" href="index.html"><img src="assets/img/logo.svg" alt=""><span><span class="brand-name">${J.name}</span><span class="brand-sub">Published by ${J.publisher}</span></span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mainnav" aria-label="Menu"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      <nav class="nav" id="mainnav" aria-label="Main">
        ${navItems.map(([k, href, label]) => `<a class="nl" href="${href}"${k === active ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
        <a class="btn btn-primary" href="submit.html">Submit</a>
      </nav>
    </div></header>`;
    const btn = siteTop.querySelector('.menu-btn'), nav = siteTop.querySelector('#mainnav');
    btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
  }

  const siteFoot = document.getElementById('site-footer');
  if (siteFoot) {
    siteFoot.innerHTML = `<footer class="footer"><div class="wrap">
      <div class="footer-grid">
        <div class="stack-s"><a class="brand" href="index.html" style="color:#fff"><img src="assets/img/logo-white.svg" alt="" style="width:40px;height:40px"><span class="brand-name" style="font-size:17px">${J.short}</span></a>
          <p>${J.name}. Published by ${J.publisher}, ${J.city}.</p><p>ISSN (online): ${J.issnOnline}</p></div>
        <div><h2>Journal</h2><ul><li><a href="about.html">Aims and scope</a></li><li><a href="editorial-board.html">Editorial board</a></li><li><a href="issue.html">Current issue</a></li><li><a href="archive.html">Archive</a></li><li><a href="about.html#indexing">Indexing</a></li></ul></div>
        <div><h2>Authors and reviewers</h2><ul><li><a href="authors.html">Author guidelines</a></li><li><a href="submit.html">Submit a manuscript</a></li><li><a href="policies.html#apc">Charges and waivers</a></li><li><a href="policies.html#peer-review">Peer review</a></li><li><a href="admin/review.html">Reviewer area</a></li></ul></div>
        <div><h2>Policies</h2><ul><li><a href="policies.html#ethics">Publication ethics</a></li><li><a href="policies.html#open-access">Open access and licence</a></li><li><a href="policies.html#plagiarism">Plagiarism</a></li><li><a href="policies.html#archiving">Archiving</a></li><li><a href="about.html#contact">Contact</a></li></ul></div>
      </div>
      <div class="footer-bottom">
        <span class="cc"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="Arial">cc</text></svg>Articles are published under CC BY 4.0 unless stated otherwise.</span>
        <span>Discoverable via Google Scholar · Crossref · ORCID · OAI-PMH</span>
        <span>Platform by JoulesLabs</span>
      </div>
    </div></footer>`;
  }

  /* ----- Editorial panel ----- */
  const subs = window.SUBMISSIONS || [];
  const count = st => subs.filter(s => s.stage === st).length;
  const panelNav = [
    ['label', 'Workflow'],
    ['dashboard', 'index.html', 'Dashboard'],
    ['submissions', 'submissions.html', 'Submissions', subs.filter(s => s.stage !== 'Declined').length],
    ['review', 'review.html', 'My review tasks', 1],
    ['issues', 'issues.html', 'Issues'],
    ['label', 'Administration'],
    ['payments', 'payments.html', 'Payments and DOIs', (window.INVOICES || []).filter(i => i.status !== 'Paid' && i.status !== 'Waived').length],
    ['users', 'users.html', 'Users and roles'],
    ['label', 'Site'],
    ['public', '../index.html', 'View public site']
  ];
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.innerHTML = `<a class="brand-panel" href="index.html"><img src="../assets/img/logo-white.svg" alt=""><span><b>${J.short} Editorial</b><span>Journal workspace</span></span></a>` +
      panelNav.map(n => n[0] === 'label' ? `<div class="side-label">${n[1]}</div>` :
        `<a class="sl" href="${n[1]}"${n[0] === active ? ' aria-current="page"' : ''}><span>${n[2]}</span>${n[3] ? `<span class="count">${n[3]}</span>` : ''}</a>`).join('');
  }
  const topbar = document.getElementById('topbar');
  if (topbar) {
    const who = document.body.dataset.user || 'Farhana Yasmin';
    const role = document.body.dataset.role || 'Managing Editor';
    topbar.outerHTML = `${demoBar}<div class="topbar">
      <div class="cluster" style="flex:1;min-width:0">
        <button class="btn btn-sm panel-toggle" type="button" aria-controls="sidebar" aria-expanded="false">Menu</button>
        <form class="searchbar" role="search" action="submissions.html" style="flex:1;max-width:380px"><label class="sr-only" for="gsearch">Search submissions</label><input class="in" id="gsearch" name="q" placeholder="Search submissions, people, DOIs"></form>
      </div>
      <div class="user-chip"><span class="avatar avatar-sm">${MJ.initials(who)}</span><span><b style="display:block;font-size:14px">${who}</b><span class="small">${role}</span></span></div>
    </div>`;
    const tg = document.querySelector('.panel-toggle');
    tg.addEventListener('click', () => { const o = sidebar.classList.toggle('open'); tg.setAttribute('aria-expanded', String(o)); });
  }

  /* PDF links in the demo */
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pdf]');
    if (p) { e.preventDefault(); MJ.toast('Demo: the typeset PDF galley would download here.'); }
  });
})();
