# Portfolio – Florian Dieker

Personal portfolio website of Florian Dieker, a junior frontend developer from Osnabrück. It showcases my projects, skills and ways to get in touch.

## Tech Stack

- [React 19](https://react.dev/) with [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) for routing
- [Lucide](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) for icons
- Fonts: Inter (variable) and Ultra via [Fontsource](https://fontsource.org/)
- ESLint for linting

## Featured Projects

| Project | Description | Stack |
| --- | --- | --- |
| [ITK-Fanpage](https://itk-fanpage.vercel.app/en) | Fan page for a VTuber. This project is under active development, so the code is private. I'm happy to give insight on request. | Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon |
| [Honyaku.com](https://github.com/floriandieker/Honyaku) | Web app for managing translation projects | Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon |
| Shuyunkan Dojo OS | Website redesign for my karate dojo (work in progress) | Figma |

## Getting Started

Requirement: [Node.js](https://nodejs.org/) (current LTS version)

```bash
git clone https://github.com/floriandieker/Portfolio.git
cd Portfolio
npm install
npm run dev
```

The site will then be available at `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Lints the code with ESLint |

## Project Structure

```
public/            Images, icons, favicons
src/
├── components/    Reusable components (Header, Footer, Projectcard, …)
├── data/          Content: projects, skills, stack icons, legal texts
├── pages/         Pages: Home, project detail, Impressum, Datenschutz, 404
├── sections/      Home page sections: Hero, About, Projects, Skills, Contact
├── App.jsx        Routing
└── main.jsx       Entry point
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/projects/:slug` | Project detail page |
| `/impressum` | Legal notice (Impressum) |
| `/datenschutz` | Privacy policy (Datenschutz) |

## Adding a Project

Projects are maintained in [`src/data/projects.js`](src/data/projects.js). A new entry needs, among others, `slug`, `title`, `icon`, `short`, `stack`, `image`, `github`, `liveLink` and `released`. Images go into `public/`.
