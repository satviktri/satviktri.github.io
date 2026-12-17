<section id="publications" class="section"><div class="container">
  <div class="section-header section-header--split"><div><h2 class="section-title">Selected <em>publications.</em></h2></div><div><a class="text-link section-aside-link" href="https://scholar.google.com/citations?user=d-8xB2sAAAAJ&amp;hl=en">View Google Scholar <span aria-hidden="true">↗</span></a></div></div>
  <div class="publication-controls" hidden><div class="publication-filters" role="group" aria-label="Filter publications by type"><button class="filter-btn" type="button" data-filter="all" aria-pressed="true">All work</button><button class="filter-btn" type="button" data-filter="article" aria-pressed="false">Journal articles</button><button class="filter-btn" type="button" data-filter="preprint" aria-pressed="false">Preprints</button></div><div class="publication-search"><label class="sr-only" for="publication-query">Search publications by title, author, journal, or year</label><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="m12 12 5 5" stroke="currentColor" stroke-width="1.5"/></svg><input id="publication-query" type="search" placeholder="Search publications…" autocomplete="off"></div></div>
  <p class="publication-status" aria-live="polite" aria-atomic="true" hidden></p>
  <div class="publication-list">
{% for paper in site.data.publications.selected %}{% include publication.html paper=paper kind='article' %}{% endfor %}
{% for paper in site.data.publications.more %}{% include publication.html paper=paper kind='article' %}{% endfor %}
{% for paper in site.data.publications.preprints %}{% include publication.html paper=paper kind='preprint' %}{% endfor %}
  </div>
  <p class="publication-empty" hidden>No results. Try another search.</p>
  <div class="publication-footer"><button type="button" class="btn btn--outline publication-show" hidden>Show all listed publications <span aria-hidden="true">↓</span></button><p>Preprints have not undergone journal peer review.</p></div>
</div></section>
