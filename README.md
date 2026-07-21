# Perception Practice — Website

Static site for Perception Practice (感知实践). Plain HTML/CSS/JS, no build step, no framework, no dependencies.

## Features

- Bilingual EN / 中文 toggle (defaults to English)
- Light / dark theme toggle (defaults to light)
- Single-page layout: Home, Consultation, Continuing Work, Shared Fields, Practice, Records, About, Contact
- Video "records" load a single centered cover with prev/next arrows; clicking opens the video on YouTube in a new tab (no embedded player)
- Standalone legal pages: Privacy Policy, Website Terms, Disclaimer

## File structure

```
.
├── index.html              Home page (all main sections)
├── privacy.html            Privacy Policy
├── terms.html               Website Terms
├── disclaimer.html          Disclaimer
├── styles.css                Shared stylesheet (all pages)
├── scripts.js                Shared script: language/theme toggles, video carousel, scroll reveal
└── black-pepper-cover.png    Custom cover image for the Black Pepper record
```

All pages reference `styles.css` and `scripts.js` with relative paths, and must stay in the same directory. There is no build process — the files can be deployed as-is.

## Deploying to Cloudflare Pages

### Option A — Direct upload (no Git required)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Drag in every file from this folder (keep them flat, no subfolder).
3. Deploy. You'll get a `*.pages.dev` preview URL.
4. Add a custom domain under the project's **Custom domains** tab if needed.

### Option B — Connect this Git repository (auto-deploy on push)

1. Push this repository to GitHub (or GitLab).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repository.
4. Build settings:
   - **Build command:** (leave empty — there is no build step)
   - **Build output directory:** `/`
5. Deploy. Every future push to the connected branch redeploys automatically.

## Local preview

Because the video covers and thumbnails load from external URLs, open the site through a local server rather than double-clicking the HTML file (`file://` pages can fail to load embedded content):

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000/index.html`.
