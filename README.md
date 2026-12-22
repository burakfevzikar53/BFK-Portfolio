# BFK Portfolio

A bilingual React portfolio built with Vite and tested with Vitest. The production site is hosted on GitHub Pages at [burakfevzikar.com](https://burakfevzikar.com).

## Local development

Use an active Node.js LTS release compatible with the engines field in package.json and install the locked dependencies with `npm ci`.

- `npm start` starts Vite at http://localhost:3000 by default. Set PORT or pass `-- --port 3173` to change it.
- `npm test` runs the test suite once.
- `npm audit` checks the entire dependency tree, including build and test tooling.
- `npm run build` writes the production site to `build/`.
- `npm run preview` serves the production build locally.

## Publishing

Run the tests and review the production preview before publishing. `npm run deploy` builds the site and publishes the output to the `gh-pages` branch. Vite copies `public/CNAME` into the build to preserve the custom domain. Pushing source changes to `main` alone does not publish the site.
