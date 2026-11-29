# Personal website / CV

Built with Astro and deployed to GitHub Pages.

## Development

Requires Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

## Code style

Prettier formats everything (2 spaces, single quotes, semicolons, trailing commas on multiline lists); ESLint checks the JS/TS, including scripts in `.astro` files.

```sh
npm run fix           # format + auto-fix lint issues
npm run lint          # report lint issues
npm run format:check  # report unformatted files
```

## Build

```sh
npm run build
npm run preview
```

For the first deployment, set **Settings → Pages → Source** to **GitHub Actions**. Pushes to `main` then deploy the generated site using `.github/workflows/deploy.yml`; the workflow can also be started manually from the Actions tab.

View the website at <https://dsasko.github.io/>.
