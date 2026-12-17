# Academic homepage design

The homepage is a static, progressively enhanced Jekyll page. Publications remain in
`_data/publications.yml`; the atlas links still render directly from `_data/atlases.yml`.

## Visual system

- Navy `#0b1c38`, cobalt `#175bd1`, crimson `#cc243c`, white, and cool paper backgrounds.
- Manrope variable headings and DM Sans body text, hosted locally with OFL licenses.
- A prominent original headshot; three conceptual scientific illustrations; generous
  spacing; and a compact, searchable publication list. Preprints remain explicitly labeled.
- Responsive layouts at 1100, 900, and 650 pixels. Mobile navigation supports keyboard
  access, Escape, outside clicks, focus transfer, and an accurate expanded state.

## Files

- `_layouts/homepage.html`: page shell, metadata, portrait hero, navigation, footer.
- `index.md`: research, projects, global health, atlas collection, background, and contact.
- `_includes/publications.md` and `publication.html`: data-driven publication records.
- `assets/css/homepage.css`: tokens, layout, typography, responsive states, motion, print.
- `assets/js/homepage.js`: navigation, publication search/filter/expansion, reading progress,
  section navigation state, and optional scroll reveals.

## Motion and accessibility

Motion respects `prefers-reduced-motion`, can be paused with the footer control,
and pauses while the document is hidden. Preferences persist where local storage is
available. Core links and all publication records remain usable without JavaScript.
Lazy-loaded artwork has fixed dimensions. No animation or web font blocks access to content.

## Illustration provenance

The three illustrations were created with the built-in image-generation tool for this
redesign. Optimized production copies are in `assets/img/research/`:

- `radiation-oncology.webp`: a conceptual linear accelerator with converging red beams.
- `clinical-ai.webp`: a glass-blue compute core and connected multi-agent network.
- `global-health.webp`: a globe with Africa toward the viewer and international connections.

Prompt direction for all three: premium scientific editorial illustration, landscape 3:2;
matte white ceramic, translucent cobalt-blue glass, deep-navy linework, and restrained
crimson highlights; pale cool background and soft studio shadows; one central sculptural
object with breathing room; no text, logos, watermarks, or people. Subjects were specified
individually as above. These are conceptual illustrations, not clinical diagrams or
empirical network maps. The portrait is the user's existing, unaltered photograph.

## Preservation

The original publication dataset, atlas catalog and atlas applications are unchanged.
The homepage retains its canonical URL, CV, social links, one existing analytics
installation, and the GHET Registry link. Git history preserves the prior design.
