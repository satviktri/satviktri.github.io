---
layout: homepage
sitemap: true
---

<section id="initiatives" class="section"><div class="container">
  <div class="section-header"><h2 class="section-title">Research <em>focus.</em></h2></div>
  <div class="focus-grid">
    <article class="focus-card"><div class="focus-art"><img src="{{ '/assets/img/research/radiation-oncology.webp' | relative_url }}" alt="Conceptual illustration of a radiotherapy linear accelerator with converging red beams" width="960" height="640" loading="lazy" decoding="async"></div><h3>Radiation oncology & imaging</h3><p>AI for treatment workflows and patient communication.</p><a class="text-link" href="#projects">Explore the research <span aria-hidden="true">↗</span></a></article>
    <article class="focus-card"><div class="focus-art"><img src="{{ '/assets/img/research/clinical-ai.webp' | relative_url }}" alt="Conceptual glass-blue compute core connecting a network of AI agents" width="960" height="640" loading="lazy" decoding="async"></div><h3>Artificial intelligence</h3><p>Foundation models, spatial reasoning, and multi-agent systems.</p><a class="text-link" href="#publications">Read the publications <span aria-hidden="true">↗</span></a></article>
    <article class="focus-card"><div class="focus-art"><img src="{{ '/assets/img/research/global-health.webp' | relative_url }}" alt="Conceptual blue-and-white globe with red and blue connections across regions" width="960" height="640" loading="lazy" decoding="async"></div><h3>Global health & equity</h3><p>Imaging access and clinical education across healthcare settings.</p><a class="text-link" href="#global-health">See the collaborations <span aria-hidden="true">↗</span></a></article>
  </div>
  </div></section>

<section id="projects" class="section section--wash"><div class="container">
  <div class="section-header"><h2 class="section-title">Selected <em>projects.</em></h2></div>
  <div class="project-grid">
    <article class="project"><div class="project__top"><span class="project__index">01</span><svg class="project__glyph" viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="2" stroke="currentColor" stroke-width="1.5"/><circle cx="24" cy="24" r="10" stroke="currentColor" stroke-width="1.5"/><path d="M24 3v11m0 20v11M3 24h11m20 0h11" stroke="currentColor" stroke-width="1.5"/><circle cx="27" cy="22" r="3" fill="#d82d43"/></svg></div><h3>SPARC-Rad</h3><p>A 300-question benchmark for spatial and anatomical reasoning in radiology AI.</p><div class="publication__links"><a href="https://penn-rail.github.io/SPARC-Rad-Benchmark/">Benchmark</a><a href="https://arxiv.org/abs/2608.00100">Preprint</a></div></article>
    <article class="project"><div class="project__top"><span class="project__index">02</span><svg class="project__glyph" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="m10 12 28 0M10 12l14 26m14-26L24 38" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="12" r="5" fill="white" stroke="currentColor" stroke-width="1.5"/><circle cx="38" cy="12" r="5" fill="white" stroke="currentColor" stroke-width="1.5"/><circle cx="24" cy="38" r="5" fill="currentColor"/></svg></div><h3>MARC v1</h3><p>An open-source framework for inspectable, multi-agent clinical reasoning.</p><div class="publication__links"><a href="https://github.com/Penn-RAIL/MARC-v1">Code</a><a href="https://arxiv.org/abs/2608.13476">Preprint</a></div></article>
    <article class="project"><div class="project__top"><span class="project__index">03</span><svg class="project__glyph" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 5h17l8 8v30H13V5Z" stroke="currentColor" stroke-width="1.5"/><path d="M29 5v10h9M19 23h12m-12 7h12m-12 7h7" stroke="currentColor" stroke-width="1.5"/><path d="m5 23 3 3 5-7" stroke="#d82d43" stroke-width="2"/></svg></div><h3>CheckSupport</h3><p>A local AI tool for completing reporting checklists with manuscript evidence.</p><div class="publication__links"><a href="https://arxiv.org/abs/2605.16377">Read the preprint</a></div></article>
  </div>
</div></section>

