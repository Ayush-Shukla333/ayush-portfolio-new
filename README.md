# Ayush Shukla — Developer Portfolio

A responsive personal portfolio for **Ayush Shukla**, a full-stack developer focused on the MERN stack and exploring AI/ML. The site brings together selected projects, experience, technical skills, achievements, and contact links in one place.

## Features

- Responsive layout with a mobile-friendly navigation menu
- Animated sections, project cards, and scroll progress indicator
- Project filtering by category, with links to source code and live demos
- Profile, resume, experience, skills, and achievements sections
- Contact links with a one-click email copy action
- Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion

## Tech stack

- **UI:** React 19, TypeScript, Tailwind CSS 4
- **Build tooling:** Vite 7
- **Animation and icons:** Framer Motion, Lucide React, Simple Icons

## Getting started

### Prerequisites

- Node.js and npm

### Install and run locally

```bash
git clone <repository-url>
cd portfolio
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
portfolio/
├── public/                 # Profile photo, resume, project images, and logo
├── src/
│   ├── components/         # Portfolio sections and shared UI
│   ├── data/portfolio.ts   # Profile details, projects, skills, and achievements
│   ├── utils/              # Shared utilities
│   ├── App.tsx             # Page composition
│   ├── index.css           # Global styles and animations
│   └── main.tsx            # Application entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Updating the portfolio

- Edit profile details, project cards, skills, and achievements in `src/data/portfolio.ts`.
- Update employment history in `src/components/Experience.tsx`.
- Replace the matching assets in `public/` to change the profile photo, resume, project previews, or site logo. Keep the filenames in sync with the references in the source.
- Run `npm run build` to verify and generate the production site.

## Contact

- **Email:** [ayushshukla1126@gmail.com](mailto:ayushshukla1126@gmail.com)
- **GitHub:** [Ayush-Shukla333](https://github.com/Ayush-Shukla333)
- **LinkedIn:** [Ayush Shukla](https://www.linkedin.com/in/ayush-shukla-68239931a/)
