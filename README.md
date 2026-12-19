# Prachanda Oli – Portfolio

Personal portfolio for Prachanda Oli, Full Stack Engineer: https://prachandaoli.com.np/

Built with Node.js, Express and EJS. Plain CSS and JavaScript, no build step. Fonts are self-hosted.

## Run locally

```bash
npm install
npm start      # http://localhost:3000
npm test       # node:test, no extra tooling
```

Set `PORT` to use another port (see `.env.example`).

## Structure

```
src/
  app.js, server.js        Express app and entry point (exported for Vercel)
  routes/                  Home, /blog redirects, sitemap.xml
  controllers/             Page rendering and SEO values
  data/                    profile.json and projects.json hold all content
  views/                   EJS layouts, partials and the home page
  public/                  CSS, JS, fonts, favicons, social image
tests/site.test.js         Routes, SEO tags, JSON-LD, sitemap, robots, assets
```

## Editing content

Change `src/data/profile.json` (about, experience, skills, education, contact) or `src/data/projects.json`. The sitemap date follows the last change to `profile.json`.

## Deployment

Deployed on Vercel; `vercel.json` routes every request to `src/server.js`. `/robots.txt` and `/sitemap.xml` are generated from `profile.json`. The old `/blog` URLs redirect to the homepage with a 301.
