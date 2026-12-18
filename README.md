# Kaung Khant Kyaw — Portfolio

Personal portfolio website built with **Gatsby 5**, **React 18**, and **styled-components**, hosted on GitHub Pages at [lawliet-3.github.io/portfolio_v1](https://lawliet-3.github.io/portfolio_v1/).

## Tech Stack

- **Framework:** Gatsby 5 (`gatsby`, `gatsby-plugin-image`, `gatsby-transformer-remark`)
- **UI & Styling:** React 18, `styled-components`
- **Content:** Markdown files in `content/jobs/` and `content/projects/`
- **Tooling:** ESLint, Prettier, Husky, lint-staged

## Local Development

Requires Node.js >= 18 (see `.nvmrc` for Node 20 LTS).

```bash
# Install dependencies
npm ci

# Start local dev server (http://localhost:8000)
npm start

# Lint source files
npm run lint

# Build production bundle
npm run clean && npx gatsby build --prefix-paths

# Serve production build locally
npm run serve -- --prefix-paths
```

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which runs linting, performs a clean Gatsby build with `--prefix-paths`, and publishes `./public` to the `gh-pages` branch.

## Attribution

Design adapted from [Brittany Chiang's v4 portfolio](https://github.com/bchiang7/v4) under the MIT License.
