# Angelo Ian Concepcion — portfolio

A static site for GitHub Pages. No build step and no frameworks.

| File | What it is |
|---|---|
| `index.html` | The portfolio. It reads everything it shows from `content.json`. |
| `content.json` | All the text, links and image paths. |
| `editor.html` | A form for changing `content.json` and uploading images without touching code. |
| `images/` | Photos and screenshots, including `images/projects/`. The editor saves new uploads here as WebP. |
| `assets/icons/` | Logos for the toolkit and social links (from the free Devicon set). |
| `videos/` | Optional. Put demo .mp4 files here, or use YouTube links instead. |
| `Resume_Concepcion.pdf` | The resume behind the "Download resume" buttons. |

## Putting it online

1. Upload these files to the root of the `GeloPortfolioWebsite` repository, plus your `Resume_Concepcion.pdf`.
2. In the repository, open Settings → Pages, set Source to "Deploy from a branch", pick `main` and `/ (root)`, and save. The site appears at https://gelo0739.github.io/GeloPortfolioWebsite/ within a minute or two.

## Editing content

1. Open https://gelo0739.github.io/GeloPortfolioWebsite/editor.html.
2. Under **GitHub connection**, paste a fine-grained access token that can only reach this repository, with **Contents: Read and write**. The steps are listed on the page.
3. Change anything, click **Preview** to check it, then click **Publish to site**.

The editor isn't linked from the portfolio and is hidden from search engines. Without your token it can't change anything.

## Performance notes

- The neon tagline animates only `opacity`, which the browser handles on the GPU without repainting.
- The animation pauses while the hero is off screen or the tab is hidden.
- It doesn't animate at all for visitors who turned on "reduce motion".
- Uploaded images are shrunk to at most 1600 px and saved as WebP. Images below the hero load lazily.
