# Portfolio – Florian Dieker

Persönliche Portfolio-Website von Florian Dieker, Junior Frontend Developer aus Osnabrück. Die Seite stellt meine Projekte, Skills und Kontaktmöglichkeiten vor.

## Tech-Stack

- [React 19](https://react.dev/) mit [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) für das Routing
- [Lucide](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) für Icons
- Schriften: Inter (variable) und Ultra via [Fontsource](https://fontsource.org/)
- ESLint für Linting

## Projekte im Portfolio

| Projekt | Beschreibung | Stack |
| --- | --- | --- |
| [ITK-Fanpage](https://itk-fanpage.vercel.app/en) | Fanpage für einen VTuber | Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon |
| [Honyaku.com](https://github.com/floriandieker/Honyaku) | Web-App zur Verwaltung von Übersetzungsprojekten | Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon |
| Shuyunkan Dojo OS | Redesign der Website meines Karate-Dojos (in Arbeit) | Figma |

## Lokal starten

Voraussetzung: [Node.js](https://nodejs.org/) (aktuelle LTS-Version)

```bash
git clone https://github.com/floriandieker/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Die Seite läuft anschließend unter `http://localhost:5173`.

## Scripts

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Startet den Dev-Server mit Hot Reload |
| `npm run build` | Erstellt den Produktions-Build in `dist/` |
| `npm run preview` | Zeigt den Produktions-Build lokal an |
| `npm run lint` | Prüft den Code mit ESLint |

## Projektstruktur

```
public/            Bilder, Icons, Favicons
src/
├── components/    Wiederverwendbare Komponenten (Header, Footer, Projectcard, …)
├── data/          Inhalte: Projekte, Skills, Stack-Icons, Rechtstexte
├── pages/         Seiten: Home, Projekt-Detail, Impressum, Datenschutz, 404
├── sections/      Abschnitte der Startseite: Hero, About, Projects, Skills, Contact
├── App.jsx        Routing
└── main.jsx       Einstiegspunkt
```

## Routen

| Pfad | Seite |
| --- | --- |
| `/` | Startseite |
| `/projects/:slug` | Projekt-Detailseite |
| `/impressum` | Impressum |
| `/datenschutz` | Datenschutzerklärung |

## Neues Projekt hinzufügen

Projekte werden in [`src/data/projects.js`](src/data/projects.js) gepflegt. Ein neuer Eintrag braucht u. a. `slug`, `title`, `icon`, `short`, `stack`, `image`, `github`, `liveLink` und `released`. Bilder gehören nach `public/`.
