/* Small, progressively enhanced interactions. Content stays readable without JS. */
(() => {
  'use strict';
  const root = document.documentElement;
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#site-navigation');
  const mobile = matchMedia('(max-width: 900px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = document.querySelector('.motion-control');
  let paused = false;
  try { paused = localStorage.getItem('satvik-motion-paused') === 'true'; } catch (_) { /* Optional preference storage. */ }

  function applyMotion() {
    root.dataset.motion = paused || reduced.matches ? 'paused' : 'running';
    if (motionButton) {
      motionButton.hidden = reduced.matches;
      motionButton.setAttribute('aria-pressed', String(paused));
      motionButton.textContent = paused ? 'Resume animations' : 'Pause animations';
    }
  }
  applyMotion();
  reduced.addEventListener('change', applyMotion);
  motionButton?.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('satvik-motion-paused', String(paused)); } catch (_) { /* Keep the current session preference. */ }
    applyMotion();
  });
  document.addEventListener('visibilitychange', () => { root.dataset.pageHidden = String(document.hidden); });

  function setMenu(open) {
    if (!nav || !menu) return;
    nav.hidden = mobile.matches && !open;
    menu.hidden = !mobile.matches;
    menu.setAttribute('aria-expanded', String(mobile.matches && open));
  }
  setMenu(false);
  mobile.addEventListener('change', () => setMenu(false));
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav?.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches) return;
    setMenu(false);
    const target = document.getElementById(link.hash.slice(1));
    if (target) { target.tabIndex = -1; target.focus({ preventScroll: true }); }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && menu?.getAttribute('aria-expanded') === 'true') {
      setMenu(false); menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (mobile.matches && menu?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.masthead')) setMenu(false);
  });

  // Reveal only elements below the viewport, after the observer is available.
  if ('IntersectionObserver' in window && !reduced.matches && !paused) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.section-header, .focus-card, .project, .global-copy, .global-visual, .atlas-link, .about-copy, .detail-card, .education-card, .contact-grid > div').forEach((element, index) => {
      if (element.getBoundingClientRect().top < innerHeight) return;
      element.style.setProperty('--reveal-delay', `${index % 3 * 55}ms`);
      element.classList.add('reveal-ready');
      reveal.observe(element);
    });
  }

  const progress = document.querySelector('.reading-progress');
  const navigationLinks = Array.from(nav?.querySelectorAll('a[href^="#"]') || []);
  const navigationTargets = navigationLinks.map(link => ({ link, section: document.getElementById(link.hash.slice(1)) })).filter(item => item.section);
  let scrollQueued = false;
  function updateScroll() {
    const range = root.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0})`;
    let current = null;
    for (const item of navigationTargets) {
      const bounds = item.section.getBoundingClientRect();
      if (bounds.top <= 170 && bounds.bottom > 100) current = item.link;
    }
    for (const link of navigationLinks) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    scrollQueued = false;
  }
  function queueScroll() { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll', queueScroll, { passive: true });
  addEventListener('resize', queueScroll, { passive: true });
  updateScroll();

  const publications = Array.from(document.querySelectorAll('.publication'));
  const controls = document.querySelector('.publication-controls');
  const search = document.querySelector('#publication-query');
  const filters = Array.from(document.querySelectorAll('.filter-btn'));
  const showAll = document.querySelector('.publication-show');
  const status = document.querySelector('.publication-status');
  const empty = document.querySelector('.publication-empty');
  if (!publications.length || !controls || !search || !showAll || !status || !empty) return;
  const records = publications.map(element => ({ element, kind: element.dataset.kind, text: `${element.textContent} ${element.dataset.authors || ''}`.toLocaleLowerCase() }));
  let activeFilter = 'all';
  let expanded = false;
  const initialCount = 6;
  function filterPublications() {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const matches = records.filter(record => (activeFilter === 'all' || record.kind === activeFilter) && terms.every(term => record.text.includes(term)));
    const limit = terms.length || expanded ? matches.length : initialCount;
    const visible = new Set(matches.slice(0, limit));
    records.forEach(record => { record.element.hidden = !visible.has(record); });
    status.textContent = matches.length ? `Showing ${Math.min(limit, matches.length)} of ${matches.length} listed ${activeFilter === 'preprint' ? 'preprints' : activeFilter === 'article' ? 'journal articles' : 'publications'}${terms.length ? ' matching your search' : ''}.` : 'No matching publications.';
    empty.hidden = matches.length !== 0;
    showAll.hidden = terms.length > 0 || matches.length <= initialCount;
    showAll.setAttribute('aria-expanded', String(expanded));
    showAll.textContent = expanded ? 'Show fewer publications ↑' : `Show all ${matches.length} listed ${activeFilter === 'preprint' ? 'preprints' : activeFilter === 'article' ? 'journal articles' : 'publications'} ↓`;
    queueScroll();
  }
  controls.hidden = false;
  status.hidden = false;
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    expanded = false;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    filterPublications();
  }));
  search.addEventListener('input', () => { expanded = false; filterPublications(); });
  showAll.addEventListener('click', () => {
    const wasExpanded = expanded;
    expanded = !expanded;
    filterPublications();
    if (wasExpanded) document.querySelector('#publications').scrollIntoView({ behavior: reduced.matches || paused ? 'auto' : 'smooth', block: 'start' });
  });
  filterPublications();
})();
