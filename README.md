# ORBIT — Code / Data / Design

A single-page studio site with a real 3D hero built entirely in CSS (no Three.js, no dependencies) — three orbiting rings rendered with `transform-style: preserve-3d`, responsive down to mobile, and tilt-on-hover cards throughout.

**[Live demo →](#)** *(replace with your GitHub Pages link once deployed)*

![status](https://img.shields.io/badge/status-ready--to--deploy-c4f135)

## Why this exists

A portfolio piece that demonstrates three things at once: CSS 3D transforms without a graphics library, a design system that isn't a template default, and code clean enough to read in one sitting.

## Features

- **CSS-only 3D orbit** — three rings on independent rotation axes, with a mouse-parallax tilt on the whole system (desktop only; disabled on touch and for `prefers-reduced-motion`)
- **Tilt cards** — service and work cards tilt toward the cursor using a lightweight vanilla-JS handler, no library
- **Fully responsive** — collapses to a single column with a slide-in mobile nav under 720px
- **Accessible by default** — visible keyboard focus states, reduced-motion support, semantic markup
- **Zero build step** — plain HTML/CSS/JS, open `index.html` and it works

## Structure

```
orbit-studio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run it locally

No build tools needed:

```bash
git clone https://github.com/<your-username>/orbit-studio.git
cd orbit-studio
# just open index.html in a browser, or serve it:
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Push this folder to a repo
2. Repo → Settings → Pages → Deploy from branch → `main` / root
3. Your site is live at `https://<your-username>.github.io/orbit-studio/`

## Customize

- **Colors & type** — all tokens live at the top of `css/style.css` under `:root`
- **Copy & projects** — edit the content directly in `index.html`, section by section
- **Orbit speed** — adjust the `animation` durations on `.ring--code`, `.ring--data`, `.ring--design` in `style.css`

## Credits

Fonts: [Unbounded](https://fonts.google.com/specimen/Unbounded), [Manrope](https://fonts.google.com/specimen/Manrope), [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) — all via Google Fonts.

Built by Wisdom Audi.
