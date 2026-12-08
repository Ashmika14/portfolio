# Portfolio

Personal portfolio of **Ashmika Shandilya**, DevOps & Site Reliability Engineer.

Live site: https://ashmika14.github.io/portfolio/

## How it's built

Plain HTML, CSS, and JavaScript with no build step or dependencies. GitHub Pages serves the files directly from the `main` branch.

| File | Purpose |
| --- | --- |
| `index.html` | All page content: about, experience, skills, projects, education, contact |
| `styles.css` | Styles. Colors and fonts are variables at the top of the file |
| `script.js` | Navigation, scroll animations, stat counters, and the typing effect |
| `favicon.svg` | Browser tab icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then select `main` and `/ (root)` and save.
3. The site goes live at https://ashmika14.github.io/portfolio/ within a few minutes. Each push to `main` republishes it.
