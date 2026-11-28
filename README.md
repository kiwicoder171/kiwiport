# Link Portfolio (GitHub Pages)

A minimalist editorial Linktree-style portfolio for showcasing your published websites. Powered by React, Tailwind CSS, and Vite, with automatic GitHub Pages deployment.

## Adding or Editing Your Websites

Everything lives in one file: **`src/data/sites.json`**.

1. Update the `profile` block with your name, handle, bio, and social links.
2. Add any published website to the `sites` array:

```json
{
  "id": "my-new-site",
  "title": "My New Website",
  "url": "https://my-new-site.com",
  "repo": "https://github.com/yourusername/my-new-site",
  "description": "One-sentence summary of what it does.",
  "category": "Web App",
  "year": "2026",
  "status": "live",
  "featured": false
}
```

- `repo`, `status` (`"live" | "beta" | "archived"`), and `featured` are optional.
- Category filter pills are generated automatically from the `category` values in `sites.json`.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Push this repo to GitHub (e.g., `yourusername.github.io` or any repo like `links`).
2. In your GitHub repo, go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.
4. Every push to `main` automatically builds and publishes the site.
