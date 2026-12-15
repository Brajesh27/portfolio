# Sai Brajesh Yasani — Portfolio

Personal portfolio built with React + Vite. No UI libraries — just components and one CSS file.

## Run it locally

```bash
npm install
npm run dev      # opens http://localhost:5173
```

## Edit the content

Everything on the site lives in **`src/data.js`** — name, tagline, projects, experience, education, skills and links. Change it there; you never need to touch the components.

- Add your email to `profile.email` and an Email button appears.
- Drop a `resume.pdf` into `public/` and set `profile.resumeUrl: '/resume.pdf'` to show a Résumé button.
- Add `repo` / `demo` links to each project once the GitHub repos are public.

## Project structure

```
src/
  data.js            ← all content
  App.jsx            ← page layout
  styles.css         ← theme (colours at the top in :root)
  useReveal.js       ← scroll fade-in
  components/        ← Nav, Hero, About, Projects, Experience, Skills, Contact
```

## Deploy (free)

**Vercel:** push this folder to a GitHub repo → vercel.com → New Project → import the repo → Deploy. It auto-detects Vite.

**Netlify:** same flow, build command `npm run build`, publish directory `dist`.

**GitHub Pages:** add `base: '/<repo-name>/'` to `vite.config.js`, run `npm run build`, and publish the `dist` folder (e.g. with the `gh-pages` package).
