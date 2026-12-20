# Over the Moon Jewellery

A dark, cinematic jewellery storefront built with plain HTML, CSS and JavaScript. No frameworks, no build step.

**Live site:** [overthemoonjewellery.netlify.app](https://over-the-moonjewellery.netlify.app/)

Made by **Animish (ShadowDayzOffSec)**

---

## Features

**Home page (`index.html`)**
- Scroll-driven moon logo animation (240 frames on a canvas)
- Hero with mouse parallax, cursor spotlight, twinkling and shooting stars, and a shimmering headline
- Scrolling "Silver / Shadow / Moonlight" marquee
- Manifesto section where words light up as you scroll, plus count-up stats
- Men's / Women's collection picker with cursor glow and tilt

**Collection pages (`men.html`, `women.html`)**
- Intro curtain and letter-by-letter headline
- Hero video with scroll parallax
- Quick-jump chips to every piece
- Numbered sections with scroll reveals and depth
- Click any product photo for a full-screen viewer (press `Esc` to close)

**Everywhere**
- Scroll progress bar, custom cursor, light film grain
- Responsive layout for desktop and mobile
- Respects `prefers-reduced-motion`
- Keyboard focus styles and ARIA labels

## Project structure

```
.
├── index.html      # Home: logo animation, hero, collection picker
├── men.html        # Men's collection
├── women.html      # Women's collection
└── assets/         # Product videos (.mp4), photos and posters (.webp)
```

Fonts (Inter Tight, Playfair Display) and the logo animation frames are embedded in the HTML, so there is nothing else to install.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to Netlify

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the **whole project folder** (not just `index.html`) onto the page.

Or connect this GitHub repo in Netlify: leave the build command empty and set the publish directory to `/` (the repo root).

## Notes

- The home page hero background image and video are loaded from a remote host, so an internet connection is needed to see them.
- `index.html` is large (about 10 MB) because the animation frames and fonts are embedded in it.

## Credits

Design and build by **Animish (ShadowDayzOffSec)**.
