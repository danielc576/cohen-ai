# Cohen AI

One-page website for **Cohen AI** by Daniel Cohen: AI assistants that connect to a company's data, so teams can ask questions in plain words and get answers in seconds.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole site: HTML, CSS and a tiny script in one file. No build step. |
| `assets/avatars.js` | The Emma and Sofia avatar drawings, used by both the website and the ad images. |
| `audio/` | Voice clips for the Emma and Sofia demo. |
| `resources/src/` | Source for the Facebook cover, profile and ad images (`ads.html`), the script that renders them (`render.mjs`), and the script that records the demo voices (`make-voices.mjs`). Not used by the website. |
| `README.md` | This file. |

## Preview locally

Open `index.html` in a browser. That's it.

## Deploy to GitHub Pages

1. Push to the `main` branch of `danielc576/cohen-ai`.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`, and click **Save**.
4. After about a minute the site is live at `https://danielc576.github.io/cohen-ai/`.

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

## Languages

The site is in Hebrew (default, right-to-left) and English. The **EN / עב** button in the top bar switches language and remembers the choice. Link straight to English with `?lang=en`.

- Hebrew text is the HTML itself.
- English text is in the `EN` list in the script at the bottom of `index.html`. Each translated element has a `data-i18n` key that matches a key there.

## Emma and Sofia demo

The "Meet Emma and Sofia" section is a scripted demo: ready-made answers on example data, In English the answers are spoken by recorded voice clips in `audio/` (female voices); in Hebrew they are text only, because the available Hebrew voices didn't sound good enough. It needs no server. The text appears in step with the voice; with sound off, or in Hebrew, it is typed out.

To change a question or answer:

1. Edit the `D` list in the demo script in `index.html`.
2. If you changed English text, re-record the clips: `pip install edge-tts`, then `node resources/src/make-voices.mjs`. Voices (Emma and Ava) are set at the top of that script.

## Facebook images

The images are not part of the website. Edit the text in `resources/src/ads.html`, then run `node resources/src/render.mjs <output folder>` (default: `ad-images/`, which git ignores). It needs Google Chrome (or Edge) and an internet connection for the fonts, and writes every cover, ad and profile image in English and Hebrew; files ending in `-he` are the Hebrew versions. The four ads each test a different angle: `ad1` the product on a phone, `ad2` before and after, `ad3` Emma and Sofia as your AI team, `ad4` a story-format chat.

## License

© Daniel Cohen. All rights reserved.
