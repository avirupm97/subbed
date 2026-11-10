# Subbed

Static prototype of the Subbed subscriptions page, served on Netlify.

## Structure

- `index.html` is the whole page. Styles come from the Tailwind browser CDN; fonts, icons and media load from external CDNs.
- `netlify.toml` publishes the repo root with no build step.

## Local preview

```sh
npx -y serve .
```

## Deploy

Connected to Netlify via GitHub. Every push to `main` triggers a deploy.
