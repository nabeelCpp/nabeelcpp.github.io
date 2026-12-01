# Muhammad Nabeel Arshad — Engineering Portfolio

A static portfolio for a Senior Full Stack Software Engineer focused on SaaS, AI and business automation. Built on the ProMan template by HTML Codex.

## Project layout

- index.html contains the homepage and project grid.
- projects/ contains nine standalone case studies. The shared navigation and footer are repeated in the static HTML.
- css/bootstrap.min.css is the original customized Bootstrap bundle. css/style.css contains portfolio styles. js/main.js enhances navigation, tabs, filtering and galleries.
- img/ and lib/ contain original ProMan assets and libraries. The hero and services use the original decorative graphics.
- assets/profile/ and assets/<project-slug>/screenshots/ are reserved for genuine assets. ASSET-MANIFEST.md lists all intended image paths.
- 404.html, favicon.svg and robots.txt provide static host support. AGENTS.md describes design and content conventions.

## Local preview

From the repository root run:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000/. The Bootstrap JavaScript bundle, Open Sans, Font Awesome and Placehold.co images use remote services. Navigation, both background panels, all cards and ordinary screenshot links have non-JavaScript fallbacks.

## Update content

1. **Portrait.** Save the approved image as assets/profile/profile.png and replace the hero image src in index.html. Use appropriate intrinsic dimensions and alt text. A transparent portrait preserves the decorative background.
2. **Project images.** Use ASSET-MANIFEST.md to locate the thumbnail, cover and gallery paths. Load gallery assets from ../assets/ on a case study page. Update both the gallery anchor href and thumbnail src. Replace placeholder captions and alt text, and set the genuine image dimensions. Keep UI legible and redact sensitive data before publication.
3. **CV.** Save the approved PDF at assets/resume.pdf and add a Download CV link in the hero after the file exists.
4. **Contact and LinkedIn.** Update the confirmed email and phone links in the homepage contact section if they change. Add a LinkedIn link when approved. Update Person structured data with the verified LinkedIn URL if appropriate.
5. **Employment history.** Update the Experience panel in index.html with confirmed roles, organizations, dates and contributions. Update the Education panel only with owner-approved details.
6. **New projects.** Add a card under the project grid with the applicable space-separated category tokens. Copy a case study and update its content, relative paths, metadata, structured data and related links. Create the matching asset directory and manifest entries. Verify shared nav and footer consistency whenever their markup changes.

## GitHub Pages deployment

The production URL is https://nabeelcpp.github.io/. This user site belongs in the `nabeelcpp.github.io` repository under the matching GitHub account. The portfolio is plain HTML, CSS and JavaScript. An empty root `.nojekyll` file disables Jekyll. Keep the repository root as the publishing folder and preserve case-sensitive file paths.

1. Before a public commit or push, clear the image review items below. Check the staged files and any history you intend to publish. Git ignore rules do not protect files that are already tracked or present in history.
2. In the `nabeelcpp.github.io` repository, open **Settings → Pages** and select **Deploy from a branch**. Select the intended publishing branch, typically `main`, and **/(root)**.
3. Once publishing is authorized, push the reviewed files to that branch. After the Pages deployment completes, verify the homepage, all nine case studies and their galleries, a nested missing URL, `/robots.txt`, and `/sitemap.xml`. Keep the visible HTML Codex credit.

See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). This checkout uses root-relative links and assets on the 404 page so they resolve even when GitHub Pages serves it at a nested missing URL. Python's local server will serve `/404.html` directly but uses its own response for missing paths.

The homepage and nine case studies are indexable and listed in the sitemap. The error document retains `noindex` and stays out of the sitemap. Update the canonical URLs, social metadata, structured data and sitemap together if the production host changes.

## Publication review

The screenshots listed in the final block of `.gitignore` are preserved locally and still referenced by the portfolio. **Resolve that block before publishing.** The Salon CMS captures show customer or staff details, including identifying contact and address information. The Pakistan Viral captures show admin identity, operational settings or internal reporting. Publish approved redacted exports at the same paths and remove only their corresponding ignore rules after review. If a file is already tracked, ignoring it is insufficient. Confirm rights to redistribute any retained ProMan demo photos before putting the repository online.

## Pending owner inputs

- The two About placeholders and outstanding project thumbnails, covers and gallery captures. See ASSET-MANIFEST.md for replacement conventions.
- CV, LinkedIn URL and exact employment history if they are to be added.
- Any additional approved FlyGo details, optional public URLs and authorized project claims.
