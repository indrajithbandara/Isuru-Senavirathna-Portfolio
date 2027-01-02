# Isuru Senavirathna — Professional Portfolio

Personal portfolio of **Isuru Senavirathna** (Diyathalawa, Sri Lanka) — Cisco Instructor at the Vocational Training Authority, Narahenpita, and Core Founder of Cyber Craft.

**Live site:** https://isurusenavirathne.github.io/Isuru-Senavirathna-Portfolio/

> Custom domain `isurusenavirathna.is-a.dev` is being prepared via the is-a.dev registration process. Until that registration is merged and GitHub Pages custom-domain/HTTPS setup is completed by the repository owner, the GitHub Pages URL above remains the canonical address.

## Design

Premium Black dark mode (`#080808`, champagne-gold accents) and Warm Cream light mode (`#F5F0E5`, bronze accents), with system-preference detection, persistent theme choice, accessible mobile navigation (including a no-JavaScript fallback), and reduced-motion support.

## Technology

Lightweight static site — semantic HTML, CSS and vanilla JavaScript. No framework, build step, backend, analytics or tracking.

```text
.
├── index.html                  # Portfolio, metadata and structured data
├── 404.html                    # GitHub Pages not-found page
├── robots.txt                  # Crawler guidance
├── sitemap.xml                 # Public sitemap
├── assets/
│   ├── icons/favicon.svg       # IS monogram favicon
│   └── social-preview.svg      # 1200×630 social preview artwork (PNG version pending upload — see PR notes)
├── css/style.css               # Design system (single source of styles)
└── js/main.js                  # Theme, navigation, contact form (single source)
```

## Run locally

No dependencies required. Serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Deployment

Hosted on GitHub Pages from this repository. Asset paths are relative, so the site works both under the project subpath and, once configured, at a custom-domain root.

## Content note

Cisco CCNA/CCNP entries are academic certificates, not active Cisco professional certifications. Project visuals labelled "conceptual illustration" are diagrams, not product screenshots.

## License

Copyright © 2027 Isuru Senavirathna. All rights reserved — see `LICENSE`.
