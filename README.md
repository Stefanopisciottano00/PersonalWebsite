<div align="center">
  <img src="img/Minimal-logo.png" alt="Stefano Pisciottano logo" width="80" />
  <h1>Personal Website</h1>
  <p>Stefano Pisciottano · Cybersecurity · Governance, Risk &amp; Compliance</p>
  <p>
    <a href="https://stefanopisciottano00.github.io/PersonalWebsite/">Live website</a> ·
    <a href="curriculum/StefanoPisciottano_CV.pdf">Curriculum vitae</a> ·
    <a href="https://www.linkedin.com/in/stefano-pisciottano/">LinkedIn</a>
  </p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
</div>

## Overview

My personal portfolio, originally developed in 2023 and redesigned in 2026. It presents my professional background in cybersecurity consulting, academic experience, personal interests and contact information.

The redesign preserves the original dark aesthetic and animated wave background while improving responsiveness, accessibility, maintainability and visual interactions. The site is built with native web technologies, without a frontend framework or build pipeline.

## Features

- **Responsive design:** fluid typography, CSS Grid and Flexbox layouts, and mobile-specific breakpoints.
- **Signature visual identity:** dark colour palette, animated waves, neon-accented buttons and smooth hover effects.
- **Custom orbital cursor:** a circular pointer overlay with eight progressively smaller rotating dots and smooth motion tracking.
- **Professional portfolio:** background in cybersecurity and GRC, education, personal interests and a downloadable CV.
- **Contact form:** asynchronous submissions through Formspree with validation, submission feedback and a standard HTML fallback.
- **Accessibility considerations:** semantic HTML, keyboard focus indicators, labelled form controls, reduced-motion support and preservation of the native cursor.
- **Automated deployment:** GitHub Actions publishes static content to GitHub Pages.

## Technology stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic content |
| CSS3 | Layouts, responsive design, animations and visual styling |
| Vanilla JavaScript | Cursor behaviour, scroll reveals and contact form handling |
| SVG | Interface icons and illustrations |
| Formspree | Contact form processing and email delivery |
| GitHub Actions & Pages | Continuous deployment and static hosting |
| Google Fonts | Cabin typography |

## Project structure

```text
PersonalWebsite/
├── .github/
│   └── workflows/
│       └── static.yml                # GitHub Pages deployment
├── assets/
│   └── site.js                      # Shared JavaScript logic
├── curriculum/
│   └── StefanoPisciottano_CV.pdf      # Downloadable CV
├── img/                             # Logo, images and illustrations
├── index.html                       # Homepage
├── aboutme.html                     # Professional and personal background
├── contact-form.html                # Contact form
├── contact-success.html             # Standalone confirmation page
├── contact-error.html               # Standalone error page
├── index-style.css                  # Shared styles and responsive layouts
└── README.md
```

## Implementation highlights

### Orbital cursor

The cursor is created dynamically in `assets/site.js`. Eight dots are placed at 45-degree intervals, with progressively smaller diameters. CSS rotates the dots, while JavaScript uses `requestAnimationFrame()` and linear interpolation to follow the mouse smoothly. The overlay does not intercept clicks, and the native pointer remains available. The effect is disabled for touch input and reduced-motion preferences.

### Responsive layouts

CSS Grid and Flexbox distribute elements according to the available viewport space. The About Me sections alternate image and text positions on larger screens and switch to a single-column layout on mobile. Fluid sizing with `clamp()`, flexible grid tracks and responsive image rules reduces the need for fixed dimensions.

### Contact form and security

The contact form submits the visitor's name, email address and message to Formspree over HTTPS. JavaScript uses `fetch()` and `FormData` to handle the response and display submission feedback directly on the contact page. Without JavaScript, the browser can still submit the form using its native POST behaviour.

No SMTP credentials or server-side PHP are required. The receiving address is configured within Formspree rather than in the website source code. The public form endpoint is not a password. Do not commit credentials, private tokens or other secrets to the repository.

## Run locally

Clone the repository:

```bash
git clone https://github.com/Stefanopisciottano00/PersonalWebsite.git
cd PersonalWebsite
```

Open `index.html` directly in a browser, or start a local HTTP server using Python 3:

```bash
python -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000). No package installation or compilation is required. Internet access is needed for the hosted wave video, Google Fonts and contact form submissions.

## Deployment

The workflow at `.github/workflows/static.yml` deploys the repository to GitHub Pages on pushes to `main`. It can also be triggered manually from the Actions tab.

To publish an update:

1. Modify the files in the local repository and preview the changes.
2. Commit and push to `main` (using GitHub Desktop or the command line).
3. Check the deployment status in GitHub Actions.
4. Verify the published site, including the contact form and CV link.

GitHub Pages must be configured to use **GitHub Actions** as its deployment source.

## Maintenance

| To update | Edit |
| --- | --- |
| Homepage content | `index.html` |
| Biography and interests | `aboutme.html` |
| CV | `curriculum/StefanoPisciottano_CV.pdf` |
| Colours, typography and layouts | `index-style.css` |
| Cursor and interaction logic | `assets/site.js` |
| Contact fields and endpoint | `contact-form.html` |
| Copyright year | Footer in each HTML page (currently fixed to 2027) |

The animated wave video is hosted externally and the site includes a dark fallback background. The contact form also depends on the availability and configuration of Formspree.

## Credits and usage

Designed and maintained by **Stefano Pisciottano**.

Typography: [Cabin](https://fonts.google.com/specimen/Cabin) via Google Fonts. The repository includes an existing music photograph identified by its Unsplash filename (`tatonomusic-t06xJHRFoYU-unsplash.jpg`). The background video is loaded from Tactus Marketing's external hosting. Third-party assets are subject to their respective usage terms.

This repository is a personal portfolio. No separate software licence is included in the current project; public access does not imply permission to reuse personal photographs, branding, CV content or third-party assets.
