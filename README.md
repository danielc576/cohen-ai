# Cohen AI

One-page website for **Cohen AI** by Daniel Cohen: AI assistants that connect to a company's data, so teams can ask questions in plain words and get answers in seconds.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole site: HTML, CSS and a tiny script in one file. No build step. |
| `README.md` | This file. |

## Preview locally

Open `index.html` in a browser. That's it.

## Deploy to GitHub Pages

1. Push to the `main` branch of `danielc576/dcohen-ai`.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`, and click **Save**.
4. After about a minute the site is live at `https://danielc576.github.io/dcohen-ai/`.

## Custom domain (for example `dcohen.ai`)

1. Buy the domain (Cloudflare or Namecheap).
2. In **Settings → Pages → Custom domain**, enter the domain and save. GitHub adds a `CNAME` file to the repo.
3. At your domain provider, add DNS records:
   - `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` pointing to `danielc576.github.io`
4. When the DNS check passes, tick **Enforce HTTPS**.

DNS changes can take from a few minutes to a few hours.

## Edit the content

Everything is in `index.html`:

- **Contact links**: search for `wa.me`, `mailto:` and `linkedin.com`.
- **Headline and text**: plain HTML, one section per `<section>`.
- **Colors**: CSS variables at the top (`--blue` for buttons and accents, `--ink` for headings, `--body` for text, `--navy` for dark sections). All text meets WCAG AA contrast.

## License

© Daniel Cohen. All rights reserved.