<section id="global-health" class="section global-feature"><div class="container">
  <div class="global-grid"><div class="global-copy"><h2 class="section-title">Global health.<br><em>Local partnerships.</em></h2><p>With Penn Medicine, RAD-AID, and the Botswana–UPenn Partnership, I help develop MedGemma tools for lung disease care. The planned pilot covers triage, reporting, multilingual patient summaries, and local training.</p><a class="text-link text-link--light" href="https://pc3i.upenn.edu/news/pc3i-faculty-farouk-dako-and-fellow-satvik-tripathi-receive-google-org-health-ai-grant-to-advance-equitable-lung-disease-care/">About the pilot <span aria-hidden="true">↗</span></a><div class="global-funding"><strong>$110,000</strong><span>Google.org Health AI team grant</span></div></div><figure class="global-visual"><img class="global-image" src="{{ '/assets/img/research/global-health.webp' | relative_url }}" alt="Conceptual illustration of international research connections around a globe" width="960" height="640" loading="lazy" decoding="async"><div class="global-visual__rule" aria-hidden="true"></div><figcaption class="global-visual__label"><span>PHILADELPHIA ↗ BOTSWANA</span></figcaption></figure></div>
  <div class="global-bottom"><article><h3>GHET Registry</h3><p>Connecting global health organizations, resources, and needs.</p><a class="text-link text-link--light" href="https://ghetregistry.com/">Visit registry <span aria-hidden="true">↗</span></a></article><article><h3>Interactive clinical education</h3><p>LLM-based feedback for radiology residents, supported by a $5,000 Penn Radiology STIR award.</p></article></div>
</div></section>

{% include publications.md %}

<section id="atlases" class="section section--wash"><div class="container">
<div class="atlas-intro"><div class="section-header"><h2 class="section-title">Interactive <em>atlases.</em></h2></div><a class="btn btn--blue" href="{{ '/atlases/' | relative_url }}">Explore all atlases <span aria-hidden="true">↗</span></a></div>
<nav class="atlas-list" aria-label="Interactive medical atlases">{% for atlas in site.data.atlases %}{% unless atlas.published == false %}<a class="atlas-link" href="{{ atlas.id | prepend: '/' | append: '/' | relative_url }}"><span class="atlas-icon" aria-hidden="true">{% include atlas-symbol.html id=atlas.id %}</span><span><strong>{{ atlas.name | escape }}</strong><small>{{ atlas.topic | escape }}</small></span><span aria-hidden="true">↗</span></a>{% endunless %}{% endfor %}</nav>
<p class="atlas-scope">Educational resources with sources and limitations.</p>
</div></section>

<section id="about" class="section"><div class="container">
  <div class="section-header"><h2 class="section-title">About <em>me.</em></h2></div>
  <div class="about-grid">
    <div class="about-copy">
      <p>I have conducted research at Penn since 2021 and am advised by James Gee. My law studies focus on the governance of healthcare AI. I earned my BS in Interdisciplinary Studies at Drexel in 2026.</p>
      <a class="text-link" href="{{ '/assets/files/curriculum_vitae.pdf' | relative_url }}">Full background & CV <span aria-hidden="true">↗</span></a>
    </div>
    <aside class="detail-card" aria-label="Current appointments">
      <ul>
        <li><strong>Innovation Fellow</strong>PC3I, Abramson Cancer Center</li>
        <li><strong>Lipman Family Fellow</strong>The Wharton School · 2026–2027</li>
        <li><strong>AI Scientist</strong>RAD-AID International</li>
      </ul>
    </aside>
  </div>
</div></section>

{% include services.md %}
<section id="contact" class="section contact"><div class="container contact-grid"><div><h2>Let’s <em>connect.</em></h2></div><div><p>For collaborations and speaking invitations.</p><a class="contact-email" href="mailto:satvik.tripathi@pennmedicine.upenn.edu"><span>satvik.tripathi@pennmedicine.upenn.edu</span><span aria-hidden="true">↗</span></a><div class="publication__links"><a href="https://scholar.google.com/citations?user=d-8xB2sAAAAJ&amp;hl=en">Google Scholar</a><a href="https://github.com/satviktri">GitHub</a><a href="https://www.linkedin.com/in/satvik-tripathi/">LinkedIn</a><a href="{{ '/assets/files/curriculum_vitae.pdf' | relative_url }}">CV (PDF)</a></div></div></div></section>
