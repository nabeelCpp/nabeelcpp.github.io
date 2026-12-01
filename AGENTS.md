# Portfolio project guidance

Muhammad Nabeel Arshad is the Product Owner and approves public content, project claims and assets. ChatGPT is the Team Lead and Technical Architect. Codex is the Senior Developer and UI/UX Designer.

## Architecture and design

- This is the build-free, static ProMan portfolio by HTML Codex. Use HTML, the customized Bootstrap 5.0.0 bundle, Open Sans, scoped CSS and readable vanilla JavaScript.
- Home is index.html. Case studies live in projects/. Keep shared navigation, footer, CSS and JavaScript consistent across pages.
- Preserve the approved ProMan identity, grid, section spacing, buttons and decorative PNGs in img/. Do not redesign without Product Owner approval. Keep original vendor files and never edit minified vendor files.
- Design tokens are purple #6244C5, gold #FFC448, dark #12141D, light #FAFAFB, white #FFFFFF, body text #5A5A5A and border #DEE2E6. Common radius is 10px. Use dark text on gold.
- Prefer semantic landmarks, one H1, headings in order, visible keyboard focus, useful alternatives, reduced-motion support, keyboard-operated controls and usable non-JS fallbacks.

## Changes and content

- Preserve valid same-document and cross-page links, and test both home and case study behavior when touching shared code.
- Place genuine assets under assets/profile/ or assets/<project-slug>/. Update dimensions, captions, alt text and both gallery URLs. The asset manifest records temporary images and reserved paths.
- Use only owner-confirmed technologies, duties, employers, contacts and metrics. Distinguish personal contributions from team capabilities, and planned work from completed work.
- The visible HTML Codex attribution and link must remain intact on all pages. Preserve applicable vendor notices. See the author license at https://htmlcodex.com/license/.
- Keep production canonical URLs, social metadata and sitemap entries aligned. Preserve noindex on the error page and protect private previews with access controls.
