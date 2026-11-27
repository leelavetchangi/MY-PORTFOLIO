# Vetchangi Sai Leela — Developer Portfolio

A responsive developer portfolio for Vetchangi Sai Leela, an aspiring Full Stack Developer learning and building with the MERN stack.

## Overview

The site presents profile information, skills, coding practice, education, fellowship, and project details. Project content is data-driven, and unknown project links and implementation details are left unconfigured rather than guessed.

## Technologies

- React 18
- JavaScript
- Vite
- React Router DOM
- HTML and CSS
- Lucide React

## Features

- Responsive home, About, Skills, Journey, and Contact sections
- Dark and light themes
- Keyboard-friendly navigation and active section indicator
- Four project detail routes:
  - `/projects/gym-membership`
  - `/projects/aarogya-drishti`
  - `/projects/multi-agent`
  - `/projects/other-side`
- Data-driven project cards and replaceable screenshot placeholders
- Clone command dialog for projects after a real repository URL is configured
- Contact form with a `mailto` fallback; it does not send or store messages
- Reduced-motion support and accessible focus states

## Project structure

```text
.
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx
│   │   ├── BackToTop.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── JourneySection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectActions.jsx
│   │   ├── ProjectCloneModal.jsx
│   │   ├── ProjectDetailSection.jsx
│   │   ├── ProjectScreenshotGallery.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SkillsSection.jsx
│   │   └── ThemeToggle.jsx
│   ├── data/
│   │   ├── portfolio.js
│   │   └── projects.js
│   ├── assets/
│   │   └── .gitkeep
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── ProjectDetailsPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── .gitignore
├── package.json
├── README.md
├── vercel.json
└── vite.config.js
```

## Requirements

- Node.js 18 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Build and preview

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Configure before publishing

- **Resume:** add your actual PDF at `public/Leela-Resume.pdf`. The folder can be created if it does not exist.
- **Contact email:** set `contactEmail` in `src/data/portfolio.js` to the public address you want to use. The contact form then opens the visitor's email application with the form contents; it is not a backend.
- **Project links:** set `githubUrl` and `liveDemoUrl` in `src/data/projects.js` only when you have the actual URLs. Until then, those actions remain disabled and clone dialogs explain that a repository URL is needed.
- **Project screenshots:** replace the `null` screenshot/banner values in `src/data/projects.js` with real image paths. Put static files in `public/` (for example, `public/screenshots/`) or import images from `src/`.

## Deploy to Vercel

1. Push this project to a GitHub repository you own. If the folder is not connected to a remote yet, create an empty repository on GitHub, then replace the placeholder below with that repository's actual URL:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin <your-GitHub-repository-URL>
   git push -u origin main
   ```

2. Sign in to Vercel with GitHub and choose **Add New → Project**.
3. Import your portfolio repository and keep the project root as the root directory.
4. Confirm the Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Choose **Deploy**. The included `vercel.json` rewrite lets React Router project-detail routes load directly.
6. Add the actual resume, public email, and any confirmed project links before sharing the deployed site.

## Update after deployment

Edit the site locally, check it with `npm run build`, then commit and push to the branch connected to Vercel (usually `main`). Vercel builds and deploys each push automatically. Check the Vercel deployment status if a build fails.

## Add the deployed portfolio to your profiles

- **LinkedIn:** open your profile, edit **Contact info**, and add the deployed Vercel address under **Website**. You can also feature it in the Featured section.
- **GitHub:** add the deployed address to your profile README and/or GitHub profile website field. For a profile README, create a public repository named after your GitHub username and add a short portfolio link to its `README.md`.

Use the real URL assigned by Vercel; no deployment URL is assumed here.

## Screenshots

Add current screenshots after capturing the running site:

| Page | Screenshot |
| --- | --- |
| Home | _Add a screenshot here._ |
| Projects | _Add a screenshot here._ |
| Project details | _Add a screenshot here._ |

## Author

**Vetchangi Sai Leela** — Full Stack Developer

- GitHub: [leelavetchangi](https://github.com/leelavetchangi)
- LinkedIn: [Vetchangi Leela](https://www.linkedin.com/in/vetchangi-leela-b91b53433)
